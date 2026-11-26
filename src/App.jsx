import React, { useState, useEffect, useMemo, useCallback, useRef, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Trash2,
  X,
  MessageCircle,
  Plus,
  Minus,
  Ruler,
  ArrowLeftRight
} from 'lucide-react';
import { deepFreeze, sanitizeUserInput, resolveCanonicalCartItem } from './utils/security';

// Carga diferida (lazy loading) del modal de medidas para optimizar el bundle inicial
const SizeGuideModal = React.lazy(() => import('./components/SizeGuideModal'));

const WHATSAPP_NUMBER = '50583332316';
const EXCHANGE_RATE = 36.6243;

// Secciones de navegación
const NAV_SECTIONS = [
  { id: 'hero', label: 'MITOS DE LA NOCHE' },
  { id: 'jingle-bells', label: 'JINGLE BELLS' },
  { id: 'raices', label: 'RAÍCES' },
  { id: 'sazon', label: 'SAZÓN Y SON NICA' },
  { id: 'estampas', label: 'ESTAMPAS DEL PUEBLO' },
  { id: 'totebags', label: 'TOTE BAGS' },
  { id: 'stickers', label: 'STICKERS' }
];

// ================= CATÁLOGO COMPLETO DE PRODUCTOS (TODOS CON ASSETS .WEBP OPTIMIZADOS < 185 KB) =================
const ALL_CATALOG_PRODUCTS = [
  // --- COLECCIÓN JINGLE BELLS (EDICIÓN ESPECIAL FESTIVA) ---
  {
    id: 'sueter-sacuanjoche',
    collection: 'jingle-bells',
    name: 'SUÉTER OFF THE SHOULDER SACUANJOCHE',
    description:
      'Silueta femenina off-the-shoulder en rojo festivo de autor, celebrando nuestra flor nacional con distinción y calidez.',
    detail: 'Tejido suave de punto • Escote off-the-shoulder • Flor de Sacuanjoche',
    price: 680,
    sizes: ['S', 'M', 'L', 'Otra talla'],
    image: '/assets/catalog/sueter-sacuanjoche/rojo-1.webp',
    soldOut: false,
    darkBg: '#2a0a0c',
    lightBg: '#f5e3e5',
    colors: [
      { id: 'rojo', label: 'Rojo Festivo', bgClass: 'bg-[#A31D24]', price: 680, image: '/assets/catalog/sueter-sacuanjoche/rojo-1.webp' }
    ],
    defaultColor: 'rojo'
  },
  {
    id: 'hoodie-bacanal',
    collection: 'jingle-bells',
    name: 'HOODIE BACANAL CLUB',
    description:
      'Diseño emblemático para las noches frescas de fin de año. Tipografía de autor y silueta urbana clásica con máxima suavidad.',
    detail: 'Felpa perchada de algodón pesado • Capucha reforzada y bolsillo canguro',
    price: 780,
    sizes: ['S', 'M', 'Otra talla'],
    image: '/assets/catalog/hoodie-bacanal/negro-1.webp',
    soldOut: false,
    darkBg: '#0f1713',
    lightBg: '#e2ede7',
    colors: [
      { id: 'negro', label: 'Negro (Talla M)', bgClass: 'bg-[#121212]', price: 780, image: '/assets/catalog/hoodie-bacanal/negro-1.webp' },
      { id: 'verde', label: 'Verde (Tallas S, M)', bgClass: 'bg-[#1b4332]', price: 780, image: '/assets/catalog/hoodie-bacanal/verde-1.webp' }
    ],
    defaultColor: 'negro'
  },
  {
    id: 'estampas-navidenas',
    collection: 'jingle-bells',
    name: 'CAMISETA ESTAMPAS NAVIDEÑAS',
    description:
      'Composición gráfica de edición navideña inspirada en las tradiciones populares decembrinas sobre algodón blanco puro.',
    detail: '100% Algodón peinado de 180g • Estampado de temporada de alta definición',
    price: 490,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/catalog/estampas-navidenas/blanco-1.webp',
    soldOut: false,
    darkBg: '#1a1816',
    lightBg: '#f2eee9',
    colors: [
      { id: 'blanco', label: 'Blanco', bgClass: 'bg-white', price: 490, image: '/assets/catalog/estampas-navidenas/blanco-1.webp' }
    ],
    defaultColor: 'blanco'
  },
  {
    id: 'guardabarranco-nicaragua',
    collection: 'jingle-bells',
    name: 'CAMISETA GUARDABARRANCO / NICARAGUA',
    description:
      'El vuelo de nuestra ave nacional combinado con tipografía de orgullo patrio en edición especial de temporada.',
    detail: '100% Algodón peinado de 180g • Serigrafía y DTF de alta definición',
    price: 450,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/catalog/guardabarranco-nicaragua/blanco-1.webp',
    soldOut: false,
    darkBg: '#131e28',
    lightBg: '#e1e9f0',
    colors: [
      { id: 'blanco', label: 'Blanco', bgClass: 'bg-white', price: 450, image: '/assets/catalog/guardabarranco-nicaragua/blanco-1.webp' }
    ],
    defaultColor: 'blanco'
  },
  {
    id: 'slim-fit-nicaragua',
    collection: 'jingle-bells',
    name: 'SLIM FIT NICARAGUA',
    description:
      'Corte ceñido moderno que estiliza la figura con detalle tipográfico minimalista de Nicaragua.',
    detail: 'Algodón peinado con elasticidad comfort • Corte slim fit al cuerpo',
    price: 560,
    sizes: ['M', 'L', 'Otra talla'],
    image: '/assets/catalog/slim-fit-nicaragua/blanco-1.webp',
    soldOut: false,
    darkBg: '#1e1c18',
    lightBg: '#eeebe4',
    colors: [
      { id: 'blanco', label: 'Blanco', bgClass: 'bg-white', price: 560, image: '/assets/catalog/slim-fit-nicaragua/blanco-1.webp' }
    ],
    defaultColor: 'blanco'
  },

  // --- MITOS DE LA NOCHE (HERO SHOWCASE / DROP OCTUBRE) ---
  {
    id: 'cegua-frente',
    collection: 'mitos',
    name: 'LA CEGUA (FRENTE)',
    description:
      'Inspirada en el espanto que castiga a los trasnochadores en los caminos solitarios. Estampado DTF de alta definición sobre algodón peinado nicaragüense.',
    detail: '100% Algodón peinado • Estampado DTF de alta definición • Hecho en Nicaragua',
    price: 490,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/products/cegua-cutout-1.webp',
    soldOut: false,
    darkBg: '#0a0a0a',
    lightBg: '#e6e1d5',
    colors: [
      { id: 'negro', label: 'Negro Profundo', bgClass: 'bg-[#121212]', price: 490, image: '/assets/products/cegua-cutout-1.webp' }
    ],
    defaultColor: 'negro'
  },
  {
    id: 'cegua-variante',
    collection: 'mitos',
    name: 'LA CEGUA (VARIANTE / MODELO)',
    description:
      'Segunda perspectiva del mito colonial. Corte holgado con caída perfecta para el clima tropical de Managua y Granada con estampado DTF.',
    detail: '100% Algodón peinado • Estampado DTF de alta definición • Hecho en Nicaragua',
    price: 490,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/products/cegua-cutout-2.webp',
    soldOut: false,
    darkBg: '#0d0d0d',
    lightBg: '#e6e1d5',
    colors: [
      { id: 'negro', label: 'Negro Profundo', bgClass: 'bg-[#121212]', price: 490, image: '/assets/products/cegua-cutout-2.webp' }
    ],
    defaultColor: 'negro'
  },
  {
    id: 'deacachimba',
    collection: 'mitos',
    name: 'TOP MUY DEACACHIMBA',
    description:
      'Expresión cumbre de la jerga popular nicaragüense. Top cropped fresco y versátil con estampado DTF de alta definición.',
    detail: 'Rib de algodón peinado • Estampado DTF de alta definición • Hecho en Nicaragua',
    price: 360,
    sizes: ['Unitalla'],
    image: '/assets/products/deacachimba-cutout.webp',
    soldOut: false,
    darkBg: '#0f1713',
    lightBg: '#e2ede7',
    colors: [
      { id: 'verde', label: 'Blanco / Mangas Verdes', bgClass: 'bg-[#1b4332]', price: 360, image: '/assets/products/deacachimba-cutout.webp' }
    ],
    defaultColor: 'verde'
  },
  {
    id: 'top-nicaragua',
    collection: 'mitos',
    name: 'TOP NICARAGUA',
    description:
      'Orgullo patrio llevado a la moda urbana contemporánea. Silueta ceñida y fresca con estampado DTF de alta definición.',
    detail: 'Rib de algodón peinado • Estampado DTF de alta definición • Hecho en Nicaragua',
    price: 360,
    sizes: ['Unitalla'],
    image: '/assets/products/nicaragua-cutout.webp',
    soldOut: false,
    darkBg: '#0e131f',
    lightBg: '#e0e7f0',
    colors: [
      { id: 'verde', label: 'Blanco / Mangas Verdes', bgClass: 'bg-[#1b4332]', price: 360, image: '/assets/products/nicaragua-cutout.webp' }
    ],
    defaultColor: 'verde'
  },

  // --- SECCIÓN 1: COLECCIÓN RAÍCES ---
  {
    id: 'guardabarranco',
    collection: 'raices',
    name: 'GUARDABARRANCO',
    description:
      'Pájaro nacional de Nicaragua. Ilustración botánica y ornitológica con plumaje turquesa y cola de raqueta sobre textil de autor.',
    detail: '100% Algodón peinado • Hecho en Nicaragua',
    price: 490,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/catalog/guardabarranco/crema-1.webp',
    soldOut: false,
    darkBg: '#0f2922',
    lightBg: '#dcece7',
    colors: [
      { id: 'crema', label: 'Crema', bgClass: 'bg-[#e6e1d5]', price: 490, image: '/assets/catalog/guardabarranco/crema-1.webp' },
      { id: 'negro', label: 'Negro', bgClass: 'bg-[#18181b]', price: 480, image: '/assets/catalog/guardabarranco/negro-1.webp' }
    ],
    defaultColor: 'crema'
  },
  {
    id: 'gueguense',
    collection: 'raices',
    name: 'GÜEGÜENSE & MACHO RATÓN',
    description:
      'Primera obra teatral y literaria poscolombina de América, Patrimonio de la Humanidad por la UNESCO. Grabado en serigrafía táctil.',
    detail: '100% Algodón peinado • Hecho en Nicaragua',
    price: 490,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/catalog/gueguense-macho-raton/crema-1.webp',
    soldOut: false,
    darkBg: '#2b1c0e',
    lightBg: '#efe4d7',
    colors: [
      { id: 'crema', label: 'Crema', bgClass: 'bg-[#e6e1d5]', price: 490, image: '/assets/catalog/gueguense-macho-raton/crema-1.webp' },
      { id: 'negro', label: 'Negro', bgClass: 'bg-[#18181b]', price: 480, image: '/assets/catalog/gueguense-macho-raton/negro-1.webp' }
    ],
    defaultColor: 'crema'
  },
  {
    id: 'fauna-local',
    collection: 'raices',
    name: 'FAUNA LOCAL',
    description:
      'El vuelo del Guardabarranco y el Chocoyo en composiciones botánicas. Homenaje a la biodiversidad pinolera sobre tejido premium.',
    detail: '100% Algodón peinado • Hecho en Nicaragua',
    price: 480,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/catalog/fauna-local/crema-1.webp',
    soldOut: false,
    darkBg: '#0f2622',
    lightBg: '#dceee7',
    colors: [
      { id: 'crema', label: 'Crema', bgClass: 'bg-[#e6e1d5]', price: 490, image: '/assets/catalog/fauna-local/crema-1.webp' },
      { id: 'blanco', label: 'Blanco', bgClass: 'bg-white', price: 480, image: '/assets/catalog/fauna-local/blanco-1.webp' },
      { id: 'negro', label: 'Negro', bgClass: 'bg-[#111111]', price: 480, image: '/assets/catalog/fauna-local/negro-1.webp' }
    ],
    defaultColor: 'crema'
  },
  {
    id: 'nicaragua-shirt',
    collection: 'raices',
    name: 'NICARAGUA CAMISETA',
    description:
      'Lagos, volcanes y flor de Sacuanjoche reunidos en un grabado editorial que resume el orgullo patrio de nuestra tierra.',
    detail: '100% Algodón peinado • Hecho en Nicaragua',
    price: 480,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/catalog/nicaragua/crema-1.webp',
    soldOut: false,
    darkBg: '#12252e',
    lightBg: '#ddebee',
    colors: [
      { id: 'crema', label: 'Crema', bgClass: 'bg-[#e6e1d5]', price: 490, image: '/assets/catalog/nicaragua/crema-1.webp' },
      { id: 'blanco', label: 'Blanco', bgClass: 'bg-white', price: 480, image: '/assets/catalog/nicaragua/blanco-1.webp' },
      { id: 'negro', label: 'Negro', bgClass: 'bg-[#111111]', price: 480, image: '/assets/catalog/nicaragua/negro-1.webp' }
    ],
    defaultColor: 'crema'
  },

  // --- SECCIÓN 2: COLECCIÓN SAZÓN Y SON NICA ---
  {
    id: 'sopa-queso',
    collection: 'sazon',
    name: 'SOPA DE QUESO',
    description:
      'Hecha como manda la abuela desde la época colonial. Un tributo gráfico al sabor y la memoria de la gastronomía tradicional nicaragüense.',
    detail: '100% Algodón peinado • Hecho en Nicaragua',
    price: 490,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/products/sopa-photo.webp',
    soldOut: false,
    darkBg: '#2e260c',
    lightBg: '#f0e6c8',
    colors: [
      { id: 'crema', label: 'Crema', bgClass: 'bg-[#e6e1d5]', price: 490, image: '/assets/products/sopa-photo.webp' },
      { id: 'blanco', label: 'Blanco', bgClass: 'bg-white', price: 480, image: '/assets/products/page2-cutout-2.webp' }
    ],
    defaultColor: 'crema'
  },
  {
    id: 'nacatamal',
    collection: 'sazon',
    name: 'NACATAMAL',
    description:
      'El rey del desayuno de domingo en Nicaragua. Masa de maíz, cerdo criollo, hierbabuena y envoltura de hoja de plátano ilustrada con maestría.',
    detail: '100% Algodón peinado • Hecho en Nicaragua',
    price: 480,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/products/nacatamal-photo.webp',
    soldOut: true,
    soldOutLabel: 'AGOTADO TEMPORALMENTE',
    darkBg: '#1f1b14',
    lightBg: '#eee8dc',
    colors: [
      { id: 'blanco', label: 'Blanco', bgClass: 'bg-white', price: 480, image: '/assets/products/nacatamal-photo.webp' }
    ],
    defaultColor: 'blanco'
  },
  {
    id: 'bunuelos-shirt',
    collection: 'sazon',
    name: 'BUÑUELOS CAMISETA',
    description:
      'Dulzura tradicional nicaragüense: yuca rallada, queso de crema y baño de miel en caldero colonial. Arte de autor para llevar puesto.',
    detail: '100% Algodón peinado • Hecho en Nicaragua',
    price: 480,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/catalog/bunuelos/blanco-1.webp',
    soldOut: false,
    darkBg: '#2a1a0e',
    lightBg: '#efe2d4',
    colors: [
      { id: 'blanco', label: 'Blanco', bgClass: 'bg-white', price: 480, image: '/assets/catalog/bunuelos/blanco-1.webp' },
      { id: 'negro', label: 'Negro', bgClass: 'bg-[#111111]', price: 480, image: '/assets/catalog/bunuelos/negro-1.webp' }
    ],
    defaultColor: 'blanco'
  },

  // --- SECCIÓN 3: COLECCIÓN ESTAMPAS DEL PUEBLO ---
  {
    id: 'leon-sutiaba',
    collection: 'estampas',
    name: 'LEÓN Y SOL DE SUTIABA',
    description:
      'Herencia indígena y colonial de la primera capital. El Sol de Sutiaba y la torre barroca de la Real Basílica Catedral.',
    detail: '100% Algodón peinado • Hecho en Nicaragua',
    price: 490,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/catalog/leon-y-sol-de-sutiaba/crema-1.webp',
    soldOut: false,
    darkBg: '#211828',
    lightBg: '#e8dfea',
    colors: [
      { id: 'crema', label: 'Crema', bgClass: 'bg-[#e6e1d5]', price: 490, image: '/assets/catalog/leon-y-sol-de-sutiaba/crema-1.webp' },
      { id: 'negro', label: 'Negro', bgClass: 'bg-[#111111]', price: 480, image: '/assets/catalog/leon-y-sol-de-sutiaba/negro-1.webp' }
    ],
    defaultColor: 'crema'
  },
  {
    id: 'gigantona',
    collection: 'estampas',
    name: 'GIGANTONA Y ENANO CABEZÓN',
    description:
      'El alma callejera y picaresca de las fiestas leonesas. Versos, tambores y bailes tradicionales en una ilustración vibrante.',
    detail: '100% Algodón peinado • Hecho en Nicaragua',
    price: 490,
    sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
    image: '/assets/catalog/gigantona-y-enano-cabezon/crema-1.webp',
    soldOut: false,
    darkBg: '#241416',
    lightBg: '#ecdfe0',
    colors: [
      { id: 'crema', label: 'Crema', bgClass: 'bg-[#e6e1d5]', price: 490, image: '/assets/catalog/gigantona-y-enano-cabezon/crema-1.webp' },
      { id: 'negro', label: 'Negro', bgClass: 'bg-[#111111]', price: 480, image: '/assets/catalog/gigantona-y-enano-cabezon/negro-1.webp' }
    ],
    defaultColor: 'crema'
  },

  // --- SECCIÓN 4: TOTE BAGS OFICIALES (LONA CRUDA DTF DE INVENTARIO) ---
  {
    id: 'tote-bunuelos-bag',
    collection: 'totebags',
    name: 'TOTE BUÑUELOS (TIRAS ROJAS)',
    description:
      'Bolso utilitario en lona pesada con estampado DTF de alta definición de Buñuelos tradicionales y tiras rojas de alto contraste. Espacioso y duradero.',
    detail: 'Lona 100% Algodón 12oz • Medidas 32x35 cm • Tiras Rojas • Técnica DTF',
    price: 430,
    sizes: ['Unitalla (32×35 cm)'],
    image: '/assets/products/tote-bunuelos.webp',
    soldOut: false,
    darkBg: '#20160d',
    lightBg: '#eee3d8',
    colors: [
      { id: 'tiras-rojas', label: 'Tiras Rojas / Lona Cruda', bgClass: 'bg-[#C8382B]', price: 430, image: '/assets/products/tote-bunuelos.webp' }
    ],
    defaultColor: 'tiras-rojas'
  },
  {
    id: 'tote-fauna-local',
    collection: 'totebags',
    name: 'TOTE FAUNA LOCAL',
    description:
      'Bolso de autor con aves autóctonas nicaragüenses estampadas con nitidez en técnica DTF sobre lona rústica natural. Costuras reforzadas.',
    detail: 'Lona 100% Algodón 12oz • Medidas 32x35 cm • Tiras Crema • Técnica DTF',
    price: 430,
    sizes: ['Unitalla (32×35 cm)'],
    image: '/assets/products/tote-fauna.webp',
    soldOut: false,
    darkBg: '#12241e',
    lightBg: '#dbece5',
    colors: [
      { id: 'crema', label: 'Tiras Crema / Lona Cruda', bgClass: 'bg-[#e6e1d5]', price: 430, image: '/assets/products/tote-fauna.webp' }
    ],
    defaultColor: 'crema'
  },
  {
    id: 'tote-nicaragua-bag',
    collection: 'totebags',
    name: 'TOTE NICARAGUA',
    description:
      'Estampa completa de identidad nacional sobre lienzo natural en técnica DTF. Asas resistentes para llevar al hombro cómodamente.',
    detail: 'Lona 100% Algodón 12oz • Medidas 32x35 cm • Tiras Crema • Técnica DTF',
    price: 430,
    sizes: ['Unitalla (32×35 cm)'],
    image: '/assets/products/tote-nicaragua.webp',
    soldOut: false,
    darkBg: '#122026',
    lightBg: '#dbe6ec',
    colors: [
      { id: 'crema', label: 'Tiras Crema / Lona Cruda', bgClass: 'bg-[#e6e1d5]', price: 430, image: '/assets/products/tote-nicaragua.webp' }
    ],
    defaultColor: 'crema'
  },

  // --- SECCIÓN 5: COLECCIÓN STICKERS ---
  {
    id: 'paquete-5-stickers',
    collection: 'stickers',
    name: 'PAQUETE DE 5 STICKERS',
    description:
      'Set exclusivo de 5 stickers en vinil mate de alto gramaje resistente al agua y rayos UV. Diseños de autor inspirados en la identidad nicaragüense.',
    detail: 'Vinil mate laminado prémium • Resistente al agua y al sol • Corte troquelado',
    price: 110,
    sizes: ['Paquete estándar'],
    image: '/assets/catalog/stickers/pack-stickers-1.webp',
    soldOut: false,
    darkBg: '#0f2922',
    lightBg: '#dcece7',
    colors: [
      { id: 'verde', label: 'Pack Completo', bgClass: 'bg-[#13423A]', price: 110, image: '/assets/catalog/stickers/pack-stickers-1.webp' },
      { id: 'detalle-1', label: 'Muestrario 1', bgClass: 'bg-[#B91C1C]', price: 110, image: '/assets/catalog/stickers/pack-stickers-2.webp' },
      { id: 'detalle-2', label: 'Muestrario 2', bgClass: 'bg-[#E9DFCF]', price: 110, image: '/assets/catalog/stickers/pack-stickers-3.webp' },
      { id: 'detalle-3', label: 'Muestrario 3', bgClass: 'bg-[#111111]', price: 110, image: '/assets/catalog/stickers/pack-stickers-4.webp' },
      { id: 'detalle-4', label: 'Muestrario 4', bgClass: 'bg-[#1F2A44]', price: 110, image: '/assets/catalog/stickers/pack-stickers-5.webp' }
    ],
    defaultColor: 'verde'
  }
];

