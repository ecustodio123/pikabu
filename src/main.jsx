import { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight, Blocks, Camera, Compass, FlaskConical, HeartHandshake, MapPin,
  Menu, MessageCircle, PackageCheck, ShoppingBag, Sparkle, Sparkles, Truck, X,
} from 'lucide-react'
import '@fontsource-variable/fredoka'
import '@fontsource-variable/nunito'
import { categories, gallery, INSTAGRAM_URL, navigation, products, STORE_URL, WHATSAPP_URL } from './content'
import './style.css'

const benefits = [
  { icon: Blocks, color: 'yellow', title: 'Aprendizaje divertido', text: 'Descubrir nuevas habilidades mientras los pequeños disfrutan jugando.' },
  { icon: Sparkles, color: 'pink', title: 'Creatividad e imaginación', text: 'Juegos que invitan a crear historias y explorar nuevas posibilidades.' },
  { icon: Compass, color: 'blue', title: 'Exploración y descubrimiento', text: 'Actividades que despiertan la curiosidad y el interés por aprender.' },
  { icon: HeartHandshake, color: 'green', title: 'Momentos en familia', text: 'Compartir experiencias de juego y diversión con quienes más queremos.' },
]

const steps = [
  { icon: Compass, color: 'yellow', title: 'Explora nuestra tienda', text: 'Descubre las diferentes categorías y encuentra los juguetes que más te gusten.' },
  { icon: ShoppingBag, color: 'pink', title: 'Elige tus favoritos', text: 'Selecciona los productos que deseas y realiza tu pedido siguiendo las opciones de nuestra tienda virtual.' },
  { icon: PackageCheck, color: 'blue', title: 'Coordina tu pedido', text: 'Comunícate con nosotros para consultar los detalles de tu compra y envío.' },
]

function Brand() {
  return (
    <a className="brand" href="#inicio">
      <img src="/images/logo-pikabu.webp" alt="Pikabú" width="150" height="150" />
    </a>
  )
}

function Button({ href, children, icon: Icon, variant = 'primary' }) {
  return (
    <a href={href} className={'button button--' + variant}>
      {Icon && <Icon size={19} aria-hidden="true" />}
      {children}
    </a>
  )
}

function Photo({ name, alt = '', width = 512, height = 512, eager = false }) {
  return (
    <img
      src={'/images/' + name + '.webp'}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const menuButton = useRef(null)

  function handleMenuKey(event) {
    if (event.key === 'Escape' && isOpen) {
      setIsOpen(false)
      menuButton.current?.focus()
    }
  }

  return (
    <header id="inicio">
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <div className="announcement"><Truck size={17} aria-hidden="true" /> ¡Envíos a todo el Perú!</div>
      <div className="container header-inner" onKeyDown={handleMenuKey}>
        <Brand />
        <button
          className="menu-toggle"
          ref={menuButton}
          type="button"
          aria-controls="navegacion"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="navegacion" className="main-nav" data-open={isOpen} aria-label="Navegación principal">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setIsOpen(false)}>{label}</a>
          ))}
        </nav>
        <Button href={STORE_URL} variant="nav" icon={ShoppingBag}>Tienda virtual</Button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-tag"><Sparkle size={16} aria-hidden="true" /> APRENDO JUGANDO</p>
          <h1 id="hero-title">Pequeños juegos, <span>grandes descubrimientos.</span></h1>
          <p className="hero-description">Descubre juguetes didácticos que invitan a los pequeños a explorar, imaginar, crear y aprender mientras se divierten.</p>
          <div className="actions">
            <Button href={STORE_URL} icon={ShoppingBag}>Explorar juguetes</Button>
            <Button href={WHATSAPP_URL} icon={MessageCircle} variant="outline">Escríbenos</Button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <Photo name="hero" alt="Manos construyendo un castillo con bloques magnéticos de colores" width={1120} height={840} eager />
          </div>
          <Sparkle className="hero-star" strokeWidth={1.5} aria-hidden="true" />
          <Sparkle className="hero-star-small" strokeWidth={1.8} aria-hidden="true" />
          <div className="hero-arches" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

