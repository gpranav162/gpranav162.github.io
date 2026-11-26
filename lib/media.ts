import fs from 'node:fs'
import path from 'node:path'

// Media convention (see public/media/README.md):
//   public/media/<project-slug>/cover.<ext>        → card + top of the project page
//   public/media/<project-slug>/<name>.<ext>       → referenced in the markdown as ![caption](name)
//   public/media/<project-slug>/<name>.youtube     → text file holding a YouTube URL, embedded in place
//   any other file in the folder                   → appended to a gallery at the end of the page

export const MEDIA_ROOT = path.join(process.cwd(), 'public', 'media')

export const IMAGE_EXT = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif', '.svg']
export const VIDEO_EXT = ['.mp4', '.webm', '.mov']
const ALL_EXT = [...VIDEO_EXT, ...IMAGE_EXT, '.youtube']

export type MediaKind = 'image' | 'video' | 'youtube'

export type MediaFile = {
  name: string // file name without extension
  file: string // file name with extension
  src: string // public URL, or the YouTube embed URL
  kind: MediaKind
}

export const isDev = process.env.NODE_ENV !== 'production'

function kindOf(ext: string): MediaKind | null {
  if (ext === '.youtube') return 'youtube'
  if (VIDEO_EXT.includes(ext)) return 'video'
  if (IMAGE_EXT.includes(ext)) return 'image'
  return null
}

export function youtubeEmbed(url: string): string | null {
  const m = url.trim().match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) ?? url.trim().match(/^([\w-]{11})$/)
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null
}

/** Every usable media file in public/media/<folder>, sorted by file name. */
export function listMedia(folder: string): MediaFile[] {
  const dir = path.join(MEDIA_ROOT, folder)
  if (!fs.existsSync(dir)) return []
  const out: MediaFile[] = []
  for (const file of fs.readdirSync(dir).sort()) {
    const ext = path.extname(file).toLowerCase()
    const kind = kindOf(ext)
    if (!kind) continue
    const name = path.basename(file, path.extname(file))
    let src = `/media/${folder}/${encodeURIComponent(file)}`
    if (kind === 'youtube') {
      const embed = youtubeEmbed(fs.readFileSync(path.join(dir, file), 'utf8'))
      if (!embed) continue
      src = embed
    }
    out.push({ name, file, src, kind })
  }
  return out
}

/** Finds `<name>.<any supported ext>`; prefers video over image when both exist. */
export function findMedia(folder: string, name: string): MediaFile | null {
  const files = listMedia(folder).filter((m) => m.name.toLowerCase() === name.toLowerCase())
  if (!files.length) return null
  files.sort((a, b) => ALL_EXT.indexOf(path.extname(a.file).toLowerCase()) - ALL_EXT.indexOf(path.extname(b.file).toLowerCase()))
  return files[0]
}

/** Image to use as a video poster: `<name>-poster.jpg|png|webp` if present. */
export function posterFor(folder: string, name: string): string | undefined {
  const p = findMedia(folder, `${name}-poster`)
  return p && p.kind === 'image' ? p.src : undefined
}

export function captionFromName(name: string): string {
  const s = name.replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ').trim()
  return s ? s[0].toUpperCase() + s.slice(1) : ''
}

export type ReelItem = { src: string; kind: MediaKind; caption: string; poster?: string }

/**
 * Everything in public/media/<slug>/ except the cover (the thumbnail) and poster frames,
 * in file-name order, for the project page's media reel. Name files 01-…, 02-… to set the order;
 * the rest of the name becomes the caption.
 */
export function listReel(slug: string): ReelItem[] {
  return listMedia(slug)
    .filter((m) => {
      const n = m.name.toLowerCase()
      return n !== 'cover' && !n.endsWith('-poster')
    })
    .map((m) => ({ src: m.src, kind: m.kind, caption: captionFromName(m.name), poster: m.kind === 'video' ? posterFor(slug, m.name) : undefined }))
}
