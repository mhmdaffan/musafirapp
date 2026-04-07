import Reveal from '../components/Reveal'

const steps = [
  {
    step: '01',
    title: 'Create profile',
    text: 'Show your school, vibe, and travel interests in seconds.',
  },
  {
    step: '02',
    title: 'Post your trip',
    text: 'Share where and when you are headed — weekend plans to summer travel.',
  },
  {
    step: '03',
    title: 'Meet travelers',
    text: 'Find other Musafirs in your city and plan adventures together.',
  },
]

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
      <Reveal className="text-center">
        <p className="font-label text-xs text-[#0d9488]">The flow</p>
        <h2 className="font-heading mt-3 text-4xl uppercase text-black sm:text-5xl">How it works</h2>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map((step, idx) => (
          <Reveal
            key={step.title}
            className="border-2 border-black bg-white p-6 text-center shadow-[8px_8px_0_#000] transition hover:-translate-y-1"
            delay={idx === 1 ? 'delay-100' : idx === 2 ? 'delay-200' : ''}
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-black bg-[#eef5f3] font-heading text-xl tabular-nums text-black">
              {step.step}
            </div>
            <h3 className="font-heading mt-4 text-2xl capitalize text-black">{step.title}</h3>
            <p className="font-body mt-3 text-sm leading-relaxed text-neutral-700">{step.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default HowItWorksSection
