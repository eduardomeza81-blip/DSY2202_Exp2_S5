export type Categoria = 'estrategia' | 'familia' | 'fiesta' | 'infantil';

export interface Juego {
  id: number;
  nombre: string;
  categoria: Categoria;
  descripcion: string;
  precio: number;
  imagen: string;
  tieneDescuento: boolean;
}

export const JUEGOS: Juego[] = [
  // Estrategia
  {
    id: 1,
    nombre: 'Imperios de Cartón',
    categoria: 'estrategia',
    descripcion: 'Construye tu imperio y gestiona recursos para dominar el mapa.',
    precio: 29990,
    imagen: 'assets/img/imperios-de-carton.svg',
    tieneDescuento: true
  },
  {
    id: 2,
    nombre: 'Ruta del Comercio',
    categoria: 'estrategia',
    descripcion: 'Optimiza rutas y contratos para vencer a tus rivales.',
    precio: 25990,
    imagen: 'assets/img/ruta-del-comercio.svg',
    tieneDescuento: false
  },
  {
    id: 3,
    nombre: 'Ciudadela Arcana',
    categoria: 'estrategia',
    descripcion: 'Motor de cartas con asimetrías y poderes únicos.',
    precio: 31990,
    imagen: 'assets/img/ciudadela-arcana.svg',
    tieneDescuento: true
  },

  // Familia
  {
    id: 4,
    nombre: 'Colores y Dados',
    categoria: 'familia',
    descripcion: 'Juego ligero de combinación de colores y dados.',
    precio: 14990,
    imagen: 'assets/img/colores-y-dados.svg',
    tieneDescuento: false
  },
  {
    id: 5,
    nombre: 'Gran Granja',
    categoria: 'familia',
    descripcion: 'Colabora con tu familia para cosechar antes del invierno.',
    precio: 19990,
    imagen: 'assets/img/gran-granja.svg',
    tieneDescuento: true
  },
  {
    id: 6,
    nombre: 'Viajeros',
    categoria: 'familia',
    descripcion: 'Colecciona recuerdos en un viaje alrededor del mundo.',
    precio: 17990,
    imagen: 'assets/img/viajeros.svg',
    tieneDescuento: false
  },

  // Fiesta
  {
    id: 7,
    nombre: 'Risas Prohibidas',
    categoria: 'fiesta',
    descripcion: 'Adivina palabras sin decir las prohibidas.',
    precio: 12990,
    imagen: 'assets/img/risas-prohibidas.svg',
    tieneDescuento: true
  },
  {
    id: 8,
    nombre: 'Música Exprés',
    categoria: 'fiesta',
    descripcion: 'Canta o tararea para que tu equipo adivine.',
    precio: 11990,
    imagen: 'assets/img/musica-expres.svg',
    tieneDescuento: false
  },
  {
    id: 9,
    nombre: 'Mímica Total',
    categoria: 'fiesta',
    descripcion: '¡Comunícate solo con gestos!',
    precio: 9990,
    imagen: 'assets/img/mimica-total.svg',
    tieneDescuento: false
  },

  // Infantil
  {
    id: 10,
    nombre: 'Animalitos',
    categoria: 'infantil',
    descripcion: 'Memoriza parejas de animales adorables.',
    precio: 8990,
    imagen: 'assets/img/animalitos.svg',
    tieneDescuento: false
  },
  {
    id: 11,
    nombre: 'Números Ninja',
    categoria: 'infantil',
    descripcion: 'Aprende matemáticas con retos divertidos.',
    precio: 10990,
    imagen: 'assets/img/numeros-ninja.svg',
    tieneDescuento: true
  },
  {
    id: 12,
    nombre: 'Bosque Mágico',
    categoria: 'infantil',
    descripcion: 'Explora y encuentra tesoros en el bosque.',
    precio: 9990,
    imagen: 'assets/img/bosque-magico.svg',
    tieneDescuento: false
  }
];

export function getCategoriaLabel(cat: Categoria): string {
  switch (cat) {
    case 'estrategia': return 'Estrategia';
    case 'familia': return 'Familia';
    case 'fiesta': return 'Fiesta';
    case 'infantil': return 'Infantil';
    default: return cat;
  }
}
