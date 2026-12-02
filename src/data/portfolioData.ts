export type ProjectCategory = 'Todos' | 'Editorial' | 'Arte Conceptual';

export interface MenuCategory {
  title: string;
  items: {
    name: string;
    price: string;
    note?: string;
  }[];
}

export interface ArtworkPlate {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  image: string;
  assetSlotPath: string;
  accentStyle: 'coral' | 'dark' | 'offset';
  aspectHint: string;
  medium: string;
  description: string;
  challenge: string;
  solution: string;
  role: string;
  storyNote: string;
}

export interface TargetAudience {
  label: string;
  focus: string;
}

export const PORTFOLIO_PROFILE = {
  brand: 'TYOOR',
  alias: 'KEITAR',
  author: 'Marco Tobón Flórez',
  year: '2026',
  roleLine: 'Diseñador Gráfico & Artista',
  kickerLead: 'KEITAR',
  kickerSub: 'Marco Tobón Flórez · Portafolio 2026',
  heroDescription:
    'Construyo soluciones visuales donde la estética editorial, la funcionalidad y la experimentación artística convergen en identidades con carácter propio.',
  specialties: ['Diseñador gráfico en formación', 'Branding', 'Identidad visual'],
  aboutBioIntro: 'Soy Marco Tobón Flórez, diseñador gráfico y artista.',
  aboutBioRest:
    'Creo soluciones visuales que combinan estética, funcionalidad y comunicación, desarrollando identidades visuales, piezas publicitarias y contenido digital. Como artista conceptual transformo ideas y emociones en propuestas visuales originales e innovadoras.',
  email: 'gloriaflorezvillavicencio@gmail.com',
  phoneDisplay: '+57 311 7556484',
  phoneHref: '+573117556484',
  whatsappHref: 'https://wa.me/573117556484',
};

export const TARGET_AUDIENCES: TargetAudience[] = [
  {
    label: 'Agencias de publicidad',
    focus: 'Apoyo en dirección de arte, conceptualización visual y piezas de campaña.',
  },
  {
    label: 'Estudios de diseño',
    focus: 'Ilustración editorial, sistemas gráficos y exploración tipográfica.',
  },
  {
    label: 'Emprendimientos',
    focus: 'Construcción de identidad visual desde cero con carácter diferenciador.',
  },
  {
    label: 'Pequeñas empresas',
    focus: 'Cartas, empaques, piezas impresas y comunicación comercial clara.',
  },
  {
    label: 'Clientes independientes',
    focus: 'Diseño de personajes, comisiones de arte conceptual e ilustración.',
  },
];

export const SERVICES_LIST = [
  {
    number: '01',
    title: 'Diseño Visual',
    description: 'Piezas gráficas y campañas para comunicar una marca.',
    filterTarget: 'Editorial' as ProjectCategory,
    sectionTarget: 'menu-colombiano',
  },
  {
    number: '02',
    title: 'Arte Conceptual',
    description: 'Expresión, identidad & composición estética',
    filterTarget: 'Arte Conceptual' as ProjectCategory,
    sectionTarget: 'katsumi',
  },
];

export const MENU_CASE_STUDY = {
  kicker: 'Diseño Editorial',
  title: 'Menú Colombiano',
  subtitle: 'La Cazuela Colombiana — Carta gastronómica',
  tags: ['Diseño gráfico', 'Packaging', 'Académico'],
  year: '2025',
  image: '/assets/artworks/menu-colombiano.png',
  assetSlotPath: '/public/assets/artworks/menu-colombiano.png',
  specs: [
    {
      label: 'Descripción',
      text: 'Diseño de un menú gastronómico con platos representativos de la cocina colombiana, organizado en cuatro categorías: entradas, platos fuertes, bebidas y postres.',
    },
    {
      label: 'Desafío',
      text: 'Evitar que el diseño se viera como una copia de otros menús con estética típica colombiana, con recursos visuales mínimos.',
    },
    {
      label: 'Solución',
      text: 'Estética minimalista, colores sobrios y sin saturar el diseño con elementos obvios como la bandera o el logo.',
    },
    {
      label: 'Rol desempeñado',
      text: 'Propuesta de menú organizada, pensada para mostrar productos y facilitar la consulta del cliente.',
    },
  ],
  categories: [
    {
      title: 'Entradas',
      items: [
        { name: 'Empanadas de carne (3 unidades)', price: '$7.000' },
        { name: 'Arepitas con hogao', price: '$6.000' },
        { name: 'Sopa de plátano', price: '$8.000' },
        { name: 'Chicharroncitos con limón', price: '$9.000' },
      ],
    },
    {
      title: 'Platos Fuertes',
      items: [
        { name: 'Bandeja paisa tradicional', price: '$28.000' },
        { name: 'Sobrebarriga al horno con papa criolla', price: '$26.000' },
        { name: 'Sudado de pollo con arroz y ensalada', price: '$22.000' },
        { name: 'Mojarra frita con patacón y arroz con coco', price: '$30.000' },
      ],
    },
    {
      title: 'Bebidas',
      items: [
        { name: 'Limonada natural / panela / hierbabuena', price: '$6.000' },
        { name: 'Jugo natural en agua o leche', price: '$7.000' },
        { name: 'Gaseosa', price: '$5.000' },
        { name: 'Cerveza nacional', price: '$9.000' },
      ],
    },
    {
      title: 'Postres',
      items: [
        { name: 'Flan de coco', price: '$7.000' },
        { name: 'Postre de natas', price: '$8.000' },
        { name: 'Cuajada con melao', price: '$7.000' },
      ],
    },
  ] as MenuCategory[],
};

