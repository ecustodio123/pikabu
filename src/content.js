export const STORE_URL = 'https://kafkatech.online/accesorios-kafka/stores?id=15'
export const INSTAGRAM_URL = 'https://www.instagram.com/pikabu.pe/'

const whatsappMessage = '¡Hola, Pikabú! Estoy interesado en conocer más sobre sus juguetes didácticos.'
export const WHATSAPP_URL = 'https://wa.me/51987925340?text=' + encodeURIComponent(whatsappMessage)

export const navigation = [
  ['Inicio', '#inicio'],
  ['Categorías', '#categorias'],
  ['Nosotros', '#nosotros'],
  ['Cómo comprar', '#como-comprar'],
]

export const categories = [
  {
    name: 'Construcción y bloques',
    description: 'Bloques magnéticos y piezas para ensamblar e inventar construcciones.',
    image: 'construccion',
    color: 'yellow',
  },
  {
    name: 'Rompecabezas y lógica',
    description: 'Puzzles, juegos de formas y tarjetas para explorar patrones.',
    image: 'logica',
    color: 'blue',
  },
  {
    name: 'Juegos de roles',
    description: 'Cocinitas, alimentos y herramientas para imaginar nuevas historias.',
    image: 'roles',
    color: 'pink',
  },
  {
    name: 'Juegos sensoriales',
    description: 'Botellas de la calma y actividades para descubrir colores y texturas.',
    image: 'sensorial',
    color: 'green',
  },
  {
    name: 'Ciencia y descubrimiento',
    description: 'Kits de experimentos para observar, preguntar y probar.',
    image: 'ciencia',
    color: 'peach',
  },
  {
    name: 'Arte y creatividad',
    description: 'Sellos mágicos, stickers y actividades para crear a su manera.',
    image: 'arte',
    color: 'lilac',
  },
]

export const products = [
  {
    name: 'Bloques magnéticos',
    description: 'Piezas de colores para levantar torres, casitas y todo lo que imaginen.',
    image: 'bloques',
  },
  {
    name: 'Botellas de la calma',
    description: 'Brillos y colores en movimiento para mirar y explorar.',
    image: 'botellas',
  },
  {
    name: 'Rompecabezas didácticos',
    description: 'Formas para combinar y encajar, pieza a pieza.',
    image: 'rompecabezas',
  },
  {
    name: 'Lector de tarjetas de pensamiento lógico',
    description: 'Tarjetas ilustradas para descubrir y relacionar ideas jugando.',
    image: 'lector',
  },
  {
    name: 'Juego de heladería',
    description: 'Conos y sabores de juguete para montar su propia heladería.',
    image: 'heladeria',
  },
  {
    name: 'Kit de experimentos científicos',
    description: 'Accesorios de exploración para pequeños experimentos en casa.',
    image: 'experimentos',
  },
]

export const gallery = [
  ['comunidad-1', 'Piezas magnéticas de colores a contraluz'],
  ['comunidad-2', 'Manos armando un rompecabezas de madera'],
  ['comunidad-3', 'Conos y helados de juguete'],
  ['comunidad-4', 'Sellos de colores sobre papel'],
]
