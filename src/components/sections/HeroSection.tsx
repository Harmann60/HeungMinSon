import { useState } from 'react'
import { ArrowDown, Scan } from 'lucide-react'
import { KoreaFlag, PosterType, SonnyLettering } from '../vectors/SonVectors'
import { Portrait, portraits } from '../vectors/Portrait'
import { Arrows, count, Dialog, useSwipe } from '../common/Controls'

export function HeroSection() {
  const [index, setIndex] = useState(0)
  const [full, setFull] = useState(false)
  const { club, photo, color } = portraits[index]
  const move = (step: number) => setIndex(i => (i + step + portraits.length) % portraits.length)
  const swipe = useSwipe(move)

  return (
    <section id="hero" className="poster" style={{ '--team': color } as React.CSSProperties}
      aria-label="Heung-Min Son in three shirts" onKeyDown={e => {
        if (e.key === 'ArrowRight') move(1)
        if (e.key === 'ArrowLeft') move(-1)
      }} {...swipe}>
      <PosterType />
      <button className="player" onClick={() => setFull(true)} aria-label={'View full ' + club + ' celebration photo'}>
        <Portrait index={index}/>
        <span><Scan size={19}/> View photo</span>
      </button>
      <SonnyLettering />
      <div className="identity">
        <div className="hangul"><KoreaFlag/><span lang="ko">손흥민</span></div>
        <h1>Heung-Min Son</h1>
        <p aria-live="polite">Forward <span>/</span> {club} <span>/</span> #7</p>
      </div>
      <a href="#career" className="scroll-link small"><ArrowDown size={19}/> Scroll to explore</a>
      <div className="poster-controls">
        <div className="counter" aria-hidden="true">{count(index + 1)}<span><i style={{width: (index + 1) / portraits.length * 100 + '%'}}/></span>{count(portraits.length)}</div>
        <Arrows label="shirt" move={move}/>
      </div>
      {full && <Dialog className="lightbox" title="Camera celebration" onClose={() => setFull(false)}>
        <img src={'/images/son/son-' + photo + '.jpg'} alt={'Son framing the camera with his hands for ' + club} />
        <div className="lightbox-bar">
          <div aria-live="polite"><b>Camera celebration</b><p>{club}</p></div>
          <Arrows label="photo" move={move}/>
        </div>
      </Dialog>}
    </section>
  )
}
