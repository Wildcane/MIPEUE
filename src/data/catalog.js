// Catálogo oficial MiPEUE — Fuente única de verdad (inmutable con deepFreeze).
// Precios base en Córdobas (NIO) con conversión oficial 1 USD = 36.6243 C$.
// IMPORTANTE: Los precios, nombres, descripciones y rutas de imágenes son inmutables.
// La sincronización automática desde Google Sheets SOLO puede actualizar el bloque INVENTORY_STATE
// (disponibilidad por colección, disponibilidad por prenda/variante y tallas activas).

import { deepFreeze } from '../utils/security.js';
export { deepFreeze };

export const IN_STOCK = 'En stock';
export const OUT_OF_STOCK = 'Agotado';
export const TEMP_UNAVAILABLE = 'No disponible temporalmente';

export const COLOR_SWATCHES = {
  Blanco: '#FFFFFF',
  Negro: '#111111',
  Crema: '#E9DFCF',
  Verde: '#13423A',
  Rojo: '#A31D24',
  Azul: '#1F2A44',
  'Tiras rojas': '#C8382B',
};

export const STANDARD_SIZES = ['S', 'M', 'L', 'XL', 'Otra talla'];
export const SWEATER_SIZES = ['S', 'M', 'L', 'Otra talla'];
export const HOODIE_NEGRO_SIZES = ['M', 'Otra talla'];
export const HOODIE_VERDE_SIZES = ['S', 'M', 'Otra talla'];
export const SLIM_FIT_SIZES = ['M', 'L', 'Otra talla'];
export const STICKER_SIZES = ['Paquete estándar'];
export const TOP_SIZES = ['Unitalla'];
export const TOTE_SIZES = ['Unitalla (32×35 cm)'];

// ================= DEFINICIÓN BASE DE COLECCIONES (INMUTABLE) =================
const BASE_COLLECTIONS = [
  {
    id: 'mitos',
    navId: 'hero',
    label: 'MITOS DE LA NOCHE',
    name: 'Mitos de la Noche',
    title: 'MITOS DE LA NOCHE',
    subtitle: 'Leyendas nocturnas de caminos coloniales y siluetas urbanas contemporáneas.',
    isHero: true,
  },
  {
    id: 'jingle-bells',
    navId: 'jingle-bells',
    label: 'JINGLE BELLS',
    name: 'Colección Jingle Bells',
    title: 'COLECCIÓN JINGLE BELLS',
    subtitle:
      'Edición especial de temporada: suéteres off-the-shoulder, hoodies de autor y estampas navideñas sobre textil prémium nicaragüense.',
    isLatest: true,
  },
  {
    id: 'raices',
    navId: 'raices',
    label: 'RAÍCES',
    name: 'Raíces',
    title: 'RAÍCES',
    subtitle:
      'Herencia botánica, aves insignes y las primeras letras teatrales de América sobre algodón peinado nicaragüense.',
  },
  {
    id: 'sazon',
    navId: 'sazon',
    label: 'SAZÓN Y SON NICA',
    name: 'Sazón y Son Nica',
    title: 'SAZÓN Y SON NICA',
    subtitle:
      'La memoria gastronómica de los domingos pinoleros: el caldero colonial de miel, la masa criolla de maíz en hoja de plátano y el caldo dorado de queso.',
  },
  {
    id: 'estampas',
    navId: 'estampas',
    label: 'ESTAMPAS DEL PUEBLO',
    name: 'Estampas del Pueblo',
    title: 'ESTAMPAS DEL PUEBLO',
    subtitle:
      'El Sol de Sutiaba y la alegría picaresca de las fiestas patronales de León sobre algodón peinado nicaragüense.',
  },
  {
    id: 'totebags',
    navId: 'totebags',
    label: 'TOTE BAGS',
    name: 'Tote Bags',
    title: 'TOTE BAGS',
    subtitle:
      'Bolsos utilitarios confeccionados en lona 100% algodón crudo de 12oz de alto gramaje con estampado DTF de alta definición y asas reforzadas.',
  },
  {
    id: 'stickers',
    navId: 'stickers',
    label: 'STICKERS',
    name: 'Stickers',
    title: 'STICKERS',
    subtitle:
      'Set exclusivo de 5 stickers troquelados en vinil mate de alta resistencia al agua y rayos solares con ilustraciones de identidad popular pinolera.',
  },
];

