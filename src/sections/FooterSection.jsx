import Reveal from '../components/Reveal'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'how-it-works', label: 'How' },
  { id: 'features', label: 'Features' },
  { id: 'about', label: 'About' },
  { id: 'testimonials', label: 'Love' },
]

function FooterSection() {
  return (
    <footer id="join" className="mt-12 border-t-2 border-black bg-black text-[#eef5f3]">
      <Reveal className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
        <p className="font-label text-xs text-[#5eead4]">Last call</p>
        <h2 className="font-heading mt-3 text-4xl uppercase text-[#eef5f3] sm:text-5xl">Join the waitlist</h2>
        <p className="font-body mt-4 max-w-xl text-sm text-neutral-400">Meet your crew before you board.</p>
        <form className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="you@university.edu"
            className="font-body w-full rounded-full border-2 border-[#eef5f3] bg-black px-4 py-3 text-sm text-[#eef5f3] outline-none placeholder:text-neutral-500 focus:border-[#14b8a8]"
          />
          <button
            type="button"
            className="font-label rounded-full border-2 border-[#eef5f3] bg-[#0d9488] px-8 py-3 text-xs text-white shadow-[4px_4px_0_#eef5f3] transition hover:bg-[#14b8a8]"
          >
            Join
          </button>
        </form>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="font-label text-sm text-neutral-400 transition hover:text-[#5eead4]">
              {link.label}
            </a>
          ))}
          <a
            href="https://instagram.com/musafir.app"
            className="font-label text-sm text-[#5eead4] transition hover:text-[#eef5f3]"
            target="_blank"
            rel="noreferrer"
          >
            @musafir.app
          </a>
        </div>

        <p className="font-mono-label mt-10 text-[10px] uppercase tracking-widest text-neutral-500">Copyright Musafir 2026</p>
      </Reveal>
    </footer>
  )
}

export default FooterSection
