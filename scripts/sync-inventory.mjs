#!/usr/bin/env node
/**
 * Motor de sincronización blindado de inventario MiPEUE (Google Sheets CSV -> src/data/catalog.js).
 *
 * REGLAS DE SEGURIDAD:
 * - Solo modifica el bloque INVENTORY_STATE (disponibilidad por colección, prenda/variante y tallas).
 * - Nunca modifica precios, descripciones, imágenes ni deepFreeze().
 * - Aborta sin tocar src/data/catalog.js si la URL falla, devuelve HTML, está vacía o tiene CSV inválido.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASE_COLLECTIONS_REF, BASE_PRODUCTS_REF } from '../src/data/catalog.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CATALOG_PATH = path.resolve(__dirname, '../src/data/catalog.js');

const START_MARKER = '// @inventory-sync:start';
const END_MARKER = '// @inventory-sync:end';

const REQUIRED_HEADERS = [
  'tipo_registro',
  'id',
  'coleccion',
  'nombre',
  'variante_color',
  'tallas_activas',
  'estado',
];

const FORBIDDEN_PRICE_HEADERS = new Set(['precio', 'price', 'pricenio', 'priceusd', 'costo', 'cost']);
const SAFE_SIZE_REGEX = /^[A-Za-z0-9áéíóúÁÉÍÓÚñÑ\s×()./-]{1,30}$/;

function sanitizeCell(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/^\uFEFF/, '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\x00-\x1F\x7F]/g, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/(https?:\/\/|javascript:|data:|vbscript:)[^\s]*/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  const cleanText = text.replace(/^\uFEFF/, '');

  for (let i = 0; i < cleanText.length; i += 1) {
    const ch = cleanText[i];
    const next = cleanText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function looksLikeHtml(text) {
  const sample = text.slice(0, 1200).toLowerCase();
  return (
    sample.includes('<!doctype html') ||
    sample.includes('<html') ||
    sample.includes('<head') ||
    sample.includes('<body') ||
    sample.includes('<script') ||
    sample.includes('accounts.google.com')
  );
}

async function fetchCsvContent(rawUrl) {
  const urlStr = (rawUrl || '').trim();
  if (!urlStr) {
    throw new Error('La variable de entorno INVENTORY_SHEET_CSV_URL está vacía o no configurada.');
  }

  if (urlStr.startsWith('file://')) {
    const localPath = fileURLToPath(urlStr);
    return fs.readFile(localPath, 'utf8');
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(urlStr);
  } catch {
    throw new Error('INVENTORY_SHEET_CSV_URL no es una URL válida.');
  }

  if (parsedUrl.protocol !== 'https:') {
    throw new Error('Por seguridad, INVENTORY_SHEET_CSV_URL debe usar protocolo https://.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(parsedUrl.toString(), {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        Accept: 'text/csv,text/plain;q=0.9,*/*;q=0.1',
        'User-Agent': 'MiPEUE-Inventory-Sync/1.0',
      },
    });

    if (!res.ok) {
      throw new Error(`Error HTTP ${res.status} al descargar el CSV de inventario.`);
    }

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    const body = await res.text();

    if (!body || body.trim().length === 0) {
      throw new Error('La respuesta del CSV está vacía.');
    }

    if (contentType.includes('text/html') || looksLikeHtml(body)) {
      throw new Error(
        'La URL devolvió HTML en lugar de CSV (verifique que la hoja esté publicada como CSV público).'
      );
    }

    return body;
  } finally {
    clearTimeout(timeout);
  }
}

function normalizeStatus(rawStatus) {
  const norm = sanitizeCell(rawStatus).toUpperCase();
  if (norm === 'DISPONIBLE') return true;
  if (norm === 'NO DISPONIBLE') return false;
  return null;
}

function parseActiveSizes(rawSizes, fallbackSizes) {
  const cleaned = sanitizeCell(rawSizes);
  if (!cleaned || cleaned.toUpperCase() === 'TODAS') {
    return [...fallbackSizes];
  }

  const tokens = cleaned
    .split(',')
    .map((s) => sanitizeCell(s))
    .filter((s) => s.length > 0 && SAFE_SIZE_REGEX.test(s));

  const unique = [...new Set(tokens)];
  return unique.length > 0 ? unique : [...fallbackSizes];
}

function buildDefaultState() {
  const collections = {};
  for (const col of BASE_COLLECTIONS_REF) {
    collections[col.id] = true;
  }

  const items = {};
  for (const prod of BASE_PRODUCTS_REF) {
    for (const color of prod.colors || []) {
      const key = `${prod.id}::${color.id}`;
      const baseSizes =
        Array.isArray(color.sizes) && color.sizes.length > 0 ? color.sizes : prod.sizes;
      items[key] = {
        active: true,
        sizes: [...baseSizes],
      };
    }
  }

  return { collections, items };
}

async function main() {
  const csvUrl = process.env.INVENTORY_SHEET_CSV_URL || '';

  let csvText;
  try {
    csvText = await fetchCsvContent(csvUrl);
  } catch (err) {
    console.error(`[sync-inventory] ABORTADO (catalog.js sin cambios): ${err.message}`);
    process.exit(1);
  }

  if (!csvText || csvText.trim().length === 0 || looksLikeHtml(csvText)) {
    console.error('[sync-inventory] ABORTADO: contenido inválido o HTML detectado.');
    process.exit(1);
  }

  const rows = parseCsv(csvText);
  if (rows.length < 2) {
    console.error('[sync-inventory] ABORTADO: el CSV no contiene filas de datos.');
    process.exit(1);
  }

  const headerRow = rows[0].map((h) => sanitizeCell(h).toLowerCase());
  const missingHeaders = REQUIRED_HEADERS.filter((req) => !headerRow.includes(req));
  if (missingHeaders.length > 0) {
    console.error(
      `[sync-inventory] ABORTADO: faltan columnas requeridas en el CSV: ${missingHeaders.join(', ')}`
    );
    process.exit(1);
  }

  const suspiciousPriceCols = headerRow.filter((h) => FORBIDDEN_PRICE_HEADERS.has(h));
  if (suspiciousPriceCols.length > 0) {
    console.warn(
      `[sync-inventory] SEGURIDAD: columnas de precio detectadas (${suspiciousPriceCols.join(
        ', '
      )}) — serán completamente ignoradas.`
    );
  }

  const idx = Object.fromEntries(headerRow.map((h, i) => [h, i]));
  const nextState = buildDefaultState();
  const knownCollections = new Set(BASE_COLLECTIONS_REF.map((c) => c.id));
  const productColorMap = new Map();
  for (const prod of BASE_PRODUCTS_REF) {
    productColorMap.set(
      prod.id,
      (prod.colors || []).map((c) => ({
        id: c.id,
        sizes: Array.isArray(c.sizes) && c.sizes.length > 0 ? c.sizes : prod.sizes,
      }))
    );
  }

  let processedCollections = 0;
  let processedItems = 0;
  let skippedRows = 0;

  for (let r = 1; r < rows.length; r += 1) {
    const row = rows[r];
    const tipo = sanitizeCell(row[idx.tipo_registro] || '').toUpperCase();
    const id = sanitizeCell(row[idx.id] || '').toLowerCase();
    const varianteColor = sanitizeCell(row[idx.variante_color] || '').toLowerCase();
    const tallasActivas = row[idx.tallas_activas] || '';
    const statusBool = normalizeStatus(row[idx.estado] || '');

    if (statusBool === null || !id) {
      skippedRows += 1;
      continue;
    }

    if (tipo === 'COLECCION') {
      if (knownCollections.has(id)) {
        nextState.collections[id] = statusBool;
        processedCollections += 1;
      } else {
        skippedRows += 1;
      }
    } else if (tipo === 'ITEM') {
      const colors = productColorMap.get(id);
      if (!colors) {
        skippedRows += 1;
        continue;
      }

      if (varianteColor === 'todas' || varianteColor === '') {
        for (const c of colors) {
          const key = `${id}::${c.id}`;
          nextState.items[key] = {
            active: statusBool,
            sizes: parseActiveSizes(tallasActivas, c.sizes),
          };
          processedItems += 1;
        }
      } else {
        const matched = colors.find((c) => c.id.toLowerCase() === varianteColor);
        if (!matched) {
          skippedRows += 1;
          continue;
        }
        const key = `${id}::${matched.id}`;
        nextState.items[key] = {
          active: statusBool,
          sizes: parseActiveSizes(tallasActivas, matched.sizes),
        };
        processedItems += 1;
      }
    } else {
      skippedRows += 1;
    }
  }

  if (processedCollections === 0 && processedItems === 0) {
    console.error(
      '[sync-inventory] ABORTADO: ninguna fila válida coincidió con el catálogo oficial.'
    );
    process.exit(1);
  }

  const currentSource = await fs.readFile(CATALOG_PATH, 'utf8');
  const startIdx = currentSource.indexOf(START_MARKER);
  const endIdx = currentSource.indexOf(END_MARKER);

  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    console.error('[sync-inventory] ABORTADO: marcadores de sincronización no encontrados en catalog.js.');
    process.exit(1);
  }

  if (!currentSource.includes('deepFreeze(')) {
    console.error('[sync-inventory] ABORTADO: verificación de integridad deepFreeze() falló.');
    process.exit(1);
  }

  const serializedBlock = `${START_MARKER}\nconst INVENTORY_STATE = ${JSON.stringify(
    nextState,
    null,
    2
  )};\n${END_MARKER}`;

  const updatedSource =
    currentSource.slice(0, startIdx) +
    serializedBlock +
    currentSource.slice(endIdx + END_MARKER.length);

  if (updatedSource === currentSource) {
    console.log(
      `[sync-inventory] Sin cambios. (${processedCollections} colecciones, ${processedItems} variantes validadas, ${skippedRows} filas omitidas)`
    );
    return;
  }

  await fs.writeFile(CATALOG_PATH, updatedSource, 'utf8');

  const disabledCollections = Object.entries(nextState.collections)
    .filter(([, active]) => !active)
    .map(([k]) => k);
  const disabledItems = Object.entries(nextState.items)
    .filter(([, val]) => !val.active)
    .map(([k]) => k);

  console.log('[sync-inventory] src/data/catalog.js actualizado correctamente.');
  console.log(`  • Colecciones procesadas: ${processedCollections}`);
  console.log(`  • Variantes procesadas: ${processedItems}`);
  console.log(`  • Filas omitidas: ${skippedRows}`);
  console.log(
    `  • Colecciones desactivadas: ${
      disabledCollections.length > 0 ? disabledCollections.join(', ') : 'ninguna'
    }`
  );
  console.log(
    `  • Variantes desactivadas: ${
      disabledItems.length > 0 ? disabledItems.join(', ') : 'ninguna'
    }`
  );
}

main().catch((err) => {
  console.error(`[sync-inventory] ERROR INESPERADO: ${err.message}`);
  process.exit(1);
});
