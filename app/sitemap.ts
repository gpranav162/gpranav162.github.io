import type { MetadataRoute } from 'next'
import { site } from '@/content/site'
import { getProjects } from '@/lib/projects'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/projects/', '/about/', '/publications/'].map((p) => ({ url: `${site.url}${p || '/'}` }))
  const projects = getProjects().map((p) => ({ url: `${site.url}/projects/${p.slug}/` }))
  return [...pages, ...projects]
}
