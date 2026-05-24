import { FiUser, FiMapPin, FiMail, FiPhone } from 'react-icons/fi'
import './About.css'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-tag">About Me</div>
          <h2 className="section-title">Who I <span>Am</span></h2>
          <div className="divider" />
        </div>

        <div className="about__grid">
          {/* Avatar */}
          <div className="about__avatar-col reveal-left">
            <div className="about__avatar-wrap">
              <div className="about__avatar">
                <div className="about__avatar-inner">
                  <FiUser size={80} />
                </div>
              </div>
              <div className="about__avatar-ring" />
              <div className="about__avatar-ring about__avatar-ring--2" />
            </div>

            {/* Quick info */}
            <div className="about__info-list glass-card">
              {[
                { icon: <FiMapPin />, label: 'Location', value: 'Trichy, Tamil Nadu, India' },
                { icon: <FiMail />,   label: 'Email',    value: 'viswathaya@gmail.com' },
                { icon: <FiPhone />,  label: 'Phone',    value: '+91 8072088388' },
              ].map(item => (
                <div className="about__info-row" key={item.label}>
                  <span className="about__info-icon">{item.icon}</span>
                  <div>
                    <span className="about__info-label">{item.label}</span>
                    <span className="about__info-value">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="about__content reveal-right">
            <h3 className="about__heading">
              Driven <span className="grad-text">AI & Data Science</span> B.Tech Student
            </h3>
            <p className="about__text">
              I'm a passionate B.Tech student at <strong>Dhanalakshmi Srinivasan Engineering College, Perambalur</strong>,
              specializing in Artificial Intelligence & Data Science (2023 – Present) with a CGPA of <strong>7.5</strong>.
            </p>
            <p className="about__text">
              My core interests lie in machine learning, data analysis, and building intelligent solutions that address
              real-world challenges. I enjoy exploring AI applications in healthcare, mental health, and personalized education.
            </p>
            <p className="about__text">
              Beyond academics, I have hands-on internship experience as a <strong>Data Analyst</strong> at
              Maitexa Technologie, Kozhikode, where I worked on data cleaning, model training preprocessing,
              and visualization for decision-making.
            </p>

            <div className="about__highlights stagger">
              {[
                { emoji: '🎓', label: 'B.Tech AI & DS', sub: 'CGPA 7.5 | 2023–Present' },
                { emoji: '💼', label: 'Data Analyst Intern', sub: 'Maitexa Technologie' },
                { emoji: '🏆', label: '200+ Problems', sub: 'LeetCode & HackerRank' },
                { emoji: '📜', label: '4 Certifications', sub: 'IBM, Udemy, Google, Cisco' },
              ].map(h => (
                <div className="about__highlight glass-card" key={h.label}>
                  <span className="about__highlight-emoji">{h.emoji}</span>
                  <div>
                    <strong>{h.label}</strong>
                    <span>{h.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
