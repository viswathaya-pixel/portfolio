import { useEffect, useRef, useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiArrowDown, FiDownload } from 'react-icons/fi'
import './Hero.css'

const ROLES = [
  'AI & Data Science Student',
  'Machine Learning Enthusiast',
  'Python Developer',
  'Data Analyst',
  'Problem Solver',
]

export default function Hero() {
  const canvasRef   = useRef(null)
  const [roleIdx, setRoleIdx]   = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    let raf

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: 70 }, () => ({
      x:   Math.random() * canvas.width,
      y:   Math.random() * canvas.height,
      r:   Math.random() * 1.6 + 0.4,
      dx:  (Math.random() - 0.5) * 0.4,
      dy:  (Math.random() - 0.5) * 0.4,
      o:   Math.random() * 0.5 + 0.2,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.dx
        p.y += p.dy
        if (p.x < 0 || p.x > canvas.width)  p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(16,185,129,${p.o})`
        ctx.fill()
      })

      // Draw connecting lines
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(16,185,129,${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        })
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  // Typewriter effect
  useEffect(() => {
    const current = ROLES[roleIdx]
    let timeout

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40)
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false)
      setRoleIdx(i => (i + 1) % ROLES.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, roleIdx])

  return (
    <section className="hero" id="hero">
      <canvas className="hero__canvas" ref={canvasRef} />
      <div className="hero__bg-orb hero__bg-orb--1" />
      <div className="hero__bg-orb hero__bg-orb--2" />

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__greeting reveal">
            <span className="hero__greeting-dot" />
            <span>Available for opportunities</span>
          </div>

          <h1 className="hero__name reveal">
            Hi, I'm <br />
            <span className="hero__name-highlight">Thaya Viswa C</span>
          </h1>

          <p className="hero__role reveal">
            <span className="hero__typewriter">{displayed}</span>
            <span className="hero__cursor">|</span>
          </p>

          <p className="hero__summary reveal">
            Driven B.Tech student specializing in <strong>Artificial Intelligence & Data Science</strong>.
            Passionate about building intelligent solutions that solve real-world problems.
          </p>

          <div className="hero__cta reveal">
            <a href="#contact" className="btn btn-primary" id="hero-contact-btn"
              onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({behavior:'smooth'}) }}>
              <FiMail /> Get In Touch
            </a>
            <a href="#projects" className="btn btn-outline" id="hero-projects-btn"
              onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({behavior:'smooth'}) }}>
              View Projects
            </a>
          </div>

          <div className="hero__socials reveal">
            <a href="https://github.com/viswathaya-pixel" target="_blank" rel="noreferrer" className="hero__social-link" id="hero-github" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href="https://linkedin.com/in/thaya-viswa-112884371" target="_blank" rel="noreferrer" className="hero__social-link" id="hero-linkedin" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href="mailto:viswathaya@gmail.com" className="hero__social-link" id="hero-email" aria-label="Email">
              <FiMail />
            </a>
            <a href="tel:+918072088388" className="hero__social-link" id="hero-phone" aria-label="Phone">
              <FiPhone />
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="hero__stats reveal">
          {[
            { value: '7.5', label: 'CGPA', suffix: '' },
            { value: '200', label: 'Problems Solved', suffix: '+' },
            { value: '3',   label: 'Projects Built', suffix: '+' },
            { value: '4',   label: 'Certifications', suffix: '' },
          ].map(s => (
            <div className="hero__stat glass-card" key={s.label}>
              <span className="hero__stat-value grad-text">{s.value}{s.suffix}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <a href="#about" className="hero__scroll-hint"
        onClick={e => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({behavior:'smooth'}) }}
        aria-label="Scroll down" id="hero-scroll-hint">
        <FiArrowDown />
      </a>
    </section>
  )
}
