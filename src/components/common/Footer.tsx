import { useState } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Wordmark } from './Header'
import { Dialog } from './Controls'
import { photoUrl } from '../../data/sonData'
import { licenseUrls, photoCredits } from '../../data/photoCredits'

export function Footer() {
  const [credits, setCredits] = useState(false)

  return (
    <footer className="night">
      <Wordmark/>
      <p>Independent fan tribute by <a href="https://github.com/Harmann60/HeungMinSon">Harman</a></p>
      <button className="outlink" aria-haspopup="dialog" onClick={() => setCredits(true)}>Photo credits</button>
      <a href="https://www.instagram.com/hm_son7/" className="outlink" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={18}/></a>
      <a href="#hero" className="outlink">Back to top <ArrowUp size={18}/></a>
      {credits && <Dialog title="Photo credits" className="credits" onClose={() => setCredits(false)}>
        <h2>Photo credits</h2>
        <p>These photographs use Wikimedia Commons renditions with responsive framing. Select a photographer to see the original and its attribution.</p>
        <ul>
          {photoCredits.map(({image, author, license, source}) =>
            <li key={image}>
              <img src={photoUrl(image)} loading="lazy" alt=""/>
              <a href={source} target="_blank" rel="noreferrer">{author}</a>
              <a href={licenseUrls[license]} target="_blank" rel="noreferrer">{license}</a>
            </li>
          )}
        </ul>
        <p>Other photographs are from the original fan portfolio. Rights remain with the respective photographers.</p>
      </Dialog>}
    </footer>
  )
}
