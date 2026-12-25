import { useState } from 'react'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { careerChapters, photoUrl } from '../../data/sonData'

export function CareerSection() {
  const [selected, setSelected] = useState(2)
  const chapter = careerChapters[selected]

  return (
    <section className="career night pad" id="career" aria-labelledby="career-heading">
      <div className="career-photo">
        <img key={chapter.image} loading="lazy" src={photoUrl(chapter.image)}
          style={{objectPosition:chapter.position}} alt={'Son for ' + chapter.club}/>
      </div>
      <div>
        <h2 id="career-heading">Career</h2>
        {careerChapters.map(({club, years, story, source, link}, i) =>
          <div key={club} className="chapter">
            <h3><button aria-expanded={selected === i} aria-disabled={selected === i}
              aria-controls={'chapter-' + i} onClick={() => setSelected(i)}>
              <span>{club}</span><span>{years}</span>
              {selected === i ? <Minus/> : <Plus/>}
            </button></h3>
            <div id={'chapter-' + i} hidden={selected !== i}>
              <p>{story}</p>
              <a href={source} target="_blank" rel="noreferrer" className="outlink">{link} <ArrowUpRight size={18}/></a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
