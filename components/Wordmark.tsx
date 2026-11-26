import Link from 'next/link'

// PRANAV in a title-card style (letters ride a smile-shaped arc, chromatic outlines)
// over GANESH RAM in a subtitle style (condensed caps on a light streak).
export default function Wordmark() {
  const word = 'PRANAV'.split('')
  const n = word.length - 1
  return (
    <Link href="/" className="wm" aria-label="Pranav Ganesh Ram, home">
      <span className="wm-top" aria-hidden="true">
        {word.map((ch, i) => {
          const t = (i - n / 2) / (n / 2) // -1 … 1
          return (
            <span key={i} style={{ ['--y' as string]: `${(-t * t * 9).toFixed(1)}px`, ['--r' as string]: `${(-t * 7).toFixed(1)}deg` }}>
              {ch}
            </span>
          )
        })}
      </span>
      <span className="wm-bot" aria-hidden="true">
        GANESH RAM
      </span>
    </Link>
  )
}
