// Catálogo oficial MiPEUE — Estructurado por Regiones y Ciudades de Nicaragua.
// Precios base en Córdobas (NIO) con conversión a USD.
// Regla: Camisetas negras C$ 480, Crema/colores C$ 490, Colecciones nuevas C$ 490, Tops C$ 550, Tote bags C$ 430.

import { deepFreeze } from '../utils/security.js';
export { deepFreeze };

export const COLLECTIONS = [
  {
    id: 'jingle-bells',
    name: 'Colección Jingle Bells',
    description: 'Edición festiva de temporada: suéteres off-the-shoulder, hoodies de autor y estampas navideñas sobre textil prémium.',
    isLatest: true,
  },
  {
    id: 'granada',
    name: 'Colección Granada',
    description: 'La Gran Sultana: arquitectura colonial, el Gran Lago Cocibolca y sabores ancestrales.',
  },
  {
    id: 'leon',
    name: 'Colección León',
    description: 'Ciudad universitaria e indígena: fiesta de Gigantonas, el sol de Sutiaba y buñuelos calientes.',
  },
  {
    id: 'managua',
    name: 'Colección Managua & Pacífico',
    description: 'El pulso de la capital, la tradición dominical del nacatamal y el vuelo de nuestra fauna nacional.',
  },
  {
    id: 'mitos',
    name: 'Colección Mitos & Masaya',
    description: 'Leyendas nocturnas de caminos coloniales y siluetas urbanas contemporáneas.',
  },
  {
    id: 'totebags',
    name: 'Colección Tote Bags',
    description: 'Bolsos de lona cruda resistente de 32 × 35 cm con técnica DTF para acompañar tu día a día.',
  },
  {
    id: 'stickers',
    name: 'Colección Stickers',
    description: 'Set exclusivo de stickers troquelados en vinil mate resistente al agua y rayos UV con ilustraciones de identidad popular.',
  },
];

export const COLOR_SWATCHES = {
  Blanco: '#FFFFFF',
  Negro: '#111111',
  Crema: '#E9DFCF',
  Verde: '#13423A',
  Rojo: '#A31D24',
  Azul: '#1F2A44',
  'Tiras rojas': '#C8382B',
};

export const IN_STOCK = 'En stock';
export const OUT_OF_STOCK = 'Agotado';
export const TEMP_UNAVAILABLE = 'No disponible temporalmente';

export const STANDARD_SIZES = ['S', 'M', 'L', 'XL', 'Otra talla'];
export const SWEATER_SIZES = ['S', 'M', 'L', 'Otra talla'];
export const HOODIE_NEGRO_SIZES = ['M', 'Otra talla'];
export const HOODIE_VERDE_SIZES = ['S', 'M', 'Otra talla'];
export const SLIM_FIT_SIZES = ['M', 'L', 'Otra talla'];
export const STICKER_SIZES = ['Paquete estándar'];
export const TOP_SIZES = ['Unitalla'];
export const TOTE_SIZES = ['Unitalla (32×35 cm)'];

const SHIRT = 'Camiseta';
const SWEATER = 'Suéter';
const HOODIE = 'Hoodie';
const TOP = 'Top Raglán';
const TOTE = 'Tote Bag';
const STICKER = 'Sticker';

const pick = (product, files) => files.map((f) => `/assets/catalog/${product}/${f}.webp`);

/**
 * Constructor de variante de producto.
 */
const v = (color, price, sizes, status, images, fit = null) => ({
  color,
  price,
  sizes: sizes || STANDARD_SIZES,
  status,
  images,
  fits: fit ? [fit, 'Oversized'] : null,
});

