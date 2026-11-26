import type { Metadata } from 'next'
import Panel from '@/components/Panel'
import { Photo } from '@/components/Art'
import { about, journey, positions, researchInterests, site, skills, trophies } from '@/content/site'

export const metadata: Metadata = {
  title: 'About',
  description: `About ${site.name}: background, experience, leadership, honors, and skills.`,
}

const journeySizes = ['c2', '', '', 'c2', 'c2', '']

export default function AboutPage() {
  return (
    <div className="comic">
      <Panel className="c2 r2" desc={`${site.name}, MS Robotics @ University of Michigan`} fill={<Photo folder="about" name="headshot" glyph="PGR" alt={`Portrait of ${site.name}`} />} style={{ minHeight: 440 }} />
      <Panel className="r2 m1" caption="Legged robots, mostly" capPos="tr" desc={`Into: ${researchInterests.join(', ')}.`} fill={<Photo folder="about" name="interests" glyph="WALK!" i={1} />} />

      <Panel className="c3">
        <div className="copy">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {about.personal.map((p, i) => (
            <p key={`x${i}`}>{p}</p>
          ))}
        </div>
      </Panel>

      {journey.map((j, i) => (
        <Panel key={j.media} className={journeySizes[i]} href={j.href} external label={j.title} caption={<>{j.title} <span className="ext">↗</span></>} capPos="tr" desc={j.text} fill={<Photo folder="about" name={j.media} glyph={j.glyph} i={i} />} />
      ))}

      {positions.map((j, i) => (
        <Panel key={j.media} className={i === 0 ? 'c2' : ''} href={j.href} external label={j.title} caption={<>{j.title} <span className="ext">↗</span></>} capPos="tr" desc={j.text} fill={<Photo folder="about" name={j.media} glyph={j.glyph} i={i + 3} />} />
      ))}

      <Panel className="c3" panelClass="rays" caption="Trophy case" capPos="tl">
        <div className="box-list">
          {trophies.map((t) => (
            <p key={t.title} className="sketch-box sketch" style={{ margin: 0 }}>
              <span>🏆 {t.title}</span>
              <em>{t.when}</em>
            </p>
          ))}
        </div>
      </Panel>

      <Panel className="c3" panelClass="rays" caption="Skills" capPos="br">
        <div className="box-list" style={{ paddingTop: 'clamp(18px, 3vw, 34px)', paddingBottom: 56 }}>
          {skills.map((s) => (
            <p key={s.group} className="sketch-box sketch" style={{ margin: 0, display: 'block' }}>
              <b>{s.group}:</b> {s.items}
            </p>
          ))}
        </div>
      </Panel>
    </div>
  )
}
