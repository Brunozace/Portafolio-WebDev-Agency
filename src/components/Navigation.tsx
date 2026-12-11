import { useLanguage, LanguageSwitch } from './Language'
import { useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { selectedWork } from '../data/projects'
import { site } from '../config/site'

export const navigation = [...(selectedWork.length ? ['Work'] : []), 'Services', 'Process', 'About', 'Contact']
export function Navigation() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return <header><div className="wrap bar">
    <a href="#top" className="signature">{site.businessName}<small> / {t("Independent Web Developer")}</small></a>
    <button className="menu-toggle" ref={toggle} aria-label={t(open ? 'Close menu' : 'Open menu')} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav aria-label={t("Main")} id="main-navigation" className={open ? 'open' : ''} onKeyDown={event => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }}>{navigation.map(item => <a key={item} href={'#' + item.toLowerCase()} onClick={() => setOpen(false)}>{t(item)}</a>)}<a className="button nav-cta" href="#contact" onClick={() => setOpen(false)}>{t("Start a conversation")}</a></nav><LanguageSwitch/>
  </div></header>
}
