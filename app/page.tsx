import Link from 'next/link'
import Panel from '@/components/Panel'
import { Photo } from '@/components/Art'
import { Book, GitHub, LinkedIn, Mail, Target, Wrench } from '@/components/Icons'
import QuadrupedThumb from '@/components/thumbs/QuadrupedThumb'
import GaitThumb from '@/components/thumbs/GaitThumb'
import LidarThumb from '@/components/thumbs/LidarThumb'
import SwarmThumb from '@/components/thumbs/SwarmThumb'
import { catchphrase, hello, now, site } from '@/content/site'

const icons = { wrench: Wrench, book: Book, target: Target }

export default function Home() {
  return (
    <div className="comic">
      {/* headline + hello + now */}
      <Panel className="c2 r2">
        <div className="updates">
          <div className="cell link latest">
            <div className="panel sketch">
              <h1>{catchphrase.title}</h1>
              <p>{catchphrase.line}</p>
              <span className="badge sketch">origin story →</span>
              <Link className="hit" href="/about/" aria-label="Read my origin story on the About page" />
            </div>
          </div>
          <p className="hello">{hello}</p>
          <div className="now-list">
            <div className="now-head">
              <small>Now</small>
              <span className="stamp">{now.lookingFor}</span>
            </div>
            {now.items.map((it) => {
              const Icon = icons[it.icon as keyof typeof icons]
              return (
                <div className="now-item" key={it.label}>
                  <Icon size={30} />
                  <b>{it.label}</b>
                  <span>{it.text}</span>
                </div>
              )
            })}
          </div>
        </div>
      </Panel>

      <Panel className="r2 m1" href="/about/" caption="About" fill={<Photo folder="about" name="headshot" glyph="PGR" alt="Portrait of Pranav Ganesh Ram" />} />

      {/* four live project panels: move your cursor over them */}
      <Panel className="r2 m1" panelClass="playable" href="/projects/#quadruped-rl" label="Quadruped project" desc="Teaching a quadruped to walk blind" fill={<QuadrupedThumb />}>
        <span className="play-hint">✋ move me</span>
      </Panel>
      <Panel className="c2" panelClass="playable" href="/projects/#opensim2mujoco" label="Open-Source Leg project" caption="opensim2mujoco · Open-Source Leg" capPos="br" fill={<GaitThumb />} style={{ minHeight: 280 }}>
        <span className="play-hint">✋ scrub the gait cycle</span>
      </Panel>
      <Panel panelClass="playable" href="/projects/#lidar-odometry" label="LiDAR odometry project" caption="LiDAR odometry" capPos="br" fill={<LidarThumb />}>
        <span className="play-hint">✋ drive the scanner</span>
      </Panel>
      <Panel panelClass="playable" href="/projects/#drone-swarm" label="Drone swarm project" caption="Five-drone swarm" capPos="br" fill={<SwarmThumb />}>
        <span className="play-hint">✋ lead the swarm</span>
      </Panel>

      {/* not the end */}
      <Panel className="c3" panelClass="tbc" fill={<span />}>
        <p className="speech hello-bubble">
          Say hello!
          <a className="icon" href={`mailto:${site.email}`} aria-label="Email">
            <Mail size={24} />
          </a>
          <a className="icon" href={site.links.github} target="_blank" rel="noopener" aria-label="GitHub">
            <GitHub size={24} />
          </a>
          <a className="icon" href={site.links.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
            <LinkedIn size={24} />
          </a>
        </p>
        <div className="tbc-inner">
          <p className="tbc-next">
            <b>Next issue…</b>
            Summer 2027. Our hero joins a robotics team for his first big internship arc. Could it be yours?
          </p>
          <div className="tbc-arrow">
            <span>TO BE CONTINUED…</span>
          </div>
        </div>
      </Panel>
    </div>
  )
}
