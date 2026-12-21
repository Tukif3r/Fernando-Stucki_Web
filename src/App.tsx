import { useEffect, useState, type CSSProperties } from 'react'
import {
  ArrowDownRight, ArrowUpRight, ClipboardCheck, CloudRain, Dna, FileText,
  FlaskConical, Leaf, Mail, MapPinned, Menu, MessageCircle, Microscope,
  Sprout, X,
} from 'lucide-react'
import './App.css'

type Job = { title: string; company: string; period: string; description: string }

const NAV = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'formacion', label: 'Formación' },
  { id: 'publicaciones', label: 'Publicaciones' },
  { id: 'contacto', label: 'Contacto' },
]
const DRIVE_URL = 'https://drive.google.com/drive/folders/1ypJcovJRL5Bnxss0rj47-UDloIv7b3nC?usp=sharing'
const LINKEDIN_URL = 'https://www.linkedin.com/in/fernandomstucki/'
const STK_POST_URL = 'https://www.linkedin.com/feed/update/urn:li:activity:7540639767630180352/'
const EMAIL = 'fernando.m.stucki@gmail.com'
const PHONE = '595995631154'
const whatsapp = (message: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`

const messages = {
  general: 'Hola Fernando, llegué desde tu página de Contacto STK y quisiera hacerte una consulta.',
  pilot: 'Hola Fernando, llegué desde tu página de Contacto STK. Me interesa conocer STK Agro Intelligence y los requisitos para participar en el programa piloto.',
  research: 'Hola Fernando, llegué desde tu página de Contacto STK. Me gustaría conversar sobre una posible colaboración en investigación, biotecnología o innovación agrícola.',
  opportunities: 'Hola Fernando, llegué desde tu página de Contacto STK. Quisiera conversar sobre una oportunidad profesional o un proyecto en el sector agropecuario.',
}

const jobs: Job[] = [
  { title: 'Mantenimiento de Caballerizas', company: 'Sinergy Cloning S.A.', period: '2024', description: 'Responsable del cuidado, higiene y alimentación de equinos de polo, además del traslado de animales y mantenimiento preventivo de las instalaciones.' },
  { title: 'Servicios de Jardinería y Paisajismo', company: 'Independiente', period: '2022–2023', description: 'Diseño, mantenimiento y reparación de áreas verdes y piscinas, con atención directa a clientes en zonas residenciales y ejecución de trabajos de paisajismo.' },
  { title: 'Encargado General – Producción Agrícola', company: 'Establecimiento Rural', period: '2016–2021', description: 'Supervisión de 600 hectáreas, coordinación de personal, gestión administrativa y ejecución de ensayos experimentales en soja y sorgo, orientados a la mejora productiva.' },
  { title: 'Operario Agrícola', company: 'Producción Agrícola', period: '2014–2015', description: 'Desempeño en tareas agroproductivas y mantenimiento de predios rurales, con participación en siembra, desmalezado, control fitosanitario y cuidado de instalaciones.' },
]

const publications = [
  {
    title: 'Roya asiática: una vulnerabilidad del sistema productivo',
    area: 'Fitopatología · Genética',
    image: '/editorial/roya-asiatica.png',
    description: 'El desafío de integrar genética, prevención, trazabilidad y tecnología frente al riesgo sanitario de la soja.',
  },
  {
    title: 'Semilla de soja: ¿precio o valor?',
    area: 'Comercialización agraria',
    image: '/editorial/semilla-soja.webp',
    description: 'Una reflexión sobre calidad, información y confianza en las decisiones de compra de semillas.',
  },
  {
    title: '¿La tecnología nos hace menos necesarios como agrónomos?',
    area: 'AgTech · Criterio profesional',
    image: '/editorial/criterio-agronomico.webp',
    description: 'Cómo aprovechar los datos, sensores y modelos sin perder de vista el criterio agronómico.',
  },
  {
    title: 'DJI M3M: del vuelo a la decisión',
    area: 'Teledetección · Drones',
    image: '/editorial/dji-m3m.webp',
    description: 'El recorrido de la captura multiespectral a la interpretación y la toma de decisiones.',
  },
]

const features = [
  { Icon: MapPinned, title: 'Gestión de lotes y campañas', text: 'Organización del historial de cada establecimiento.' },
  { Icon: ClipboardCheck, title: 'Trazabilidad de labores', text: 'Registro de actividades y aplicaciones agrícolas.' },
  { Icon: CloudRain, title: 'Seguimiento de lluvias', text: 'Registro y consulta de datos pluviométricos.' },
  { Icon: FlaskConical, title: 'Inteligencia agronómica', text: 'Interpretación preliminar de suelos y apoyo a decisiones.' },
]

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    let frame = 0
    const handleScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        let current = 'inicio'
        const threshold = window.innerHeight * 0.23 + 64
        for (const item of NAV) {
          const el = document.getElementById(item.id)
          if (el && el.getBoundingClientRect().top <= threshold) current = item.id
        }
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) current = 'contacto'
        setActiveSection(current)
        setScrollY(window.scrollY)
        frame = 0
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isMenuOpen])

  const navigate = (id: string) => {
    setActiveSection(id)
    setIsMenuOpen(false)
  }

  const parallax = Math.min(scrollY * 0.18, 170)

  return (
    <div className="site" style={{ '--parallax': `${parallax}px` } as CSSProperties}>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <div className="agro-backdrop" aria-hidden="true">
        <div className="agro-photo" />
        <div className="agro-haze" />
        <div className="field-motion field-motion-one" />
        <div className="field-motion field-motion-two" />
      </div>

      <nav className="nav" aria-label="Navegación principal">
        <div className="container nav-inner">
          <a className="brand" href="#inicio" onClick={() => navigate('inicio')} aria-label="Ir al inicio de Contacto STK">Contacto STK</a>
          <div className="desktop-menu">
            {NAV.map(item => <a className={activeSection === item.id ? 'nav-link active' : 'nav-link'} key={item.id} href={`#${item.id}`} aria-current={activeSection === item.id ? 'location' : undefined} onClick={() => navigate(item.id)}>{item.label}</a>)}
          </div>
          <button className="menu-button" type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={isMenuOpen} aria-controls="mobile-navigation">{isMenuOpen ? <X size={23} /> : <Menu size={23} />}</button>
        </div>
        <div id="mobile-navigation" className="mobile-menu" hidden={!isMenuOpen}>
          {NAV.map(item => <a key={item.id} className={activeSection === item.id ? 'active' : ''} href={`#${item.id}`} aria-current={activeSection === item.id ? 'location' : undefined} onClick={() => navigate(item.id)}>{item.label}</a>)}
        </div>
      </nav>

      <main id="contenido">
        <section id="inicio" className="hero section container">
          <div className="hero-layout">
            <div className="hero-content">
              <div className="eyebrow"><Leaf size={15} aria-hidden="true" /> Estudiante de Ingeniería Agronómica · USC</div>
              <h1>Agro <span>×</span> Science <b>×</b> Technology</h1>
              <p className="hero-copy">Experiencia en producción agrícola y una visión orientada a la agricultura de precisión, los datos y la biotecnología. Desarrollo proyectos AgTech que conectan la innovación con las necesidades reales del campo.</p>
              <div className="actions">
                <a className="primary" href="#proyectos" onClick={() => navigate('proyectos')}>Conocé mis proyectos <ArrowDownRight size={17} aria-hidden="true" /></a>
                <a className="secondary" href="#contacto" onClick={() => navigate('contacto')}>Contactar</a>
                <a className="document-button" href={DRIVE_URL} target="_blank" rel="noopener noreferrer"><FileText size={17} aria-hidden="true" /> CV &amp; Certificaciones <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
              <div className="hero-meta"><span>📍 Encarnación, Itapúa — Paraguay</span><span aria-hidden="true">•</span><span>Proyectos en desarrollo</span></div>
            </div>
            <div className="portrait-wrap">
              <div className="portrait-glow" />
              <div className="portrait-card">
                <img src="/fernando-stucki.png" alt="Fernando Stucki" width={1422} height={1106} fetchPriority="high" />
                <div className="portrait-caption"><strong>Fernando Stucki</strong><span>Agronomía · Biotecnología · Tecnología</span></div>
              </div>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true"><span /> Desplazate para explorar</div>
        </section>

        <section id="sobre-mi" className="section divider glass-section">
          <div className="container two-col">
            <div>
              <h2>Sobre mí</h2>
              <div className="copy">
                <p>Estudiante de Ingeniería Agronómica en la Universidad San Carlos, con experiencia previa en agricultura y operaciones rurales.</p>
                <p>Mi interés profesional se centra en agricultura de precisión, análisis de datos agronómicos, monitoreo de cultivos y biotecnología vegetal.</p>
                <p>Desarrollo STK Agro Intelligence como proyecto independiente de gestión e inteligencia agronómica, con especial interés en su validación en condiciones productivas de Itapúa, Paraguay.</p>
              </div>
            </div>
            <div className="cards">
              <Info icon="🌱" title="Agricultura" text="Experiencia integral en producción agrícola y operaciones rurales." />
              <Info icon="⌁" title="Precisión" text="Agricultura de precisión, monitoreo y drones multiespectrales." />
              <Info icon={<Dna size={26} />} title="Biotecnología" text="Interés en genética vegetal, microbiología y bioinsumos." />
              <Info icon="⚙" title="AgTech" text="Desarrollo de proyectos propios de gestión y datos agrícolas." />
            </div>
          </div>
        </section>

        <section id="proyectos" className="section project-section divider">
          <div className="container">
            <div className="section-heading project-heading">
              <h2>Proyectos e innovación</h2>
              <p>Tecnología aplicada a los desafíos reales de la producción.</p>
            </div>
            <article className="project-feature">
              <div className="project-main">
                <div className="project-identity">
                  <div className="project-logo"><img src="/stk-agro-intelligence.webp" alt="Logo original de STK Agro Intelligence" width={1024} height={573} loading="lazy" /></div>
                  <div>
                    <span className="pilot-label"><span aria-hidden="true" /> Fase piloto</span>
                    <h3>STK Agro Intelligence</h3>
                    <p className="project-tagline">De los datos del campo a las decisiones agronómicas.</p>
                  </div>
                </div>
                <p className="project-description">Una plataforma independiente en desarrollo para productores e ingenieros agrónomos, que reúne la gestión agrícola, la trazabilidad y herramientas preliminares de apoyo al criterio profesional.</p>
                <div className="project-actions">
                  <a className="project-primary" href={whatsapp(messages.pilot)} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true" /> Consultar por el piloto <ArrowUpRight size={16} aria-hidden="true" /></a>
                  <a className="project-secondary" href={STK_POST_URL} target="_blank" rel="noopener noreferrer">Conocé la presentación <ArrowUpRight size={16} aria-hidden="true" /></a>
                </div>
                <p className="project-note">Proyecto en validación. El motor agronómico orienta la toma de decisiones y no reemplaza el criterio del profesional responsable. Acceso al piloto por invitación.</p>
              </div>
              <div className="project-features">
                {features.map(({ Icon, title, text }) => (
                  <div className="project-feature-item" key={title}>
                    <span className="feature-icon"><Icon size={23} strokeWidth={1.8} aria-hidden="true" /></span>
                    <div><h4>{title}</h4><p>{text}</p></div>
                  </div>
                ))}
              </div>
            </article>
            <div className="innovation-grid">
              <article className="innovation-card">
                <Microscope size={26} strokeWidth={1.7} aria-hidden="true" />
                <div><h3>Biotecnología e investigación</h3><p>Interés en mejoramiento genético, microbiología agrícola y bioinsumos. Abierto a proyectos de investigación y colaboraciones técnicas.</p></div>
                <a href={whatsapp(messages.research)} target="_blank" rel="noopener noreferrer">Conversemos <ArrowUpRight size={16} aria-hidden="true" /></a>
              </article>
              <article className="innovation-card">
                <Sprout size={26} strokeWidth={1.7} aria-hidden="true" />
                <div><h3>STK Agro Visual</h3><p>Divulgación técnica y científica sobre agronomía, innovación y agricultura de precisión.</p></div>
                <a href="#publicaciones" onClick={() => navigate('publicaciones')}>Ver publicaciones <ArrowDownRight size={16} aria-hidden="true" /></a>
              </article>
            </div>
          </div>
        </section>

        <section id="experiencia" className="section divider white">
          <div className="container">
            <h2>Experiencia Profesional</h2>
            <div className="timeline">{jobs.map((job, i) => <article className="job" key={job.title}><div className="dot"/><div><div className="job-head"><h3>{job.title}</h3><span>{job.period}</span></div><strong>{job.company}</strong><p>{job.description}</p></div>{i < jobs.length - 1 && <div className="line"/>}</article>)}</div>
          </div>
        </section>

        <section id="habilidades" className="section divider glass-section">
          <div className="container">
            <h2>Habilidades Técnicas</h2>
            <div className="skills-grid">
              <SkillGroup title="Competencias" items={['Producción agrícola integral','Mantenimiento rural y predial','Maquinaria agrícola','Ensayos experimentales','Agricultura de precisión','Análisis de datos agronómicos','Monitoreo de cultivos']} />
              <SkillGroup title="Tecnologías e intereses" items={['Drones multiespectrales','Agricultura digital y trazabilidad','Software Office','Gestión de bases de datos','Comunicación técnica','Genética y biotecnología vegetal','Microbiología agrícola y bioinsumos']} />
            </div>
            <div className="languages"><h3>Idiomas</h3><div><span>Español</span><small>Nativo</small></div><div><span>Inglés</span><small>Avanzado</small></div></div>
          </div>
        </section>

        <section id="formacion" className="section divider white">
          <div className="container">
            <h2>Formación Académica</h2>
            <div className="education"><div className="edu-card"><div><h3>Ingeniería Agronómica</h3><strong>Universidad San Carlos</strong><p>Carrera actualmente en curso, iniciada en 2025.</p></div><span>En curso</span></div><div className="edu-card"><div><h3>Secundaria Completa</h3><strong>Instituto San José D-48</strong><p>2007–2013</p></div><span>Finalizada</span></div></div>
            <div className="cert"><h3>Certificación / formación complementaria</h3><p>Operación de drones multiespectrales orientada a agricultura de precisión.</p></div>
          </div>
        </section>

        <section className="documents-section section divider">
          <div className="container document-panel">
            <div><span className="section-kicker">DOCUMENTACIÓN PROFESIONAL</span><h2>CV &amp; Certificaciones</h2><p>Accedé a mi CV y a la documentación que respalda mi formación: certificación de drones, capacitaciones del INTA y constancias de participación en charlas técnicas de AIAP, entre otros materiales.</p></div>
            <a className="drive-cta" href={DRIVE_URL} target="_blank" rel="noopener noreferrer"><span><FileText size={21} aria-hidden="true" /> Abrir carpeta de Drive</span><ArrowUpRight size={21} aria-hidden="true" /></a>
          </div>
        </section>

        <section id="publicaciones" className="section divider editorial-section">
          <div className="container">
            <div className="section-heading editorial-heading">
              <div><h2>Publicaciones destacadas</h2><p>STK Agro Visual · Agronomía, ciencia y tecnología.</p></div>
              <a className="editorial-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">Más contenido en LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="editorial-grid">
              {publications.map(post => (
                <article className="editorial-card" key={post.title}>
                  <a className="editorial-image" href={post.image} target="_blank" rel="noopener noreferrer" aria-label={`Abrir infografía completa: ${post.title}`}>
                    <img src={post.image} alt={`Infografía: ${post.title}`} loading="lazy" />
                    <span className="image-open"><ArrowUpRight size={19} aria-hidden="true" /></span>
                  </a>
                  <div className="editorial-copy">
                    <span className="editorial-area">{post.area}</span>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                    <a href={post.image} target="_blank" rel="noopener noreferrer">Ver infografía <ArrowUpRight size={15} aria-hidden="true" /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="section divider glass-section">
          <div className="container">
            <div className="contact-intro"><h2>Trabajemos juntos</h2><p>Estoy abierto a colaboraciones, proyectos de investigación y oportunidades profesionales vinculadas al agro y la innovación tecnológica.</p></div>
            <div className="intent-panel">
              <h3>Elegí el motivo de tu consulta</h3>
              <div className="intent-grid">
                <a href={whatsapp(messages.pilot)} target="_blank" rel="noopener noreferrer"><span><MessageCircle size={19} aria-hidden="true" /><strong>STK Agro Intelligence</strong></span><small>Conocer o participar en el piloto</small><ArrowUpRight size={17} aria-hidden="true" /></a>
                <a href={whatsapp(messages.research)} target="_blank" rel="noopener noreferrer"><span><Microscope size={19} aria-hidden="true" /><strong>Investigación y alianzas</strong></span><small>Proponer una colaboración</small><ArrowUpRight size={17} aria-hidden="true" /></a>
                <a href={whatsapp(messages.opportunities)} target="_blank" rel="noopener noreferrer"><span><Sprout size={19} aria-hidden="true" /><strong>Contacto profesional</strong></span><small>Proyectos y oportunidades</small><ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
              <p className="intent-note">Se abrirá WhatsApp con un mensaje que podés revisar y enviar vos mismo.</p>
            </div>
            <div className="contact-grid">
              <a href={`mailto:${EMAIL}`}><span><Mail size={20} aria-hidden="true" /></span><strong>Email</strong><small>{EMAIL}</small></a>
              <a href={whatsapp(messages.general)} target="_blank" rel="noopener noreferrer"><span><MessageCircle size={20} aria-hidden="true" /></span><strong>WhatsApp Business</strong><small>+595 995 631154</small></a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><span aria-hidden="true">in</span><strong>LinkedIn</strong><small>Fernando Stucki</small></a>
            </div>
            <div className="location">📍 Encarnación, Itapúa — Paraguay</div>
          </div>
        </section>
      </main>
      <footer><div className="container">© {new Date().getFullYear()} Fernando Stucki · Agro × Science × Technology</div></footer>
    </div>
  )
}

function Info({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return <div className="info"><div className="icon" aria-hidden="true">{icon}</div><h3>{title}</h3><p>{text}</p></div>
}
function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return <div><h3 className="skill-title">{title}</h3><ul>{items.map(x => <li key={x}>{x}</li>)}</ul></div>
}

export default App
