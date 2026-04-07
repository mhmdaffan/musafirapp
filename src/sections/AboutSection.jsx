import Reveal from '../components/Reveal'

function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="border-2 border-black bg-white p-7 shadow-[10px_10px_0_#000]">
          <p className="font-label text-xs text-[#0d9488]">About Musafir</p>
          <h2 className="font-heading mt-4 text-4xl uppercase leading-[1.05] text-black sm:text-5xl">Our story</h2>
          <div className="font-body mt-6 space-y-5 text-base leading-relaxed text-neutral-800">
            <p>
              Musafir started with a 21 year old solo traveling to LA and coming face to face with the challenges posed by
              being new to a city and its people. The idea was simple. Create a space for travelers to freely socialise and
              make trips unforgettable.
            </p>
            <p>
              Our mission is to make solo travel social for the next generation of travelers by helping them build real
              connections in every city.
            </p>
          </div>
        </Reveal>

        <Reveal
          className="border-2 border-black bg-gradient-to-br from-[#0ea5e9] to-[#14b8a6] p-7 text-white shadow-[10px_10px_0_#000]"
          delay="delay-150"
        >
          <p className="font-label text-xs text-white/90">Founder</p>
          <h3 className="font-heading mt-3 text-4xl uppercase tracking-tight sticker-shadow-sm sm:text-5xl">Affan</h3>
          <div className="mt-6 flex items-center gap-4">
            <div className="h-20 w-20 rounded-full border-2 border-white bg-white/20 shadow-[4px_4px_0_#000]" />
            <div>
              <p className="font-label text-[11px] text-white/90">Creator</p>
              <p className="font-heading mt-1 text-xl">Musafir</p>
            </div>
          </div>
          <p className="font-body mt-6 border-l-4 border-white/80 pl-4 text-base leading-relaxed text-white/95">
            I built Musafir to help travelers like you and I network with like-minded people across the world, wherever it
            may be that we are travelling.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export default AboutSection
