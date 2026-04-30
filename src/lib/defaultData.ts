export const DAY_KEYS = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'] as const;
export type DayKey = typeof DAY_KEYS[number];

export const DAY_NAMES: Record<DayKey, string> = {
  lun: 'Lunes',
  mar: 'Martes',
  'mié': 'Miércoles',
  jue: 'Jueves',
  vie: 'Viernes',
  'sáb': 'Sábado',
  dom: 'Domingo',
};

export const QUICK_ACTIONS = [
  { label: '📅 generar menú', prompt: 'Genera el menú semanal completo para esta semana' },
  { label: '🍗 receta pollo batch', prompt: 'Dame la receta detallada del pollo batch del domingo con todos los pasos' },
  { label: '🔄 cambiar ingrediente', prompt: 'Quiero cambiar un ingrediente del menú esta semana, ¿cuáles me propones sustituir?' },
  { label: '⚡ cenas ≤15 min', prompt: 'Dame 5 ideas de cenas rápidas en 10-15 minutos para cuando Pol llega tarde' },
  { label: '🥘 plan batch domingo', prompt: 'Dame el plan completo del batch cooking del domingo: qué preparar, en qué orden y cómo conservarlo durante la semana' },
  { label: '☀️ desayunos Ines', prompt: 'Propón desayunos variados para Ines para toda la semana, con productos de temporada' },
  { label: '🛒 actualizar lista', prompt: 'Dame la lista de la compra completa actualizada para esta semana según el menú actual' },
];

export interface DayData {
  batch: boolean;
  quick: boolean;
  lunch: string;
  dinner: string;
}

export const DEFAULT_MENU: Record<DayKey, DayData> = {
  lun: { batch: true, quick: false, lunch: 'Pollo al horno con espárragos', dinner: 'Ensalada de atún con aguacate' },
  mar: { batch: false, quick: true, lunch: 'Tortilla de espinacas y ajo tierno', dinner: 'Salmón a la plancha con rúcula' },
  'mié': { batch: true, quick: false, lunch: 'Bacalao al pil-pil con guisantes', dinner: 'Huevos revueltos con espárragos' },
  jue: { batch: false, quick: false, lunch: 'Merluza al vapor con habas', dinner: 'Pechuga de pollo con alcachofas' },
  vie: { batch: false, quick: true, lunch: 'Ensalada de garbanzos y atún', dinner: 'Tortilla francesa con jamón' },
  'sáb': { batch: false, quick: false, lunch: 'Alcachofas a la brasa con romesco', dinner: 'Pasta carbonara (capricho)' },
  dom: { batch: true, quick: false, lunch: 'Pollo asado con patatas y verduras', dinner: 'Crema de espárragos con huevo poché' },
};

export interface GroceryItem {
  id: string;
  n: string;
  q: string;
  tags: ('b' | 's' | 'c')[];
  done: boolean;
}

export const DEFAULT_GROCERY: Record<string, GroceryItem[]> = {
  'Proteínas': [
    { id: 'p1', n: 'Pechuga de pollo', q: '800g', tags: ['b'], done: false },
    { id: 'p2', n: 'Salmón fresco', q: '400g', tags: [], done: false },
    { id: 'p3', n: 'Bacalao desalado', q: '400g', tags: [], done: false },
    { id: 'p4', n: 'Merluza en filetes', q: '400g', tags: [], done: false },
    { id: 'p5', n: 'Atún en lata al natural', q: '4 latas', tags: [], done: false },
    { id: 'p6', n: 'Huevos', q: '12', tags: [], done: false },
    { id: 'p7', n: 'Jamón ibérico', q: '100g', tags: [], done: false },
  ],
  'Verduras de temporada': [
    { id: 'v1', n: 'Espárragos verdes', q: '2 manojos', tags: ['s'], done: false },
    { id: 'v2', n: 'Habas frescas', q: '500g', tags: ['s'], done: false },
    { id: 'v3', n: 'Guisantes frescos', q: '400g', tags: ['s'], done: false },
    { id: 'v4', n: 'Alcachofas', q: '6', tags: ['s'], done: false },
    { id: 'v5', n: 'Ajo tierno', q: '1 manojo', tags: ['s'], done: false },
    { id: 'v6', n: 'Espinacas baby', q: '200g', tags: ['s'], done: false },
    { id: 'v7', n: 'Rúcula', q: '150g', tags: ['s'], done: false },
    { id: 'v8', n: 'Aguacate', q: '3', tags: [], done: false },
  ],
  'Despensa': [
    { id: 'd1', n: 'AOVE', q: '1 botella', tags: [], done: false },
    { id: 'd2', n: 'Garbanzos cocidos', q: '2 botes', tags: [], done: false },
    { id: 'd3', n: 'Pasta (penne)', q: '500g', tags: ['c'], done: false },
    { id: 'd4', n: 'Panceta para carbonara', q: '150g', tags: ['c'], done: false },
    { id: 'd5', n: 'Parmesano', q: '100g', tags: ['c'], done: false },
    { id: 'd6', n: 'Tahini', q: '1 bote', tags: [], done: false },
  ],
  'Frutas': [
    { id: 'f1', n: 'Fresas', q: '500g', tags: ['s'], done: false },
    { id: 'f2', n: 'Naranjas', q: '6', tags: ['s'], done: false },
    { id: 'f3', n: 'Cerezas', q: '300g', tags: ['s'], done: false },
  ],
};

export const DEFAULT_RECIPES: Record<string, { time: string; kcal: number; prot: number; ingr: string[]; steps: string[] }> = {
  lun_lunch: {
    time: '35 min',
    kcal: 520,
    prot: 58,
    ingr: ['800g pechuga de pollo', '2 manojos espárragos', '3 dientes ajo', '4 cdas AOVE', 'sal, pimienta, pimentón ahumado'],
    steps: [
      'Precalentar el horno a 200°C.',
      'Marinar el pollo con AOVE, ajo machacado, pimentón, sal y pimienta 10 min.',
      'Colocar en bandeja. Hornear 25-30 min hasta dorar.',
      'Los últimos 10 min, añadir los espárragos limpios alrededor.',
      'Servir con el jugo de cocción.',
    ],
  },
  dom_lunch: {
    time: '90 min (batch)',
    kcal: 640,
    prot: 65,
    ingr: ['1.5kg pollo entero troceado', '4 patatas medianas', 'espárragos, habas, guisantes', '1 cabeza ajo', 'AOVE, romero, tomillo'],
    steps: [
      'Precalentar horno a 200°C.',
      'Distribuir el pollo en bandeja grande. Rodear con patatas en cuartos.',
      'Regar generosamente con AOVE. Salar y añadir hierbas.',
      'Hornear 60-70 min volteando a mitad.',
      'Reservar la mitad del pollo como base de batch para la semana.',
    ],
  },
};
