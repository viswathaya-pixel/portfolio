import { useEffect, useRef } from 'react'
import {
  SiPython, SiTensorflow, SiScikitlearn, SiPandas, SiNumpy,
  SiJupyter, SiGit, SiGooglecolab
} from 'react-icons/si'
import { FiBarChart2, FiCpu, FiDatabase, FiEye, FiZap } from 'react-icons/fi'
import './Skills.css'

const TECH_SKILLS = [
  { name: 'Python',            pct: 90, icon: <SiPython />,      color: '#3776ab' },
  { name: 'Machine Learning',  pct: 82, icon: <FiCpu />,         color: '#10b981' },
  { name: 'Deep Learning',     pct: 72, icon: <FiZap />,         color: '#8b5cf6' },
  { name: 'Data Analysis',     pct: 85, icon: <FiBarChart2 />,   color: '#06b6d4' },
  { name: 'Data Visualization',pct: 80, icon: <FiEye />,         color: '#f59e0b' },
  { name: 'SQL',               pct: 75, icon: <FiDatabase />,    color: '#ef4444' },
  { name: 'Pandas & NumPy',    pct: 88, icon: <SiPandas />,      color: '#150458' },
  { name: 'Scikit-learn',      pct: 80, icon: <SiScikitlearn />, color: '#f89939' },
  { name: 'TensorFlow',        pct: 70, icon: <SiTensorflow />,  color: '#ff6f00' },
  { name: 'Git & GitHub',      pct: 78, icon: <SiGit />,         color: '#f05032' },
]

const SOFT_SKILLS = [
  'Problem Solving', 'Critical Thinking', 'Adaptability',
  'Teamwork', 'Communication', 'Time Management', 'Attention to Detail',
]

const TOOLS = [
  { name: 'Jupyter Notebook', icon: <SiJupyter /> },
  { name: 'Google Colab',     icon: <SiGooglecolab /> },
  { name: 'TensorFlow',       icon: <SiTensorflow /> },
  { name: 'Scikit-learn',     icon: <SiScikitlearn /> },
  { name: 'Pandas',           icon: <SiPandas /> },
  { name: 'NumPy',            icon: <SiNumpy /> },
  { name: 'Git',              icon: <SiGit /> },
]

function SkillBar({ skill, index }) {
  const barRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          if (barRef.current) {
            barRef.current.style.width = `${skill.pct}%`
            barRef.current.style.opacity = '1'
          }
        }, index * 80)
        observer.disconnect()
      }
    }, { threshold: 0.3 })

    if (barRef.current) observer.observe(barRef.current.parentElement)
    return () => observer.disconnect()
  }, [skill.pct, index])

  return (
    <div className="skill-bar-wrap">
      <div className="skill-bar-header">
        <span className="skill-bar-icon" style={{ color: skill.color }}>{skill.icon}</span>
        <span className="skill-bar-name">{skill.name}</span>
        <span className="skill-bar-pct">{skill.pct}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className="skill-bar-fill"
          ref={barRef}
          style={{ '--target-color': skill.color, width: '0%', opacity: 0 }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-tag">My Expertise</div>
          <h2 className="section-title">Skills & <span>Technologies</span></h2>
          <div className="divider" />
          <p className="section-subtitle">A snapshot of my technical abilities and tools I work with</p>
        </div>

        <div className="skills__grid">
          {/* Technical skills */}
          <div className="glass-card skills__card reveal-left">
            <h3 className="skills__card-title">
              <span className="skills__card-icon">⚡</span> Technical Skills
            </h3>
            <div className="skills__bars">
              {TECH_SKILLS.map((s, i) => <SkillBar key={s.name} skill={s} index={i} />)}
            </div>
          </div>

          {/* Right column */}
          <div className="skills__right">
            {/* Soft skills */}
            <div className="glass-card skills__card reveal-right">
              <h3 className="skills__card-title">
                <span className="skills__card-icon">🧠</span> Soft Skills
              </h3>
              <div className="skills__soft-list stagger">
                {SOFT_SKILLS.map(s => (
                  <span className="skills__soft-tag" key={s}>{s}</span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="glass-card skills__card reveal-right">
              <h3 className="skills__card-title">
                <span className="skills__card-icon">🛠</span> Tools & Platforms
              </h3>
              <div className="skills__tools stagger">
                {TOOLS.map(t => (
                  <div className="skills__tool" key={t.name}>
                    <span className="skills__tool-icon">{t.icon}</span>
                    <span className="skills__tool-name">{t.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
