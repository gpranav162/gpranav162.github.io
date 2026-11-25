import Link from 'next/link'
import type { Project } from '@/lib/projects'
import Cover from './Cover'

export type CardData = Pick<Project, 'slug' | 'title' | 'summary' | 'result' | 'tags' | 'where'>

export default function ProjectCard({ project, index }: { project: Project; index?: number }) {
  return (
    <Link href={`/projects/${project.slug}/`} className="card">
      <div className="card-media">
        <Cover project={project} index={index} />
      </div>
      <div className="card-body">
        {project.where && <span className="card-num">{project.where}</span>}
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="card-meta">
          {project.result && <span className="chip chip-accent">{project.result}</span>}
          {project.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
