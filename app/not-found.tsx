import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="wrap lost">
      <div className="code">404</div>
      <h1 style={{ fontSize: '1.4rem', margin: '14px 0 8px' }}>Lost GPS lock.</h1>
      <p>This page drifted off somewhere. Switching to manual control.</p>
      <p>
        <Link href="/" className="btn btn-primary" style={{ display: 'inline-flex', marginTop: 8 }}>
          Return to home
        </Link>
      </p>
    </div>
  )
}