export const KATSUMI_CASE_STUDY = {
  kicker: 'Arte Conceptual',
  title: '¡¡Katsumi!!',
  subtitle: 'Diseño de personaje y universo posapocalíptico',
  tags: ['Diseño de personaje', 'Ilustración'],
  year: '2025',
  specs: [
    {
      label: 'Descripción',
      text: 'Diseño de un personaje con identidad visual y narrativa propia: apariencia física, habilidades, personalidad, historia de origen y mundo posapocalíptico.',
    },
    {
      label: 'Desafío',
      text: 'Crear un personaje desde cero con narrativa original, comunicando parte del personaje y del mundo al que pertenece.',
    },
    {
      label: 'Solución',
      text: 'Investigación sobre creación de personajes y mundos distópicos; un personaje importante pero no egocéntrico.',
    },
    {
      label: 'Rol desempeñado',
      text: 'Diseño visual del personaje, desarrollo de características, ficha descriptiva e ilustración de escenas.',
    },
  ],
  variants: [
    {
      id: 'casual',
      label: 'Traje Casual',
      image: '/assets/artworks/katsumi-casual.png',
      note: 'Diseño base de silueta, paleta carmesí/mezclilla y rodillera táctica tartán.',
    },
    {
      id: 'jacket',
      label: 'Chaqueta Táctica',
      image: '/assets/artworks/katsumi-jacket.png',
      note: 'Variante de exploración exterior con chaqueta oliva, bandolera y media rasgada.',
    },
    {
      id: 'sketch',
      label: 'Lámina Tradicional',
      image: '/assets/artworks/katsumi-sketch.jpg',
      note: 'Ilustración en lápiz de color, tinta y tipografía gestual con sigilos gráficos.',
    },
  ],
};

export const GALLERY_PLATES: ArtworkPlate[] = [
  {
    id: 'anne-concept',
    title: 'Anne & El Pintor',
    subtitle: 'Diseño de personaje · Ilustración',
    category: 'Arte Conceptual',
    year: '2025',
    image: '/assets/artworks/anne-concept.png',
    assetSlotPath: '/public/assets/artworks/anne-concept.png',
    accentStyle: 'coral',
    aspectHint: '1:1',
    medium: 'Tinta negra y marcadores sobre papel texturizado',
    description:
      'Estudio dual de personajes contrastados mediante acentos cromáticos mínimos: azul celeste para Anne y amarillo vibrante para el artista.',
    challenge:
      'Definir dos personalidades opuestas y complementarias usando únicamente línea expresiva y un solo color focal por personaje.',
    solution:
      'Posturas cerradas vs. abiertas, utilería narrativa (gorro médico y paleta de pintura) y trazo gestual ligero en el fondo.',
    role: 'Conceptualización de personajes, entintado tradicional y dirección de color puntual.',
    storyNote:
      'Parte de una serie de exploración de dúos narrativos donde el oficio de cada personaje define su silueta y ritmo visual.',
  },
  {
    id: 'katsumi-traditional',
    title: 'Katsumi — Tinta & Símbolos',
    subtitle: 'Diseño de personaje · Ilustración',
    category: 'Arte Conceptual',
    year: '2025',
    image: '/assets/artworks/katsumi-sketch.jpg',
    assetSlotPath: '/public/assets/artworks/katsumi-sketch.jpg',
    accentStyle: 'dark',
    aspectHint: '3:4',
    medium: 'Lápices de color, estilógrafo e intervención tipográfica',
    description:
      'Lámina tradicional de Katsumi acompañada de lettering vertical fragmentado y sigilos técnicos en tinta roja.',
    challenge:
      'Integrar el diseño de personaje con elementos gráficos y tipografía manual dentro de una misma composición orgánica.',
    solution:
      'Cabello carmesí en movimiento hacia la izquierda para equilibrar el bloque tipográfico "KAT-SU-MI" y los diagramas circulares inferiores.',
    role: 'Ilustración tradicional, lettering experimental y diseño de simbología de universo.',
    storyNote:
      'Los círculos técnicos rojos en la esquina inferior sugieren retículas de rastreo y códigos del mundo posapocalíptico.',
  },
  {
    id: 'fanart-kaiju',
    title: 'Guardia & Entidad Kaiju',
    subtitle: 'Fanart · Ilustración',
    category: 'Arte Conceptual',
    year: '2025',
    image: '/assets/artworks/fanart-kaiju.png',
    assetSlotPath: '/public/assets/artworks/fanart-kaiju.png',
    accentStyle: 'offset',
    aspectHint: '2:3',
    medium: 'Tinta negra de alto contraste con acento cian eléctrico',
    description:
      'Ilustración fanart centrada en el contraste de escala, anatomía estilizada y achurado en tinta entre dos figuras opuestas.',
    challenge:
      'Transmitir tensión dramática y volumen muscular en blanco y negro sin perder claridad en la lectura de las siluetas.',
    solution:
      'Uso de masas negras sólidas, tramas cruzadas rápidas y destellos puntuales en cian sobre los bordes de energía.',
    role: 'Composición dinámica, entintado de alto contraste y estudio de iluminación.',
    storyNote:
      'Exploración de lenguaje cómic/manga con énfasis en el contraste entre calma postural y agresividad anatómica.',
  },
];
