import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import { visit, SKIP } from 'unist-util-visit'
import type { Root, Element, ElementContent } from 'hast'
import { findMedia, posterFor, isDev, IMAGE_EXT, VIDEO_EXT } from './media'

type Ctx = { folder: string; used: Set<string>; figure: { n: number } }

const h = (tagName: string, properties: Record<string, unknown> = {}, children: ElementContent[] = []): Element => ({
  type: 'element',
  tagName,
  properties: properties as Element['properties'],
  children,
})
const text = (value: string) => ({ type: 'text' as const, value })

function figcaption(ctx: Ctx, caption: string): Element {
  ctx.figure.n += 1
  const label = `FIG. ${String(ctx.figure.n).padStart(2, '0')}`
  return h('figcaption', {}, [h('span', { className: ['fig-label'] }, [text(label)]), text(caption ? ` ${caption}` : '')])
}

/**
 * Turns `![caption](name)` into a figure. `name` is looked up in public/media/<folder>/
 * with any supported extension, so you can drop in a .jpg today and swap it for an .mp4 later
 * without touching the markdown. Missing files show a labelled placeholder in `npm run dev`
 * and are silently left out of the production build.
 */
function rehypeMedia(ctx: Ctx) {
  return (tree: Root) => {
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || index === undefined) return
      // A paragraph that only holds one image becomes a figure.
      let img: Element | undefined
      if (node.tagName === 'p') {
        const kids = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()))
        if (kids.length === 1 && kids[0].type === 'element' && kids[0].tagName === 'img') img = kids[0]
      }
      if (!img) return

      const raw = String(img.properties?.src ?? '')
      const caption = String(img.properties?.alt ?? '')
      if (/^https?:\/\//.test(raw)) {
        parent.children[index] = h('figure', {}, [h('img', { src: raw, alt: caption, loading: 'lazy' }), figcaption(ctx, caption)])
        return SKIP
      }
      const name = raw.replace(/\.[a-z0-9]+$/i, '')
      const media = findMedia(ctx.folder, name)
      ctx.used.add(name.toLowerCase())

      if (!media) {
        if (isDev) {
          const exts = [...VIDEO_EXT, ...IMAGE_EXT].map((e) => e.slice(1)).join(' | ')
          parent.children[index] = h('figure', { className: ['media-placeholder'] }, [
            h('div', { className: ['placeholder-box'] }, [
              h('strong', {}, [text('Media slot')]),
              h('code', {}, [text(`public/media/${ctx.folder}/${name}.{${exts}}`)]),
              h('span', {}, [text('Shown only in dev. Hidden on the live site until the file exists.')]),
            ]),
            h('figcaption', {}, [text(caption)]),
          ])
        } else {
          parent.children.splice(index, 1)
          return [SKIP, index]
        }
        return SKIP
      }

      let body: Element
      if (media.kind === 'video') {
        body = h('video', { src: media.src, poster: posterFor(ctx.folder, name), autoPlay: true, muted: true, loop: true, playsInline: true, preload: 'metadata', 'aria-label': caption })
      } else if (media.kind === 'youtube') {
        body = h('div', { className: ['embed'] }, [
          h('iframe', { src: media.src, title: caption || 'Video', loading: 'lazy', allow: 'accelerometer; encrypted-media; gyroscope; picture-in-picture', allowFullScreen: true }),
        ])
      } else {
        body = h('img', { src: media.src, alt: caption, loading: 'lazy', decoding: 'async' })
      }
      parent.children[index] = h('figure', {}, [body, figcaption(ctx, caption)])
      return SKIP
    })

    // Wrap tables so they can scroll sideways on phones.
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'table' || !parent || index === undefined) return
      parent.children[index] = h('div', { className: ['table-wrap'] }, [node])
      return SKIP
    })
  }
}

export async function renderMarkdown(md: string, folder: string) {
  const ctx: Ctx = { folder, used: new Set(), figure: { n: 0 } }
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype) // raw HTML (incl. <!-- comments -->) is dropped, so TODO comments never reach the page
    .use(rehypeMedia, ctx)
    .use(rehypeStringify)
    .process(md)
  return { html: String(file), used: ctx.used, figures: ctx.figure.n }
}