// Blindaje de inmutabilidad contra manipulaciones en runtime
deepFreeze(NAV_SECTIONS);
deepFreeze(ALL_CATALOG_PRODUCTS);

// Helper para reconciliación contra el catálogo oficial congelado
const resolveCanonicalItem = (rawItem) => resolveCanonicalCartItem(rawItem, ALL_CATALOG_PRODUCTS);

// Divisiones por colección para las secciones y carruseles
const JINGLE_BELLS_ITEMS = ALL_CATALOG_PRODUCTS.filter((p) => p.collection === 'jingle-bells');
const MITOS_ITEMS = ALL_CATALOG_PRODUCTS.filter((p) => p.collection === 'mitos');
const RAICES_ITEMS = ALL_CATALOG_PRODUCTS.filter((p) => p.collection === 'raices');
const SAZON_ITEMS = ALL_CATALOG_PRODUCTS.filter((p) => p.collection === 'sazon');
const ESTAMPAS_ITEMS = ALL_CATALOG_PRODUCTS.filter((p) => p.collection === 'estampas');
const TOTE_ITEMS = ALL_CATALOG_PRODUCTS.filter((p) => p.collection === 'totebags');
const STICKERS_ITEMS = ALL_CATALOG_PRODUCTS.filter((p) => p.collection === 'stickers');

