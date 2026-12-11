import { useLanguage } from '../components/Language'
import type { FormEvent } from 'react'
import { site } from '../config/site'

export function Contact() {
  const { t } = useLanguage()
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const subject = t('Website inquiry from') + ' ' + (fields.get('business') || fields.get('name'))
    const body = [fields.get('message'), '', fields.get('name'), fields.get('business'), fields.get('email')].join('\n')
    window.location.href = 'mailto:' + site.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  }
  if (!site.email) return null
  return <section id="contact" className="tint"><div className="wrap block contact-grid">
    <div><p className="label">{t("Contact")}</p><h2>{t("Have a business that deserves a better website?")}</h2>
    <p>{t("Tell me about your business and what you’d like to achieve. We can explore the right solution together.")}</p>
    <div className="direct"><p className="label">{t("Direct email")}</p><a href={'mailto:' + site.email}>{site.email}</a></div></div>
    <form onSubmit={openDraft}><div className="fields"><label>{t("Your name")}<input name="name" autoComplete="name" required/></label>
      <label>{t("Business name")}<input name="business" autoComplete="organization"/></label></div>
      <label>{t("Email address")}<input type="email" name="email" autoComplete="email" required/></label>
      <label>{t("About your project")}<textarea name="message" rows={4} required placeholder={t("What would you like your website to do for your business?")}/></label>
      <button className="button" type="submit">{t("Open email draft")}</button><small>{t("Review and send your inquiry in your email app.")}</small>
    </form></div></section>
}
