import type { Metadata } from 'next'
import ProjectCard from '@/components/ProjectCard'
import ProjectFilter from '@/components/ProjectFilter'
import { getProjects, TAGS } from '@/lib/projects'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Projects in legged locomotion, state estimation, embedded systems, aerial robots, and simulation.',
}

export default function ProjectsPage() {
  const projects = getProjects()
  return (
    <div className="wrap">
      <div className="project-head" style={{ paddingTop: 44 }}>
        <p className="eyebrow">Work</p>
        <h1>Things I&rsquo;ve built</h1>
        <p className="lede">
          Each page starts with a short summary (what it is, my role, the result), followed by the details. More code is on{' '}
          <a href={site.links.github} target="_blank" rel="noopener">
            GitHub
          </a>
          .
        </p>
      </div>
      <ProjectFilter
        tags={[...TAGS]}
        items={projects.map((p, i) => ({ key: p.slug, tags: p.tags, node: <ProjectCard project={p} index={i + 1} /> }))}
      />
    </div>
  )
}