// Función helper para obtener 3 elementos cíclicos de forma segura
const getCyclicItems = (arr, startIndex, count = 3) => {
  if (!arr || !Array.isArray(arr) || arr.length === 0) return [];
  const n = arr.length;
  const result = [];
  for (let i = 0; i < count; i++) {
    const idx = (startIndex + i) % n;
    const safeIdx = idx < 0 ? (idx + n) % n : idx;
    if (arr[safeIdx]) {
      result.push({ item: arr[safeIdx], originalIndex: safeIdx });
    }
  }
  return result;
};

// ================= FAQ Y POLÍTICAS =================
const FAQS = [
  {
    q: '¿Cómo funcionan los envíos en Managua y Departamentos?',
    a: 'En Managua realizamos entregas mediante servicio motorizado express directamente a tu domicilio o lugar de trabajo. Para todos los departamentos de Nicaragua despachamos a través de CargoTrans con número de guía oficial para rastreo en tiempo real.'
  },
  {
    q: '¿Tienen punto de retiro físico (Pick Up)?',
    a: 'Sí, disponemos de punto de retiro gratuito previa confirmación de pedido por WhatsApp en El Cortijo de la Sierra km 13 Carretera a Masaya, Managua.'
  },
  {
    q: '¿Cuáles son los horarios de despacho?',
    a: 'Los pedidos confirmados de lunes a viernes antes de las 3:00 PM se procesan y despachan el mismo día o al día hábil siguiente.'
  },
  {
    q: '¿Cuál es la política de cambios y garantías?',
    a: 'Dispones de un lapso estricto de hasta 24 horas tras recibir tu pedido para solicitar un cambio por talla o prenda de igual valor. La pieza debe entregarse físicamente sin señales de uso, con sus etiquetas y en su empaque original.'
  },
  {
    q: '¿Qué métodos de pago aceptan?',
    a: 'Aceptamos transferencias bancarias directas en Córdobas (C$) y Dólares (USD) a través de BAC, Banpro y Lafise. En Managua también disponemos de pago en efectivo contra entrega con el motorizado.'
  }
];

// Variantes de transición para carruseles
const carouselSlideVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir >= 0 ? 30 : -30
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: 'easeOut' }
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir >= 0 ? -30 : 30,
    transition: { duration: 0.25, ease: 'easeIn' }
  })
};

// Variantes de transición para textos del Hero (previene ReferenceError en runtime)
const heroItemVariants = {
  enter: (dir) => ({
    opacity: 0,
    y: dir >= 0 ? 15 : -15
  }),
  center: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' }
  },
  exit: (dir) => ({
    opacity: 0,
    y: dir >= 0 ? -15 : 15,
    transition: { duration: 0.2, ease: 'easeIn' }
  })
};

