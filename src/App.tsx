import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Code2, Cpu, Layers3, Sparkles, MapPin, GraduationCap, Phone,
  Terminal, Check
} from 'lucide-react'

type Project = {
  number: string; name: string; type: string; year: string; description: string
  stack: string[]; accent: string; preview: 'paw' | 'wander' | 'oraya' | 'yumzo'
  link?: string; details: string[]
}

const projects: Project[] = [
  {
    number: '01', name: 'PawPrints', type: 'Full-stack pet healthcare platform', year: '2024',
    description: 'A pet healthcare web application designed to make everyday pet care more accessible and organised.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'], accent: '#D8A6FF', preview: 'paw',
    link: 'https://paw-prints-rosy.vercel.app/',
    details: ['Built a responsive frontend and backend APIs.', 'Implemented authentication and database integration.', 'Used MongoDB for efficient data storage and management.']
  },
  {
    number: '02', name: 'Wanderlust', type: 'AI travel planner', year: '2026',
    description: 'An AI-powered travel companion bringing itinerary planning, destination discovery and practical trip tools together.',
    stack: ['React', 'FastAPI', 'Python', 'Ollama', 'SQLite'], accent: '#A7D9C5', preview: 'wander',
    link: 'https://wander-lust-two-mu.vercel.app/',
    details: ['Local LLM-powered itinerary generation.', 'Weather, currency and place discovery integrations.', 'Trip planning, saved trips and travel tools.']
  },
  {
    number: '03', name: 'ORAYA', type: 'Interactive jewellery experience', year: '2026',
    description: 'A story-led jewellery storefront with an editorial visual language, interactive archive and demo checkout experience.',
    stack: ['React', 'Vite', 'TypeScript', 'CSS'], accent: '#E6B5A4', preview: 'oraya',
    link: 'https://oraya-silk.vercel.app/',
    details: ['Editorial product presentation and page-turn interaction.', 'Responsive shopping interface.', 'Demo payment confirmation flow without a live payment gateway.']
  },
  {
    number: '04', name: 'Yumzo', type: 'Food discovery & ordering', year: '2026',
    description: 'A food discovery and ordering experience focused on warm visuals, appetising presentation and a smooth customer journey.',
    stack: ['React', 'FastAPI', 'Python', 'SQLite'], accent: '#F0A18A', preview: 'yumzo',
    link: 'https://yumzo-dusky.vercel.app/',
    details: ['Restaurant discovery and ordering flow.', 'Animated introduction and receipt experience.', 'Backend and database foundations for order handling.']
  }
]

const experiences = [
  {
    date: 'COMPLETED', role: 'AI Intern',
    company: 'Marelli Motherson Automotive Lighting India Pvt. Ltd.',
    summary: 'Contributing to AI and computer-vision initiatives in an automotive environment.',
    points: [
      'Working on an AI vision detection and inspection system for identifying and evaluating automotive parts.',
      'Contributing to AI-assisted design initiatives as part of the internship.'
    ],
    tag: 'AI / COMPUTER VISION'
  },
  {
    date: 'COMPLETED', role: 'Python Virtual Intern', company: 'CodSoft',
    summary: 'Completed a four-week virtual internship focused on practical Python applications.',
    points: [
      'Worked on hands-on Python tasks including a contact book and a to-do application.',
      'Practised problem decomposition, application logic and implementation.'
    ],
    tag: 'PYTHON DEVELOPMENT'
  }
]


const marelliProjects = [
  {
    name: 'E-BOM Tracker',
    category: 'ENGINEERING / COST TRACKING',
    number: '01',
    images: ['/projects/ebom.png', '/projects/ebom-details.png']
  },
  {
    name: 'MMLI Inspection',
    category: 'AI / COMPUTER VISION',
    number: '02',
    images: ['/projects/mmli.png']
  },
  {
    name: 'HR Automation',
    category: 'WORKFLOW AUTOMATION',
    number: '03',
    images: ['/projects/hr-automation.png']
  },
  {
    name: 'Glue Gun Simulation',
    category: 'PROCESS SIMULATION',
    number: '04',
    images: ['/projects/glue-gun.png']
  }
]

