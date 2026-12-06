import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { FiMail, FiPhone, FiMapPin, FiDownload, FiExternalLink, FiChevronUp, FiMenu, FiSun, FiMoon, FiMonitor, FiBriefcase, FiCpu, FiAward, FiCode, FiFileText } from 'react-icons/fi'
import { DATA, LINKS, asset, unsplash } from './data'

const NAV = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['education', 'Education'], ['experience', 'Experience'], ['projects', 'Projects'], ['certifications', 'Certificates'], ['contact', 'Contact']]
const FILTERS = [['all', 'All'], ['ai', 'AI / ML'], ['fullstack', 'Full-stack'], ['frontend', 'Frontend'], ['systems', 'Systems & DSA']]
const EXP_ICON = { cpu: <FiCpu size={22} />, briefcase: <FiBriefcase size={22} />, code: <FiCode size={22} />, award: <FiAward size={22} /> }
const isPdf = (f) => f.toLowerCase().endsWith('.pdf')

function useTypewriter(words) {
  const [text, setText] = useState('')
  useEffect(() => {
    let w = 0, c = 0, del = false, id
    const tick = () => {
      const word = words[w]
      if (!del) {
        setText(word.slice(0, ++c))
        if (c === word.length) { del = true; id = setTimeout(tick, 1600); return }
        id = setTimeout(tick, 80)
      } else {
        setText(word.slice(0, --c))
        if (c === 0) { del = false; w = (w + 1) % words.length; id = setTimeout(tick, 250); return }
        id = setTimeout(tick, 35)
      }
    }
    tick()
    return () => clearTimeout(id)
  }, [words])
  return text
}

function Count({ to }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      obs.disconnect()
      let i = 0
      const t = setInterval(() => { setN(++i); if (i >= to) clearInterval(t) }, 90)
    }, { threshold: 0.5 })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [to])
  return <span ref={ref} className="stat-num">{n}</span>
}

const Section = ({ id, alt, title, sub, children }) => (
  <section id={id} className={'section' + (alt ? ' section-alt' : '')}>
    <div className="container">
      <div className="section-head reveal"><h2 className="section-title">{title}</h2><p className="section-sub">{sub}</p></div>
      {children}
    </div>
  </section>
)

const Socials = ({ className }) => (
  <div className={className}>
    <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub size={20} /></a>
    <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin size={20} /></a>
    <a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode"><SiLeetcode size={20} /></a>
    <a href={`mailto:${LINKS.email}`} aria-label="Email"><FiMail size={20} /></a>
  </div>
)

function ContactForm() {
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [msg, setMsg] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const name = fd.get('Name').trim(), email = fd.get('Email').trim(), message = fd.get('Message').trim()
    const err = {}
    if (!name) err.Name = 'Enter your name.'
    if (!email) err.Email = 'Enter your email address.'
    else if (!/^\S+@\S+\.\S+$/.test(email)) err.Email = 'Enter a valid email address.'
    if (message.length < 10) err.Message = 'Write a message of at least 10 characters.'
    setErrors(err)
    if (Object.keys(err).length) return
    setSending(true)
    try {
      // Apps Script sends no CORS headers, so no-cors is used; the row is still written.
      await fetch(LINKS.sheet, { method: 'POST', mode: 'no-cors', body: fd })
      setMsg({ type: 'success', text: 'Message sent. Thanks for reaching out!' })
      form.reset()
    } catch {
      setMsg({ type: 'error', text: `Message not sent. Try again, or email me at ${LINKS.email}.` })
    }
    setSending(false)
    setTimeout(() => setMsg(null), 6000)
  }

  const field = (name, label, el) => (
    <div className={'form-group' + (errors[name] ? ' error' : '')}>
      <label htmlFor={name}>{label}</label>
      {el}
      <span className="form-error">{errors[name]}</span>
    </div>
  )
  return (
    <form className="contact-form card reveal" onSubmit={submit} noValidate>
      {field('Name', 'Your name', <input id="Name" name="Name" type="text" autoComplete="name" />)}
      {field('Email', 'Your email', <input id="Email" name="Email" type="email" autoComplete="email" />)}
      {field('Message', 'Your message', <textarea id="Message" name="Message" rows="5" />)}
      <button type="submit" className="btn btn-primary form-submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
      {msg && <div className={'form-msg ' + msg.type}>{msg.text}</div>}
    </form>
  )
}

