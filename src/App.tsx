import { NewsSection } from './components/sections/NewsSection'
import { Header } from './components/common/Header'
import { Footer } from './components/common/Footer'
import { GallerySection } from './components/sections/GallerySection'
import { HeroSection } from './components/sections/HeroSection'
import { CareerSection } from './components/sections/CareerSection'
import { OnPitchSection } from './components/sections/OnPitchSection'
import { OffPitchSection } from './components/sections/OffPitchSection'

export default function App() {
  return <>
    <Header />
    <main>
      <HeroSection />
      <CareerSection />
      <NewsSection />
      <OnPitchSection />
      <OffPitchSection />
      <GallerySection />
    </main>
    <Footer />
  </>
}
