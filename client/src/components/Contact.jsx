import { useState } from 'react'
import { FiSend, FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiCheck, FiAlertCircle } from 'react-icons/fi'
import './Contact.css'

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [msg, setMsg]       = useState('')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (res.ok && data.success) {
        setStatus('success')
        setMsg(data.message)
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
        setMsg(data.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setMsg('Could not connect to server. Please email me directly at viswathaya@gmail.com')
    }

    setTimeout(() => setStatus('idle'), 6000)
  }

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-tag">Get In Touch</div>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <div className="divider" />
          <p className="section-subtitle">Have an opportunity or project in mind? I'd love to hear from you!</p>
        </div>

        <div className="contact__grid">
          {/* Info side */}
          <div className="contact__info reveal-left">
            <div className="glass-card contact__info-card">
              <h3 className="contact__info-heading">Contact Information</h3>
              <p className="contact__info-sub">Feel free to reach out through any of these channels.</p>

              <div className="contact__info-items">
                {[
                  { icon: <FiMail />,    label: 'Email',    value: 'viswathaya@gmail.com',       href: 'mailto:viswathaya@gmail.com' },
                  { icon: <FiPhone />,   label: 'Phone',    value: '+91 8072088388',             href: 'tel:+918072088388' },
                  { icon: <FiMapPin />,  label: 'Location', value: 'Trichy, Tamil Nadu, India',  href: null },
                ].map(item => (
                  <div className="contact__info-item" key={item.label}>
                    <div className="contact__info-icon">{item.icon}</div>
                    <div>
                      <span className="contact__info-label">{item.label}</span>
                      {item.href
                        ? <a href={item.href} className="contact__info-value">{item.value}</a>
                        : <span className="contact__info-value">{item.value}</span>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact__socials">
                <a href="https://github.com/viswathaya-pixel" target="_blank" rel="noreferrer"
                  className="contact__social-btn" id="contact-github">
                  <FiGithub /> GitHub
                </a>
                <a href="https://linkedin.com/in/thaya-viswa-112884371" target="_blank" rel="noreferrer"
                  className="contact__social-btn" id="contact-linkedin">
                  <FiLinkedin /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Form side */}
          <div className="contact__form-col reveal-right">
            <form className="glass-card contact__form" onSubmit={handleSubmit} id="contact-form" noValidate>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your project or opportunity..."
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Status message */}
              {status !== 'idle' && (
                <div className={`contact__alert contact__alert--${status}`}>
                  {status === 'success' && <FiCheck />}
                  {status === 'error'   && <FiAlertCircle />}
                  {status === 'loading' && <span className="contact__spinner" />}
                  <span>{status === 'loading' ? 'Sending your message…' : msg}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary contact__submit"
                disabled={status === 'loading'}
                id="contact-submit-btn"
              >
                <FiSend />
                {status === 'loading' ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
