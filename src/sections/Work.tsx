import { useLanguage } from '../components/Language'
import { ProjectPreview } from '../components/ProjectPreview'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { selectedWork, type PublishedProject, type ProjectImage } from '../data/projects'

function Screenshot({ image }: { image: ProjectImage }) {
  const { t } = useLanguage()
  return <img src={image.src} srcSet={image.srcSet} sizes="(max-width: 700px) 92vw, 56vw" width={image.width} height={image.height} alt={t(image.alt)} loading="lazy" decoding="async"/>
}

function Details({ project, close }: { project: PublishedProject; close: () => void }) {
  const { t } = useLanguage()
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return <dialog ref={dialog} aria-labelledby="project-title" onClose={close}>
    <button autoFocus onClick={() => dialog.current?.close()} aria-label={t("Close project")} className="close"><X/></button>
    <p className="label">{t(project.type)} / {t(project.industry)}</p>
    <h2 id="project-title">{project.title}</h2><h3>{t("Business challenge")}</h3><p>{t(project.challenge)}</p>
    <h3>{t(project.type === 'Design Concept' ? 'Proposed solution' : 'Design solution')}</h3><p>{t(project.solution)}</p>
    {[project.desktop, project.mobile, ...(project.additional ?? [])].map(image => <Screenshot key={image.src} image={image}/>)}
    {project.technologies?.length ? <p>{project.technologies.join(' · ')}</p> : null}
    {project.liveUrl && <a href={project.liveUrl} className="textlink">{t("Visit website")} <ArrowUpRight size={16}/></a>}
  </dialog>
}

export function Work() {
  const { t } = useLanguage()
  const [active, setActive] = useState<PublishedProject>()
  if (!selectedWork.length) return null
  return <section id="work" className="wrap block"><div className="section-head"><div><p className="label">{t("Selected work")}</p><h2>{t("Websites designed around how real customers evaluate and hire.")}</h2></div></div>
    {selectedWork.map(project => <article className="project" key={project.id}>
      <ProjectPreview project={project}/><div><p className="label">{t(project.type)} / {t(project.industry)}</p>
        <h3>{project.title}</h3><p>{t(project.description)}</p><p className="label detail-label">{t("The problem")}</p><p>{t(project.challenge)}</p><p className="label detail-label">{t("The solution")}</p><p>{t(project.solution)}</p>
        <button className="textlink" onClick={() => setActive(project)}>{t("View project")} <ArrowUpRight size={16}/></button>
      </div></article>)}
    {active && <Details project={active} close={() => setActive(undefined)}/>}
  </section>
}