function MarelliProjectCarousel() {
  const [active, setActive] = useState(0)
  const [selectedScreenshot, setSelectedScreenshot] = useState<number | null>(null)
  const project = marelliProjects[active]

  const move = (direction: number) => {
    setActive(current => (current + direction + marelliProjects.length) % marelliProjects.length)
    setSelectedScreenshot(null)
  }

  useEffect(() => {
    if (selectedScreenshot === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedScreenshot(null)
      if (event.key === 'ArrowRight') {
        setSelectedScreenshot(current =>
          current === null ? null : (current + 1) % project.images.length
        )
      }
      if (event.key === 'ArrowLeft') {
        setSelectedScreenshot(current =>
          current === null ? null : (current - 1 + project.images.length) % project.images.length
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedScreenshot, project.images.length])

  return (
    <div className="marelli-project-showcase">
      <div className="marelli-showcase-heading">
        <span>PROJECT SHOWCASE</span>
        <span>04 PROJECTS</span>
      </div>

      <div className="marelli-carousel-layout">
        <div className="marelli-deck">
          <button className="marelli-arrow" onClick={() => move(-1)} aria-label="Previous project">
            <ArrowDown size={16} style={{ transform: 'rotate(180deg)' }} />
          </button>

          <div className="marelli-deck-stage">
            {marelliProjects.map((item, index) => {
              const offset = (index - active + marelliProjects.length) % marelliProjects.length
              const position = offset === 0 ? 'center'
                : offset === 1 ? 'down'
                : offset === marelliProjects.length - 1 ? 'up'
                : 'hidden'

              return (
                <motion.button
                  key={item.number}
                  className={`marelli-project-card ${position}`}
                  animate={{
                    y: position === 'center' ? 0 : position === 'up' ? -57 : position === 'down' ? 57 : 0,
                    scale: position === 'center' ? 1 : 0.82,
                    opacity: position === 'center' ? 1 : position === 'hidden' ? 0 : 0.48,
                    rotateX: position === 'up' ? 9 : position === 'down' ? -9 : 0
                  }}
                  transition={{ type: 'spring', stiffness: 150, damping: 20 }}
                  onClick={() => {
                    setActive(index)
                    setSelectedScreenshot(null)
                  }}
                  tabIndex={position === 'hidden' ? -1 : 0}
                  aria-label={`Select ${item.name}`}
                >
                  <span className="marelli-card-number">{item.number}</span>
                  <span className="marelli-card-name">{item.name}</span>
                  <span className="marelli-card-mark">↗</span>
                </motion.button>
              )
            })}
          </div>

          <button className="marelli-arrow" onClick={() => move(1)} aria-label="Next project">
            <ArrowDown size={16} />
          </button>
        </div>

        <div className="marelli-project-description" aria-live="polite">
          <span className="marelli-project-index">{project.number} / 04</span>
          <h4>{project.name}</h4>
          <p>{project.category}</p>

          <button
            className="marelli-view-screenshots"
            onClick={() => setSelectedScreenshot(0)}
          >
            VIEW PROJECT DEMO <ArrowUpRight size={15} />
          </button>

          <div className="marelli-project-dots">
            {marelliProjects.map((item, index) => (
              <button
                key={item.number}
                className={index === active ? 'active' : ''}
                onClick={() => {
                  setActive(index)
                  setSelectedScreenshot(null)
                }}
                aria-label={`Show ${item.name}`}
              />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedScreenshot !== null && (
          <motion.div
            className="marelli-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedScreenshot(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} project demo`}
          >
            <motion.div
              className="marelli-lightbox-content"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={event => event.stopPropagation()}
            >
              <div className="marelli-lightbox-heading">
                <div>
                  <span>{project.number} / 04</span>
                  <h3>{project.name}</h3>
                </div>
                <button
                  className="marelli-lightbox-close"
                  onClick={() => setSelectedScreenshot(null)}
                  aria-label="Close project demo"
                >
                  <X size={21} />
                </button>
              </div>

              <div className="marelli-lightbox-image-wrap">
                <img
                  src={project.images[selectedScreenshot]}
                  alt={`${project.name} screenshot ${selectedScreenshot + 1}`}
                />
              </div>

              {project.images.length > 1 && (
                <div className="marelli-lightbox-controls">
                  <button
                    onClick={() => setSelectedScreenshot(current =>
                      current === null ? 0 : (current - 1 + project.images.length) % project.images.length
                    )}
                    aria-label="Previous image"
                  >
                    <ArrowDownRight size={19} style={{ transform: 'rotate(135deg)' }} />
                  </button>
                  <span>{selectedScreenshot + 1} / {project.images.length}</span>
                  <button
                    aria-label="Next image"
                    onClick={() => setSelectedScreenshot(current =>
                      current === null ? 0 : (current + 1) % project.images.length
                    )}
                  >
                    <ArrowDownRight size={19} style={{ transform: 'rotate(-45deg)' }} />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FadeIn({ children, delay = 0, y = 28, className = '' }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .75, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}

function ContactButton({ children = 'LET’S TALK' }: { children?: React.ReactNode }) {
  return <a href="mailto:sayyadsaba459@gmail.com" className="contact-pill group"><span>{children}</span><ArrowUpRight size={17} /></a>
}

function ProjectVisual({ type, accent }: { type: Project['preview']; accent: string }) {
  const config = {
    paw: { label: 'PET CARE / CONNECT', title: ['Care for every', 'kind of companion'], sub: 'A better way to care.', icon: '✳' },
    wander: { label: 'PLAN / EXPLORE / GO', title: ['Your next story', 'starts here.'], sub: 'AI travel, made personal.', icon: '✦' },
    oraya: { label: 'DISCOVER / COLLECT', title: ['A little more', 'than a storefront.'], sub: 'An editorial shopping experience.', icon: '◒' },
    yumzo: { label: 'FRESH / MADE / DELIVERED', title: ['Good food.', 'Good mood.'], sub: 'Find your next favourite.', icon: '✳' }
  }[type]
  const brand = { paw: 'pawprints', wander: 'wanderlust', oraya: 'oraya', yumzo: 'yumzo' }[type]
  const index = projects.findIndex(p => p.preview === type) + 1
  return <div className={`project-visual visual-${type}`} style={{ '--accent': accent } as React.CSSProperties}>
    <div className="visual-top"><span className="visual-brand">{brand}<i>.</i></span><span className="visual-index">{config.label}</span></div>
    <div className="visual-center"><span className="visual-symbol">{config.icon}</span><p className="visual-kicker">{config.label}</p><h3>{config.title.map(line => <span key={line}>{line}</span>)}</h3><p className="visual-sub">{config.sub}</p></div>
    <div className="visual-bottom"><span>DESIGNED & BUILT WITH INTENTION</span><span>0{index} / 04</span></div><div className="visual-orb" />
  </div>
}

function ProjectCarousel({ onOpen }: { onOpen: (project: Project) => void }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLElement>(null)
  const [metrics, setMetrics] = useState({ center: 0, step: 650 })

  useEffect(() => {
    const measure = () => {
      if (!stageRef.current || !cardRef.current) return
      const cardWidth = cardRef.current.getBoundingClientRect().width
      const stageWidth = stageRef.current.getBoundingClientRect().width
      setMetrics({ center: (stageWidth - cardWidth) / 2, step: cardWidth + 28 })
    }

    measure()
    const observer = new ResizeObserver(measure)
    if (stageRef.current) observer.observe(stageRef.current)
    if (cardRef.current) observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  const moveTo = (index: number) => {
    setActiveIndex(Math.max(0, Math.min(projects.length - 1, index)))
  }

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    let accumulated = 0
    let lastDirection = 0
    let locked = false

    const handleNativeWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : e.deltaY

      if (delta === 0) return

      e.preventDefault()

      if (locked) return

      const direction = delta > 0 ? 1 : -1

      if (direction !== lastDirection) {
        accumulated = 0
        lastDirection = direction
      }

      accumulated += Math.abs(delta)

      if (accumulated >= 25) {
        setActiveIndex(current =>
          Math.max(0, Math.min(projects.length - 1, current + direction))
        )

        accumulated = 0
        locked = true

        window.setTimeout(() => {
          locked = false
        }, 220)
      }
    }

    stage.addEventListener('wheel', handleNativeWheel, { passive: false })

    return () => {
      stage.removeEventListener('wheel', handleNativeWheel)
    }
  }, [])

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: { offset: { x: number }; velocity: { x: number } }) => {
    const currentX = metrics.center - activeIndex * metrics.step
    const projectedX = currentX + info.offset.x + info.velocity.x * 0.12
    moveTo(Math.round((metrics.center - projectedX) / metrics.step))
  }

  return (
    <div className="project-carousel">
      <div className="project-carousel-stage" ref={stageRef}>
        <motion.div
          className="project-carousel-track"
          drag="x"
          dragConstraints={{
            left: metrics.center - metrics.step * (projects.length - 1),
            right: metrics.center
          }}
          dragElastic={0.08}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          animate={{ x: metrics.center - activeIndex * metrics.step }}
          transition={{ type: 'spring', stiffness: 100, damping: 24 }}
        >
          {projects.map((project, i) => {
            const distance = i - activeIndex
            return (
              <motion.article
                key={project.name}
                ref={i === 0 ? cardRef : undefined}
                className={`slide-project ${i === activeIndex ? 'is-active' : ''}`}
                animate={{
                  scale: i === activeIndex ? 1 : 0.82,
                  opacity: Math.abs(distance) > 1 ? 0.35 : 1,
                  rotateY: distance * -9,
                  z: i === activeIndex ? 0 : -100
                }}
                transition={{ type: 'spring', stiffness: 100, damping: 22 }}
              >
                <button
                  className="slide-project-visual"
                  onClick={() => {
    if (project.link) {
      window.open(project.link, '_blank', 'noopener,noreferrer')
    } else if (i !== activeIndex) {
      moveTo(i)
    } else {
      onOpen(project)
    }
  }}
                  aria-label={i === activeIndex ? `View ${project.name} details` : `Select ${project.name}`}
                >
                  <ProjectVisual type={project.preview} accent={project.accent} />
                  <span className="slide-open-icon"><ArrowUpRight size={22} /></span>
                </button>

                <div className="slide-project-info">
                  <div className="slide-project-meta">
                    <span>{project.number} / 04</span>
                    <span>{project.year}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.type}</p>
                  <div className="stack-list">
                    {project.stack.map(item => <span key={item}>{item}</span>)}
                  </div>
                  <button className="slide-details-link" onClick={() => onOpen(project)}>
                    VIEW CASE STUDY <ArrowUpRight size={15} />
                  </button>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>

      <div className="slide-carousel-controls">
        <button onClick={() => moveTo(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Previous project">
          <ArrowDownRight size={19} />
        </button>
        <div className="slide-pagination">
          <span>0{activeIndex + 1}</span>
          <div className="slide-progress"><span style={{ width: `${((activeIndex + 1) / projects.length) * 100}%` }} /></div>
          <span>0{projects.length}</span>
        </div>
        <button onClick={() => moveTo(activeIndex + 1)} disabled={activeIndex === projects.length - 1} aria-label="Next project">
          <ArrowDownRight size={19} />
        </button>
      </div>
      <p className="slide-drag-hint">DRAG OR USE THE ARROWS TO EXPLORE</p>
    </div>
  )
}

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return <AnimatePresence>{project && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
    <motion.div className="project-modal" initial={{ opacity: 0, y: 28, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} onClick={e => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose} aria-label="Close project details"><X /></button>
      <p className="eyebrow">PROJECT {project.number} / {project.year}</p><h2>{project.name}</h2><p className="modal-description">{project.description}</p>
      <div className="modal-details">{project.details.map(item => <p key={item}><Check size={16} />{item}</p>)}</div>
      <div className="stack-list">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
      {project.link && <a className="contact-pill modal-link" href={project.link} target="_blank" rel="noreferrer">OPEN LIVE PROJECT <ArrowUpRight size={17} /></a>}
    </motion.div>
  </motion.div>}</AnimatePresence>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const { scrollYProgress } = useScroll()
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1])
  const nav = [['About', '#about'], ['Experience', '#experience'], ['Projects', '#projects'], ['Contact', '#contact']]
  return <main className="site-shell">
    <motion.div className="scroll-progress" style={{ scaleX: progressScale }} />
    <section className="hero" id="top">
      <header className="navbar">
        <a href="#top" className="wordmark">SABA SAYYAD<span>.</span></a>
        <nav className="desktop-nav">{nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
        <a className="nav-availability" href="mailto:sayyadsaba459@gmail.com"><span className="availability-dot" /> AVAILABLE FOR OPPORTUNITIES</a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>
      {menuOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={18} /></a>)}</motion.nav>}
      <div className="hero-main">
        <motion.p className="hero-overline" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}>COMPUTER ENGINEERING · AI · FULL-STACK DEVELOPMENT</motion.p>
        <div className="hero-title-wrap"><motion.h1 initial={{ opacity: 0, y: 70 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .18, ease: [.22, 1, .36, 1] }}>BUILDING<br /><span>WHAT’S</span> NEXT<span className="hero-period">.</span></motion.h1>
          <motion.div className="hero-stamp" initial={{ opacity: 0, rotate: -24, scale: .7 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} transition={{ delay: .65, duration: .8 }}><Sparkles size={24} /><span>CURIOUS<br />BY DESIGN</span></motion.div>
        </div>
        <div className="hero-bottom"><motion.p className="hero-intro" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5 }}>Hi, I’m Saba Sayyad — a developer who enjoys turning complex ideas into useful, thoughtful digital experiences.</motion.p>
          <motion.a href="#projects" className="scroll-cue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>SCROLL TO EXPLORE <span><ArrowDown size={17} /></span></motion.a>
          <motion.div className="hero-side-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }}>PUNE, INDIA<br />COMPUTER ENGINEERING</motion.div>
        </div>
      </div><div className="hero-decoration deco-one" /><div className="hero-decoration deco-two" />
    </section>

    <section className="ticker" aria-label="Areas of focus"><div className="ticker-track">{Array.from({ length: 2 }).map((_, i) => <div className="ticker-set" key={i}>{['ARTIFICIAL INTELLIGENCE', 'COMPUTER VISION', 'FULL-STACK DEVELOPMENT', 'PRODUCT THINKING', 'SYSTEM DESIGN'].map(t => <span key={t}>{t}<i>✳</i></span>)}</div>)}</div></section>

    <section className="about-section section-pad" id="about">
      <div className="section-label"><span>01 / A LITTLE ABOUT ME</span><span>THE PERSON BEHIND THE BUILDS</span></div>
      <div className="about-grid"><FadeIn className="about-heading"><p className="eyebrow">NOT JUST CODE. A POINT OF VIEW.</p><h2>Curiosity<br />into <em>creation.</em></h2>
        <div className="about-orbit"><div className="orbit-ring" /><div className="orbit-core"><Code2 size={34} /></div><span className="orbit-tag">IDEA → IMPACT</span></div></FadeIn>
        <div className="about-copy"><FadeIn delay={.1}><p className="about-lead">I’m a Computer Engineering student at PCCOE, Pune, interested in the space where intelligent systems meet meaningful user experiences.</p></FadeIn>
          <FadeIn delay={.2}><p>I enjoy working across the stack — from experimenting with AI and computer vision to building responsive web applications. I like understanding how things work, finding the right problem to solve, and shaping ideas into products people can actually use.</p></FadeIn>
          <FadeIn delay={.3}><p>My work spans academic research, automotive AI initiatives and independent product builds. I’m always learning, iterating and looking for the next worthwhile challenge.</p></FadeIn>
          <FadeIn delay={.4}><a href="#contact" className="text-link">LET’S BUILD SOMETHING <ArrowDownRight size={17} /></a></FadeIn></div>
      </div>
      <div className="about-stats"><div><strong>04<span>+</span></strong><small>FEATURED BUILDS</small></div><div><strong>AI<span>/</span>ML</strong><small>CORE INTEREST</small></div><div><strong>2027</strong><small>GRADUATION YEAR</small></div><div><strong>∞</strong><small>THINGS TO LEARN</small></div></div>
    </section>

    <section className="experience-section section-pad" id="experience">
      <div className="section-label"><span>02 / WHERE I’VE BEEN</span><span>EXPERIENCE & LEARNING</span></div>
      <FadeIn><div className="section-heading-row"><h2>Learning<br /><em>in the real world.</em></h2><p>Every experience adds a new lens — on technology, teamwork and the details that make a solution work.</p></div></FadeIn>
      <div className="experience-list">{experiences.map((item, i) => <FadeIn key={item.company} delay={i * .12}><article className={`experience-item ${i === 0 ? "experience-item-marelli" : ""}`}>
        <div className="experience-date">{item.date}<span>{item.tag}</span></div>
        <div className="experience-content"><p className="eyebrow">{item.company}</p><h3>{item.role}</h3><p className="experience-summary">{item.summary}</p><ul>{item.points.map(p => <li key={p}>{p}</li>)}</ul></div>
        {i === 0 && <div className="experience-showcase-column"><MarelliProjectCarousel /></div>}
        <div className="experience-icon">{i === 0 ? <Cpu size={26} /> : <Terminal size={26} />}</div>
      </article></FadeIn>)}</div>
      <div className="marelli-note"><span className="note-mark"><Sparkles size={18} /></span><p><strong>Inside the automotive AI space</strong> — exploring how vision-based inspection can support consistent identification and evaluation of automotive parts.</p></div>
    </section>

    <section className="projects-section section-pad" id="projects">
      <div className="section-label"><span>03 / SELECTED WORK</span><span>IDEAS MADE TANGIBLE</span></div>
      <FadeIn><div className="projects-heading"><h2>Things I’ve<br /><em>put into the world.</em></h2><p>A selection of personal builds and product experiments — each one a chance to learn by making.</p></div></FadeIn>
      <ProjectCarousel onOpen={setActiveProject} />
      <p className="projects-footnote">MORE EXPERIMENTS, ITERATIONS AND IDEAS IN PROGRESS <span>↗</span></p>
    </section>

    <section className="skills-section section-pad" id="skills">
      <div className="section-label"><span>04 / MY TOOLKIT</span><span>TOOLS, TECH & THINKING</span></div><FadeIn><h2>Curious mind.<br /><em>Growing toolkit.</em></h2></FadeIn>
      <div className="skills-grid">{[
        { icon: <Code2 />, title: 'Programming', items: ['C++', 'Python'] },
        { icon: <Layers3 />, title: 'Web development', items: ['React.js', 'Node.js', 'Express.js', 'MongoDB'] },
        { icon: <Cpu />, title: 'AI & intelligent systems', items: ['Computer Vision', 'AI Chatbot Systems', 'AI-assisted design'] },
        { icon: <Sparkles />, title: 'Professional skills', items: ['Management', 'Communication', 'Problem Solving', 'Adaptability'] }
      ].map((group, i) => <FadeIn key={group.title} delay={i * .08}><div className="skill-card"><div className="skill-card-top">{group.icon}<span>0{i + 1}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(t => <span key={t}>{t}</span>)}</div></div></FadeIn>)}</div>
    </section>

    <section className="education-section section-pad">
      <div className="section-label"><span>05 / THE FOUNDATION</span><span>EDUCATION & ACHIEVEMENTS</span></div>
      <div className="education-grid"><FadeIn><div className="education-main"><GraduationCap size={27} /><p className="eyebrow">EXPECTED GRADUATION · 2027</p><h2>Pimpri Chinchwad<br /><em>College of Engineering</em></h2><p>Computer Engineering · Pune, Maharashtra</p></div></FadeIn>
        <div className="achievement-list"><FadeIn delay={.12}><div className="achievement"><span>01</span><div><p className="eyebrow">RESEARCH</p><h3>MindMate Chatbot</h3><p>Co-authored a research paper on an AI chatbot for mental health support, with a focus on system architecture.</p></div></div></FadeIn>
          <FadeIn delay={.2}><div className="achievement"><span>02</span><div><p className="eyebrow">TECHNICAL BUILD</p><h3>Object & currency recognition</h3><p>Developed a modular assistive recognition system designed to help visually impaired users identify everyday objects and currency notes. The project focuses on making common daily interactions more accessible by helping users recognise their surroundings and identify currency denominations.</p></div></div></FadeIn>
          <FadeIn delay={.28}><div className="achievement"><span>03</span><div><p className="eyebrow">LEADERSHIP</p><h3>ACM-W Management Executive</h3><p>Supporting technical initiatives alongside academic work.</p></div></div></FadeIn></div></div>
      <div className="cert-row"><span>CERTIFICATES & LEARNING</span><p>CS50P · Harvard University (in progress)</p><p>Full-Stack Web Development · Udemy</p><p>Python · Coding Ninjas</p><p>Python Virtual Internship · CodSoft</p></div>
    </section>

    <footer className="contact-section section-pad" id="contact">
      <div className="section-label"><span>06 / YOUR TURN</span><span>LET’S MAKE SOMETHING MATTER</span></div><FadeIn><p className="eyebrow contact-eyebrow">HAVE A PROJECT, IDEA OR OPPORTUNITY?</p><h2>Let’s build<br /><em>what’s next.</em></h2></FadeIn>
      <div className="contact-bottom"><div><p className="contact-copy">I’m open to meaningful conversations, collaborations and opportunities to learn and contribute.</p><ContactButton>GET IN TOUCH</ContactButton></div>
        <div className="contact-links">
          <a href="tel:+918180877105"><Phone size={18} /> +91 8180877105 <ArrowUpRight size={16} /></a>
          <a href="mailto:sayyadsaba459@gmail.com"><Mail size={18} /> EMAIL <ArrowUpRight size={16} /></a>
          <a href="https://www.linkedin.com/in/saba-sayyad-b22634326/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LINKEDIN <ArrowUpRight size={16} /></a>
          <a href="https://github.com/sabasayyad22" target="_blank" rel="noreferrer"><Github size={18} /> GITHUB <ArrowUpRight size={16} /></a><p><MapPin size={16} /> PUNE, INDIA</p></div></div>
      <div className="footer-bottom"><a href="#top" className="wordmark">SABA SAYYAD<span>.</span></a><p>DESIGNED WITH CURIOSITY. BUILT WITH INTENTION.</p><a href="#top">BACK TO TOP ↑</a><span>© 2026</span></div>
    </footer>
    <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
  </main>
}
