import desktop from '../assets/projects/clases-desktop.webp'
import compact from '../assets/projects/clases-desktop-720.webp'
import mobile from '../assets/projects/clases-mobile.webp'

import pitlaneDesktop from '../assets/projects/pitlane-desktop.webp'
import pitlaneMobile from '../assets/projects/pitlane-mobile.webp'

import verdeDesktop from '../assets/projects/verde-desktop.webp'
import verdeMobile from '../assets/projects/verde-mobile.webp'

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
  ['mobile-detailing', 'Mobile automotive detailing'],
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
  {
    id: 'premium-detailing', title: 'Pitlane Detail Studio', industry: 'Automotive detailing',
    type: 'Design Concept', description: 'An independent website concept for an auto detailing studio, presented under a fictional name.',
    challenge: 'Help drivers choose between a full detail and targeted treatments such as odor removal or paint polishing.',
    solution: 'Give each treatment a short explanation and an inquiry link, then ask for the vehicle, desired service and preferred date in the proposed booking form.',
    desktop: { src: pitlaneDesktop, width: 1069, height: 864, alt: 'Pitlane Detail Studio desktop homepage with booking buttons above a blue SUV in a detailing workshop' },
    mobile: { src: pitlaneMobile, width: 294, height: 886, alt: 'Mobile homepage with stacked booking and service buttons above the workshop photograph' },
    order: 2, featured: true,
  },
  {
    id: 'landscaping', title: 'Verde Litoral', industry: 'Landscaping and property maintenance',
    type: 'Design Concept', description: 'A Spanish-language landscaping website concept for homeowners and businesses in Puerto Rico.',
    challenge: 'Let property owners check whether their municipality is on the maintenance route before requesting a quote.',
    solution: 'Pair a municipality selector with a map of the northern service corridor, then collect the location and property details in a quote form.',
    desktop: { src: verdeDesktop, width: 1440, height: 960, alt: 'Municipality selector beside a map of northern Puerto Rico, followed by a landscaping quote form' },
    mobile: { src: verdeMobile, width: 390, height: 844, alt: 'Mobile service-area checker above a map marking Quebradillas, Bayamón and San Juan' },
    order: 3, featured: true,
  },
  ...concepts.map(([id, industry], index) => ({
    id, title: '', industry, type: 'Design Concept' as const,
    description: '', challenge: '', solution: '', order: index + 4, featured: false,
  })),
]
export type PublishedProject = Project & {desktop: ProjectImage; mobile: ProjectImage}
export const selectedWork = projects.filter((p): p is PublishedProject =>
  Boolean(p.featured && p.title && p.description && p.challenge && p.solution && p.desktop && p.mobile)
).sort((a, b) => a.order - b.order)
