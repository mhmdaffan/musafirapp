import Reveal from '../components/Reveal'

const testimonials = [
  { name: 'Maya K.', school: 'UCLA', city: 'Lisbon', rating: '5 / 5', text: 'I landed in Lisbon knowing nobody and left with three new besties.' },
  { name: 'Ayaan R.', school: 'NYU', city: 'Tokyo', rating: '5 / 5', text: 'The group chat feature made planning food spots so easy.' },
  { name: 'Jenna L.', school: 'UT Austin', city: 'Barcelona', rating: '5 / 5', text: 'It feels like Snapchat and travel planning had a baby. Love it.' },
  { name: 'Rafi H.', school: 'UC Berkeley', city: 'Istanbul', rating: '4 / 5', text: 'College verification gave me confidence meeting new people.' },
  { name: 'Sofia M.', school: 'USC', city: 'Seoul', rating: '5 / 5', text: 'I found a travel buddy in two hours. Zero awkward vibes.' },
  { name: 'Noah D.', school: 'UChicago', city: 'Mexico City', rating: '5 / 5', text: 'Musafir made my solo trip feel way more social and fun.' },
]

function TestimonialsSection() {
  return (
    <section id="testimonials" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
      <Reveal className="text-center">
        <p className="font-label text-xs text-[#0d9488]">Real travelers</p>
        <h2 className="font-heading mt-3 text-4xl uppercase text-black sm:text-5xl">Traveler love</h2>
      </Reveal>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item, idx) => (
          <Reveal
            key={`${item.name}-${item.city}`}
            className="border-2 border-black bg-[#fffef8] p-6 shadow-[6px_6px_0_#000]"
            delay={idx % 3 === 1 ? 'delay-100' : idx % 3 === 2 ? 'delay-200' : ''}
          >
            <p className="font-mono-label text-[11px] text-amber-700">{item.rating}</p>
            <p className="font-body mt-3 text-sm leading-relaxed text-neutral-800">&ldquo;{item.text}&rdquo;</p>
            <p className="font-heading mt-4 text-base text-neutral-900">{item.name}</p>
            <p className="font-mono-label text-[11px] uppercase tracking-wide text-neutral-500">
              {item.school} • {item.city}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default TestimonialsSection
