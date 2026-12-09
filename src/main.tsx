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
  const featured = selectedWork[0]
  return <div id="top">
    <a className="skip" href="#main">Skip to content</a><Navigation/>
    <main id="main">
      <section className="hero"><div className="wrap block">
        <div className="hero-grid"><div><p className="label">Independent Web Design &amp; Development</p>
          <h1>Websites built for business, not just for looks.</h1>
          <p className="intro">I design and develop professional websites that help businesses attract customers, showcase their work and simplify the way people book their services.</p>
          <div className="actions"><a className="button" href={featured ? '#work' : '#services'}>{featured ? 'Explore my work' : 'Explore services'}</a><a className="secondary" href="#contact">Let’s talk</a></div>
        </div><aside><p className="label">Practice scope</p><p>Independent website design and development for small and medium-sized businesses worldwide.</p>
          {featured && <a className="meta" href="#work">Featured project · {featured.title}</a>}</aside></div>
        {featured && <ProjectPreview project={featured} hero/>}
      </div></section>
      <Work/><Practice/>
      <section id="about" className="wrap block split"><div>
        {portrait && <img className="about-portrait" src={portrait} alt="Bruno Sanchez" loading="lazy" decoding="async"/>}<p className="label">About</p><h2>Direct collaboration with an independent developer.</h2></div>
        <div className="copy"><p>I’m Bruno Sanchez, an independent web and software developer with a software engineering background.</p>
        <p>You work directly with me from the first conversation through launch. I start by learning how your business handles inquiries, bookings and day-to-day work, then build the website around those needs.</p>
        <dl className="about-facts"><div><dt>Communication</dt><dd>Direct updates</dd></div><div><dt>Background</dt><dd>Software engineering</dd></div><div><dt>Availability</dt><dd>International</dd></div></dl></div>
      </section><Contact/>
    </main><footer><div className="wrap"><p>{site.businessName}<small>Independent Web Developer</small></p><nav aria-label="Footer">{navigation.map(item => <a href={'#'+item.toLowerCase()} key={item}>{item}</a>)}</nav>
    <div className="footer-contact">{channels.map(channel => <a key={channel.label} href={channel.href}>{channel.label}</a>)}<span>© {new Date().getFullYear()} {site.businessName}</span></div></div></footer>
  </div>
}
createRoot(document.getElementById('root')!).render(<App/>)