export default function App() {
  const [mode, setMode] = useState(() => { try { return localStorage.getItem('theme-mode') || 'system' } catch { return 'system' } })
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('home')
  const [progress, setProgress] = useState(0)
  const [filter, setFilter] = useState('all')
  const [cert, setCert] = useState(null)
  const role = useTypewriter(DATA.roles)

  // theme
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: light)')
    const apply = () => {
      const light = mode === 'light' || (mode === 'system' && mq.matches)
      document.body.classList.toggle('light', light)
      document.body.classList.toggle('dark', !light)
    }
    apply()
    try { localStorage.setItem('theme-mode', mode) } catch { /* storage unavailable */ }
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [mode])

  // reveal on scroll
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) }
    }), { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  // scroll progress + active section
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setProgress(h > 0 ? scrollY / h : 0)
      let cur = NAV[0][0]
      NAV.forEach(([id]) => { const el = document.getElementById(id); if (el && el.offsetTop <= scrollY + 140) cur = id })
      setActive(cur)
    }
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => removeEventListener('scroll', onScroll)
  }, [])

  // certificate viewer: Esc to close, lock page scroll
  useEffect(() => {
    if (!cert) return
    const onKey = (e) => e.key === 'Escape' && setCert(null)
    addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [cert])

  const goTo = (id) => {
    const el = document.getElementById(id)
    if (el) scrollTo({ top: id === 'home' ? 0 : el.offsetTop - 64, behavior: 'smooth' })
    setMenu(false)
  }
  const nextMode = () => setMode({ dark: 'light', light: 'system', system: 'dark' }[mode])
  const ThemeIcon = { dark: FiMoon, light: FiSun, system: FiMonitor }[mode]
  const navButtons = NAV.map(([id, label]) => (
    <button key={id} className={'nav-link' + (active === id ? ' active' : '')} onClick={() => goTo(id)}>{label}</button>
  ))
  const internships = DATA.experience.filter((x) => /intern/i.test(x.title)).length

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />

      <header id="nav">
        <div className="nav-inner">
          <nav className="nav-links" aria-label="Main">{navButtons}</nav>
          <div className="nav-actions">
            <button className="icon-btn" onClick={nextMode} aria-label="Toggle theme" title={`Theme: ${mode}`}><ThemeIcon size={20} /></button>
            <button className="icon-btn hamburger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}><FiMenu size={20} /></button>
          </div>
        </div>
        <nav className={'mobile-menu' + (menu ? ' open' : '')} aria-label="Mobile">{navButtons}</nav>
      </header>

      <section id="home" className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-status">Open to internships &amp; entry-level roles</span>
            <h1 className="hero-name">Ankit Singh</h1>
            <p className="hero-role">{role}<span className="caret" /></p>
            <p className="hero-bio">
              MCA student from Dehradun building full-stack web apps with the MERN stack and AI-powered tools with Python.
              Recent work includes AI and cloud projects on IBM Cloud with watsonx.ai and IBM Granite.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => goTo('contact')}>Contact me</button>
              <a href={asset('Resume.pdf')} download className="btn btn-ghost"><FiDownload size={16} /> Download resume</a>
            </div>
            <Socials className="hero-socials" />
          </div>
          <div className="avatar-wrap"><div className="avatar"><img src={asset('Bak.jpg')} alt="Portrait of Ankit Singh" /></div></div>
        </div>
      </section>

      <section id="about" className="section section-alt">
        <div className="container">
          <div className="section-head reveal"><h2 className="section-title">About me</h2><p className="section-sub">Who I am, what I’m studying, and where I’m headed.</p></div>
          <div className="about-grid">
            <div className="reveal">
              <p className="about-text">I’m <strong>Ankit Singh</strong>, pursuing a <strong>Master of Computer Applications (MCA)</strong> at Graphic Era University, Dehradun, after finishing my BCA with a CGPA of 8.38. I’m an aspiring Software Engineer who enjoys turning ambiguous problems into clean, working software.</p>
              <p className="about-text">I build across the stack: React and Node.js on the web, and Python with Streamlit for AI/ML tools. I’ve completed internships in AI/ML and in AI and cloud with IBM SkillsBuild, and I’m learning how agentic AI systems are built.</p>
              <ul className="highlights">
                <li>Career goal: an internship or entry-level role using the MERN stack, Python and DSA fundamentals.</li>
                <li>Interests: full-stack architecture, applied machine learning, agentic AI and cloud.</li>
                <li>Practice: regular DSA problem solving on LeetCode.</li>
              </ul>
            </div>
            <div className="stats reveal">
              <div className="stat card"><Count to={DATA.projects.length} /><span className="stat-label">Projects built</span></div>
              <div className="stat card"><Count to={DATA.certifications.length} /><span className="stat-label">Certificates earned</span></div>
              <div className="stat card"><Count to={internships} /><span className="stat-label">Internships completed</span></div>
            </div>
          </div>
        </div>
      </section>

      <Section id="skills" title="Technical skills" sub="The languages, frameworks and tools I work with.">
        <div className="skills-grid">
          {DATA.skills.map((s) => (
            <div key={s.category} className="skill-card card reveal">
              <h3>{s.category}</h3>
              <div className="chips">{s.items.map((i) => <span key={i} className="chip">{i}</span>)}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="education" alt title="Education" sub="Most recent first.">
        <div className="timeline">
          {DATA.education.map((e) => (
            <div key={e.title} className="tl-item reveal">
              <span className={'tl-dot' + (e.current ? ' current' : '')} />
              <div className="tl-card card">
                <span className="tl-period">{e.period}</span>{e.current && <span className="badge">In progress</span>}
                <h3>{e.title}</h3><p className="tl-org">{e.org}</p>{e.detail && <p className="tl-desc">{e.detail}</p>}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience" sub="Internships, project leadership and competitions.">
        <div className="exp-grid">
          {DATA.experience.map((x) => (
            <div key={x.title} className="exp-card card reveal">
              <div className="exp-icon">{EXP_ICON[x.icon]}</div>
              <h3>{x.title}</h3>
              <p className="exp-meta">{x.org} · {x.period}</p>
              <ul className="highlights exp-desc" style={{ marginTop: '.4rem' }}>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {x.file && <a className="link" href={asset(x.file)} target="_blank" rel="noopener noreferrer">View certificate <FiExternalLink size={14} /></a>}
            </div>
          ))}
        </div>
      </Section>

      <Section id="projects" alt title="Projects" sub="AI tools, full-stack apps, systems programs and frontend builds.">
        <div className="filter-nav reveal">
          {FILTERS.map(([id, label]) => (
            <button key={id} className={'filter-btn' + (filter === id ? ' active' : '')} onClick={() => setFilter(id)}>{label}</button>
          ))}
        </div>
        <div className="projects-grid">
          {DATA.projects.filter((p) => filter === 'all' || p.category === filter).map((p) => (
            <article key={p.title} className="project-card card">
              <div className="project-img"><img src={unsplash(p.img)} alt={`${p.title} preview`} loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} /></div>
              <div className="project-body">
                <div className="project-tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="project-links">
                  {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">Live demo <FiExternalLink size={14} /></a>}
                  {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm"><FaGithub size={14} /> Code</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="center reveal"><a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><FaGithub size={16} /> More on GitHub</a></div>
      </Section>

      <Section id="certifications" title="Certificates" sub="Select a card to view the full certificate.">
        <div className="certs-grid">
          {DATA.certifications.map((c) => (
            <div key={c.title} className="cert-card card reveal" role="button" tabIndex={0} aria-label={`View ${c.title}`}
              onClick={() => setCert(c)} onKeyDown={(e) => e.key === 'Enter' && e.target === e.currentTarget && setCert(c)}>
              <div className={'cert-thumb' + (isPdf(c.file) ? ' cert-pdf' : '')}>
                {isPdf(c.file) ? <><FiFileText size={44} /><span>PDF certificate</span></> : <img src={asset(c.file)} alt={c.title} loading="lazy" />}
              </div>
              <div className="cert-body">
                <h3>{c.title}</h3><p className="cert-org">{c.org}</p>
                <div className="cert-actions"><button type="button">View</button><a href={asset(c.file)} download onClick={(e) => e.stopPropagation()}>Download</a></div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="services" alt title="What I can help with" sub="Work I can take on for a team, project or client.">
        <div className="services-grid">
          {DATA.services.map((s) => <div key={s.title} className="service-card card reveal"><h3>{s.title}</h3><p>{s.desc}</p></div>)}
        </div>
      </Section>

      <Section id="contact" title="Contact me" sub="Looking for paid internships. Send a message and I’ll reply soon.">
        <div className="contact-grid">
          <div className="contact-info reveal">
            {[[FiMail, 'Email', LINKS.email, `mailto:${LINKS.email}`], [FiPhone, 'Phone', LINKS.phone, 'tel:+916398457546'],
              [FaLinkedin, 'LinkedIn', 'ankit-singh-55154b311', LINKS.linkedin], [FaGithub, 'GitHub', 'ankitsingh2004', LINKS.github],
              [SiLeetcode, 'LeetCode', 'Ankit2030', LINKS.leetcode]].map(([Icon, label, value, href]) => (
              <a key={label} href={href} className="contact-item card" {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span className="contact-icon"><Icon size={20} /></span>
                <span><span className="contact-label">{label}</span><span className="contact-value">{value}</span></span>
              </a>
            ))}
            <div className="contact-item card">
              <span className="contact-icon"><FiMapPin size={20} /></span>
              <span><span className="contact-label">Location</span><span className="contact-value">Dehradun, Uttarakhand, India</span></span>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>

      <footer className="footer">
        <div className="container footer-inner">
          <p className="footer-copy">© {new Date().getFullYear()} Ankit Singh. All rights reserved.</p>
          <Socials className="footer-socials" />
        </div>
      </footer>

      <button className={'back-top' + (progress > 0.08 ? ' visible' : '')} onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><FiChevronUp size={20} /></button>

      {cert && (
        <div className="lightbox open" role="dialog" aria-modal="true" aria-label="Certificate viewer" onClick={(e) => e.target === e.currentTarget && setCert(null)}>
          <div className="lightbox-box">
            <div className="lightbox-top">
              <div><strong>{cert.title}</strong><span>{cert.org}</span></div>
              <div className="lightbox-actions">
                <a href={asset(cert.file)} download className="btn btn-ghost btn-sm">Download</a>
                <button className="lightbox-close" onClick={() => setCert(null)} aria-label="Close">&times;</button>
              </div>
            </div>
            <div className="lightbox-view">
              {isPdf(cert.file) ? <iframe src={asset(cert.file)} title={cert.title} /> : <img src={asset(cert.file)} alt={cert.title} />}
            </div>
          </div>
        </div>
      )}
    </>
  )
}