export const PRODUCTS = [
  // ──────────────────────────────────────────
  // 0. COLECCIÓN JINGLE BELLS (NUEVA COLECCIÓN OFICIAL)
  // ──────────────────────────────────────────
  {
    id: 'sueter-sacuanjoche',
    name: 'Suéter off the shoulder de sacuanjoche',
    type: SWEATER,
    collection: 'jingle-bells',
    material: 'Tejido suave de punto • Escote off-the-shoulder • Flor nacional Sacuanjoche',
    description:
      'Silueta femenina off-the-shoulder en rojo festivo de autor, celebrando nuestra flor nacional con distinción y calidez.',
    variants: [
      v('Rojo', 680, SWEATER_SIZES, IN_STOCK, pick('sueter-sacuanjoche', ['rojo-1', 'rojo-2', 'rojo-3', 'rojo-4']), 'Clásica'),
    ],
  },
  {
    id: 'hoodie-bacanal-club',
    name: 'Hoodie Bacanal Club',
    type: HOODIE,
    collection: 'jingle-bells',
    material: 'Felpa perchada de algodón prémium de alto gramaje • Capucha reforzada y bolsillo canguro',
    description:
      'Diseño emblemático para las noches frescas de fin de año. Tipografía de autor y silueta urbana clásica con máxima suavidad.',
    variants: [
      v('Negro', 780, HOODIE_NEGRO_SIZES, IN_STOCK, pick('hoodie-bacanal', ['negro-1', 'negro-2', 'negro-3']), 'Clásica'),
      v('Verde', 780, HOODIE_VERDE_SIZES, IN_STOCK, pick('hoodie-bacanal', ['verde-1', 'verde-2', 'verde-3']), 'Clásica'),
    ],
  },
  {
    id: 'estampas-navidenas',
    name: 'Camiseta Estampas navideñas',
    type: SHIRT,
    collection: 'jingle-bells',
    material: '100% Algodón peinado de 180g • Estampado de temporada de alta definición',
    description:
      'Composición gráfica de edición navideña inspirada en las tradiciones populares decembrinas sobre algodón blanco puro.',
    variants: [
      v('Blanco', 490, STANDARD_SIZES, IN_STOCK, pick('estampas-navidenas', ['blanco-1', 'blanco-2', 'blanco-3']), 'Normal'),
    ],
  },
  {
    id: 'guardabarranco-nicaragua',
    name: 'Camiseta Guardabarranco/Nicaragua',
    type: SHIRT,
    collection: 'jingle-bells',
    material: '100% Algodón peinado de 180g • Serigrafía y DTF de alta definición',
    description:
      'El vuelo de nuestra ave nacional combinado con tipografía de orgullo patrio en edición especial de temporada.',
    variants: [
      v('Blanco', 450, STANDARD_SIZES, IN_STOCK, pick('guardabarranco-nicaragua', ['blanco-1', 'blanco-2', 'blanco-3', 'blanco-4']), 'Normal'),
    ],
  },
  {
    id: 'slim-fit-nicaragua',
    name: 'Slim Fit Nicaragua',
    type: SHIRT,
    collection: 'jingle-bells',
    material: 'Algodón peinado con elasticidad comfort • Corte slim fit al cuerpo',
    description:
      'Corte ceñido moderno que estiliza la figura con detalle tipográfico minimalista de Nicaragua.',
    variants: [
      v('Blanco', 560, SLIM_FIT_SIZES, IN_STOCK, pick('slim-fit-nicaragua', ['blanco-1', 'blanco-2', 'blanco-3']), 'Normal'),
    ],
  },

  // ──────────────────────────────────────────
  // 1. COLECCIÓN GRANADA
  // ──────────────────────────────────────────
  {
    id: 'sopa-de-queso',
    name: 'Sopa de Queso',
    type: SHIRT,
    collection: 'granada',
    material: '100% Algodón peinado de tacto suave • Tinta ecológica',
    description:
      'Tributo a la receta colonial de cuaresma: caldo con queso local, rosquillas de maíz y aroma a hierbabuena. Hecha como manda la abuela.',
    variants: [
      v('Crema', 490, STANDARD_SIZES, IN_STOCK, ['/assets/catalog/sopa-de-queso/crema-1.webp'], 'Normal'),
      v('Blanco', 480, STANDARD_SIZES, IN_STOCK, ['/assets/products/page2-cutout-2.webp'], 'Normal'),
    ],
  },

  // ──────────────────────────────────────────
  // 2. COLECCIÓN LEÓN
  // ──────────────────────────────────────────
  {
    id: 'leon-y-sol-de-sutiaba',
    name: 'León y Sol de Sutiaba',
    type: SHIRT,
    collection: 'leon',
    material: '100% Algodón peinado • Grabado de autor',
    description:
      'Encuentro entre la cosmovisión indígena del Sol de Sutiaba y la herencia colonial de León. Identidad viva y bravura histórica.',
    variants: [
      v('Crema', 490, STANDARD_SIZES, IN_STOCK, pick('leon-y-sol-de-sutiaba', ['crema-1', 'crema-2']), 'Normal'),
      v('Negro', 480, STANDARD_SIZES, IN_STOCK, pick('leon-y-sol-de-sutiaba', ['negro-1', 'negro-2', 'negro-3']), 'Normal'),
    ],
  },
  {
    id: 'gigantona-y-enano-cabezon',
    name: 'Gigantona y Enano Cabezón',
    type: SHIRT,
    collection: 'leon',
    material: '100% Algodón peinado • Serigrafía de alta definición',
    description:
      'La fiesta leonesa en su máxima expresión: coplas pícaras, tambores y el baile callejero que satiriza la historia con alegría popular.',
    variants: [
      v('Crema', 490, STANDARD_SIZES, IN_STOCK, pick('gigantona-y-enano-cabezon', ['crema-2', 'crema-1', 'crema-3']), 'Normal'),
      v('Negro', 480, STANDARD_SIZES, IN_STOCK, pick('gigantona-y-enano-cabezon', ['negro-3', 'negro-1', 'negro-2']), 'Normal'),
    ],
  },
  {
    id: 'bunuelos',
    name: 'Buñuelos',
    type: SHIRT,
    collection: 'leon',
    material: '100% Algodón peinado de acabado suave • Tinta ecológica',
    description:
      'Yuca rallada, queso blanco y fritura dorada bañada en abundante miel de rapadura con canela. Tradición gastronómica compartida por generaciones.',
    variants: [
      v('Blanco', 480, STANDARD_SIZES, IN_STOCK, pick('bunuelos', ['blanco-1', 'blanco-2', 'blanco-3']), null),
      v('Negro', 480, STANDARD_SIZES, IN_STOCK, pick('bunuelos', ['negro-1', 'negro-2', 'negro-3']), 'Normal'),
    ],
  },

  // ──────────────────────────────────────────
  // 3. COLECCIÓN MANAGUA & PACÍFICO
  // ──────────────────────────────────────────
  {
    id: 'nacatamal',
    name: 'Nacatamal',
    type: SHIRT,
    collection: 'managua',
    material: '100% Algodón peinado • Grabado de época',
    description:
      'El desayuno patrio del fin de semana. Masa nixtamalizada en manteca, lomo sazonado, papas, arroz y hierbabuena cocidos en hoja de plátano.',
    variants: [
      v('Blanco', 480, STANDARD_SIZES, IN_STOCK, ['/assets/products/nacatamal-photo.webp'], 'Normal'),
    ],
  },
  {
    id: 'fauna-local',
    name: 'Fauna Local',
    type: SHIRT,
    collection: 'managua',
    material: '100% Algodón peinado • Ilustración naturalista',
    description:
      'Registro gráfico de nuestra biodiversidad: Guardabarranco y Chocoyo común posados en ramas autóctonas del bosque tropical seco del Pacífico.',
    variants: [
      v('Blanco', 480, STANDARD_SIZES, IN_STOCK, pick('fauna-local', ['blanco-2', 'blanco-3', 'blanco-1']), null),
      v('Negro', 480, STANDARD_SIZES, IN_STOCK, pick('fauna-local', ['negro-2', 'negro-3', 'negro-1']), 'Normal'),
      v('Crema', 490, STANDARD_SIZES, IN_STOCK, pick('fauna-local', ['crema-1', 'crema-2', 'crema-3']), 'Normal'),
    ],
  },
  {
    id: 'guardabarranco',
    name: 'Guardabarranco',
    type: SHIRT,
    collection: 'managua',
    material: '100% Algodón peinado de 180g • Serigrafía prémium',
    description:
      'Ave Nacional de Nicaragua. Corona turquesa, plumaje tornasol y plumas caudales en forma de raqueta que surcan libremente los cielos pinoleros.',
    variants: [
      v('Crema', 490, STANDARD_SIZES, IN_STOCK, pick('guardabarranco', ['crema-1', 'crema-2', 'crema-3', 'crema-4']), 'Normal'),
      v('Negro', 480, STANDARD_SIZES, IN_STOCK, pick('guardabarranco', ['negro-1', 'negro-2', 'negro-3', 'negro-4']), 'Normal'),
    ],
  },
  {
    id: 'gueguense-macho-raton',
    name: 'Güegüense & Macho Ratón',
    type: SHIRT,
    collection: 'managua',
    material: '100% Algodón peinado • Grabado editorial clásico',
    description:
      'La gran sátira y baile de Diriamba y el Pacífico. Primera comedia teatral indo-hispana y Patrimonio de la Humanidad UNESCO.',
    variants: [
      v('Crema', 490, STANDARD_SIZES, IN_STOCK, pick('gueguense-macho-raton', ['crema-2', 'crema-1', 'crema-3']), 'Normal'),
      v('Negro', 480, STANDARD_SIZES, IN_STOCK, pick('gueguense-macho-raton', ['negro-1', 'negro-2']), 'Normal'),
    ],
  },
  {
    id: 'nicaragua',
    name: 'Nicaragua',
    type: SHIRT,
    collection: 'managua',
    material: '100% Algodón peinado • Serigrafía bitono',
    description:
      'Tierra de lagos y volcanes. Silueta de la cordillera de Maribios, ramillete botánico de Sacuanjoches y tipografía de herencia nacional.',
    variants: [
      v('Blanco', 480, STANDARD_SIZES, IN_STOCK, pick('nicaragua', ['blanco-2', 'blanco-3', 'blanco-1']), null),
      v('Negro', 480, STANDARD_SIZES, IN_STOCK, pick('nicaragua', ['negro-2', 'negro-3', 'negro-1']), 'Normal'),
      v('Crema', 490, STANDARD_SIZES, IN_STOCK, pick('nicaragua', ['crema-2', 'crema-1', 'crema-3']), 'Normal'),
    ],
  },

  // ──────────────────────────────────────────
  // 4. COLECCIÓN MITOS & MASAYA (ÚLTIMA COLECCIÓN)
  // ──────────────────────────────────────────
  {
    id: 'la-cegua',
    name: 'La Cegua',
    type: SHIRT,
    collection: 'mitos',
    isLatest: true,
    material: '100% Algodón peinado negro • Estampado DTF de alta definición • Hecho en Nicaragua',
    description:
      'La mujer espectral de las quebradas de Masaya y los caminos coloniales. Rostro hechicero que revela ante los infieles una calavera de caballo.',
    variants: [
      v('Negro', 490, STANDARD_SIZES, IN_STOCK, pick('la-cegua', ['default-2', 'default-4', 'default-3', 'default-5']), 'Normal'),
      v('Crema', 490, STANDARD_SIZES, OUT_OF_STOCK, pick('la-cegua', ['default-2']), 'Normal'),
    ],
  },
  {
    id: 'top-muy-deacachimba',
    name: 'Muy Deacachimba',
    type: TOP,
    collection: 'mitos',
    isLatest: true,
    material: 'Rib de algodón peinado con stretch • Estampado DTF de alta definición • Corte raglán femenino',
    description:
      'Homenaje al habla cotidiana nicaragüense. Silueta baby tee fresca con mangas en contraste verde bosque corporativo y cuello acanalado.',
    variants: [
      v('Verde', 550, TOP_SIZES, IN_STOCK, pick('top-muy-deacachimba', ['default-2', 'default-3', 'default-1'])),
    ],
  },
  {
    id: 'top-nicaragua',
    name: 'Top Nicaragua',
    type: TOP,
    collection: 'mitos',
    isLatest: true,
    material: 'Rib de algodón peinado con stretch • Estampado DTF de alta definición • Corte raglán bicolor',
    description:
      'Corte raglán retro con la palabra "Nicaragua" estampada al pecho en DTF de alta definición y mangas verde bosque.',
    variants: [
      v('Verde', 550, TOP_SIZES, IN_STOCK, pick('top-nicaragua', ['default-2', 'default-4', 'default-3', 'default-1'])),
    ],
  },

  // ──────────────────────────────────────────
  // 5. COLECCIÓN TOTE BAGS (3 MODELOS OFICIALES DE INVENTARIO)
  // ──────────────────────────────────────────
  {
    id: 'tote-bunuelos',
    name: 'Tote Buñuelos (Tiras Rojas)',
    type: TOTE,
    collection: 'totebags',
    material: 'Lona cruda 100% algodón 32 × 35 cm • Asas rojas de alto contraste • Técnica DTF',
    description:
      'Bolso utilitario con la ilustración de Buñuelos en miel y asas rojas en contraste. Costuras reforzadas en cruz para libros, compras o viajes cortos.',
    variants: [
      v('Tiras rojas', 430, TOTE_SIZES, IN_STOCK, pick('bunuelos', ['tote-bag-1', 'tote-bag-2', 'tote-bag-3'])),
    ],
  },
  {
    id: 'tote-fauna-local',
    name: 'Tote Fauna Local',
    type: TOTE,
    collection: 'totebags',
    material: 'Lona cruda 100% algodón 32 × 35 cm • Impresión DTF de alta resistencia',
    description:
      'Guardabarranco y Chocoyo en vuelo estampados con nitidez y colores vibrantes sobre lona rústica natural.',
    variants: [
      v('Crema', 430, TOTE_SIZES, IN_STOCK, pick('fauna-local', ['tote-bag-1'])),
    ],
  },
  {
    id: 'tote-nicaragua',
    name: 'Tote Nicaragua',
    type: TOTE,
    collection: 'totebags',
    material: 'Lona cruda 100% algodón 32 × 35 cm • Asas largas para hombro',
    description:
      'Paisaje nicaragüense, volcanes y flor nacional en un bolso cómodo, durable y 100% reutilizable.',
    variants: [
      v('Crema', 430, TOTE_SIZES, IN_STOCK, pick('nicaragua', ['tote-bag-1'])),
    ],
  },

  // ──────────────────────────────────────────
  // 6. COLECCIÓN STICKERS
  // ──────────────────────────────────────────
  {
    id: 'paquete-5-stickers',
    name: 'Paquete de 5 stickers',
    type: STICKER,
    collection: 'stickers',
    material: 'Vinil mate laminado prémium • Resistente al agua y al sol • Corte troquelado',
    description:
      'Set exclusivo de 5 stickers coleccionables con ilustraciones de identidad nicaragüense. Ideales para termos, laptops y libretas.',
    variants: [
      v(
        'Verde',
        110,
        STICKER_SIZES,
        IN_STOCK,
        [
          '/assets/catalog/stickers/pack-stickers-1.webp',
          '/assets/catalog/stickers/pack-stickers-2.webp',
          '/assets/catalog/stickers/pack-stickers-3.webp',
          '/assets/catalog/stickers/pack-stickers-4.webp',
          '/assets/catalog/stickers/pack-stickers-5.webp',
        ],
        'Clásica'
      ),
    ],
  },
];

// Congelamiento profundo inmutable de todas las estructuras oficiales
deepFreeze(COLLECTIONS);
deepFreeze(COLOR_SWATCHES);
deepFreeze(STANDARD_SIZES);
deepFreeze(SWEATER_SIZES);
deepFreeze(HOODIE_NEGRO_SIZES);
deepFreeze(HOODIE_VERDE_SIZES);
deepFreeze(SLIM_FIT_SIZES);
deepFreeze(STICKER_SIZES);
deepFreeze(TOP_SIZES);
deepFreeze(TOTE_SIZES);
deepFreeze(PRODUCTS);

export const isAvailable = (variant) => variant.status === IN_STOCK;

export const productTitle = (product) => `${product.type} ${product.name}`;

/** Imágenes a mostrar para una variante (con fallback a la primera con fotos). */
export const variantImages = (product, variant) => {
  if (variant && variant.images && variant.images.length > 0) return variant.images;
  const withImages = product.variants.find((x) => x.images && x.images.length > 0);
  return withImages ? withImages.images : [];
};
