import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" id="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">Thaya<span>Viswa</span></span>
          <p className="footer__tagline">B.Tech AI & Data Science | Building intelligent solutions</p>
        </div>

        <div className="footer__links">
          {[
            { id: 'about', label: 'About' },
            { id: 'skills', label: 'Skills' },
            { id: 'projects', label: 'Projects' },
            { id: 'contact', label: 'Contact' },
          ].map(l => (
            <button
              key={l.id}
              className="footer__link"
              onClick={() => document.getElementById(l.id)?.scrollIntoView({ behavior: 'smooth' })}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="footer__socials">
          <a href="https://github.com/viswathaya-pixel" target="_blank" rel="noreferrer" className="footer__social" aria-label="GitHub" id="footer-github">
            <FiGithub />
          </a>
          <a href="https://linkedin.com/in/thaya-viswa-112884371" target="_blank" rel="noreferrer" className="footer__social" aria-label="LinkedIn" id="footer-linkedin">
            <FiLinkedin />
          </a>
          <a href="mailto:viswathaya@gmail.com" className="footer__social" aria-label="Email" id="footer-email">
            <FiMail />
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p className="footer__copy">
            © {year} Thaya Viswa C. Made with <FiHeart className="footer__heart" /> using React & Node.js
          </p>
        </div>
      </div>
    </footer>
  )
}
