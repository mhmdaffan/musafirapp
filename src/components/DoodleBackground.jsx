/**
 * Scattered hand-drawn SVGs with mixed ink + soft accent colors.
 */
const toneClass = {
  ink: 'text-neutral-900/68',
  teal: 'text-teal-600/55',
  sky: 'text-sky-600/50',
  coral: 'text-rose-500/48',
  violet: 'text-violet-500/46',
  amber: 'text-amber-600/48',
}

const doodles = [
  { id: 'plane', x: '6%', y: '12%', w: 56, rotate: -12, tone: 'teal' },
  { id: 'pin', x: '78%', y: '8%', w: 44, rotate: 8, tone: 'coral' },
  { id: 'compass', x: '88%', y: '28%', w: 52, rotate: -5, tone: 'ink' },
  { id: 'backpack', x: '4%', y: '38%', w: 48, rotate: 6, tone: 'violet' },
  { id: 'globe', x: '92%', y: '55%', w: 60, rotate: 10, tone: 'sky' },
  { id: 'camera', x: '8%', y: '68%', w: 50, rotate: -8, tone: 'amber' },
  { id: 'map', x: '72%', y: '72%', w: 64, rotate: -4, tone: 'teal' },
  { id: 'star', x: '45%', y: '6%', w: 32, rotate: 15, tone: 'amber' },
  { id: 'bolt', x: '58%', y: '18%', w: 28, rotate: -20, tone: 'sky' },
  { id: 'smile', x: '22%', y: '22%', w: 40, rotate: -6, tone: 'coral' },
  { id: 'scribble', x: '35%', y: '45%', w: 80, rotate: 3, tone: 'violet' },
  { id: 'plane2', x: '62%', y: '88%', w: 48, rotate: 18, tone: 'ink' },
  { id: 'pin2', x: '18%', y: '88%', w: 36, rotate: -10, tone: 'teal' },
  { id: 'star2', x: '85%', y: '42%', w: 24, rotate: 0, tone: 'sky' },
  { id: 'sun', x: '96%', y: '18%', w: 40, rotate: -8, tone: 'amber' },
  { id: 'heart', x: '12%', y: '52%', w: 36, rotate: 12, tone: 'coral' },
  { id: 'ticket', x: '48%', y: '78%', w: 52, rotate: -6, tone: 'violet' },
  { id: 'cloud', x: '30%', y: '8%', w: 72, rotate: 0, tone: 'sky' },
  { id: 'loop', x: '55%', y: '52%', w: 56, rotate: 22, tone: 'teal' },
  { id: 'dots', x: '68%', y: '12%', w: 44, rotate: 0, tone: 'ink' },
  { id: 'arrowSquiggle', x: '2%', y: '82%', w: 64, rotate: -15, tone: 'teal' },
  { id: 'waves', x: '82%', y: '62%', w: 76, rotate: 0, tone: 'sky' },
  { id: 'sparkle', x: '40%', y: '92%', w: 28, rotate: 12, tone: 'amber' },
  { id: 'circleRing', x: '14%', y: '8%', w: 36, rotate: 0, tone: 'violet' },
]

