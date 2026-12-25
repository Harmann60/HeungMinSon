import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { moments, photoUrl } from '../../data/sonData'
import { Arrows, Dialog, useSwipe } from '../common/Controls'

export function OnPitchSection() {
  const [index, setIndex] = useState<number | null>(null)
  const move = (step: number) => setIndex(i => i === null ? null : (i + step + moments.length) % moments.length)
  const selected = index === null ? null : moments[index]
  const swipe = useSwipe(move)

  return (
    <section className="moments pad" id="on-pitch" aria-labelledby="moments-heading">
      <h2 id="moments-heading">Moments</h2>
      <div className="match-stories">
        {moments.map((moment, i) =>
          <button key={moment.image} onClick={() => setIndex(i)} aria-haspopup="dialog">
            <span className="match-photo">
              <img loading="lazy" src={photoUrl(moment.image)} style={{objectPosition:moment.position}} alt=""/>
            </span>
            <span className="match-heading">
              <span className="small">{moment.date}</span>
              <strong>{moment.title} <ArrowUpRight aria-hidden="true"/></strong>
            </span>
          </button>
        )}
      </div>
      {selected && <Dialog title="Match story" className="report" onStep={move} onClose={() => setIndex(null)}>
        <article {...swipe} aria-live="polite">
          <figure>
            <img key={selected.image} src={photoUrl(selected.image)} alt={selected.alt}
              style={{objectPosition:selected.position}} />
            {['spurs-2017','asiancup-2019'].includes(selected.image) && <figcaption>{selected.alt}</figcaption>}
          </figure>
          <div className="story">
            <span className="small">{selected.date} · {selected.place}</span>
            <h3>{selected.title}</h3>
            <p>{selected.story}</p>
            <a className="outlink" href={selected.source} target="_blank" rel="noreferrer">{selected.link} <ArrowUpRight size={19}/></a>
            <Arrows label="moment" move={move}/>
          </div>
        </article>
      </Dialog>}
    </section>
  )
}
