import { Header } from './components/common/Header'
import { Footer } from './components/common/Footer'
import { GallerySection } from './components/sections/GallerySection'
import { Fanbook } from './components/sections/Fanbook'
import { HeroSection } from './components/sections/HeroSection'
import { CareerSection } from './components/sections/CareerSection'
import { OnPitchSection } from './components/sections/OnPitchSection'
import { ArchiveSection } from './components/sections/ArchiveSection'
import { OffPitchSection } from './components/sections/OffPitchSection'

export default function App() {
  return <>
    <Header />
    <main>
      <HeroSection />
      <CareerSection />
      <OnPitchSection />
      <ArchiveSection />
      <OffPitchSection />
      <GallerySection />
      <Fanbook />
    </main>
    <Footer />
  </>
}