function SvgDoodle({ id, tone = 'ink' }) {
  const tc = toneClass[tone] ?? toneClass.ink
  const common = { fill: 'none', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }

  switch (id) {
    case 'plane':
    case 'plane2':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <path {...common} stroke="currentColor" d="M4 32 L28 28 L36 12 L42 12 L38 28 L56 32 L38 36 L42 52 L36 52 L28 36 Z" />
        </svg>
      )
    case 'pin':
    case 'pin2':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <path
            {...common}
            stroke="currentColor"
            d="M32 8 C22 8 14 16 14 26 C14 38 32 56 32 56 C32 56 50 38 50 26 C50 16 42 8 32 8 Z"
          />
          <circle cx="32" cy="26" r="6" {...common} stroke="currentColor" />
        </svg>
      )
    case 'compass':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <circle cx="32" cy="32" r="22" {...common} stroke="currentColor" />
          <path {...common} stroke="currentColor" d="M32 18 L38 38 L22 38 Z" />
          <circle cx="32" cy="32" r="4" {...common} stroke="currentColor" />
        </svg>
      )
    case 'backpack':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <path {...common} stroke="currentColor" d="M20 28 H44 V52 H20 Z M24 28 V22 C24 14 40 14 40 22 V28" />
          <path {...common} stroke="currentColor" d="M28 36 H36" />
        </svg>
      )
    case 'globe':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <circle cx="32" cy="32" r="24" {...common} stroke="currentColor" />
          <path {...common} stroke="currentColor" d="M8 32 H56 M32 8 Q48 32 32 56 Q16 32 32 8" />
          <path {...common} stroke="currentColor" d="M14 20 Q32 28 50 20 M14 44 Q32 36 50 44" />
        </svg>
      )
    case 'camera':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <rect x="10" y="20" width="44" height="32" rx="6" {...common} stroke="currentColor" />
          <circle cx="32" cy="36" r="10" {...common} stroke="currentColor" />
          <path {...common} stroke="currentColor" d="M22 20 L26 14 H38 L42 20" />
        </svg>
      )
    case 'map':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <path {...common} stroke="currentColor" d="M8 12 L24 8 L40 14 L56 10 V52 L40 56 L24 50 L8 54 Z" />
          <path {...common} stroke="currentColor" d="M24 8 V50 M40 14 V56" />
        </svg>
      )
    case 'star':
    case 'star2':
    case 'sparkle':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <path
            {...common}
            stroke="currentColor"
            d="M32 6 L38 24 L56 24 L42 34 L48 52 L32 42 L16 52 L22 34 L8 24 L26 24 Z"
          />
        </svg>
      )
    case 'bolt':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <path {...common} stroke="currentColor" d="M36 6 L20 30 H32 L26 58 L46 28 H34 Z" />
        </svg>
      )
    case 'smile':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <circle cx="32" cy="32" r="22" {...common} stroke="currentColor" />
          <path {...common} stroke="currentColor" d="M22 28 Q32 38 42 28" />
          <circle cx="24" cy="24" r="2" fill="currentColor" stroke="none" />
          <circle cx="40" cy="24" r="2" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'scribble':
      return (
        <svg viewBox="0 0 120 48" className={`h-full w-full opacity-85 ${tc}`} aria-hidden>
          <path {...common} stroke="currentColor" d="M4 28 Q20 8 36 28 T68 28 T100 12 T116 32" strokeWidth={1.8} />
        </svg>
      )
    case 'sun':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <circle cx="32" cy="32" r="12" {...common} stroke="currentColor" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="32"
              y1="32"
              x2="32"
              y2="8"
              transform={`rotate(${deg} 32 32)`}
              {...common}
              stroke="currentColor"
              strokeWidth={1.8}
            />
          ))}
        </svg>
      )
    case 'heart':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <path
            {...common}
            stroke="currentColor"
            d="M32 56 C32 56 8 36 8 22 C8 14 14 8 22 8 C28 8 32 14 32 14 C32 14 36 8 42 8 C50 8 56 14 56 22 C56 36 32 56 32 56 Z"
          />
        </svg>
      )
    case 'ticket':
      return (
        <svg viewBox="0 0 80 48" className={`h-full w-full ${tc}`} aria-hidden>
          <path
            {...common}
            stroke="currentColor"
            d="M8 12 H72 V36 H8 Z M20 12 V36 M60 12 V36"
            strokeWidth={2}
          />
          <circle cx="20" cy="24" r="3" fill="currentColor" fillOpacity="0.35" stroke="none" />
        </svg>
      )
    case 'cloud':
      return (
        <svg viewBox="0 0 96 48" className={`h-full w-full ${tc}`} aria-hidden>
          <path
            {...common}
            stroke="currentColor"
            d="M12 32 Q8 24 16 20 Q20 8 36 12 Q44 4 56 12 Q72 8 80 20 Q88 24 84 32 Q88 40 72 40 H20 Q8 40 12 32 Z"
            strokeWidth={2}
          />
        </svg>
      )
    case 'loop':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <path
            {...common}
            stroke="currentColor"
            d="M12 32 C12 16 28 8 40 16 C52 24 52 40 40 48 C28 56 12 48 12 32 M52 32 C52 48 36 56 24 48 C12 40 12 24 24 16 C36 8 52 16 52 32"
            strokeWidth={2}
          />
        </svg>
      )
    case 'dots':
      return (
        <svg viewBox="0 0 64 24" className={`h-full w-full ${tc}`} aria-hidden>
          <circle cx="12" cy="12" r="5" fill="currentColor" fillOpacity="0.45" stroke="none" />
          <circle cx="32" cy="12" r="5" fill="currentColor" fillOpacity="0.35" stroke="none" />
          <circle cx="52" cy="12" r="5" fill="currentColor" fillOpacity="0.5" stroke="none" />
        </svg>
      )
    case 'arrowSquiggle':
      return (
        <svg viewBox="0 0 80 48" className={`h-full w-full ${tc}`} aria-hidden>
          <path
            {...common}
            stroke="currentColor"
            d="M4 36 Q24 8 44 24 T76 12"
            strokeWidth={2}
          />
          <path {...common} stroke="currentColor" d="M68 8 L76 12 L72 20" strokeWidth={2} />
        </svg>
      )
    case 'waves':
      return (
        <svg viewBox="0 0 96 32" className={`h-full w-full ${tc}`} aria-hidden>
          <path {...common} stroke="currentColor" d="M0 16 Q12 8 24 16 T48 16 T72 16 T96 16" strokeWidth={2} />
          <path
            {...common}
            stroke="currentColor"
            d="M0 24 Q12 16 24 24 T48 24 T72 24 T96 24"
            strokeWidth={1.6}
            strokeOpacity={0.65}
          />
        </svg>
      )
    case 'circleRing':
      return (
        <svg viewBox="0 0 64 64" className={`h-full w-full ${tc}`} aria-hidden>
          <circle cx="32" cy="32" r="22" {...common} stroke="currentColor" strokeDasharray="4 6" />
          <circle cx="32" cy="32" r="12" {...common} stroke="currentColor" />
        </svg>
      )
    default:
      return null
  }
}

function DoodleBackground({ className = '' }) {
  return (
    <div className={`pointer-events-none fixed inset-0 overflow-hidden ${className}`} aria-hidden>
      {doodles.map((d) => (
        <div
          key={`${d.id}-${d.x}-${d.y}`}
          className="absolute opacity-[0.5] sm:opacity-[0.62]"
          style={{
            left: d.x,
            top: d.y,
            width: d.w,
            height: d.w,
            transform: `rotate(${d.rotate}deg)`,
          }}
        >
          <SvgDoodle id={d.id} tone={d.tone} />
        </div>
      ))}
    </div>
  )
}

export default DoodleBackground
