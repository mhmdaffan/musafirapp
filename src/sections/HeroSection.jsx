import MusafirWordmark from '../components/MusafirWordmark'
import Reveal from '../components/Reveal'

const travelPhoto =
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80'

function HeroSection() {
  return (
    <section id="home" className="relative mx-auto scroll-mt-20">
      <div className="relative flex min-h-[min(88vh,860px)] flex-col overflow-hidden rounded-b-[2rem] px-4 pb-16 pt-6 sm:rounded-b-[2.5rem] sm:px-6 sm:pb-20 sm:pt-10">
        <div className="absolute inset-0 bg-zinc-950" />
        <div
          className="absolute inset-0 scale-110 bg-cover bg-center opacity-[0.42] blur-2xl"
          style={{ backgroundImage: `url(${travelPhoto})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_70%_at_50%_45%,rgba(20,20,20,0.2),rgba(0,0,0,0.65)_100%)]" />

        <Reveal className="relative z-10 mx-auto flex w-full max-w-[min(1680px,100%)] flex-col items-center px-2 text-center">
          <div className="relative mx-auto mt-2 min-h-[220px] w-full max-w-[min(1600px,100%)] pb-8 pt-4 sm:min-h-[260px] sm:pb-12 sm:pt-6">
            <div className="relative z-20 flex justify-center">
              <MusafirWordmark />
            </div>
          </div>

          <p className="mt-4 max-w-2xl text-xl font-extrabold leading-snug tracking-tight text-white sm:text-2xl md:text-[1.75rem]">
            Land in a new city. Leave with a crew.
          </p>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
            See who&apos;s around, match on vibes, and turn a solo trip into a group chat.
          </p>
        </Reveal>

        <Reveal
          className="relative z-10 mx-auto mt-10 flex max-w-xl flex-col items-center gap-4 px-2 sm:flex-row sm:justify-center"
          delay="delay-100"
        >
          <button
            type="button"
            className="w-full rounded-full border-2 border-black bg-[#5eead4] px-8 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-black shadow-[5px_5px_0_#000] transition hover:-translate-y-0.5 hover:bg-[#2dd4bf] sm:w-auto"
          >
            Download on iOS
          </button>
          <button
            type="button"
            className="w-full rounded-full border-2 border-white/80 bg-transparent px-8 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[5px_5px_0_rgba(0,0,0,0.4)] transition hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
          >
            Get it on Android
          </button>
        </Reveal>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6">
        <Reveal className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2" delay="delay-150">
          <div className="rounded-[2rem] border-2 border-black bg-white p-6 shadow-[8px_8px_0_#000]">
            <h3 className="text-2xl font-black text-black">Join the waitlist</h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-wider text-neutral-600">Early access + launch updates</p>
            <form className="mt-5 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="you@school.edu"
                className="w-full rounded-full border-2 border-black bg-neutral-100 px-4 py-3 text-sm outline-none placeholder:text-neutral-500 focus:border-teal-600"
              />
              <button
                type="button"
                className="rounded-full border-2 border-black bg-teal-600 px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[4px_4px_0_#000] transition hover:bg-teal-700"
              >
                Join
              </button>
            </form>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border-2 border-black bg-gradient-to-br from-sky-500 via-teal-500 to-teal-600 p-5 shadow-[10px_10px_0_#000]">
            <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 bg-white/15 font-mono text-[10px] font-bold uppercase tracking-wide text-white">
              LA
            </div>
            <div className="absolute right-4 top-5 rounded-full border border-white/40 bg-black/20 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
              Travelers nearby
            </div>
            <div className="mx-auto h-[460px] max-w-[240px] rounded-[2.6rem] border-[5px] border-white bg-slate-900 p-2.5 shadow-[6px_6px_0_rgba(0,0,0,0.35)]">
              <div className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-cyan-50 to-sky-100 p-4">
                <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-slate-900/60" />
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wide text-cyan-800">Musafir • LA</p>
                  <p className="font-mono text-[10px] font-semibold text-slate-500">2.3 mi</p>
                </div>
                <div className="mt-3 rounded-2xl border-2 border-black bg-white p-3 shadow-[3px_3px_0_#000]">
                  <p className="text-xs font-bold text-slate-900">Riya, 20 • NYU</p>
                  <p className="mt-1 text-[11px] text-slate-600">Coffee in Santa Monica + sunset walk?</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-[10px]">
                    <span className="rounded-full border border-black bg-teal-100 px-2 py-0.5 font-mono uppercase">food</span>
                    <span className="rounded-full border border-black bg-cyan-100 px-2 py-0.5 font-mono uppercase">beach</span>
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between rounded-xl border border-black/10 bg-white/95 px-3 py-2">
                    <span className="text-[11px] font-semibold text-slate-700">Ethan • UCLA</span>
                    <span className="font-mono text-[10px] text-teal-600">online</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-black/10 bg-white/95 px-3 py-2">
                    <span className="text-[11px] font-semibold text-slate-700">Maya • USC</span>
                    <span className="font-mono text-[10px] text-sky-600">new trip</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-black/10 bg-white/95 px-3 py-2">
                    <span className="text-[11px] font-semibold text-slate-700">Ayaan • UCSD</span>
                    <span className="font-mono text-[10px] text-cyan-600">1.1 mi</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="mt-4 w-full rounded-full border-2 border-black bg-gradient-to-r from-teal-500 to-sky-500 py-2 font-mono text-[11px] font-bold uppercase tracking-wide text-white shadow-[3px_3px_0_#000]"
                >
                  Start group plan
                </button>
                <div className="mt-3 flex justify-center gap-4 font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                  <span>Home</span>
                  <span>Map</span>
                  <span>Chat</span>
                  <span>Me</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default HeroSection
