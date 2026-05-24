import { FiStar, FiCode, FiUsers } from 'react-icons/fi'
import './Achievements.css'

const ACHIEVEMENTS = [
  {
    icon: '💻',
    title: '200+ Problems Solved',
    desc: 'Solved over 200 coding challenges on LeetCode and HackerRank, covering data structures, algorithms, and dynamic programming.',
    color: '#10b981',
  },
  {
    icon: '🏆',
    title: 'Coding Contest Participant',
    desc: 'Active participant in coding contests and hackathons, showcasing problem-solving skills under time constraints.',
    color: '#f59e0b',
  },
  {
    icon: '⭐',
    title: 'Analytical Excellence',
    desc: 'Consistently praised for strong analytical and problem-solving skills by professors, mentors, and industry professionals.',
    color: '#8b5cf6',
  },
]

const HOBBIES = [
  { emoji: '🎮', label: 'Gaming' },
  { emoji: '📈', label: 'Trading' },
  { emoji: '✈️', label: 'Travelling' },
  { emoji: '📚', label: 'Reading' },
  { emoji: '💪', label: 'Fitness' },
]

const LANGUAGES = [
  { lang: 'Tamil',     level: 'Native',  pct: 100 },
  { lang: 'English',   level: 'Fluent',  pct: 90 },
  { lang: 'Hindi',     level: 'Basic',   pct: 40 },
  { lang: 'Malayalam', level: 'Basic',   pct: 35 },
]

export default function Achievements() {
  return (
    <section className="section achievements" id="achievements">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-tag">More About Me</div>
          <h2 className="section-title">Achievements & <span>Interests</span></h2>
          <div className="divider" />
        </div>

        <div className="achievements__grid">
          {/* Achievements */}
          <div className="achievements__col reveal-left">
            <h3 className="achievements__col-title">🏅 Achievements</h3>
            <div className="achievements__list">
              {ACHIEVEMENTS.map(a => (
                <div className="achievement-card glass-card" key={a.title} style={{ '--ac-color': a.color }}>
                  <div className="achievement-card__icon">{a.icon}</div>
                  <div>
                    <h4 className="achievement-card__title">{a.title}</h4>
                    <p className="achievement-card__desc">{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Languages + Hobbies */}
          <div className="achievements__col reveal-right">
            {/* Languages */}
            <div className="glass-card achievements__languages">
              <h3 className="achievements__col-title" style={{ marginBottom: '1.25rem' }}>🌏 Languages</h3>
              {LANGUAGES.map(l => (
                <div className="lang-row" key={l.lang}>
                  <div className="lang-row__header">
                    <span className="lang-row__name">{l.lang}</span>
                    <span className="lang-row__level">{l.level}</span>
                  </div>
                  <div className="lang-row__track">
                    <div className="lang-row__fill" style={{ '--lang-pct': `${l.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Hobbies */}
            <div className="glass-card achievements__hobbies">
              <h3 className="achievements__col-title" style={{ marginBottom: '1.25rem' }}>🎯 Hobbies & Interests</h3>
              <div className="hobbies-grid stagger">
                {HOBBIES.map(h => (
                  <div className="hobby-chip" key={h.label}>
                    <span className="hobby-chip__emoji">{h.emoji}</span>
                    <span className="hobby-chip__label">{h.label}</span>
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