// ================= DEFINICIÓN BASE DE PRODUCTOS Y PRECIOS (INMUTABLE) =================
const BASE_CATALOG_PRODUCTS = [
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
      {
        id: 'rojo',
        label: 'Rojo Festivo',
        bgClass: 'bg-[#A31D24]',
        price: 680,
        sizes: ['S', 'M', 'L', 'Otra talla'],
        image: '/assets/catalog/sueter-sacuanjoche/rojo-1.webp',
      },
    ],
    defaultColor: 'rojo',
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
      {
        id: 'negro',
        label: 'Negro (Talla M)',
        bgClass: 'bg-[#121212]',
        price: 780,
        sizes: ['M', 'Otra talla'],
        image: '/assets/catalog/hoodie-bacanal/negro-1.webp',
      },
      {
        id: 'verde',
        label: 'Verde (Tallas S, M)',
        bgClass: 'bg-[#1b4332]',
        price: 780,
        sizes: ['S', 'M', 'Otra talla'],
        image: '/assets/catalog/hoodie-bacanal/verde-1.webp',
      },
    ],
    defaultColor: 'negro',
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
      {
        id: 'blanco',
        label: 'Blanco',
        bgClass: 'bg-white',
        price: 490,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/estampas-navidenas/blanco-1.webp',
      },
    ],
    defaultColor: 'blanco',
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
      {
        id: 'blanco',
        label: 'Blanco',
        bgClass: 'bg-white',
        price: 450,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/guardabarranco-nicaragua/blanco-1.webp',
      },
    ],
    defaultColor: 'blanco',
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
      {
        id: 'blanco',
        label: 'Blanco',
        bgClass: 'bg-white',
        price: 560,
        sizes: ['M', 'L', 'Otra talla'],
        image: '/assets/catalog/slim-fit-nicaragua/blanco-1.webp',
      },
    ],
    defaultColor: 'blanco',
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
      {
        id: 'negro',
        label: 'Negro Profundo',
        bgClass: 'bg-[#121212]',
        price: 490,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/products/cegua-cutout-1.webp',
      },
    ],
    defaultColor: 'negro',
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
      {
        id: 'negro',
        label: 'Negro Profundo',
        bgClass: 'bg-[#121212]',
        price: 490,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/products/cegua-cutout-2.webp',
      },
    ],
    defaultColor: 'negro',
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
      {
        id: 'verde',
        label: 'Blanco / Mangas Verdes',
        bgClass: 'bg-[#1b4332]',
        price: 360,
        sizes: ['Unitalla'],
        image: '/assets/products/deacachimba-cutout.webp',
      },
    ],
    defaultColor: 'verde',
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
      {
        id: 'verde',
        label: 'Blanco / Mangas Verdes',
        bgClass: 'bg-[#1b4332]',
        price: 360,
        sizes: ['Unitalla'],
        image: '/assets/products/nicaragua-cutout.webp',
      },
    ],
    defaultColor: 'verde',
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
      {
        id: 'crema',
        label: 'Crema',
        bgClass: 'bg-[#e6e1d5]',
        price: 490,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/guardabarranco/crema-1.webp',
      },
      {
        id: 'negro',
        label: 'Negro',
        bgClass: 'bg-[#18181b]',
        price: 480,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/guardabarranco/negro-1.webp',
      },
    ],
    defaultColor: 'crema',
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
      {
        id: 'crema',
        label: 'Crema',
        bgClass: 'bg-[#e6e1d5]',
        price: 490,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/gueguense-macho-raton/crema-1.webp',
      },
      {
        id: 'negro',
        label: 'Negro',
        bgClass: 'bg-[#18181b]',
        price: 480,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/gueguense-macho-raton/negro-1.webp',
      },
    ],
    defaultColor: 'crema',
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
      {
        id: 'crema',
        label: 'Crema',
        bgClass: 'bg-[#e6e1d5]',
        price: 490,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/fauna-local/crema-1.webp',
      },
      {
        id: 'blanco',
        label: 'Blanco',
        bgClass: 'bg-white',
        price: 480,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/fauna-local/blanco-1.webp',
      },
      {
        id: 'negro',
        label: 'Negro',
        bgClass: 'bg-[#111111]',
        price: 480,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/fauna-local/negro-1.webp',
      },
    ],
    defaultColor: 'crema',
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
      {
        id: 'crema',
        label: 'Crema',
        bgClass: 'bg-[#e6e1d5]',
        price: 490,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/nicaragua/crema-1.webp',
      },
      {
        id: 'blanco',
        label: 'Blanco',
        bgClass: 'bg-white',
        price: 480,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/nicaragua/blanco-1.webp',
      },
      {
        id: 'negro',
        label: 'Negro',
        bgClass: 'bg-[#111111]',
        price: 480,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/nicaragua/negro-1.webp',
      },
    ],
    defaultColor: 'crema',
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
      {
        id: 'crema',
        label: 'Crema',
        bgClass: 'bg-[#e6e1d5]',
        price: 490,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/products/sopa-photo.webp',
      },
      {
        id: 'blanco',
        label: 'Blanco',
        bgClass: 'bg-white',
        price: 480,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/products/page2-cutout-2.webp',
      },
    ],
    defaultColor: 'crema',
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
      {
        id: 'blanco',
        label: 'Blanco',
        bgClass: 'bg-white',
        price: 480,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/products/nacatamal-photo.webp',
      },
    ],
    defaultColor: 'blanco',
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
      {
        id: 'blanco',
        label: 'Blanco',
        bgClass: 'bg-white',
        price: 480,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/bunuelos/blanco-1.webp',
      },
      {
        id: 'negro',
        label: 'Negro',
        bgClass: 'bg-[#111111]',
        price: 480,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/bunuelos/negro-1.webp',
      },
    ],
    defaultColor: 'blanco',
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
      {
        id: 'crema',
        label: 'Crema',
        bgClass: 'bg-[#e6e1d5]',
        price: 490,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/leon-y-sol-de-sutiaba/crema-1.webp',
      },
      {
        id: 'negro',
        label: 'Negro',
        bgClass: 'bg-[#111111]',
        price: 480,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/leon-y-sol-de-sutiaba/negro-1.webp',
      },
    ],
    defaultColor: 'crema',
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
      {
        id: 'crema',
        label: 'Crema',
        bgClass: 'bg-[#e6e1d5]',
        price: 490,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/gigantona-y-enano-cabezon/crema-1.webp',
      },
      {
        id: 'negro',
        label: 'Negro',
        bgClass: 'bg-[#111111]',
        price: 480,
        sizes: ['S', 'M', 'L', 'XL', 'Otra talla'],
        image: '/assets/catalog/gigantona-y-enano-cabezon/negro-1.webp',
      },
    ],
    defaultColor: 'crema',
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
      {
        id: 'tiras-rojas',
        label: 'Tiras Rojas / Lona Cruda',
        bgClass: 'bg-[#C8382B]',
        price: 430,
        sizes: ['Unitalla (32×35 cm)'],
        image: '/assets/products/tote-bunuelos.webp',
      },
    ],
    defaultColor: 'tiras-rojas',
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
      {
        id: 'crema',
        label: 'Tiras Crema / Lona Cruda',
        bgClass: 'bg-[#e6e1d5]',
        price: 430,
        sizes: ['Unitalla (32×35 cm)'],
        image: '/assets/products/tote-fauna.webp',
      },
    ],
    defaultColor: 'crema',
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
      {
        id: 'crema',
        label: 'Tiras Crema / Lona Cruda',
        bgClass: 'bg-[#e6e1d5]',
        price: 430,
        sizes: ['Unitalla (32×35 cm)'],
        image: '/assets/products/tote-nicaragua.webp',
      },
    ],
    defaultColor: 'crema',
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
      {
        id: 'verde',
        label: 'Pack Completo',
        bgClass: 'bg-[#13423A]',
        price: 110,
        sizes: ['Paquete estándar'],
        image: '/assets/catalog/stickers/pack-stickers-1.webp',
      },
      {
        id: 'detalle-1',
        label: 'Muestrario 1',
        bgClass: 'bg-[#B91C1C]',
        price: 110,
        sizes: ['Paquete estándar'],
        image: '/assets/catalog/stickers/pack-stickers-2.webp',
      },
      {
        id: 'detalle-2',
        label: 'Muestrario 2',
        bgClass: 'bg-[#E9DFCF]',
        price: 110,
        sizes: ['Paquete estándar'],
        image: '/assets/catalog/stickers/pack-stickers-3.webp',
      },
      {
        id: 'detalle-3',
        label: 'Muestrario 3',
        bgClass: 'bg-[#111111]',
        price: 110,
        sizes: ['Paquete estándar'],
        image: '/assets/catalog/stickers/pack-stickers-4.webp',
      },
      {
        id: 'detalle-4',
        label: 'Muestrario 4',
        bgClass: 'bg-[#1F2A44]',
        price: 110,
        sizes: ['Paquete estándar'],
        image: '/assets/catalog/stickers/pack-stickers-5.webp',
      },
    ],
    defaultColor: 'verde',
  },
];

