import { useEffect, useState } from 'react'
import { ArrowUpRight, Instagram } from 'lucide-react'
import { Dialog } from './Controls'

export const nav = [
  ['hero','Home'], ['career','Career'], ['on-pitch','Moments'],
  ['archive','Collection'], ['off-pitch','Off pitch'], ['gallery','Gallery'], ['fanbook','Fanbook']
]

export function Wordmark() {
  return <a className="wordmark" aria-label="Heung-Min Son home" href="#hero">SON<span>7</span></a>
}

export function Header() {
  const [active, setActive] = useState('hero')
  const [raised, setRaised] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const sections = nav.map(([id]) => document.getElementById(id))
    function sync() {
      setRaised(window.scrollY > 35)
      const visible = sections.filter(el => el && el.getBoundingClientRect().top <= window.innerHeight * .33)
      setActive(visible.at(-1)?.id ?? 'hero')
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  function links(items: string[][]) {
    return items.map(([id, name]) =>
      <a key={id} href={'#' + id} onClick={() => setOpen(false)}
        aria-current={active === id ? 'location' : undefined}>{name}</a>)
  }

  return <>
    <a className="skip" href="#career">Skip to career</a>
    <header className={raised ? 'raised' : ''}>
      <Wordmark/>
      <nav aria-label="Main">{links(nav.filter(([id]) => id !== 'off-pitch' && id !== 'fanbook'))}</nav>
      <div className="actions">
        <a aria-label="Son on Instagram" href="https://www.instagram.com/hm_son7/" target="_blank" rel="noreferrer"><Instagram size={21} /></a>
        <button className="menu-trigger" onClick={() => setOpen(true)} aria-expanded={open} aria-haspopup="dialog">
          Menu <span aria-hidden="true"/>
        </button>
      </div>
    </header>
    {open && <Dialog title="Navigation" className="menu" onClose={() => setOpen(false)}>
      <a href="#hero" className="wordmark" onClick={() => setOpen(false)}>SON<span>7</span></a>
      <nav aria-label="All sections">{links(nav)}</nav>
      <a className="outlink" href="https://www.instagram.com/hm_son7/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={19}/></a>
      <img src="/images/son/son-lafc-057.jpg" alt="Son in the black and gold LAFC shirt" />
    </Dialog>}
  </>
}
