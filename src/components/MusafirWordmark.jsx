function MusafirWordmark({ className = '' }) {
  return (
    <div className={`mx-auto flex w-full max-w-[min(100%,560px)] flex-col items-center ${className}`}>
      <svg
        viewBox="0 0 720 200"
        className="h-auto w-full overflow-visible drop-shadow-[0_4px_0_rgba(0,0,0,0.85)]"
        role="img"
        aria-label="Musafir"
      >
        <defs>
          <linearGradient id="musafirSplit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5eead4" />
            <stop offset="48%" stopColor="#2dd4bf" />
            <stop offset="52%" stopColor="#c4b5fd" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <text
          x="50%"
          y="148"
          textAnchor="middle"
          fontFamily="'Bungee', cursive"
          fontSize="132"
          fill="url(#musafirSplit)"
          stroke="#0a0a0a"
          strokeWidth="5"
          paintOrder="stroke fill"
          style={{ letterSpacing: '-0.02em' }}
        >
          Musafir
        </text>
      </svg>
      <p className="mt-5 max-w-md text-center text-lg font-medium leading-snug tracking-wide text-white/95 sm:mt-6 sm:text-xl">
        A haven for travelers.
      </p>
    </div>
  )
}

export default MusafirWordmark
