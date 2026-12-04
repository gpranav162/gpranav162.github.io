import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Handlee, Bangers, Barlow_Condensed, Alegreya } from 'next/font/google'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import { site } from '@/content/site'

const hand = Handlee({ subsets: ['latin'], weight: '400', variable: '--font-hand', display: 'swap' })
const comic = Bangers({ subsets: ['latin'], weight: '400', variable: '--font-comic', display: 'swap' })
const cond = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-cond', display: 'swap' })
const read = Alegreya({ subsets: ['latin'], variable: '--font-read', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description, images: ['/og.png'] },
  icons: { icon: '/favicon.svg' },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f4fb' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0a14' },
  ],
}

// Runs before paint: applies a saved theme choice, and says hi to anyone who opens DevTools.
const boot = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
console.log('%cTHWIP! 👋 Hi, fellow engineer.','font:700 14px sans-serif;color:#ff2bb8','\\nThis site is open source: https://github.com/gpranav162/gpranav162.github.io');`

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: 'MS Robotics Student',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Michigan' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'National Institute of Technology, Tiruchirappalli' },
  sameAs: [site.links.github, site.links.linkedin],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${hand.variable} ${comic.variable} ${cond.variable} ${read.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <div className="shell">
          <Sidebar />
          <main id="main" className="content">
            {children}
          </main>
        </div>
        <Footer />
      </body>
    </html>
  )
}
