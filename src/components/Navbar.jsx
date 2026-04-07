const links = [
  { id: 'home', label: 'Home' },
  { id: 'how-it-works', label: 'How' },
  { id: 'features', label: 'Features' },
  { id: 'about', label: 'About' },
  { id: 'testimonials', label: 'Love' },
  { id: 'join', label: 'Join' },
]

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-black bg-[#eef5f3]/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#home" className="group flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-[#0d9488] font-heading text-lg text-white transition group-hover:bg-[#0f766e]">
            M
          </span>
          <span className="font-heading text-2xl tracking-tight text-black">Musafir</span>
        </a>
        <nav className="hidden gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="font-label rounded px-3 py-2 text-sm text-black transition hover:bg-[#0d9488] hover:text-[#eef5f3]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
