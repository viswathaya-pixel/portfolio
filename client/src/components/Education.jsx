import { FiBook, FiAward, FiCalendar } from 'react-icons/fi'
import './Education.css'

export default function Education() {
  return (
    <section className="section education" id="education">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-tag">Academic Background</div>
          <h2 className="section-title">My <span>Education</span></h2>
          <div className="divider" />
        </div>

        <div className="education__card glass-card reveal">
          <div className="education__top">
            <div className="education__icon">
              <FiBook size={32} />
            </div>
            <div className="education__info">
              <div className="education__degree">
                B.Tech – Artificial Intelligence & Data Science
              </div>
              <div className="education__college grad-text">
                Dhanalakshmi Srinivasan Engineering College, Perambalur
              </div>
            </div>
            <div className="education__cgpa-badge">
              <span className="education__cgpa-value">7.5</span>
              <span className="education__cgpa-label">CGPA</span>
            </div>
          </div>

          <div className="education__meta">
            <span className="education__meta-item">
              <FiCalendar /> 2023 – Present
            </span>
            <span className="education__status">Currently Enrolled</span>
          </div>

          <div className="education__highlights">
            {[
              { icon: '🤖', label: 'AI & Machine Learning', desc: 'Core specialization with focus on deep learning and NLP' },
              { icon: '📊', label: 'Data Science',          desc: 'Statistical analysis, data wrangling and visualization' },
              { icon: '💻', label: 'Programming',           desc: 'Python, SQL and scientific computing libraries' },
              { icon: '🔬', label: 'Research Projects',     desc: '3 hands-on AI projects in healthcare, mental health & EdTech' },
            ].map(h => (
              <div className="education__highlight" key={h.label}>
                <span className="education__highlight-icon">{h.icon}</span>
                <div>
                  <strong>{h.label}</strong>
                  <p>{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
