import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowUpRight, FileText, Leaf, Menu, X } from 'lucide-react'
import './App.css'

type Job = { title: string; company: string; period: string; description: string }

const sections = ['inicio', 'sobre-mi', 'experiencia', 'habilidades', 'formacion', 'contacto']
const DRIVE_URL = 'https://drive.google.com/drive/folders/1ypJcovJRL5Bnxss0rj47-UDloIv7b3nC?usp=sharing'

const jobs: Job[] = [
  { title: 'Mantenimiento de Caballerizas', company: 'Sinergy Cloning S.A.', period: '2024', description: 'Responsable del cuidado, higiene y alimentación de equinos de polo, además del traslado de animales y mantenimiento preventivo de las instalaciones.' },
  { title: 'Servicios de Jardinería y Paisajismo', company: 'Independiente', period: '2022–2023', description: 'Diseño, mantenimiento y reparación de áreas verdes y piscinas, con atención directa a clientes en zonas residenciales y ejecución de trabajos de paisajismo.' },
  { title: 'Encargado General – Producción Agrícola', company: 'Establecimiento Rural', period: '2016–2021', description: 'Supervisión de 600 hectáreas, coordinación de personal, gestión administrativa y ejecución de ensayos experimentales en soja y sorgo, orientados a la mejora productiva.' },
  { title: 'Operario Agrícola', company: 'Producción Agrícola', period: '2014–2015', description: 'Desempeño en tareas agroproductivas y mantenimiento de predios rurales, con participación en siembra, desmalezado, control fitosanitario y cuidado de instalaciones.' },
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
        const y = window.scrollY + 120
        for (const id of sections) {
          const el = document.getElementById(id)
          if (el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
            setActiveSection(id)
            break
          }
        }
        setScrollY(window.scrollY)
        frame = 0
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActiveSection(id)
    setIsMenuOpen(false)
  }

  const parallax = Math.min(scrollY * 0.18, 170)
  const tractorOffset = Math.min(scrollY * 0.42, 520)

  return (
    <div className="site" style={{ '--parallax': `${parallax}px`, '--tractor-offset': `${tractorOffset}px` } as React.CSSProperties}>
      <div className="agro-backdrop" aria-hidden="true">
        <div className="agro-photo" />
        <div className="agro-haze" />
        <div className="field-motion field-motion-one" />
        <div className="field-motion field-motion-two" />
      </div>

      <nav className="nav">
        <div className="container nav-inner">
          <button className="brand" onClick={() => scrollTo('inicio')} aria-label="Ir al inicio">Contacto STK</button>
          <div className="desktop-menu">
            {sections.map((item) => <button className={activeSection === item ? 'nav-link active' : 'nav-link'} key={item} onClick={() => scrollTo(item)}>{item.replace('-', ' ')}</button>)}
          </div>
          <button className="menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}>{isMenuOpen ? <X size={23} /> : <Menu size={23} />}</button>
        </div>
        {isMenuOpen && <div className="mobile-menu">{sections.map((item) => <button key={item} onClick={() => scrollTo(item)}>{item.replace('-', ' ')}</button>)}</div>}
      </nav>

      <main>
        <section id="inicio" className="hero section container">
          <div className="hero-layout">
            <div className="hero-content">
              <div className="eyebrow"><Leaf size={15} /> Estudiante de Ingeniería Agronómica · USC</div>
              <h1>Agro <span>×</span> Science <b>×</b> Technology</h1>
              <p className="hero-copy">Estudiante de Ingeniería Agronómica, con experiencia en producción agrícola y un fuerte interés en agricultura de precisión, análisis de datos y drones multiespectrales. Explorando la intersección entre agronomía y tecnología.</p>
              <div className="actions">
                <button className="primary" onClick={() => scrollTo('sobre-mi')}>Conocé mi trabajo</button>
                <button className="secondary" onClick={() => scrollTo('contacto')}>Contactar</button>
                <a className="document-button" href={DRIVE_URL} target="_blank" rel="noreferrer"><FileText size={17} /> CV &amp; Certificaciones <ArrowUpRight size={15} /></a>
              </div>
              <div className="hero-meta"><span>📍 Encarnación, Itapúa — Paraguay</span><span>•</span><span>Proyectos en desarrollo</span></div>
            </div>
            <div className="portrait-wrap">
              <div className="portrait-glow" />
              <div className="portrait-card">
                <img src="/fernando-stucki.jpg" alt="Fernando Stucki" />
                <div className="portrait-caption"><strong>Fernando Stucki</strong><span>Agronomía · Precisión · Tecnología</span></div>
              </div>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true"><span /> Desplazate para explorar</div>
        </section>

        <section id="sobre-mi" className="section divider glass-section">
          <div className="container two-col">
            <div><h2>Sobre mí</h2><div className="copy"><p>Estudiante de Ingeniería Agronómica en la Universidad San Carlos, con experiencia previa en agricultura y operaciones rurales.</p><p>Mi interés profesional se centra en agricultura de precisión, análisis de datos agronómicos, monitoreo de cultivos y tecnologías aplicadas al sector agropecuario.</p><p>También desarrollo y planifico proyectos propios vinculados con AgTech, agricultura de precisión y biotecnología, con especial interés en su aplicación futura en Itapúa, Paraguay.</p></div></div>
            <div className="cards">
              <Info icon="🌱" title="Agricultura" text="Experiencia integral en producción agrícola y operaciones rurales." />
              <Info icon="⌁" title="Precisión" text="Agricultura de precisión y análisis de datos agronómicos." />
              <Info icon="◈" title="Drones" text="Interés y formación práctica en drones multiespectrales." />
              <Info icon="⚙" title="AgTech" text="Proyectos propios en planificación y desarrollo." />
            </div>
          </div>
        </section>

        <section id="experiencia" className="section divider white"><div className="container"><h2>Experiencia Profesional</h2><div className="timeline">{jobs.map((job, i) => <article className="job" key={job.title}><div className="dot"/><div><div className="job-head"><h3>{job.title}</h3><span>{job.period}</span></div><strong>{job.company}</strong><p>{job.description}</p></div>{i < jobs.length - 1 && <div className="line"/>}</article>)}</div></div></section>

        <section id="habilidades" className="section divider glass-section"><div className="container"><h2>Habilidades Técnicas</h2><div className="skills-grid"><SkillGroup title="Competencias" items={['Producción agrícola integral','Mantenimiento rural y predial','Maquinaria agrícola','Ensayos experimentales','Agricultura de precisión','Análisis de datos agronómicos','Monitoreo de cultivos']} /><SkillGroup title="Tecnologías e intereses" items={['Drones multiespectrales','Agricultura de precisión','Monitoreo de cultivos','Análisis de datos agronómicos','Software Office','Gestión de bases de datos','Comunicación técnica']} /></div><div className="languages"><h3>Idiomas</h3><div><span>Español</span><small>Nativo</small></div><div><span>Inglés</span><small>Avanzado</small></div></div></div></section>

        <section id="formacion" className="section divider white"><div className="container"><h2>Formación Académica</h2><div className="education"><div className="edu-card"><div><h3>Ingeniería Agronómica</h3><strong>Universidad San Carlos</strong><p>Carrera actualmente en curso, iniciada en 2025.</p></div><span>En curso</span></div><div className="edu-card"><div><h3>Secundaria Completa</h3><strong>Instituto San José D-48</strong><p>2007–2013</p></div><span>Finalizada</span></div></div><div className="cert"><h3>Certificación / formación complementaria</h3><p>Operación de drones multiespectrales orientada a agricultura de precisión.</p></div></div></section>

        <section className="documents-section section divider">
          <div className="container document-panel">
            <div><span className="section-kicker">DOCUMENTACIÓN PROFESIONAL</span><h2>CV &amp; Certificaciones</h2><p>Accedé a mi CV y a la documentación que respalda mi formación: certificación de drones, capacitaciones del INTA y constancias de participación en charlas técnicas de AIAP, entre otros materiales.</p></div>
            <a className="drive-cta" href={DRIVE_URL} target="_blank" rel="noreferrer"><span><FileText size={21} /> Abrir carpeta de Drive</span><ArrowUpRight size={21} /></a>
          </div>
        </section>

        <section id="contacto" className="section divider glass-section"><div className="container"><div className="contact-intro"><h2>Trabajemos Juntos</h2><p>Disponible para colaboraciones, consultoría y nuevas oportunidades relacionadas con el sector agropecuario y tecnológico.</p></div><div className="contact-grid"><a href="mailto:fernando.m.stucki@gmail.com"><span>✉</span><strong>Email</strong><small>fernando.m.stucki@gmail.com</small></a><a href="https://wa.me/595995631154" target="_blank" rel="noreferrer"><span>◉</span><strong>WhatsApp</strong><small>+595 995 631154</small></a><a href="https://www.linkedin.com" target="_blank" rel="noreferrer"><span>in</span><strong>LinkedIn</strong><small>Fernando Stucki</small></a></div><div className="location">📍 Encarnación, Itapúa — Paraguay</div></div></section>
      </main>
      <footer><div className="container">© 2026 Fernando Stucki · Agro × Science × Technology</div></footer>
    </div>
  )
}

function Info({ icon, title, text }: { icon: string; title: string; text: string }) { return <div className="info"><div className="icon">{icon}</div><h3>{title}</h3><p>{text}</p></div> }
function SkillGroup({ title, items }: { title: string; items: string[] }) { return <div><h3 className="skill-title">{title}</h3><ul>{items.map(x => <li key={x}>{x}</li>)}</ul></div> }

export default App