// ================= ESTADO SINCRONIZADO DE INVENTARIO (EDITADO POR scripts/sync-inventory.mjs) =================
// @inventory-sync:start
const INVENTORY_STATE = {
  "collections": {
    "mitos": true,
    "jingle-bells": true,
    "raices": true,
    "sazon": true,
    "estampas": true,
    "totebags": true,
    "stickers": true
  },
  "items": {
    "sueter-sacuanjoche::rojo": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "Otra talla"
      ]
    },
    "hoodie-bacanal::negro": {
      "active": true,
      "sizes": [
        "M",
        "Otra talla"
      ]
    },
    "hoodie-bacanal::verde": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "Otra talla"
      ]
    },
    "estampas-navidenas::blanco": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "guardabarranco-nicaragua::blanco": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "slim-fit-nicaragua::blanco": {
      "active": true,
      "sizes": [
        "M",
        "L",
        "Otra talla"
      ]
    },
    "cegua-frente::negro": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "cegua-variante::negro": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "deacachimba::verde": {
      "active": true,
      "sizes": [
        "Unitalla"
      ]
    },
    "top-nicaragua::verde": {
      "active": true,
      "sizes": [
        "Unitalla"
      ]
    },
    "guardabarranco::crema": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "guardabarranco::negro": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "gueguense::crema": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "gueguense::negro": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "fauna-local::crema": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "fauna-local::blanco": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "fauna-local::negro": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "nicaragua-shirt::crema": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "nicaragua-shirt::blanco": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "nicaragua-shirt::negro": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "sopa-queso::crema": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "sopa-queso::blanco": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "nacatamal::blanco": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "bunuelos-shirt::blanco": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "bunuelos-shirt::negro": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "leon-sutiaba::crema": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "leon-sutiaba::negro": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "gigantona::crema": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "gigantona::negro": {
      "active": true,
      "sizes": [
        "S",
        "M",
        "L",
        "XL",
        "Otra talla"
      ]
    },
    "tote-bunuelos-bag::tiras-rojas": {
      "active": true,
      "sizes": [
        "Unitalla (32×35 cm)"
      ]
    },
    "tote-fauna-local::crema": {
      "active": true,
      "sizes": [
        "Unitalla (32×35 cm)"
      ]
    },
    "tote-nicaragua-bag::crema": {
      "active": true,
      "sizes": [
        "Unitalla (32×35 cm)"
      ]
    },
    "paquete-5-stickers::verde": {
      "active": true,
      "sizes": [
        "Paquete estándar"
      ]
    },
    "paquete-5-stickers::detalle-1": {
      "active": true,
      "sizes": [
        "Paquete estándar"
      ]
    },
    "paquete-5-stickers::detalle-2": {
      "active": true,
      "sizes": [
        "Paquete estándar"
      ]
    },
    "paquete-5-stickers::detalle-3": {
      "active": true,
      "sizes": [
        "Paquete estándar"
      ]
    },
    "paquete-5-stickers::detalle-4": {
      "active": true,
      "sizes": [
        "Paquete estándar"
      ]
    }
  }
};
// @inventory-sync:end

