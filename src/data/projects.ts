import desktop from '../assets/projects/clases-desktop.webp'
import compact from '../assets/projects/clases-desktop-720.webp'
import mobile from '../assets/projects/clases-mobile.webp'

export type ProjectImage = { src: string; alt: string; width: number; height: number; srcSet?: string }
export type Project = {
  id: string
  title: string
  industry: string
  type: 'Client Project' | 'Design Concept'
  description: string
  challenge: string
  solution: string
  desktop?: ProjectImage
  mobile?: ProjectImage
  additional?: ProjectImage[]
  liveUrl?: string
  technologies?: string[]
  order: number
  featured: boolean
}

const concepts = [
  ['premium-detailing', 'Premium automotive detailing'],
  ['mobile-detailing', 'Mobile automotive detailing'],
  ['landscaping', 'Landscaping and property maintenance'],
  ['interiors', 'Interior design'],
  ['remodeling', 'Home remodeling'],
]
export const projects: Project[] = [
  {
    id: 'clases-ramos', title: 'Clases Ramos de Negocios', industry: 'Education and tutoring',
    type: 'Client Project', description: 'A professional website for an education business offering tutoring and academic support.',
    challenge: 'Help prospective students understand the tutoring services and find a way to get in touch.',
    solution: 'Present the academic support services clearly and give students a direct path to contact the business.',
    desktop: { src: desktop, srcSet: compact + ' 720w, ' + desktop + ' 1440w', width: 1440, height: 960, alt: 'Desktop homepage presenting university, MBA and school tutoring in Chile' },
    mobile: { src: mobile, width: 390, height: 844, alt: 'Mobile tutoring homepage with a WhatsApp inquiry link and a link to browse subjects' },
    liveUrl: 'https://clasesramosdenegocios.cl', order: 1, featured: true,
  },
  ...concepts.map(([id, industry], index) => ({
    id, title: '', industry, type: 'Design Concept' as const,
    description: '', challenge: '', solution: '', order: index + 2, featured: false,
  })),
]
export type PublishedProject = Project & {desktop: ProjectImage; mobile: ProjectImage}
export const selectedWork = projects.filter((p): p is PublishedProject =>
  Boolean(p.featured && p.title && p.description && p.challenge && p.solution && p.desktop && p.mobile)
).sort((a, b) => a.order - b.order)
