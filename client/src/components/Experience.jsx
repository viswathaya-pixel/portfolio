import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi'
import './Experience.css'

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-tag">Work Experience</div>
          <h2 className="section-title">Internship & <span>Experience</span></h2>
          <div className="divider" />
        </div>

        <div className="experience__timeline reveal">
          {/* Timeline line */}
          <div className="experience__line" />

          <div className="experience__item">
            {/* Dot */}
            <div className="experience__dot">
              <FiBriefcase />
            </div>

            {/* Card */}
            <div className="glass-card experience__card">
              <div className="experience__card-header">
                <div>
                  <h3 className="experience__role">Data Analyst Intern</h3>
                  <p className="experience__company grad-text">Maitexa Technologie</p>
                </div>
                <div className="experience__meta">
                  <span className="experience__meta-item">
                    <FiCalendar /> June 2025
                  </span>
                  <span className="experience__meta-item">
                    <FiMapPin /> Kozhikode, Kerala
                  </span>
                </div>
              </div>

              <div className="experience__badge">Internship</div>

              <ul className="experience__duties">
                {[
                  'Assisted in analyzing datasets to extract meaningful insights for business decision-making.',
                  'Performed data cleaning and preprocessing for machine learning model training.',
                  'Supported visualization tasks for reporting and data-driven decision-making.',
                  'Collaborated with the team to develop dashboards and analytical reports.',
                ].map((duty, i) => (
                  <li key={i} className="experience__duty">
                    <span className="experience__duty-icon"><FiCheckCircle /></span>
                    <span>{duty}</span>
                  </li>
                ))}
              </ul>

              <div className="experience__tags">
                {['Data Analysis', 'Python', 'Data Cleaning', 'Visualization', 'Pandas'].map(t => (
                  <span className="tech-tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