// ================= COMPILACIÓN DE CATÁLOGO ACTIVO (CONGELADO) =================
const isCollectionEnabled = (collectionId) =>
  INVENTORY_STATE?.collections?.[collectionId] !== false;

const buildActiveProducts = () => {
  const result = [];

  for (const baseProd of BASE_CATALOG_PRODUCTS) {
    if (!isCollectionEnabled(baseProd.collection)) continue;

    const activeColors = (baseProd.colors || [])
      .map((color) => {
        const key = `${baseProd.id}::${color.id}`;
        const override = INVENTORY_STATE?.items?.[key];
        if (override && override.active === false) {
          return null;
        }
        const resolvedSizes =
          Array.isArray(override?.sizes) && override.sizes.length > 0
            ? override.sizes
            : Array.isArray(color.sizes) && color.sizes.length > 0
            ? color.sizes
            : baseProd.sizes;
        return {
          ...color,
          sizes: resolvedSizes,
        };
      })
      .filter(Boolean);

    if (activeColors.length === 0) continue;

    const hasOriginalDefault = activeColors.some((c) => c.id === baseProd.defaultColor);
    const resolvedDefaultColor = hasOriginalDefault ? baseProd.defaultColor : activeColors[0].id;
    const defaultVariant =
      activeColors.find((c) => c.id === resolvedDefaultColor) || activeColors[0];

    // Unificar tallas activas disponibles para el producto
    const resolvedProductSizes =
      Array.isArray(defaultVariant?.sizes) && defaultVariant.sizes.length > 0
        ? defaultVariant.sizes
        : baseProd.sizes;

    result.push({
      ...baseProd,
      sizes: resolvedProductSizes,
      image: defaultVariant?.image || baseProd.image,
      price: defaultVariant?.price ?? baseProd.price,
      colors: activeColors,
      defaultColor: resolvedDefaultColor,
    });
  }

  return result;
};

