import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { findMedia, posterFor, type MediaFile } from './media'

export type ProjectMeta = {
  slug: string
  title: string
  summary: string // one line for cards
  result?: string // short chip on cards, e.g. "−25% drift"
  where?: string
  when?: string
  role?: string
  team?: string
  advisor?: string
  stack: string[]
  tags: string[]
  links: { label: string; href: string }[]
  featured?: number // 1-4 → shown on the home page in that order
  order: number // position on /projects
  glyph?: string // tiny label drawn on the placeholder cover
}

export type Project = ProjectMeta & { body: string; cover: MediaFile | null; coverPoster?: string }

const DIR = path.join(process.cwd(), 'content', 'projects')

export const TAGS = ['Learning & Control', 'Perception & Estimation', 'Embedded & Hardware', 'Aerial', 'Simulation', 'Machine Learning'] as const

export function getProjects(): Project[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => {
      const slug = f.replace(/\.md$/, '')
      const { data, content } = matter(fs.readFileSync(path.join(DIR, f), 'utf8'))
      const meta = { stack: [], tags: [], links: [], order: 99, ...data, slug } as unknown as ProjectMeta
      return { ...meta, body: content, cover: findMedia(slug, 'cover'), coverPoster: posterFor(slug, 'cover') }
    })
    .sort((a, b) => a.order - b.order)
}

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug)
}

export function getFeatured() {
  return getProjects()
    .filter((p) => p.featured)
    .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0))
}
