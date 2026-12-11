import { useLanguage } from '../components/Language'
import { services, steps } from '../data/services'
const outcomes = [
  ['Make a stronger first impression', 'Give prospective clients a clear introduction when they look you up after a referral or an email.'],
  ['Showcase your services and previous projects', 'Let customers explore the work and services most relevant to them.'],
  ['Simplify booking and quotation requests', 'Collect the project details you need when a customer is ready to inquire.'],
  ['Help customers find relevant information', 'Answer questions about service areas, availability and your process.'],
  ['Establish a professional online presence', 'Give your business a home that works across phones, tablets and desktop computers.'],
]
export function Practice() {
  const { t } = useLanguage()
  return <>
    <section className="tint" id="services"><div className="wrap block"><div className="section-head"><div>
      <p className="label">{t("Services")}</p><h2>{t("Practical web development focused on commercial value.")}</h2></div>
      <p>{t("Your website should answer customers’ questions, make inquiries easy and reduce the work of managing requests.")}</p></div>
      <div className="service-grid">{services.map((s,i) => <article className="entry" key={s.name}>
        <div className="meta"><span>0{i+1}</span><span>{t(s.category)}</span></div><h3>{t(s.name)}</h3><p>{t(s.description)}</p>
        <p className="best">{t(s.fit)}</p>{s.price && <p>{s.price}</p>}</article>)}</div>
    </div></section>
    <section className="wrap block split"><div><p className="label">{t("Business outcomes")}</p><h2>{t("What a well-built website helps your business accomplish.")}</h2></div>
      <ol>{outcomes.map(([name,desc],i) => <li className="outcome" key={name}><span className="label">0{i+1}</span><div><h3>{t(name)}</h3><p>{t(desc)}</p></div></li>)}</ol></section>
    <section id="process" className="tint"><div className="wrap block"><p className="label">{t("Process")}</p><h2>{t("Four straightforward steps from conversation to launch.")}</h2>
      <ol className="steps">{steps.map(([name,desc],i) => <li key={name}><p className="label">0{i+1} — {t(name)}</p><h3>{t(['Understand the business','Tailored concept','Responsive build','Deploy & support'][i])}</h3><p>{t(desc)}</p></li>)}</ol>
    </div></section>
  </>
}
