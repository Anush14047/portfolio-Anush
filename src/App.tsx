import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Sparkles, Globe2, Layers3, MonitorSmartphone, ExternalLink } from 'lucide-react'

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
  return <div className="portfolio">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="navbar wrap">
      <a className="brand" href="#home" onClick={close}>anush<span>.</span></a>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#work" onClick={close}>Work</a><a href="#about" onClick={close}>About</a><a href="#skills" onClick={close}>Skills</a><a href="#contact" onClick={close}>Contact</a>
      </nav>
      <a className="nav-cta" href="mailto:YOUR_EMAIL@example.com">Let's talk <ArrowUpRight size={15}/></a>
    </header>
    <main>
      <section className="hero wrap" id="home">
        <div className="hero-main">
          <div className="availability"><span /> AVAILABLE FOR PROJECTS & OPPORTUNITIES</div>
          <p className="hero-overline">HELLO, I'M ANUSH — DEVELOPER & CREATOR</p>
          <h1>Turning ideas<br/>into <span>digital</span><br/>experiences<span className="period">.</span></h1>
          <div className="hero-bottom">
            <p>I build thoughtful websites and explore how modern technology and AI can turn ideas into useful experiences.</p>
            <a className="primary-btn" href="#work">Explore my work <ArrowUpRight size={17}/></a>
          </div>
        </div>
        <div className="hero-side" aria-hidden="true">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
          <div className="hero-symbol">A<span>.</span></div>
          <div className="side-note note-top">DESIGN<br/>× DEVELOPMENT</div><div className="side-note note-bottom">CHENNAI, INDIA<br/>2027</div>
          <div className="hero-sticker">BUILD<br/>SOMETHING<br/><i>meaningful</i></div>
        </div>
        <a href="#about" className="scroll-cue"><span className="scroll-line"/> SCROLL TO EXPLORE <ArrowDown size={13}/></a>
      </section>
      <section className="intro wrap" id="about">
        <div className="section-top"><span>01 / ABOUT ME</span><span>A LITTLE INTRODUCTION</span></div>
        <div className="intro-grid">
          <h2>Curious mind.<br/><span>Creative builder.</span></h2>
          <div className="intro-copy"><p className="intro-lead">I'm a Computer Science and Engineering student with a growing passion for web development, digital products and AI-powered tools.</p><p>I enjoy learning by building — from website concepts and interfaces to practical content workflows. My focus is on creating clear, useful experiences and improving with every project.</p><a className="inline-link" href="#contact">Get to know me <ArrowUpRight size={16}/></a></div>
        </div>
      </section>
      <section className="work wrap" id="work">
        <div className="section-top"><span>02 / SELECTED WORK</span><span>PROJECTS & EXPLORATIONS</span></div>
        <div className="work-heading"><h2>Things I've<br/><span>been building.</span></h2><p>A selection of concepts and workflows that reflect what I'm learning and creating.</p></div>
        <div className="project-grid">{projects.map(p => <article className="project-card" key={p.number}>
          <div className={'project-art '+p.style}>
            {p.style === 'hotel' ? <div className="hotel-art"><small>THE</small><strong>MONROE<br/><i>HOUSE</i></strong><span>AN ADDRESS TO REMEMBER</span></div> : <div className="workflow-art"><div className="workflow-icon"><Sparkles size={27}/></div><div className="workflow-steps"><span>RESEARCH</span><b>→</b><span>CREATE</span><b>→</b><span>REFINE</span></div><div className="workflow-glow"/></div>}
            <span className="project-index">{p.number} / CONCEPT</span>
          </div>
          <div className="project-details"><div className="project-category">{p.category}</div><div className="project-title-row"><h3>{p.title}</h3><a href="#contact" aria-label={'Ask about '+p.title}><ArrowUpRight size={19}/></a></div><p>{p.description}</p><div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div></div>
        </article>)}</div>
        <p className="project-disclaimer">Concept work and explorations — live demos and repositories will be added as projects are published.</p>
      </section>
      <section className="skills wrap" id="skills">
        <div className="section-top"><span>03 / MY TOOLKIT</span><span>SKILLS & INTERESTS</span></div>
        <div className="skills-grid"><div><h2>Learning.<br/><span>Making.</span><br/>Improving.</h2><p className="skills-desc">A growing set of skills shaped by curiosity, experimentation and hands-on projects.</p></div>
          <div className="skill-cards">{skills.map(({icon: Icon, name, detail}, i) => <div className="skill-card" key={name}><span className="skill-num">0{i+1}</span><div className="skill-icon"><Icon size={20}/></div><div><h3>{name}</h3><p>{detail}</p></div><ArrowUpRight className="skill-arrow" size={17}/></div>)}</div>
        </div>
      </section>
      <section className="approach wrap">
        <div className="section-top"><span>04 / MY APPROACH</span><span>FROM IDEA TO OUTCOME</span></div>
        <div className="approach-grid"><h2>Make it clear.<br/><span>Make it useful.</span></h2><div className="approach-list"><div><b>01</b><section><h3>Understand</h3><p>Start with the goal, the audience and the problem worth solving.</p></section></div><div><b>02</b><section><h3>Create</h3><p>Shape the idea into a clear experience using the right tools.</p></section></div><div><b>03</b><section><h3>Improve</h3><p>Test, refine and keep learning from what works.</p></section></div></div></div>
      </section>
      <section className="contact wrap" id="contact">
        <div className="section-top"><span>05 / GET IN TOUCH</span><span>HAVE SOMETHING IN MIND?</span></div>
        <div className="contact-panel"><div className="contact-orb"/><p>LET'S CREATE SOMETHING GOOD</p><h2>Have an idea?<br/><span>Let's build it.</span></h2><a className="primary-btn" href="mailto:YOUR_EMAIL@example.com?subject=Let's%20work%20together">Start a conversation <ArrowUpRight size={17}/></a></div>
        <div className="contact-meta"><span>Open to collaborations, freelance projects and learning opportunities.</span><span><Globe2 size={15}/> Chennai, India</span></div>
      </section>
    </main>
    <footer className="footer wrap"><a className="brand" href="#home">anush<span>.</span></a><span>© 2027 ANUSH. BUILT WITH CURIOSITY.</span><div className="social-links"><a href="https://github.com/Anush14047" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:YOUR_EMAIL@example.com" aria-label="Email"><Mail size={17}/></a></div></footer>
  </div>
}
