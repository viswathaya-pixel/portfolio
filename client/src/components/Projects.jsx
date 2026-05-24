import { useState } from 'react'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import './Projects.css'

const PROJECTS = [
  {
    id: 1,
    emoji: '🏥',
    title: 'AI Healthcare Report Explainer',
    description:
      'An AI-based system that interprets medical reports and provides simplified explanations for better patient understanding.',
    bullets: [
      'Used NLP techniques to extract key insights from clinical text',
      'Built an intuitive Streamlit dashboard for non-technical users',
      'Enabled early detection of critical values in medical data',
    ],
    tech: ['Python', 'NLP', 'Streamlit', 'Pandas'],
    color: '#10b981',
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.1))',
  },
  {
    id: 2,
    emoji: '🧠',
    title: 'Mental Health Tracking System',
    description:
      'A machine learning model that predicts early signs of mental health issues based on user inputs like mood, stress, and sleep patterns.',
    bullets: [
      'Designed a user-friendly dashboard for visualization and tracking',
      'Applied classification algorithms for early prediction',
      'Provided personalized recommendations based on user data',
    ],
    tech: ['Python', 'Scikit-learn', 'Streamlit', 'Matplotlib'],
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(16,185,129,0.08))',
  },
  {
    id: 3,
    emoji: '📚',
    title: 'AI Personalized Learning Platform',
    description:
      'A recommendation system that adapts learning content based on user performance and preferences to improve knowledge retention.',
    bullets: [
      'Improves engagement and knowledge retention',
      'Uses collaborative filtering and content-based algorithms',
      'Adapts difficulty level based on learner performance',
    ],
    tech: ['Python', 'ML', 'Pandas', 'Streamlit'],
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(16,185,129,0.08))',
  },
]

export default function Projects() {
  const [hovered, setHovered] = useState(null)

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-tag">My Work</div>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <div className="divider" />
          <p className="section-subtitle">AI-powered projects that solve real-world problems</p>
        </div>

        <div className="projects__grid stagger">
          {PROJECTS.map((p) => (
            <article
              key={p.id}
              className={`project-card glass-card ${hovered === p.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ '--card-color': p.color, '--card-grad': p.gradient }}
              id={`project-card-${p.id}`}
            >
              {/* Top */}
              <div className="project-card__top">
                <div className="project-card__emoji-wrap">
                  <span className="project-card__emoji">{p.emoji}</span>
                </div>
                <div className="project-card__links">
                  <a href="https://github.com/viswathaya-pixel" target="_blank" rel="noreferrer"
                    className="project-card__link" aria-label="GitHub" title="View on GitHub">
                    <FiGithub />
                  </a>
                  <a href="https://github.com/viswathaya-pixel" target="_blank" rel="noreferrer"
                    className="project-card__link" aria-label="Live demo" title="Live Demo">
                    <FiExternalLink />
                  </a>
                </div>
              </div>

              <h3 className="project-card__title">{p.title}</h3>
              <p className="project-card__desc">{p.description}</p>

              <ul className="project-card__bullets">
                {p.bullets.map(b => (
                  <li key={b}><span className="project-card__bullet-dot" />  {b}</li>
                ))}
              </ul>

              <div className="project-card__tech">
                {p.tech.map(t => (
                  <span className="tech-tag" key={t}>{t}</span>
                ))}
              </div>

              {/* Hover overlay line */}
              <div className="project-card__line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
