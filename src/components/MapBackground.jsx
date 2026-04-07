/**
 * Hand-drawn style world map pattern — thick wobbly strokes to match marker/doodle typography.
 */
function MapBackground({ className = '' }) {
  return (
    <div className={`pointer-events-none overflow-hidden text-black ${className}`} aria-hidden>
      <svg
        className="h-full w-full min-h-[100vh] opacity-[0.42] sm:opacity-[0.48]"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="musafirMapGrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M0 24 H48 M24 0 V48"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeDasharray="3 5"
              opacity="0.45"
            />
          </pattern>
          <radialGradient id="washMint" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5eead4" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#5eead4" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="washSky" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="washLilac" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#musafirMapGrid)" />

        <g opacity="0.9">
          <ellipse cx="240" cy="220" rx="200" ry="150" fill="url(#washMint)" />
          <ellipse cx="520" cy="200" rx="180" ry="130" fill="url(#washSky)" />
          <ellipse cx="800" cy="400" rx="220" ry="160" fill="url(#washMint)" />
          <ellipse cx="280" cy="540" rx="160" ry="120" fill="url(#washLilac)" />
          <ellipse cx="600" cy="560" rx="190" ry="140" fill="url(#washSky)" />
        </g>

        <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path
            opacity="0.5"
            stroke="#0d9488"
            strokeOpacity="0.35"
            d="M180 220 Q160 180 200 160 Q260 140 300 180 Q320 240 280 280 Q220 300 180 260 Q160 240 180 220 Z"
          />
          <path
            opacity="0.45"
            stroke="#0284c7"
            strokeOpacity="0.3"
            d="M420 140 Q500 100 580 120 Q640 160 620 240 Q580 300 500 280 Q440 260 420 200 Z"
          />
          <path
            opacity="0.4"
            stroke="#0d9488"
            strokeOpacity="0.32"
            d="M720 320 Q820 280 900 340 Q940 420 880 480 Q780 520 700 460 Q660 400 720 320 Z"
          />
          <path
            opacity="0.45"
            stroke="#7c3aed"
            strokeOpacity="0.22"
            d="M200 480 Q280 440 360 500 Q380 580 300 620 Q220 600 200 520 Z"
          />
          <path
            opacity="0.38"
            stroke="#0e7490"
            strokeOpacity="0.28"
            d="M520 520 Q600 480 680 540 Q700 620 620 660 Q540 640 520 560 Z"
          />
        </g>

        <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 8" opacity="0.35">
          <path d="M0 200 Q600 180 1200 200" />
          <path d="M0 400 Q600 380 1200 400" />
          <path d="M0 600 Q600 620 1200 600" />
          <path d="M300 0 Q320 400 300 800" />
          <path d="M600 0 Q580 400 600 800" />
          <path d="M900 0 Q920 400 900 800" />
        </g>

        <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 6" opacity="0.5">
          <path d="M260 200 Q420 120 580 200" />
          <path d="M640 360 Q760 280 880 380" />
          <path d="M320 520 Q520 440 720 520" />
        </g>

        <g opacity="0.6">
          <circle cx="280" cy="220" r="4" fill="#0d9488" fillOpacity="0.55" />
          <circle cx="520" cy="200" r="3.5" fill="#0284c7" fillOpacity="0.5" />
          <circle cx="780" cy="400" r="4" fill="#0d9488" fillOpacity="0.5" />
          <circle cx="340" cy="540" r="3" fill="#a78bfa" fillOpacity="0.45" />
          <circle cx="920" cy="360" r="3.5" fill="#f472b6" fillOpacity="0.4" />
          <circle cx="600" cy="560" r="3" fill="#14b8a6" fillOpacity="0.5" />
        </g>

        <g
          transform="translate(980 80)"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.45"
        >
          <circle cx="40" cy="40" r="36" />
          <path d="M40 8 L40 72 M8 40 L72 40" strokeWidth="1.2" opacity="0.6" />
          <path d="M40 18 L46 40 L40 62 L34 40 Z" fill="currentColor" fillOpacity="0.15" />
        </g>

        <g fontFamily="IBM Plex Mono, ui-monospace, monospace" fontSize="11" fill="currentColor" opacity="0.28">
          <text x="40" y="780">
            34°N
          </text>
          <text x="1080" y="36">
            118°W
          </text>
        </g>
      </svg>
    </div>
  )
}

export default MapBackground
