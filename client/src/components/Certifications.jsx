import { FiAward, FiExternalLink } from 'react-icons/fi'
import './Certifications.css'

const CERTS = [
  {
    id: 1,
    title: 'Python for Data Science',
    issuer: 'IBM (Coursera)',
    emoji: '🐍',
    color: '#3776ab',
    badge: 'Verified',
  },
  {
    id: 2,
    title: 'Machine Learning A–Z',
    issuer: 'Udemy',
    emoji: '🤖',
    color: '#a435f0',
    badge: 'Verified',
  },
  {
    id: 3,
    title: 'Cisco Networking Basics',
    issuer: 'Cisco NetAcad',
    emoji: '🌐',
    color: '#049fd9',
    badge: 'Certified',
  },
  {
    id: 4,
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google (Coursera)',
    emoji: '📊',
    color: '#4285f4',
    badge: 'Professional',
  },
]

export default function Certifications() {
  return (
    <section className="section certifications" id="certifications">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-tag">Credentials</div>
          <h2 className="section-title">Certifications & <span>Courses</span></h2>
          <div className="divider" />
          <p className="section-subtitle">Continuously upskilling through industry-recognized programs</p>
        </div>

        <div className="certs__grid stagger">
          {CERTS.map(cert => (
            <div
              className="cert-card glass-card"
              key={cert.id}
              style={{ '--cert-color': cert.color }}
              id={`cert-card-${cert.id}`}
            >
              <div className="cert-card__left">
                <div className="cert-card__emoji-wrap">
                  <span className="cert-card__emoji">{cert.emoji}</span>
                </div>
              </div>
              <div className="cert-card__content">
                <span className="cert-card__badge">{cert.badge}</span>
                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__issuer">
                  <FiAward /> {cert.issuer}
                </p>
              </div>
              <div className="cert-card__action">
                <span className="cert-card__link" title="View Certificate"><FiExternalLink /></span>
              </div>
              <div className="cert-card__accent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
