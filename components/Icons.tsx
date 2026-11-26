// Inline icons. The "doodle" ones are drawn slightly wobbly on purpose, to match the comic style.
type P = { size?: number }
const base = (size = 21) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
})

export const GitHub = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  </svg>
)
export const LinkedIn = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)
export const Mail = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M3.2 5.4c5.9-.5 11.8-.4 17.6.1.4 4.4.4 8.8-.1 13.2-5.8.4-11.6.4-17.4-.1-.5-4.4-.5-8.8-.1-13.2Z" />
    <path d="m3.6 6.4 8.3 6.3 8.6-6.4" />
  </svg>
)
export const Sun = ({ size }: P) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)
export const Moon = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
)
export const Wrench = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M14.6 6.1a4.1 4.1 0 0 1 5.3-2.4l-2.6 2.7.4 2.3 2.2.5 2.6-2.6a4.2 4.2 0 0 1-5.4 5.2l-8.2 8.4a1.9 1.9 0 0 1-2.8-2.6l8.3-8.6c-.2-1-.1-2 .2-2.9Z" />
    <path d="M5.2 18.6l.3.3" />
  </svg>
)
export const Book = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M3.4 5.3c2.9-.9 5.8-.6 8.6 1 2.8-1.7 5.7-2 8.6-1.1.3 4.6.2 9.2-.2 13.8-2.8-.8-5.6-.5-8.4 1.1-2.8-1.5-5.6-1.8-8.4-1-.4-4.6-.5-9.2-.2-13.8Z" />
    <path d="M12 6.4c-.2 4.5-.1 9 .1 13.6" />
  </svg>
)
export const Target = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M12.2 3.1c5 .1 8.9 4.1 8.7 9.1-.2 4.8-4.2 8.6-9 8.5-4.9-.1-8.8-4.2-8.6-9.1.2-4.8 4.1-8.6 8.9-8.5Z" />
    <path d="M12.1 7.6c2.5 0 4.4 2.1 4.3 4.6-.1 2.3-2.1 4.2-4.4 4.1-2.4-.1-4.3-2.1-4.2-4.5.1-2.4 2-4.2 4.3-4.2Z" />
    <path d="M12 12.1 21.6 2.6M18.3 2.7l3.3-.1-.2 3.2" />
  </svg>
)
export const External = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
)