// Error Boundary para proteger el montaje de la tienda
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[MiPEUE ErrorBoundary]', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#081f1a] text-[#e6e1d5] flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md space-y-4">
            <h2 className="text-2xl font-bold tracking-tight uppercase">MiPEUE — Actualizando Tienda</h2>
            <p className="text-xs opacity-75 leading-relaxed">
              Estamos actualizando la experiencia visual. Haz clic en el botón para recargar la página.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-full bg-[#e6e1d5] text-[#081f1a] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all cursor-pointer shadow-lg"
            >
              Recargar Tienda
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ================= TARJETA DE PRODUCTO PARA CARRUSELES =================
function CarouselProductCard({
  product = {},
  formatPrice,
  isInverted,
  onAddToCart,
  onOpenSizeGuide
}) {
  const safeSizes = Array.isArray(product?.sizes) && product.sizes.length > 0 ? product.sizes : ['Unitalla'];
  const safeColors = useMemo(
    () => (Array.isArray(product?.colors) ? product.colors : []),
    [product?.colors]
  );

  const [selectedColor, setSelectedColor] = useState(
    product?.defaultColor || safeColors[0]?.id || 'blanco'
  );
  const [selectedSize, setSelectedSize] = useState(
    safeSizes.includes('M') ? 'M' : safeSizes[0]
  );
  const [qty, setQty] = useState(1);

  // Sincronizar selectedColor de forma reactiva si el color activo ya no existe en las variantes del producto
  useEffect(() => {
    if (safeColors.length > 0) {
      const exists = safeColors.some((c) => c.id === selectedColor);
      if (!exists) {
        setSelectedColor(product?.defaultColor || safeColors[0].id);
      }
    }
  }, [safeColors, selectedColor, product?.defaultColor]);

  const currentColorVariant = useMemo(() => {
    if (safeColors.length === 0) return null;
    return safeColors.find((c) => c.id === selectedColor) || safeColors[0] || null;
  }, [safeColors, selectedColor]);

  const currentPrice = currentColorVariant?.price || product?.price || 480;
  const currentImage = currentColorVariant?.image || product?.image || '';

  const handleAdd = () => {
    if (product?.soldOut) return;
    onAddToCart?.({
      productId: product?.id,
      colorId: currentColorVariant?.id || 'default',
      size: selectedSize,
      qty: qty
    });
  };

  return (
    <div
      className={`rounded-3xl overflow-hidden border flex flex-col justify-between transition-all duration-300 hover:shadow-2xl h-full ${
        isInverted
          ? 'bg-white/75 border-[#081f1a]/15 hover:border-[#081f1a]/30'
          : 'bg-white/[0.04] border-white/10 hover:border-white/20 hover:bg-white/[0.06]'
      }`}
    >
      {/* Contenedor de Imagen con marco editorial sobrio y máscara de difuminado suave */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-black/15 flex items-center justify-center p-3 sm:p-4">
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{
            maskImage:
              'radial-gradient(ellipse 90% 88% at 50% 50%, black 65%, rgba(0,0,0,0.8) 82%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 90% 88% at 50% 50%, black 65%, rgba(0,0,0,0.8) 82%, transparent 100%)'
          }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={currentImage}
              src={currentImage}
              alt={`${product.name} ${currentColorVariant?.label || ''}`}
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeInOut' }}
              className="w-full h-full object-contain object-center drop-shadow-xl select-none"
            />
          </AnimatePresence>
        </div>

        {product.soldOut && (
          <div className="absolute inset-0 bg-red-950/75 backdrop-blur-[2px] flex items-center justify-center p-4">
            <span className="text-white font-extrabold text-[11px] sm:text-xs tracking-[0.25em] uppercase px-4 py-2 border border-white/30 rounded-md shadow-xl text-center">
              {product.soldOutLabel || 'AGOTADO TEMPORALMENTE'}
            </span>
          </div>
        )}
      </div>

      {/* Contenido y Lógica de Compra */}
      <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`text-lg sm:text-xl font-bold tracking-tight uppercase leading-tight ${
                isInverted ? 'text-[#081f1a]' : 'text-white'
              }`}
            >
              {product.name}
            </h3>
            <span
              className={`text-base sm:text-lg font-bold shrink-0 ${
                isInverted ? 'text-[#081f1a]' : 'text-[#e6e1d5]'
              }`}
            >
              {formatPrice(currentPrice)}
            </span>
          </div>
          <p className="text-xs opacity-75 leading-relaxed line-clamp-2">
            {product.description}
          </p>
          <span className="text-[10px] uppercase tracking-wider opacity-60 block font-medium">
            {product.detail}
          </span>
        </div>

        <div className="space-y-3.5 pt-2 border-t border-current/10">
          {/* Swatches de Color Reactivos (Cross-fade) */}
          {product.colors && product.colors.length > 1 && (
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider opacity-75 font-medium">
                Color ({currentColorVariant?.label || 'Blanco'}):
              </span>
              <div className="flex items-center gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColor === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColor(color.id)}
                      title={`${color.label} — ${formatPrice(color.price)}`}
                      aria-label={`${color.label} ${formatPrice(color.price)}`}
                      className={`w-9 h-9 min-w-[36px] min-h-[36px] rounded-full ${color.bgClass} border border-black/25 transition-transform cursor-pointer flex items-center justify-center shrink-0 ${
                        active
                          ? isInverted
                            ? 'ring-2 ring-[#081f1a] ring-offset-2 ring-offset-[#e6e1d5] scale-110'
                            : 'ring-2 ring-white/80 ring-offset-2 ring-offset-black/50 scale-110'
                          : 'opacity-70 hover:opacity-100 hover:scale-105'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Selector de Tallas */}
          {product.sizes && product.sizes.length > 1 && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[11px] uppercase tracking-wider opacity-75 font-medium">
                  Talla:
                </span>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="text-[10px] underline opacity-60 hover:opacity-100 cursor-pointer"
                >
                  Medidas
                </button>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap justify-end">
                {product.sizes.map((sz) => {
                  const activeSz = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`${
                        sz === 'Unitalla' || sz === 'Otra talla'
                          ? 'px-3 h-8 sm:h-9'
                          : 'w-8 h-8 sm:w-9 sm:h-9 min-w-[34px]'
                      } rounded-full text-xs font-semibold border transition-all flex items-center justify-center cursor-pointer shrink-0 ${
                        activeSz
                          ? isInverted
                            ? 'bg-[#081f1a] text-[#e6e1d5] border-[#081f1a] shadow-xs'
                            : 'bg-[#e6e1d5] text-[#081f1a] border-[#e6e1d5] shadow-xs'
                          : isInverted
                          ? 'border-[#081f1a]/20 text-[#081f1a]/80 hover:border-[#081f1a]/50'
                          : 'border-[#e6e1d5]/20 text-[#e6e1d5]/80 hover:border-[#e6e1d5]/50'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Cantidad para Tote Bags y Stickers */}
          {(product.collection === 'totebags' || product.collection === 'stickers') && (
            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] uppercase tracking-wider opacity-75 font-medium">
                Cantidad:
              </span>
              <div
                className={`flex items-center gap-2 border px-2.5 py-1 rounded-full ${
                  isInverted ? 'border-[#081f1a]/20' : 'border-[#e6e1d5]/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-1 opacity-75 hover:opacity-100 cursor-pointer"
                  aria-label="Disminuir cantidad"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-bold w-5 text-center">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="p-1 opacity-75 hover:opacity-100 cursor-pointer"
                  aria-label="Aumentar cantidad"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Botón de Añadir a la Bolsa */}
          <button
            type="button"
            onClick={handleAdd}
            disabled={product.soldOut}
            className={`w-full py-3.5 px-5 rounded-full font-semibold text-xs uppercase tracking-wider transition-all shadow-md mt-2 ${
              product.soldOut
                ? 'bg-red-950/60 text-white/70 border border-red-500/30 cursor-not-allowed'
                : isInverted
                ? 'bg-[#081f1a] text-[#e6e1d5] hover:bg-[#0e3831] cursor-pointer hover:shadow-lg active:scale-[0.99]'
                : 'bg-[#e6e1d5] text-[#081f1a] hover:bg-white cursor-pointer hover:shadow-lg active:scale-[0.99]'
            }`}
          >
            {product.soldOut
              ? product.soldOutLabel || 'AGOTADO'
              : '+ Añadir a la bolsa'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ================= COMPONENTE DE SECCIÓN CON CARRUSEL DE 3 COLUMNAS =================
function CollectionCarouselSection({
  id,
  title,
  subtitle,
  items = [],
  currency,
  formatPrice,
  isInverted,
  onAddToCart,
  onOpenSizeGuide
}) {
  const safeItems = useMemo(
    () => (Array.isArray(items) ? items : []),
    [items]
  );
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const touchStartX = useRef(null);

  // Recalcular índice para evitar índices fuera de rango al podar productos
  useEffect(() => {
    if (index >= safeItems.length && safeItems.length > 0) {
      setIndex(0);
    }
  }, [safeItems.length, index]);

  const step = useCallback(
    (dir) => {
      setDirection(dir);
      const total = safeItems.length > 0 ? safeItems.length : 1;
      setIndex((prev) => (dir > 0 ? (prev + 1) % total : (prev - 1 + total) % total));
    },
    [safeItems.length]
  );

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) step(1);
    else if (diff < -40) step(-1);
    touchStartX.current = null;
  };

  const safeIndex = safeItems.length > 0 ? (index % safeItems.length) : 0;
  const visibleItems = useMemo(() => {
    if (safeItems.length === 1) {
      return [{ item: safeItems[0], originalIndex: 0 }];
    }
    return getCyclicItems(safeItems, safeIndex, 3);
  }, [safeItems, safeIndex]);

  return (
    <section
      id={id}
      className={`py-20 px-4 sm:px-6 md:px-12 lg:px-16 border-t transition-colors duration-500 ${
        isInverted ? 'border-[#081f1a]/12' : 'border-[#e6e1d5]/12'
      }`}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Encabezado limpio de colección sin etiquetas de IA */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 text-left">
            <h2
              className={`text-2xl sm:text-4xl font-extrabold tracking-tight uppercase ${
                isInverted ? 'text-[#081f1a]' : 'text-white'
              }`}
            >
              {title}
            </h2>
            <p className="text-xs sm:text-sm opacity-75 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Flechas de navegación del carrusel */}
          {safeItems.length > 1 && (
            <div className="flex items-center gap-3 self-end sm:self-auto">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={`Anterior en ${title}`}
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                  isInverted
                    ? 'bg-white/60 border-[#081f1a]/20 text-[#081f1a] hover:bg-[#081f1a] hover:text-[#e6e1d5]'
                    : 'bg-black/30 border-[#e6e1d5]/20 text-[#e6e1d5] hover:bg-[#e6e1d5] hover:text-[#081f1a]'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={`Siguiente en ${title}`}
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                  isInverted
                    ? 'bg-white/60 border-[#081f1a]/20 text-[#081f1a] hover:bg-[#081f1a] hover:text-[#e6e1d5]'
                    : 'bg-black/30 border-[#e6e1d5]/20 text-[#e6e1d5] hover:bg-[#e6e1d5] hover:text-[#081f1a]'
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Carrusel interactivo en bucle continuo (3 en desktop, 1 en mobile) */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative overflow-hidden py-2"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={carouselSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className={
                safeItems.length === 1
                  ? 'flex justify-center'
                  : 'grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8'
              }
            >
              {visibleItems.map(({ item: product }, colIdx) => (
                <div
                  key={`${product.id}-${colIdx}`}
                  className={`${colIdx > 0 ? 'hidden md:flex' : 'flex'} flex-col h-full ${
                    safeItems.length === 1 ? 'w-full max-w-sm' : ''
                  }`}
                >
                  <CarouselProductCard
                    product={product}
                    currency={currency}
                    formatPrice={formatPrice}
                    isInverted={isInverted}
                    onAddToCart={onAddToCart}
                    onOpenSizeGuide={onOpenSizeGuide}
                  />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// ================= COMPONENTE PRINCIPAL APP =================
function AppContent() {
  const [isInverted, setIsInverted] = useState(false);
  const [currency, setCurrency] = useState('NIO'); // 'NIO' | 'USD'

  // Slider de Mitos de la Noche (Hero)
  const [heroIndex, setHeroIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [heroSize, setHeroSize] = useState('M');
  const [heroColor, setHeroColor] = useState('negro');

  // Carrito lateral con persistencia en localStorage y blindaje anti-manipulación
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('mipeue_cart');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.map(resolveCanonicalItem).filter(Boolean);
        }
      }
    } catch {
      // Ignorar fallos de parsing en storage
    }
    return [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [customSizeNote, setCustomSizeNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Transferencia bancaria');

  // Sincronizar storage con estructura mínima verificable
  useEffect(() => {
    try {
      const minimalCart = cart.map((i) => ({
        productId: i.productId,
        colorId: i.colorId,
        size: i.size,
        qty: i.qty
      }));
      localStorage.setItem('mipeue_cart', JSON.stringify(minimalCart));
    } catch {
      // Manejar excepciones de almacenamiento
    }
  }, [cart]);

  // Modales
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  // Producto activo del Hero
  const currentHeroProduct = MITOS_ITEMS[heroIndex] || MITOS_ITEMS[0];

  // Variante de color activa para el Hero
  const currentHeroColorVariant = useMemo(() => {
    if (!currentHeroProduct?.colors || currentHeroProduct.colors.length === 0) return null;
    return (
      currentHeroProduct.colors.find((c) => c.id === heroColor) ||
      currentHeroProduct.colors[0]
    );
  }, [currentHeroProduct, heroColor]);

  const currentHeroImage = currentHeroColorVariant?.image || currentHeroProduct?.image;
  const currentHeroPrice = currentHeroColorVariant?.price || currentHeroProduct?.price || 480;

  // Fondo Dinámico Reactivo por prenda en el Showcase
  const activeHeroBg = useMemo(() => {
    if (isInverted) {
      return currentHeroProduct?.lightBg || '#e6e1d5';
    }
    return currentHeroProduct?.darkBg || '#081f1a';
  }, [isInverted, currentHeroProduct]);

  const adaptiveSurfaceStyle = useMemo(() => {
    return {
      backgroundColor: activeHeroBg,
      color: isInverted ? '#081f1a' : '#e6e1d5',
      transition:
        'background-color 0.7s cubic-bezier(0.4, 0, 0.2, 1), background 0.7s cubic-bezier(0.4, 0, 0.2, 1), color 0.5s ease'
    };
  }, [activeHeroBg, isInverted]);

  // Formato de precios dual
  const formatPrice = useCallback(
    (nioAmount, curr = currency) => {
      if (curr === 'USD') {
        const usd = (nioAmount / EXCHANGE_RATE).toFixed(2);
        return `$${usd} USD`;
      }
      return `C$ ${nioAmount}`;
    },
    [currency]
  );

  // Sincronizar color y talla al cambiar de slide en Hero
  const syncHeroDefaults = useCallback((prod) => {
    if (!prod) return;
    const defCol = prod.defaultColor || prod.colors?.[0]?.id || 'blanco';
    setHeroColor(defCol);
    if (!prod.sizes.includes(heroSize)) {
      setHeroSize(prod.sizes[0]);
    }
  }, [heroSize]);

  // Manejador del Slider Hero
  const handleHeroSlide = useCallback(
    (dir) => {
      setDirection(dir);
      setHeroIndex((prev) => {
        const total = MITOS_ITEMS.length;
        const nextIdx = dir > 0 ? (prev + 1) % total : (prev - 1 + total) % total;
        syncHeroDefaults(MITOS_ITEMS[nextIdx]);
        return nextIdx;
      });
    },
    [syncHeroDefaults]
  );

  // Controles de teclado
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isCartOpen || isSizeGuideOpen) return;
      if (e.key === 'ArrowRight') handleHeroSlide(1);
      else if (e.key === 'ArrowLeft') handleHeroSlide(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleHeroSlide, isCartOpen, isSizeGuideOpen]);

  // Soporte táctil swipe para el Hero
  const touchStartX = useRef(null);
  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback((e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) handleHeroSlide(1);
    else if (diff < -40) handleHeroSlide(-1);
    touchStartX.current = null;
  }, [handleHeroSlide]);

  // Scroll suave hacia sección
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Carrito helpers con reconciliación canónica estricta
  const addItemToCart = (rawItem) => {
    const verified = resolveCanonicalItem(rawItem);
    if (!verified) return;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === verified.key);
      if (existing) {
        return prev.map((i) =>
          i.key === verified.key
            ? { ...i, qty: Math.min(99, i.qty + verified.qty) }
            : i
        );
      }
      return [...prev, verified];
    });
    setIsCartOpen(true);
  };

  const handleAddHeroToCart = () => {
    if (currentHeroProduct.soldOut) return;
    const sizeToUse = currentHeroProduct.sizes.includes(heroSize)
      ? heroSize
      : currentHeroProduct.sizes[0];
    addItemToCart({
      productId: currentHeroProduct.id,
      colorId: currentHeroColorVariant?.id || 'default',
      size: sizeToUse,
      qty: 1
    });
  };

  const handleRemoveFromCart = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  // Carrito verificado contra catálogo inmutable
  const verifiedCart = useMemo(() => {
    return cart.map(resolveCanonicalItem).filter(Boolean);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return verifiedCart.reduce((acc, item) => acc + item.price * item.qty, 0);
  }, [verifiedCart]);

  const cartCount = useMemo(() => {
    return verifiedCart.reduce((acc, item) => acc + item.qty, 0);
  }, [verifiedCart]);

  // Generador de enlace de WhatsApp blindado contra manipulación de precios
  const getCheckoutWhatsAppUrl = () => {
    const safeItems = cart.map(resolveCanonicalItem).filter(Boolean);
    if (safeItems.length === 0) return '#';

    const safeTotal = safeItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const cleanAddress = sanitizeUserInput(deliveryAddress, 140);
    const cleanCustomSize = sanitizeUserInput(customSizeNote, 25);

    let msg = `Hola equipo MiPEUE, quiero realizar el siguiente pedido:\n\n`;
    msg += `*DETALLES DEL PEDIDO*\n`;
    msg += `--------------------------------------\n`;
    safeItems.forEach((item, idx) => {
      msg += `${idx + 1}. *${item.name}*\n`;
      msg += `   • Talla: ${item.size}\n`;
      msg += `   • Cantidad: ${item.qty}\n`;
      msg += `   • Subtotal: ${formatPrice(item.price * item.qty)}\n`;
    });
    msg += `--------------------------------------\n`;
    msg += `*TOTAL ESTIMADO:* ${formatPrice(safeTotal)}\n`;
    msg += `*MONEDA PREFERIDA:* ${currency === 'USD' ? 'Dólares (USD)' : 'Córdobas (C$)'}\n`;
    msg += `*MÉTODO DE PAGO:* ${paymentMethod}\n`;
    if (cleanAddress) {
      msg += `*DIRECCIÓN DE ENTREGA:* ${cleanAddress}\n`;
    }
    if (cleanCustomSize) {
      msg += `*MEDIDA PERSONALIZADA ("OTRA TALLA"):* ${cleanCustomSize}\n`;
    }
    msg += `--------------------------------------\n`;
    msg += `Quedo a la espera de su confirmación para coordinar el pago y la entrega. ¡Muchas gracias!`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div
      style={adaptiveSurfaceStyle}
      className="min-h-screen w-full overflow-x-hidden selection:bg-[#081f1a] selection:text-[#e6e1d5]"
    >
      {/* ================= HEADER PRINCIPAL FIJO ================= */}
      <header className="fixed top-0 left-0 right-0 z-30 px-4 sm:px-8 md:px-12 py-3.5 md:py-4 pointer-events-none w-full max-w-full">
        <div className="w-full flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          {/* Logo Oficial MiPEUE */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="pointer-events-auto flex items-center transition-transform hover:scale-105 group"
            aria-label="Ir al inicio"
          >
            <img
              src={isInverted ? '/assets/brand/mipeue-logo-negro.png' : '/assets/brand/mipeue-logo-crema.png'}
              alt="MiPEUE"
              className="h-8 md:h-9 w-auto object-contain transition-opacity group-hover:opacity-85"
            />
          </a>

          {/* Píldora de Navegación por Secciones [ MITOS DE LA NOCHE | RAÍCES | SAZÓN Y SON NICA | ESTAMPAS DEL PUEBLO | TOTE BAGS ] */}
          <nav
            className={`pointer-events-auto backdrop-blur-md rounded-full p-1 md:p-1.5 border flex items-center gap-1 order-3 w-full justify-start md:justify-center overflow-x-auto whitespace-nowrap no-scrollbar scroll-smooth md:order-none md:w-auto max-w-full transition-colors duration-300 ${
              isInverted
                ? 'bg-white/60 border-[#081f1a]/15'
                : 'bg-black/35 border-[#e6e1d5]/15'
            }`}
          >
            {NAV_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className={`px-3 py-2 md:px-4 md:py-2 rounded-full text-[10px] sm:text-xs font-semibold tracking-[0.11em] md:tracking-[0.13em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 min-h-[36px] flex items-center justify-center cursor-pointer ${
                  sec.id === 'hero'
                    ? isInverted
                      ? 'bg-[#081f1a] text-[#e6e1d5] shadow-xs'
                      : 'bg-[#e6e1d5] text-[#081f1a] shadow-xs'
                    : isInverted
                    ? 'text-[#081f1a]/75 hover:text-[#081f1a] hover:bg-[#081f1a]/5'
                    : 'text-[#e6e1d5]/75 hover:text-white hover:bg-white/5'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </nav>

          {/* Toggle Invertir Color + Selector de Moneda (C$ | USD) + Bolsa con contador */}
          <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
            {/* Botón Invertir Color / Contraste */}
            <button
              type="button"
              onClick={() => setIsInverted((prev) => !prev)}
              title="Alternar Modo de Contraste / Invertir Color"
              aria-label="Invertir Color"
              className={`backdrop-blur-md rounded-full px-3 py-2 border flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase transition-all cursor-pointer ${
                isInverted
                  ? 'bg-[#081f1a] text-[#e6e1d5] border-[#081f1a]'
                  : 'bg-white/10 text-[#e6e1d5] border-white/15 hover:bg-white/20'
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Invertir</span>
            </button>

            {/* Switch de Moneda */}
            <div
              className={`backdrop-blur-md rounded-full px-2.5 py-1.5 border flex items-center gap-1 text-[11px] font-bold tracking-wider transition-colors duration-300 ${
                isInverted
                  ? 'bg-white/60 border-[#081f1a]/15 text-[#081f1a]'
                  : 'bg-black/35 border-[#e6e1d5]/15 text-[#e6e1d5]'
              }`}
            >
              <button
                type="button"
                onClick={() => setCurrency('NIO')}
                className={`px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                  currency === 'NIO'
                    ? isInverted
                      ? 'bg-[#081f1a] text-[#e6e1d5]'
                      : 'bg-[#e6e1d5] text-[#081f1a]'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                C$
              </button>
              <span className="opacity-30">|</span>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                  currency === 'USD'
                    ? isInverted
                      ? 'bg-[#081f1a] text-[#e6e1d5]'
                      : 'bg-[#e6e1d5] text-[#081f1a]'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                USD
              </button>
            </div>

            {/* Botón de Bolsa */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className={`backdrop-blur-md rounded-full px-3.5 sm:px-4 py-2 border flex items-center gap-2 transition-all cursor-pointer shadow-md ${
                isInverted
                  ? 'bg-white/60 border-[#081f1a]/15 text-[#081f1a] hover:bg-white'
                  : 'bg-black/35 border-[#e6e1d5]/15 text-[#e6e1d5] hover:bg-black/60'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-bold tracking-wider">
                BOLSA ({cartCount})
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ================= HERO SHOWCASE: MITOS DE LA NOCHE (LAYOUT EDITORIAL EXPANDIDO) ================= */}
      <section
        id="hero"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="min-h-screen flex flex-col justify-between px-6 sm:px-10 md:px-14 lg:px-20 pt-24 pb-8 w-full relative"
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center flex-1 my-auto">
          {/* Columna Izquierda Anclada al extremo: Nombre de la prenda y detalles */}
          <div className="md:col-span-3 lg:col-span-3 flex flex-col justify-center space-y-4 order-2 md:order-1 z-10 text-left">
            {/* Controles de Navegación del Slider < > y Contador */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleHeroSlide(-1)}
                aria-label="Prenda anterior"
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                  isInverted
                    ? 'bg-white/60 border-[#081f1a]/20 text-[#081f1a] hover:bg-[#081f1a] hover:text-[#e6e1d5]'
                    : 'bg-black/30 border-[#e6e1d5]/20 text-[#e6e1d5] hover:bg-[#e6e1d5] hover:text-[#081f1a]'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleHeroSlide(1)}
                aria-label="Siguiente prenda"
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                  isInverted
                    ? 'bg-white/60 border-[#081f1a]/20 text-[#081f1a] hover:bg-[#081f1a] hover:text-[#e6e1d5]'
                    : 'bg-black/30 border-[#e6e1d5]/20 text-[#e6e1d5] hover:bg-[#e6e1d5] hover:text-[#081f1a]'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="text-[11px] tracking-widest uppercase opacity-60 ml-1">
                {heroIndex + 1} / {MITOS_ITEMS.length}
              </span>
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentHeroProduct.id}
                custom={direction}
                variants={heroItemVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="space-y-3 max-w-sm"
              >
                <h1
                  className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.05] uppercase ${
                    isInverted ? 'text-[#081f1a]' : 'text-white'
                  }`}
                >
                  {currentHeroProduct.name}
                </h1>

                <p className="text-xs sm:text-sm opacity-85 leading-relaxed line-clamp-3">
                  {currentHeroProduct.description}
                </p>

                <p className="text-[11px] uppercase tracking-wider opacity-65 font-medium">
                  {currentHeroProduct.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Botón "+ Añadir a la bolsa" */}
            <button
              type="button"
              onClick={handleAddHeroToCart}
              disabled={currentHeroProduct.soldOut}
              className={`w-full py-3.5 px-6 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-between transition-all duration-300 shadow-xl cursor-pointer ${
                currentHeroProduct.soldOut
                  ? 'bg-red-950/60 text-white/70 border border-red-500/30 cursor-not-allowed'
                  : isInverted
                  ? 'bg-[#081f1a] text-[#e6e1d5] hover:bg-[#0e3831]'
                  : 'bg-[#e6e1d5] text-[#081f1a] hover:bg-white'
              }`}
            >
              <span>
                {currentHeroProduct.soldOut
                  ? currentHeroProduct.soldOutLabel || 'AGOTADO'
                  : 'Añadir a la bolsa'}
              </span>
              {!currentHeroProduct.soldOut && (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Centro: Modelo o Prenda ocupando amplia presencia vertical con cross-fade real */}
          <div className="md:col-span-6 lg:col-span-6 flex flex-col items-center justify-center relative order-1 md:order-2">
            <div className="relative flex items-center justify-center w-full min-h-[55vh] sm:min-h-[70vh] md:min-h-[76vh]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={`${currentHeroProduct.id}-${currentHeroColorVariant?.id || 'default'}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: 'easeInOut' }}
                  className="relative flex items-center justify-center w-full"
                >
                  <img
                    src={currentHeroImage}
                    alt={`${currentHeroProduct.name} ${currentHeroColorVariant?.label || ''}`}
                    fetchPriority="high"
                    decoding="async"
                    className="h-[55vh] sm:h-[70vh] md:h-[78vh] max-h-[800px] w-auto object-contain drop-shadow-2xl pointer-events-none garment-stage-blend select-none"
                  />

                  {currentHeroProduct.soldOut && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="bg-red-700/80 backdrop-blur-[2px] text-white font-extrabold text-xs sm:text-base tracking-[0.26em] uppercase px-8 py-3.5 rounded-md shadow-2xl border border-white/30 text-center">
                        {currentHeroProduct.soldOutLabel || 'AGOTADO TEMPORALMENTE'}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Sombra difusa en la base */}
            <div
              className={`w-72 sm:w-96 h-7 rounded-full -mt-2 pointer-events-none ${
                isInverted
                  ? 'garment-floor-shadow-light'
                  : 'garment-floor-shadow-dark'
              }`}
            />
          </div>

          {/* Columna Derecha Anclada al extremo: Precio, Color y Tallas */}
          <div className="md:col-span-3 lg:col-span-3 flex flex-col items-start md:items-end justify-center space-y-6 order-3 z-10 text-left md:text-right">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${currentHeroProduct.id}-${currentHeroPrice}-${currency}`}
                custom={direction}
                variants={heroItemVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <div
                  className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${
                    isInverted ? 'text-[#081f1a]' : 'text-white'
                  }`}
                >
                  {formatPrice(currentHeroPrice)}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Swatches de Color Reactivos con Cross-fade */}
            {currentHeroProduct.colors && currentHeroProduct.colors.length > 1 && (
              <div className="flex flex-col items-start md:items-end space-y-2.5">
                <span className="text-xs opacity-80 tracking-wide font-medium">
                  Color ({currentHeroColorVariant?.label || 'Negro'} — {formatPrice(currentHeroPrice)}):
                </span>
                <div className="flex items-center gap-3">
                  {currentHeroProduct.colors.map((color) => {
                    const activeSwatch = (currentHeroColorVariant?.id || 'negro') === color.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setHeroColor(color.id)}
                        title={`${color.label} — ${formatPrice(color.price)}`}
                        aria-label={`${color.label} ${formatPrice(color.price)}`}
                        className={`w-9 h-9 sm:w-10 sm:h-10 min-w-[36px] min-h-[36px] rounded-full ${color.bgClass} border border-black/25 transition-transform cursor-pointer flex items-center justify-center shrink-0 ${
                          activeSwatch
                            ? isInverted
                              ? 'ring-2 ring-[#081f1a] ring-offset-2 ring-offset-[#e6e1d5] scale-110'
                              : 'ring-2 ring-white/80 ring-offset-2 ring-offset-black/50 scale-110'
                            : 'opacity-70 hover:opacity-100 hover:scale-105'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Selector de Tallas */}
            <div className="flex flex-col items-start md:items-end space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs opacity-80 tracking-wide font-medium">
                  Elige tu talla:
                </span>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="text-[11px] underline opacity-65 hover:opacity-100 flex items-center gap-1 cursor-pointer transition-opacity"
                >
                  <Ruler className="w-3 h-3" />
                  <span>Guía de medidas</span>
                </button>
              </div>
              <div className="flex items-center gap-2.5 flex-wrap md:justify-end">
                {currentHeroProduct.sizes.map((size) => {
                  const isSelected = heroSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setHeroSize(size)}
                      className={`${
                        size === 'Unitalla' || size === 'Otra talla' ? 'px-3.5 h-11' : 'w-11 h-11'
                      } rounded-full text-xs font-semibold transition-all flex items-center justify-center cursor-pointer shrink-0 min-w-[36px] min-h-[36px] ${
                        isSelected
                          ? isInverted
                            ? 'bg-[#081f1a] text-[#e6e1d5] shadow-md scale-105'
                            : 'bg-[#e6e1d5] text-[#081f1a] shadow-md scale-105'
                          : isInverted
                          ? 'bg-white/60 text-[#081f1a]/80 border border-[#081f1a]/15 hover:border-[#081f1a]/50'
                          : 'bg-black/30 text-[#e6e1d5]/80 border border-[#e6e1d5]/15 hover:border-[#e6e1d5]/50'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Pie del Hero */}
        <div className="flex items-center justify-center pt-2 z-10">
          <p className="text-xs sm:text-sm opacity-70 font-medium leading-snug text-center">
            Tradición y arte popular nicaragüense,{' '}
            <span className="font-bold underline underline-offset-4 opacity-100">
              llevado a la moda urbana
            </span>
          </p>
        </div>
      </section>

      {/* ================= SECCIÓN NUEVA: JINGLE BELLS (CARRUSEL EN BUCLE 3 COLUMNAS) ================= */}
      <CollectionCarouselSection
        id="jingle-bells"
        title="COLECCIÓN JINGLE BELLS"
        subtitle="Edición especial de temporada: suéteres off-the-shoulder, hoodies de autor y estampas navideñas sobre textil prémium nicaragüense."
        items={JINGLE_BELLS_ITEMS}
        currency={currency}
        formatPrice={formatPrice}
        isInverted={isInverted}
        onAddToCart={addItemToCart}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* ================= SECCIÓN 1: RAÍCES (CARRUSEL EN BUCLE 3 COLUMNAS) ================= */}
      <CollectionCarouselSection
        id="raices"
        title="RAÍCES"
        subtitle="Herencia botánica, aves insignes y las primeras letras teatrales de América sobre algodón peinado nicaragüense."
        items={RAICES_ITEMS}
        currency={currency}
        formatPrice={formatPrice}
        isInverted={isInverted}
        onAddToCart={addItemToCart}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* ================= SECCIÓN 2: SAZÓN Y SON NICA (CARRUSEL EN BUCLE 3 COLUMNAS) ================= */}
      <CollectionCarouselSection
        id="sazon"
        title="SAZÓN Y SON NICA"
        subtitle="La memoria gastronómica de los domingos pinoleros: el caldero colonial de miel, la masa criolla de maíz en hoja de plátano y el caldo dorado de queso."
        items={SAZON_ITEMS}
        currency={currency}
        formatPrice={formatPrice}
        isInverted={isInverted}
        onAddToCart={addItemToCart}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* ================= SECCIÓN 3: ESTAMPAS DEL PUEBLO (CARRUSEL EN BUCLE 3 COLUMNAS) ================= */}
      <CollectionCarouselSection
        id="estampas"
        title="ESTAMPAS DEL PUEBLO"
        subtitle="El Sol de Sutiaba y la alegría picaresca de las fiestas patronales de León sobre algodón peinado nicaragüense."
        items={ESTAMPAS_ITEMS}
        currency={currency}
        formatPrice={formatPrice}
        isInverted={isInverted}
        onAddToCart={addItemToCart}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* ================= SECCIÓN 4: TOTE BAGS (CARRUSEL EN BUCLE CON FOTOS DE LONA CRUDA DTF) ================= */}
      <CollectionCarouselSection
        id="totebags"
        title="TOTE BAGS"
        subtitle="Bolsos utilitarios confeccionados en lona 100% algodón crudo de 12oz de alto gramaje con estampado DTF de alta definición y asas reforzadas."
        items={TOTE_ITEMS}
        currency={currency}
        formatPrice={formatPrice}
        isInverted={isInverted}
        onAddToCart={addItemToCart}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* ================= SECCIÓN 5: STICKERS ================= */}
      <CollectionCarouselSection
        id="stickers"
        title="STICKERS"
        subtitle="Set exclusivo de 5 stickers troquelados en vinil mate de alta resistencia al agua y rayos solares con ilustraciones de identidad popular pinolera."
        items={STICKERS_ITEMS}
        currency={currency}
        formatPrice={formatPrice}
        isInverted={isInverted}
        onAddToCart={addItemToCart}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* ================= SECCIÓN 6: NUESTRA HISTORIA / MANIFIESTO (#historia) ================= */}
      <section
        id="historia"
        className={`py-16 sm:py-24 px-6 md:px-14 lg:px-20 border-t transition-colors duration-500 ${
          isInverted ? 'border-[#081f1a]/12' : 'border-[#e6e1d5]/12'
        }`}
      >
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] opacity-60">
              Sobre Nosotros
            </span>
            <h2
              className={`text-3xl sm:text-5xl font-bold tracking-tight uppercase leading-[1.08] ${
                isInverted ? 'text-[#081f1a]' : 'text-white'
              }`}
            >
              Nuestra Historia & El Arte de MiPEUE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm leading-relaxed opacity-85">
            <p>
              MiPEUE nace de la visión de la ilustradora y creadora nicaragüense <strong className="opacity-100 font-semibold">Meysi</strong> por transformar los relatos orales, la gastronomía callejera y los personajes de nuestra memoria colectiva en piezas contemporáneas de moda urbana con identidad propia.
            </p>
            <p>
              Lejos de los suvenires convencionales, cada una de nuestras piezas es un trabajo de grabado e ilustración original de autor. Seleccionamos algodón peinado de alto gramaje para confeccionar prendas frescas, duraderas y respetuosas de la riqueza cultural de Nicaragua.
            </p>
          </div>

          <div className="pt-4 border-t border-current/10 flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-wider opacity-65">
            <span>• Ilustración Original de Autor</span>
            <span>• 100% Algodón Peinado Local</span>
            <span>• Hecho en Nicaragua</span>
          </div>
        </div>
      </section>

      {/* ================= SECCIÓN 6: POLÍTICAS & FAQ (#politicas) ================= */}
      <section
        id="politicas"
        className={`py-14 sm:py-20 px-6 md:px-14 lg:px-20 border-t transition-colors duration-500 ${
          isInverted ? 'border-[#081f1a]/12' : 'border-[#e6e1d5]/12'
        }`}
      >
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <h2
              className={`text-2xl sm:text-4xl font-bold tracking-tight uppercase ${
                isInverted ? 'text-[#081f1a]' : 'text-white'
              }`}
            >
              Políticas y Preguntas Frecuentes
            </h2>
            <p className="text-xs sm:text-sm opacity-75 max-w-xl mx-auto">
              Información sobre entregas, tiempos de despacho, retiros y garantía de cambio de MiPEUE.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-colors ${
                    isInverted
                      ? 'bg-white/60 border-[#081f1a]/15'
                      : 'bg-black/30 border-[#e6e1d5]/15'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base">
                      {faq.q}
                    </span>
                    <span className="text-lg opacity-60 shrink-0">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm opacity-80 leading-relaxed border-t border-current/10">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-center pt-4">
            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(true)}
              className={`px-6 py-3 rounded-full border text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                isInverted
                  ? 'border-[#081f1a]/30 hover:bg-[#081f1a] hover:text-[#e6e1d5]'
                  : 'border-[#e6e1d5]/30 hover:bg-[#e6e1d5] hover:text-[#081f1a]'
              }`}
            >
              <Ruler className="w-4 h-4" />
              <span>Ver Guía de Medidas Completa</span>
            </button>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer
        className={`py-10 sm:py-12 px-6 md:px-14 lg:px-20 border-t transition-colors duration-500 text-xs ${
          isInverted
            ? 'border-[#081f1a]/15 text-[#081f1a]'
            : 'border-[#e6e1d5]/15 text-[#e6e1d5]'
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start space-y-2 text-center md:text-left">
            {/* Logo Oficial MiPEUE en el Footer */}
            <img
              src={isInverted ? '/assets/brand/mipeue-logo-negro.png' : '/assets/brand/mipeue-logo-crema.png'}
              alt="MiPEUE"
              className="h-7 w-auto object-contain opacity-90"
            />
            <span className="opacity-70 text-[11px]">
              Cultura, arte e identidad nicaragüense que se lleva puesta.
            </span>
            <span className="opacity-50 text-[10px]">
              Retiro Pick Up: El Cortijo de la Sierra km 13 Carretera a Masaya, Managua.
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com/mipeue"
              target="_blank"
              rel="noreferrer"
              className="opacity-75 hover:opacity-100 transition-opacity font-semibold tracking-wider uppercase text-[11px]"
            >
              Instagram
            </a>
            <a
              href="https://tiktok.com/@mipeue"
              target="_blank"
              rel="noreferrer"
              className="opacity-75 hover:opacity-100 transition-opacity font-semibold tracking-wider uppercase text-[11px]"
            >
              TikTok
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="opacity-75 hover:opacity-100 transition-opacity font-semibold tracking-wider uppercase text-[11px]"
            >
              WhatsApp
            </a>
          </div>

          <div className="flex flex-col items-center md:items-end space-y-1 text-center md:text-right">
            <span className="opacity-60 text-[11px]">
              © {new Date().getFullYear()} MiPEUE. Todos los derechos reservados.
            </span>
            <span className="opacity-40 text-[10px]">
              Desarrollado por Cristian Wildcane
            </span>
          </div>
        </div>
      </footer>

      {/* ================= MODAL GUÍA DE MEDIDAS (LAZY LOADED) ================= */}
      <Suspense fallback={null}>
        <SizeGuideModal
          isOpen={isSizeGuideOpen}
          onClose={() => setIsSizeGuideOpen(false)}
          isInverted={isInverted}
        />
      </Suspense>

      {/* ================= CARRITO LATERAL (DRAWER COLOR CREMA) ================= */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full sm:max-w-md max-w-full border-l p-4 sm:p-6 flex flex-col justify-between shadow-2xl transition-colors duration-300 bg-[#e6e1d5] text-[#081f1a] border-[#081f1a]/15 overflow-hidden"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#081f1a]/15">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5" />
                  <h2 className="text-base font-bold tracking-wide uppercase">
                    Bolsa de Pedido ({cartCount})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="w-8 h-8 rounded-full border border-[#081f1a]/15 bg-white/70 text-[#081f1a] flex items-center justify-center cursor-pointer hover:bg-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-4 space-y-3">
                {verifiedCart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-55 text-sm">
                    Tu bolsa está vacía.
                  </div>
                ) : (
                  verifiedCart.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl border bg-white/70 border-[#081f1a]/10"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className="w-12 h-12 object-contain rounded-lg shrink-0 border border-[#081f1a]/10 bg-black/5"
                        />
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs opacity-70">
                            Talla: {item.size} • Cant: {item.qty}
                          </p>
                          <p className="text-xs font-semibold mt-0.5">
                            {formatPrice(item.price * item.qty)}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFromCart(item.key)}
                        className="p-2 opacity-50 hover:opacity-100 hover:text-red-500 transition-colors cursor-pointer"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="pt-4 border-t border-[#081f1a]/15 space-y-3.5">
                {/* Formulario de Checkout */}
                <div className="space-y-2.5">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                      Dirección o departamento de entrega (máx 140 caracteres)
                    </label>
                    <input
                      type="text"
                      maxLength={140}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Ej. Managua, Los Robles / Matagalpa centro"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#081f1a]/20 bg-white/80 focus:outline-none focus:border-[#081f1a] text-[#081f1a] placeholder:text-[#081f1a]/40"
                    />
                  </div>

                  {verifiedCart.some((i) => i.size === 'Otra talla') && (
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                        Especificar medida para &ldquo;Otra talla&rdquo; (máx 25 caracteres)
                      </label>
                      <input
                        type="text"
                        maxLength={25}
                        value={customSizeNote}
                        onChange={(e) => setCustomSizeNote(e.target.value)}
                        placeholder="Ej. XS / 2XL / 54 cm pecho"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#081f1a]/20 bg-white/80 focus:outline-none focus:border-[#081f1a] text-[#081f1a] placeholder:text-[#081f1a]/40"
                      />
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                      Método de pago previsto
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Transferencia bancaria', 'Efectivo contra entrega'].map(
                        (method) => {
                          const isSelected = paymentMethod === method;
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setPaymentMethod(method)}
                              className={`px-2 py-2 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer text-center leading-tight ${
                                isSelected
                                  ? 'bg-[#081f1a] text-[#e6e1d5] border-[#081f1a] shadow-xs'
                                  : 'bg-white/60 text-[#081f1a]/75 border-[#081f1a]/15 hover:border-[#081f1a]/40'
                              }`}
                            >
                              {method}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  <p className="text-[10px] opacity-65 leading-tight italic">
                    * Tarifa no incluye costo de envío (se cotiza según destino por CargoTrans o motorizado en Managua).
                  </p>
                </div>

                <div className="space-y-1.5 text-sm pt-1">
                  <div className="flex justify-between opacity-70">
                    <span>Subtotal</span>
                    <span className="shrink-0 font-medium">{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold pt-1">
                    <span>Total</span>
                    <span className="shrink-0 font-bold">{formatPrice(cartTotal)}</span>
                  </div>
                </div>

                <a
                  href={getCheckoutWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 px-6 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-lg bg-[#081f1a] text-[#e6e1d5] hover:bg-[#0e3831] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Finalizar Pedido por WhatsApp</span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
