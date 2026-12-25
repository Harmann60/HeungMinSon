import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { careerChapters, photoUrl } from '../../data/sonData'
import { Arrows, useSwipe } from '../common/Controls'

export function CareerSection() {
  const [selected, setSelected] = useState(2)
  const chapter = careerChapters[selected]
  const move = (step: number) => setSelected(i => (i + step + careerChapters.length) % careerChapters.length)
  const swipe = useSwipe(move)

  return (
    <section className="career night pad" id="career" aria-labelledby="career-heading">
      <div className="section-top">
        <h2 id="career-heading">Career</h2>
        <Arrows label="chapter" move={move}/>
      </div>
      <div className="timeline" role="group" aria-label="Career chapters">
        {careerChapters.map(({club, short, years, thumb, focus}, i) =>
          <button key={club} aria-pressed={selected === i} aria-controls="career-story"
            aria-label={club + ', ' + years} onClick={() => setSelected(i)}>
            <img loading="lazy" src={photoUrl(thumb)} style={{objectPosition: focus}} alt=""/>
            <span>{short}</span>
          </button>
        )}
      </div>
      <article id="career-story" aria-live="polite" {...swipe}>
        <div className="career-photo">
          <img key={chapter.image} loading="lazy" src={photoUrl(chapter.image)}
            style={{objectPosition:chapter.position}} alt={chapter.alt}/>
        </div>
        <div className="story" key={chapter.club}>
          <span className="small">{chapter.years}</span>
          <h3>{chapter.club}</h3>
          <p>{chapter.story}</p>
          <dl className="record" aria-label={chapter.competition}>
            <div><dt>Matches</dt><dd>{chapter.matches}</dd></div>
            <div><dt>Goals</dt><dd>{chapter.goals}</dd></div>
          </dl>
          <a href={chapter.source} target="_blank" rel="noreferrer" className="outlink">
            {chapter.competition} <ArrowUpRight size={18}/>
          </a>
        </div>
      </article>
    </section>
  )
}
