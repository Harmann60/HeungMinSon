import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { moments, photoUrl } from '../../data/sonData'
import { Arrows, count, useSwipe } from '../common/Controls'

export function OnPitchSection() {
  const [index, setIndex] = useState(0)
  const move = (step: number) => setIndex(i => (i + step + moments.length) % moments.length)
  const selected = moments[index]

  return (
    <section className="moments pad" id="on-pitch" aria-labelledby="moments-heading">
      <div className="section-top">
        <h2 id="moments-heading">Moments</h2>
        <Arrows label="moment" move={move}/>
      </div>
      <article aria-live="polite" {...useSwipe(move)}>
        <figure>
          <img key={selected.image} loading="lazy" src={photoUrl(selected.image)} alt={selected.alt}
            style={{objectPosition:selected.position}} />
          {['spurs-2017','asiancup-2019'].includes(selected.image) && <figcaption>{selected.alt}</figcaption>}
        </figure>
        <div className="story" key={selected.title}>
          <span className="small">{selected.date}</span>
          <h3>{selected.title}</h3>
          <p>{selected.story}</p>
          <a className="outlink" href={selected.source} target="_blank" rel="noreferrer">{selected.link} <ArrowUpRight size={19}/></a>
        </div>
      </article>
      <div className="places">
        {moments.map((m, i) => <button key={m.image} aria-pressed={i === index} onClick={() => setIndex(i)}>
          <span>{count(i + 1)}</span> {m.place}
        </button>)}
      </div>
    </section>
  )
}