function Benefits() {
  return (
    <section className="benefits" aria-label="Beneficios de aprender jugando">
      <ul className="container benefit-grid">
        {benefits.map(({ icon: Icon, color, title, text }) => (
          <li className="benefit" key={title}>
            <span className={'icon-tile tone-' + color}><Icon size={24} aria-hidden="true" /></span>
            <div><h3>{title}</h3><p>{text}</p></div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Categories() {
  return (
    <section className="section category-section" id="categorias" aria-labelledby="categories-title">
      <div className="container">
        <div className="section-head">
          <h2 id="categories-title">Encuentra su próxima aventura</h2>
          <p>Cada juego es una nueva oportunidad para descubrir algo increíble.</p>
        </div>
        <div className="card-grid">
          {categories.map(({ name, description, image, color }) => (
            <a className={'category tone-' + color} href={STORE_URL} key={name}>
              <div className="category-image"><Photo name={image} /></div>
              <div className="category-body">
                <div><h3>{name}</h3><p>{description}</p></div>
                <span className="category-arrow" aria-hidden="true"><ArrowRight size={20} /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Favorites() {
  return (
    <section className="section favorites" aria-labelledby="favorites-title">
      <div className="container">
        <div className="section-head">
          <h2 id="favorites-title">Descubre nuestros favoritos</h2>
          <p>Imágenes ilustrativas de los juguetes de la demostración.</p>
        </div>
        <div className="card-grid">
          {products.map(({ name, description, image }) => (
            <article className="product" key={name}>
              <div className="product-image"><Photo name={image} /></div>
              <div className="product-body">
                <h3>{name}</h3>
                <p>{description}</p>
                <a className="text-link" href={STORE_URL} aria-label={'Ver en tienda: ' + name}>
                  Ver en tienda <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="section-action"><Button href={STORE_URL} icon={ShoppingBag}>Ver catálogo completo</Button></div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about" id="nosotros" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-photo"><Photo name="nosotros" alt="Una familia comparte un juego de formas en una mesa de madera" width={900} height={675} /></div>
        <div className="about-copy">
          <Sparkle size={36} aria-hidden="true" />
          <h2 id="about-title">Creemos en el poder del juego</h2>
          <p>En Pikabú creemos que cada momento de juego puede convertirse en una oportunidad para aprender, imaginar y descubrir.</p>
          <p>Nuestra propuesta reúne juguetes didácticos que invitan a los pequeños a explorar nuevas experiencias, desarrollar su creatividad y compartir momentos especiales en familia.</p>
          <p className="about-note">Porque aprender también puede ser una gran aventura.</p>
        </div>
      </div>
    </section>
  )
}

function HowToBuy() {
  return (
    <section className="section how" id="como-comprar" aria-labelledby="how-title">
      <div className="container">
        <div className="section-head"><h2 id="how-title">¡Tu próximo juego está a unos clics!</h2></div>
        <ol className="steps">
          {steps.map(({ icon: Icon, color, title, text }, index) => (
            <li className="step" key={title}>
              <span className={'icon-tile tone-' + color}><Icon size={26} aria-hidden="true" /></span>
              <div><h3><span className="step-number" aria-hidden="true">0{index + 1}.</span> {title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
        <div className="section-action"><Button href={STORE_URL} icon={ShoppingBag}>Ir a la tienda virtual</Button></div>
      </div>
    </section>
  )
}

function Community() {
  return (
    <section className="section community" aria-labelledby="community-title">
      <div className="container">
        <div className="community-head">
          <div className="section-head">
            <h2 id="community-title">¡Únete al mundo Pikabú!</h2>
            <p>Descubre nuevas ideas para jugar, novedades, recomendaciones y momentos llenos de diversión en nuestras redes sociales.</p>
          </div>
          <Button href={INSTAGRAM_URL} icon={Camera} variant="outline">Síguenos en Instagram</Button>
        </div>
        <div className="gallery">
          {gallery.map(([name, alt]) => <Photo name={name} alt={alt} key={name} />)}
        </div>
      </div>
    </section>
  )
}

function FinalCall() {
  return (
    <section className="section final-call" aria-labelledby="call-title">
      <div className="container call-panel">
        <Sparkles className="call-stars" size={104} strokeWidth={1.25} aria-hidden="true" />
        <FlaskConical className="call-flask" size={112} strokeWidth={1.15} aria-hidden="true" />
        <h2 id="call-title">¡Es hora de jugar!</h2>
        <p>Encuentra el próximo juguete favorito de tus pequeños y descubre nuevas formas de aprender jugando.</p>
        <div className="actions">
          <Button href={STORE_URL} icon={ShoppingBag}>Visitar tienda virtual</Button>
          <Button href={WHATSAPP_URL} icon={MessageCircle} variant="outline">Consultar por WhatsApp</Button>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand />
            <p className="footer-motto">Aprendo jugando.</p>
            <p className="footer-detail"><MapPin size={17} aria-hidden="true" /> Lima, Perú</p>
            <p className="footer-detail"><Truck size={17} aria-hidden="true" /> Envíos a todo el Perú.</p>
          </div>
          <nav aria-label="Navegación del pie de página">
            <h3>Explora Pikabú</h3>
            {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="footer-links">
            <h3>Encuéntranos</h3>
            <a href={STORE_URL}><ShoppingBag size={18} aria-hidden="true" /> Tienda virtual</a>
            <a href={WHATSAPP_URL}><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a>
            <a href={INSTAGRAM_URL}><Camera size={18} aria-hidden="true" /> Instagram</a>
          </div>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Pikabú</small>
          <small>Desarrollado por Kafka Tech</small>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Benefits />
        <Categories />
        <Favorites />
        <About />
        <HowToBuy />
        <Community />
        <FinalCall />
      </main>
      <Footer />
      <a className="floating-contact" href={WHATSAPP_URL} aria-label="Escribir a Pikabú por WhatsApp">
        <MessageCircle size={25} aria-hidden="true" />
      </a>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
