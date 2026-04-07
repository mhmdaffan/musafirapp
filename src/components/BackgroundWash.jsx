/**
 * Large soft color clouds — sits under the map so ink lines stay crisp on top.
 */
function BackgroundWash({ className = '' }) {
  return (
    <div className={`pointer-events-none fixed inset-0 h-full w-full overflow-hidden ${className}`} aria-hidden>
      <div className="absolute -left-[25%] -top-[10%] h-[min(70vh,520px)] w-[min(85vw,640px)] rounded-full bg-teal-400/[0.14] blur-3xl" />
      <div className="absolute -right-[20%] top-[15%] h-[min(55vh,480px)] w-[min(75vw,560px)] rounded-full bg-sky-400/[0.12] blur-3xl" />
      <div className="absolute left-[20%] top-[45%] h-[min(50vh,420px)] w-[min(70vw,520px)] rounded-full bg-violet-400/[0.09] blur-3xl" />
      <div className="absolute -bottom-[5%] right-[10%] h-[min(45vh,400px)] w-[min(65vw,480px)] rounded-full bg-rose-300/[0.11] blur-3xl" />
      <div className="absolute bottom-[20%] -left-[15%] h-[min(40vh,360px)] w-[min(55vw,420px)] rounded-full bg-amber-200/[0.14] blur-3xl" />
      <div className="absolute left-1/2 top-[60%] h-[min(35vh,320px)] w-[min(90vw,720px)] -translate-x-1/2 rounded-full bg-cyan-300/[0.08] blur-3xl" />
    </div>
  )
}

export default BackgroundWash
