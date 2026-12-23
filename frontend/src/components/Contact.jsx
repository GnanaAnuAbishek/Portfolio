import { useState } from 'react'
import { ArrowUpRight, LoaderCircle, Mail, MapPin, Phone, Send } from 'lucide-react'
import { getApiError, sendContactMessage } from '../services/api'

const initialForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState({ type: '', text: '' })

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
    if (notice.text) setNotice({ type: '', text: '' })
  }

  async function submit(event) {
    event.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    if (!name || !email || !message) {
      setNotice({ type: 'error', text: 'Please complete all fields.' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNotice({ type: 'error', text: 'Please enter a valid email address.' })
      return
    }
    setLoading(true)
    setNotice({ type: '', text: '' })
    try {
      const result = await sendContactMessage({ name, email, message })
      setNotice({ type: 'success', text: result.message || 'Thanks for reaching out. I’ll be in touch soon.' })
      setForm(initialForm)
    } catch (error) {
      setNotice({ type: 'error', text: getApiError(error) })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="contact section-shell" id="contact">
      <div className="contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">Let’s talk</p>
          <h2>Contact<span className="accent-dot">.</span></h2>
          <p className="contact-description">Please fill out the form on this section to contact me. Or call between 9:00 a.m. and 8:00 p.m. ET, Monday through Friday.</p>
          <div className="contact-details">
            <div className="location"><MapPin size={16} /><span>Coimbatore, Tamil Nadu, India</span></div>
            <a href="mailto:anuabishekgnana@gmail.com" className="email-link"><Mail size={15} />anuabishekgnana@gmail.com<ArrowUpRight size={15} /></a>
            <a href="tel:+917598618820" className="phone-link"><Phone size={15} />+91 7598618820<ArrowUpRight size={15} /></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit} noValidate>
          <label className="sr-only" htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Name" maxLength="100" value={form.name} onChange={updateField} required />
          <label className="sr-only" htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="Email" maxLength="254" value={form.email} onChange={updateField} required />
          <label className="sr-only" htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" placeholder="Message" maxLength="5000" value={form.message} onChange={updateField} required />
          {notice.text && <p className={`form-notice ${notice.type}`} role={notice.type === 'error' ? 'alert' : 'status'}>{notice.text}</p>}
          <button className="button button-submit" type="submit" disabled={loading}>
            {loading ? <><LoaderCircle className="spin" size={17} /> Sending…</> : <>Send message <Send size={15} /></>}
          </button>
        </form>
      </div>
    </section>
  )
}
