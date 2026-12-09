import type { PublishedProject } from '../data/projects'

export function ProjectPreview({project, hero = false}: {project: PublishedProject; hero?: boolean}) {
  return <div className={'preview-pair' + (hero ? ' hero-preview' : '')}>
    {(['desktop', 'mobile'] as const).map(device => {
      const image = project[device]
      return <figure key={device} className={'frame ' + device}><figcaption>
        <span>{device === 'desktop' ? 'Desktop view' : 'Mobile view'}</span>
        {device === 'desktop' && <span>{project.type}</span>}
      </figcaption><img src={image.src} srcSet={image.srcSet} sizes={hero ? '(max-width: 700px) 92vw, 66vw' : '(max-width: 700px) 75vw, 43vw'} width={image.width} height={image.height} alt={image.alt} loading={hero ? 'eager' : 'lazy'} decoding="async"/></figure>
    })}
  </div>
}
