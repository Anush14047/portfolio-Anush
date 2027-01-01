import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Camera, CircleDot, Code2, Sparkles, Globe2, Layers3, MonitorSmartphone, UserRound } from 'lucide-react'

const projects = [
  { number: '01', title: 'Hotel Website Concept', category: 'WEB DESIGN · FRONTEND', description: 'A premium hospitality website concept focused on elegant presentation, clear navigation and a refined booking journey.', tags: ['React', 'TypeScript', 'Responsive UI'], style: 'hotel' },
  { number: '02', title: 'AI-powered SEO Content Workflow', category: 'AI · CONTENT SYSTEM', description: 'A structured workflow for research, content planning and SEO-focused production with AI-assisted tools.', tags: ['AI Tools', 'SEO', 'Research'], style: 'ai' },
]
const skills = [
  { icon: Code2, name: 'Web development', detail: 'HTML · CSS · JavaScript · React' },
  { icon: MonitorSmartphone, name: 'Responsive websites', detail: 'Landing pages · Business websites' },
  { icon: Sparkles, name: 'AI tools & workflows', detail: 'AI-assisted building · Prompting' },
  { icon: Layers3, name: 'Digital experience', detail: 'UI thinking · SEO · Content systems' },
]
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)
  return <div className="portfolio" id="home">
    <div className="starfield" aria-hidden="true" />
    <header className="navbar wrap">
      <a className="brand" href="#home" onClick={close}><span className="brand-mark">A</span><span className="brand-name">ANUSH<span className="brand-dot">.</span></span></a>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#about" onClick={close}>About</a><a href="#skills" onClick={close}>Skills</a><a href="#dashboard" onClick={close}>Dashboard</a><a href="#contact" onClick={close}>Contact</a>
      </nav>
      <div className="nav-icons"><a href="https://github.com/Anush14047" target="_blank" rel="noreferrer" aria-label="GitHub"><Camera size={17}/></a><a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><CircleDot size={17}/></a><a href="mailto:YOUR_EMAIL@example.com" aria-label="Email"><Mail size={18}/></a></div>
    </header>
    <main>
      <section className="hero wrap">
        <div className="hero-content">
          <div className="availability"><span/> SYSTEMS ONLINE</div>
          <h1>ANUSH<span className="hero-accent">.</span></h1>
          <p className="hero-subtitle">Creative Developer &amp; Computer Science Student building thoughtful digital experiences at the intersection of design, technology and code.</p>
          <div className="hero-actions"><a className="primary-btn" href="#about">Enter</a><a className="secondary-btn" href="#contact">Get in touch <ArrowRight size={16}/></a></div>
        </div>
        <a href="#about" className="scroll-cue">SCROLL <ArrowDown size={13}/></a>
      </section>
      <section className="about wrap" id="about">
        <div className="section-top"><span>01 / ABOUT ME</span><span>A LITTLE INTRODUCTION</span></div>
        <div className="about-grid">
          <div className="about-copy">
            <h2><span className="section-icon"><UserRound size={23}/></span> About ME</h2>
            <p className="gradient-copy">Computer Science and Engineering student exploring the world of web development, AI tools and creative technology.</p>
            <p>I enjoy learning by building — from responsive website concepts and interfaces to practical AI-powered workflows. I’m focused on turning ideas into clear, useful digital experiences while growing my technical skills.</p>
            <p>Currently exploring modern frontend development, creative problem-solving and ways technology can help businesses build a stronger digital presence.</p>
            <div className="about-rule"/>
            <h3 className="focus-title">Focus Areas</h3>
            <div className="focus-grid"><span>Web Development</span><span>AI &amp; Automation</span><span>UI / UX Design</span><span>SEO &amp; Content</span><span>Creative Technology</span><span>Digital Projects</span></div>
          </div>
          <div className="profile-visual">
            <div className="profile-frame"><div className="profile-glow"/><div className="profile-monogram">A<span>.</span></div><div className="profile-caption">WAVING HI <span>✳</span></div></div>
            <span className="profile-note">CURRENTLY BUILDING<br/>AND LEARNING ↗</span>
          </div>
        </div>
      </section>
      <section className="skills wrap" id="skills">
        <div className="section-top"><span>02 / SKILLS</span><span>TOOLS &amp; CAPABILITIES</span></div>
        <div className="skills-heading"><h2>Curious by nature.<br/><span>Building by practice.</span></h2><p>A growing toolkit shaped by experimentation, hands-on projects and continuous learning.</p></div>
        <div className="skill-cards">{skills.map(({icon: Icon, name, detail}, i) => <div className="skill-card" key={name}><span className="skill-num">0{i+1}</span><div className="skill-icon"><Icon size={21}/></div><div><h3>{name}</h3><p>{detail}</p></div><ArrowUpRight className="skill-arrow" size={17}/></div>)}</div>
      </section>
      <section className="dashboard wrap" id="dashboard">
        <div className="section-top"><span>03 / DASHBOARD</span><span>SELECTED WORK &amp; EXPLORATIONS</span></div>
        <div className="dashboard-heading"><h2>Things I’m<br/><span>working on.</span></h2><p>A snapshot of projects and experiments I’ve been learning through.</p></div>
        <div className="project-grid">{projects.map(p => <article className="project-card" key={p.number}>
          <div className={'project-art '+p.style}>
            {p.style === 'hotel' ? <div className="hotel-art"><small>THE</small><strong>MONROE<br/><i>HOUSE</i></strong><span>AN ADDRESS TO REMEMBER</span></div> : <div className="workflow-art"><div className="workflow-icon"><Sparkles size={27}/></div><div className="workflow-steps"><span>RESEARCH</span><b>→</b><span>CREATE</span><b>→</b><span>REFINE</span></div><div className="workflow-glow"/></div>}
            <span className="project-index">{p.number} / CONCEPT</span>
          </div>
          <div className="project-details"><div className="project-category">{p.category}</div><div className="project-title-row"><h3>{p.title}</h3><a href="#contact" aria-label={'Ask about '+p.title}><ArrowUpRight size={19}/></a></div><p>{p.description}</p><div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div></div>
        </article>)}</div>
        <p className="project-disclaimer">Concept work and explorations — live demos and repositories will be added as projects are published.</p>
      </section>
      <section className="contact wrap" id="contact">
        <div className="section-top"><span>04 / CONTACT</span><span>LET’S CONNECT</span></div>
        <div className="contact-panel"><div className="contact-orb"/><p>HAVE A PROJECT OR AN IDEA?</p><h2>Let’s make<br/><span>it happen.</span></h2><a className="secondary-btn" href="mailto:YOUR_EMAIL@example.com?subject=Let's%20work%20together">Get in touch <ArrowUpRight size={17}/></a></div>
        <div className="contact-meta"><span>Open to collaborations, freelance projects and learning opportunities.</span><span><Globe2 size={15}/> Chennai, India</span></div>
      </section>
    </main>
    <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">A</span><span className="brand-name">ANUSH<span className="brand-dot">.</span></span></a><span>© 2027 ANUSH. BUILT WITH CURIOSITY.</span><div className="social-links"><a href="https://github.com/Anush14047" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:YOUR_EMAIL@example.com" aria-label="Email"><Mail size={17}/></a></div></footer>
  </div>
}
