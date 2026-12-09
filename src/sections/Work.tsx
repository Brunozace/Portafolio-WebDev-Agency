import { ProjectPreview } from '../components/ProjectPreview'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { selectedWork, type PublishedProject, type ProjectImage } from '../data/projects'

function Screenshot({ image }: { image: ProjectImage }) {
  return <img src={image.src} srcSet={image.srcSet} sizes="(max-width: 700px) 92vw, 56vw" width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async"/>
}

function Details({ project, close }: { project: PublishedProject; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return <dialog ref={dialog} aria-labelledby="project-title" onClose={close}>
    <button autoFocus onClick={() => dialog.current?.close()} aria-label="Close project" className="close"><X/></button>
    <p className="label">{project.type} / {project.industry}</p>
    <h2 id="project-title">{project.title}</h2><h3>Business challenge</h3><p>{project.challenge}</p>
    <h3>{project.type === 'Design Concept' ? 'Proposed solution' : 'Design solution'}</h3><p>{project.solution}</p>
    {[project.desktop, project.mobile, ...(project.additional ?? [])].map(image => <Screenshot key={image.src} image={image}/>)}
    {project.technologies?.length ? <p>{project.technologies.join(' · ')}</p> : null}
    {project.liveUrl && <a href={project.liveUrl} className="textlink">Visit website <ArrowUpRight size={16}/></a>}
  </dialog>
}

export function Work() {
  const [active, setActive] = useState<PublishedProject>()
  if (!selectedWork.length) return null
  return <section id="work" className="wrap block"><div className="section-head"><div><p className="label">Selected work</p><h2>Websites designed around how real customers evaluate and hire.</h2></div></div>
    {selectedWork.map(project => <article className="project" key={project.id}>
      <ProjectPreview project={project}/><div><p className="label">{project.type} / {project.industry}</p>
        <h3>{project.title}</h3><p>{project.description}</p><p className="label detail-label">The problem</p><p>{project.challenge}</p><p className="label detail-label">The solution</p><p>{project.solution}</p>
        <button className="textlink" onClick={() => setActive(project)}>View project <ArrowUpRight size={16}/></button>
      </div></article>)}
    {active && <Details project={active} close={() => setActive(undefined)}/>}
  </section>
}