export const ALL_CATALOG_PRODUCTS = buildActiveProducts();
export const PRODUCTS = ALL_CATALOG_PRODUCTS;

export const COLLECTIONS = BASE_COLLECTIONS.map((col) => {
  const hasProducts = ALL_CATALOG_PRODUCTS.some((p) => p.collection === col.id);
  return {
    ...col,
    active: isCollectionEnabled(col.id) && hasProducts,
  };
});

export const ACTIVE_COLLECTIONS = COLLECTIONS.filter((col) => col.active);

export const NAV_SECTIONS = ACTIVE_COLLECTIONS.map((col) => ({
  id: col.navId,
  collectionId: col.id,
  label: col.label,
}));

// Exportaciones de referencia base (solo lectura) para scripts de generación y sincronización
export const BASE_COLLECTIONS_REF = BASE_COLLECTIONS;
export const BASE_PRODUCTS_REF = BASE_CATALOG_PRODUCTS;

// Congelamiento profundo inmutable de todas las estructuras oficiales
deepFreeze(INVENTORY_STATE);
deepFreeze(BASE_COLLECTIONS);
deepFreeze(BASE_CATALOG_PRODUCTS);
deepFreeze(COLLECTIONS);
deepFreeze(ACTIVE_COLLECTIONS);
deepFreeze(NAV_SECTIONS);
deepFreeze(COLOR_SWATCHES);
deepFreeze(STANDARD_SIZES);
deepFreeze(SWEATER_SIZES);
deepFreeze(HOODIE_NEGRO_SIZES);
deepFreeze(HOODIE_VERDE_SIZES);
deepFreeze(SLIM_FIT_SIZES);
deepFreeze(STICKER_SIZES);
deepFreeze(TOP_SIZES);
deepFreeze(TOTE_SIZES);
deepFreeze(ALL_CATALOG_PRODUCTS);

export const isAvailable = (variant) => variant?.status === IN_STOCK;

export const productTitle = (product) =>
  product?.type ? `${product.type} ${product.name}` : product?.name || '';

export const variantImages = (product, variant) => {
  if (variant && variant.images && variant.images.length > 0) return variant.images;
  if (variant && variant.image) return [variant.image];
  return product?.image ? [product.image] : [];
};
