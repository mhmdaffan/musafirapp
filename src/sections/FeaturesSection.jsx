import Reveal from '../components/Reveal'

const features = [
  { label: 'Near', title: "See who's traveling to your city" },
  { label: 'Match', title: 'Match with travelers by interest' },
  { label: 'Groups', title: 'Group chats and trip planning' },
  { label: 'DM', title: '1:1 messaging' },
  { label: 'Edu', title: 'College-verified profiles' },
  { label: 'Ideas', title: 'Activity suggestions' },
]

function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
      <Reveal className="text-center">
        <p className="font-label text-xs text-[#0d9488]">Why Musafir</p>
        <h2 className="font-heading mt-3 text-4xl uppercase text-black sm:text-5xl">Features you&apos;ll love</h2>
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, idx) => (
          <Reveal
            key={feature.title}
            className="border-2 border-black bg-white p-6 shadow-[6px_6px_0_#000] transition hover:-translate-y-0.5"
            delay={idx % 3 === 1 ? 'delay-100' : idx % 3 === 2 ? 'delay-200' : ''}
          >
            <div className="inline-flex rounded-full border-2 border-black bg-[#fef3c7] px-4 py-2 font-label text-[11px] text-black">
              {feature.label}
            </div>
            <h3 className="font-heading mt-4 text-lg font-extrabold leading-snug text-neutral-900">{feature.title}</h3>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default FeaturesSection
