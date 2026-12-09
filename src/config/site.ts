export const site = {
  businessName: 'Bruno Sanchez',
  email: 'brunosanchezacevedo@gmail.com',
  linkedin: '',
  github: 'https://github.com/Brunozace',
  whatsapp: '',
  domain: '',
  pagesUrl: 'https://brunozace.github.io/Portafolio-WebDev-Agency/',
}
export const publicUrl = (site.domain || site.pagesUrl).replace(/\/?$/, '/')
export const channels = [
  { label: 'Email Bruno', href: site.email && 'mailto:' + site.email },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'WhatsApp', href: site.whatsapp },
  { label: 'GitHub', href: site.github },
].filter(channel => channel.href)
