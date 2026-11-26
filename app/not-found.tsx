import Link from 'next/link'
import Panel from '@/components/Panel'

export default function NotFound() {
  return (
    <div className="comic">
      <Panel className="c3" panelClass="rays">
        <div className="lost">
          <div className="code">404</div>
          <p style={{ fontSize: '1.5rem', margin: '18px 0 6px' }}>Wrong universe!</p>
          <p style={{ margin: '0 0 22px' }}>This page slipped through a portal. Let's get you back to Earth-PGR.</p>
          <Link href="/" className="btn">
            Take me home →
          </Link>
        </div>
      </Panel>
    </div>
  )
}
