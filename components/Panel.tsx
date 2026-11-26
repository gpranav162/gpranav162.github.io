import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

type Props = {
  className?: string // grid spans: c2, c3, r2, m1
  panelClass?: string
  id?: string
  href?: string
  external?: boolean
  label?: string // accessible name for the whole-panel link
  caption?: ReactNode
  capPos?: 'tl' | 'tr' | 'bl' | 'br'
  desc?: ReactNode
  fill?: ReactNode // background layer: photo, art, or a live canvas
  children?: ReactNode
  style?: CSSProperties
}

// One comic panel: extruded 3D edges, a hand-drawn outline, optional caption box,
// description strip, and (if href) the whole panel is a link.
export default function Panel({ className = '', panelClass = '', id, href, external, label, caption, capPos = 'br', desc, fill, children, style }: Props) {
  const name = label ?? (typeof caption === 'string' ? caption : 'Open')
  return (
    <div className={`cell ${href ? 'link' : ''} ${className}`} id={id} style={style}>
      <div className={`panel sketch ${panelClass}`}>
        {fill && <div className="fill">{fill}</div>}
        {children}
        {caption && <p className={`cap sketch ${capPos}`}>{caption}</p>}
        {desc && <p className="desc">{desc}</p>}
        {href &&
          (external ? (
            <a className="hit" href={href} target="_blank" rel="noopener" aria-label={`${name} (opens in a new tab)`} />
          ) : (
            <Link className="hit" href={href} aria-label={name} />
          ))}
      </div>
    </div>
  )
}
