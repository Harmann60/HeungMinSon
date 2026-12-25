import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Wordmark } from './Header'

export function Footer() {
  return (
    <footer className="night">
      <Wordmark/>
      <p>Independent fan tribute by <a href="https://github.com/Harmann60/HeungMinSon">Harman</a></p>
      <a href="https://www.instagram.com/hm_son7/" className="outlink" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={18}/></a>
      <a href="#hero" className="outlink">Back to top <ArrowUp size={18}/></a>
    </footer>
  )
}
