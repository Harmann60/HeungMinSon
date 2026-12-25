import { useRef, useState } from 'react'
import { BookOpen, Grid2X2 } from 'lucide-react'
import { galleryFilters, type GalleryFilter, photos, photoUrl } from '../../data/sonData'
import JournalSpreadCarousel from '../ui/journal-spread-carousel'
import { Arrows, count, Dialog, Filters, useSwipe } from '../common/Controls'

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('All')
  const [book, setBook] = useState(false)
  const [limit, setLimit] = useState(9)
  const [index, setIndex] = useState<number | null>(null)
  const list = photos.filter(p => filter === 'All' || p.category === filter)
  const visible = filter === 'All' ? list.slice(0, limit) : list
  const grid = useRef<HTMLDivElement>(null)
  function showMore() {
    setLimit(n => n + 12)
    // Keep keyboard navigation at the beginning of the newly revealed photographs.
    requestAnimationFrame(() => grid.current?.querySelectorAll('button')[visible.length]?.focus({ preventScroll: true }))
  }
  const move = (step: number) => setIndex(i => i === null ? null : (i + step + list.length) % list.length)
  const swipe = useSwipe(move)
  const photo = index === null ? null : list[index]

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="gallery pad">
      <div className="section-top">
        <h2 id="gallery-heading">Gallery</h2>
        <Filters label="Filter photos" options={galleryFilters} value={filter} onSelect={option => { setFilter(option); setLimit(9) }}/>
        <div className="views">
          <button aria-pressed={!book} aria-label="Grid view" onClick={() => setBook(false)}><Grid2X2/></button>
          <button aria-pressed={book} aria-label="Journal view" onClick={() => setBook(true)}><BookOpen/></button>
        </div>
      </div>
      {book ? <JournalSpreadCarousel key={filter} photos={list} onOpen={setIndex}/> :
        <div className="contact-sheet" key={filter} ref={grid} data-filtered={filter !== 'All'}>
          {visible.map((item,i) =>
            <button key={item.image} aria-haspopup="dialog" onClick={() => setIndex(i)}>
              <img loading="lazy" src={photoUrl(item.image)} alt={item.alt} style={{objectPosition:item.position || '50% 30%'}}/>
            </button>
          )}
        </div>
      }
      {!book && visible.length < list.length && (
        <button className="more-photos" onClick={showMore}>
          Show more photos <span>{visible.length} / {list.length}</span>
        </button>
      )}
      {photo && index !== null && <Dialog onStep={move} title="Gallery viewer" className="lightbox" onClose={() => setIndex(null)}>
        <div className="current-photo" {...swipe}>
          <img src={photoUrl(photo.image)} alt={photo.alt}/>
          <div className="lightbox-bar">
            <div aria-live="polite"><b>{photo.title}</b><p>{photo.category} &nbsp; {count(index + 1)} / {count(list.length)}</p></div>
            <Arrows label="photo" move={move}/>
          </div>
        </div>
      </Dialog>}
    </section>
  )
}
