import { useLanguage, LanguageProvider } from './components/Language'
import { createRoot } from 'react-dom/client'
import { Navigation, navigation } from './components/Navigation'
import { ProjectPreview } from './components/ProjectPreview'
import { Work } from './sections/Work'
import { Practice } from './sections/Practice'
import { Contact } from './sections/Contact'
import { selectedWork } from './data/projects'
import { site, channels } from './config/site'
import './style.css'

const portraits = import.meta.glob<string>('./assets/perfillinkdn.jpg', {
  eager: true, query: '?url', import: 'default',
})
const portrait = portraits['./assets/perfillinkdn.jpg']

function App() {
  const { t } = useLanguage()
  const featured = selectedWork[0]
  return <div id="top">
    <a className="skip" href="#main">{t("Skip to content")}</a><Navigation/>
    <main id="main">
      <section className="hero"><div className="wrap block">
        <div className="hero-grid"><div><p className="label">{t("Independent Web Design & Development")}</p>
          <h1>{t("Websites built for business, not just for looks.")}</h1>
          <p className="intro">{t("I design and develop professional websites that help businesses attract customers, showcase their work and simplify the way people book their services.")}</p>
          <div className="actions"><a className="button" href={featured ? '#work' : '#services'}>{t(featured ? 'Explore my work' : 'Explore services')}</a><a className="secondary" href="#contact">{t("Let’s talk")}</a></div>
        </div><aside><p className="label">{t("Practice scope")}</p><p>{t("Independent website design and development for small and medium-sized businesses worldwide.")}</p>
          {featured && <a className="meta" href="#work">{t("Featured project")} · {featured.title}</a>}</aside></div>
        {featured && <ProjectPreview project={featured} hero/>}
      </div></section>
      <Work/><Practice/>
      <section id="about" className="wrap block split"><div>
        {portrait && <img className="about-portrait" src={portrait} alt="Bruno Sanchez" loading="lazy" decoding="async"/>}<p className="label">{t("About")}</p><h2>{t("Direct collaboration with an independent developer.")}</h2></div>
        <div className="copy"><p>{t("I’m Bruno Sanchez, an independent web and software developer with a software engineering background.")}</p>
        <p>{t("You work directly with me from the first conversation through launch. I start by learning how your business handles inquiries, bookings and day-to-day work, then build the website around those needs.")}</p>
        <dl className="about-facts"><div><dt>{t("Communication")}</dt><dd>{t("Direct updates")}</dd></div><div><dt>{t("Background")}</dt><dd>{t("Software engineering")}</dd></div><div><dt>{t("Availability")}</dt><dd>{t("International")}</dd></div></dl></div>
      </section><Contact/>
    </main><footer><div className="wrap"><p>{site.businessName}<small>{t("Independent Web Developer")}</small></p><nav aria-label={t("Footer")}>{navigation.map(item => <a href={'#'+item.toLowerCase()} key={item}>{t(item)}</a>)}</nav>
    <div className="footer-contact">{channels.map(channel => <a key={channel.label} href={channel.href}>{t(channel.label)}</a>)}<span>© {new Date().getFullYear()} {site.businessName}</span></div></div></footer>
  </div>
}
createRoot(document.getElementById('root')!).render(<LanguageProvider><App/></LanguageProvider>)
