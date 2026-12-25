import { useRef, useState } from 'react'
import { Plus, RefreshCw } from 'lucide-react'
import { archiveItems, type ArchiveItem } from '../../data/sonData'
import { KitVisual } from '../vectors/KitSVG'
import { Arrows, Dialog, Filters } from '../common/Controls'

const types = ['All', 'Club', 'Korea', 'Boots'] as const

export function ArchiveSection() {
  const [category, setCategory] = useState<typeof types[number]>('All')
  const [selected, setSelected] = useState<ArchiveItem | null>(null)
  const [front, setFront] = useState(false)
  const rail = useRef<HTMLDivElement>(null)
  const items = archiveItems.filter(item => category === 'All' || item.category === category)

  function shift(step: number) {
    const el = rail.current!
    const end = el.scrollWidth - el.clientWidth
    const unit = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left
    if (step > 0 && el.scrollLeft >= end - 2) el.scrollLeft = 0
    else if (step < 0 && el.scrollLeft <= 2) el.scrollLeft = end
    else el.scrollBy({ left: step * unit })
  }

  return (
    <section className="collection pad" aria-labelledby="collection-heading" id="archive">
      <div className="section-top">
        <h2 id="collection-heading">Collection</h2>
        <Filters label="Filter the collection" options={types} value={category} onSelect={setCategory}/>
        {items.length > 1 && <div className={items.length === 2 ? 'compact-only' : ''}><Arrows label="kit" move={shift}/></div>}
      </div>
      <div className="kit-rail" key={category} ref={rail}>
        {items.map(item =>
          <button className="kit-item" key={item.club + item.season}
            onClick={() => {setFront(false); setSelected(item)}}>
            <span className="display-kit">
              <KitVisual item={item}/>
              {item.pattern !== 'boot' && <KitVisual front item={item}/>}
              <Plus aria-hidden size={21}/>
            </span>
            <b>{item.club}</b><span>{item.season}</span>
          </button>
        )}
      </div>
      {selected && <Dialog className="kit-dialog" title={selected.club + ' ' + selected.season} onClose={() => setSelected(null)}>
        <div className="inspect">
          <KitVisual item={selected} front={front}/>
          {selected.pattern !== 'boot' && <button className="outlink" onClick={() => setFront(!front)}>
            <RefreshCw size={16}/> Show {front ? 'back' : 'front'}
          </button>}
        </div>
        <div className="kit-text">
          <span className="small">{selected.season}</span>
          <h3>{selected.club}</h3>
          <p>{selected.story}</p>
          <small>Illustrated {selected.pattern === 'boot' ? 'boot' : 'kit'} study</small>
        </div>
      </Dialog>}
    </section>
  )
}
