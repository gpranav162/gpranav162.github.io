import type { Metadata } from 'next'
import Panel from '@/components/Panel'
import { Photo } from '@/components/Art'
import { getProjects } from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Legged locomotion, LiDAR odometry, drone swarms, prosthesis simulation, embedded wearables, and more.',
}

// Comic layout for the 8 projects, in order.
const sizes = ['c2 r2', 'r2 m1', '', 'c2', 'c2 r2', 'r2 m1', '', 'c2']

export default function ProjectsPage() {
  const projects = getProjects()
  return (
    <div className="comic">
      {projects.map((p, i) => (
        <Panel
          key={p.slug}
          id={p.slug}
          className={sizes[i] ?? ''}
          href={`/projects/${p.slug}/`}
          label={p.title}
          caption={p.title}
          capPos="tr"
          desc={p.summary}
          fill={<Photo folder={p.slug} name="cover" glyph={p.glyph ?? p.title.slice(0, 2)} i={i} alt={p.title} />}
        />
      ))}
    </div>
  )
}
