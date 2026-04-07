import BackgroundWash from './components/BackgroundWash'
import DoodleBackground from './components/DoodleBackground'
import MapBackground from './components/MapBackground'
import Navbar from './components/Navbar'
import AboutSection from './sections/AboutSection'
import FeaturesSection from './sections/FeaturesSection'
import FooterSection from './sections/FooterSection'
import HeroSection from './sections/HeroSection'
import HowItWorksSection from './sections/HowItWorksSection'
import TestimonialsSection from './sections/TestimonialsSection'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#eef5f3] text-[#0a0a0a]">
      <BackgroundWash className="z-[1]" />
      <MapBackground className="fixed inset-0 z-[1] h-full w-full" />
      <div className="pointer-events-none fixed inset-0 z-[1] bg-paper-grain opacity-[0.45]" aria-hidden />
      <DoodleBackground className="z-[1]" />
      <div className="relative z-[2]">
        <Navbar />
        <main>
          <HeroSection />
          <HowItWorksSection />
          <FeaturesSection />
          <AboutSection />
          <TestimonialsSection />
          <FooterSection />
        </main>
      </div>
    </div>
  )
}

export default App
