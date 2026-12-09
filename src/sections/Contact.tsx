import type { FormEvent } from 'react'
import { site } from '../config/site'

export function Contact() {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const subject = 'Website inquiry from ' + (fields.get('business') || fields.get('name'))
    const body = [fields.get('message'), '', fields.get('name'), fields.get('business'), fields.get('email')].join('\n')
    window.location.href = 'mailto:' + site.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  }
  if (!site.email) return null
  return <section id="contact" className="tint"><div className="wrap block contact-grid">
    <div><p className="label">Contact</p><h2>Have a business that deserves a better website?</h2>
    <p>Tell me about your business and what you’d like to achieve. We can explore the right solution together.</p>
    <div className="direct"><p className="label">Direct email</p><a href={'mailto:' + site.email}>{site.email}</a></div></div>
    <form onSubmit={openDraft}><div className="fields"><label>Your name<input name="name" autoComplete="name" required/></label>
      <label>Business name<input name="business" autoComplete="organization"/></label></div>
      <label>Email address<input type="email" name="email" autoComplete="email" required/></label>
      <label>About your project<textarea name="message" rows={4} required placeholder="What would you like your website to do for your business?"/></label>
      <button className="button" type="submit">Open email draft</button><small>Review and send your inquiry in your email app.</small>
    </form></div></section>
}
