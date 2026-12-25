import { useState } from 'react'
import { ArrowUpRight, Trash2 } from 'lucide-react'
import { careerChapters } from '../../data/sonData'

const storageKey = 'son7-fanbook'
type Note = {id: string, name: string, place: string, team: string, message: string}

function readNotes(): Note[] {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(data) ? data.filter(note => note && ['id', 'name', 'place', 'team', 'message'].every(key => typeof note[key] === 'string')) : []
  } catch { return [] }
}

export function Fanbook() {
  const [notes, setNotes] = useState(readNotes)
  const [status, setStatus] = useState('')

  function save(next: Note[], notice: string) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setNotes(next)
      setStatus(notice)
      return true
    } catch {
      setStatus('This browser couldn’t save the change. Check your local storage settings.')
      return false
    }
  }
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const field = (key: string) => String(data.get(key) || '').trim()
    const note = { id: String(Date.now()), name: field('name'), place: field('place'), team: field('team'), message: field('message') }
    if (!note.name || !note.message) {
      setStatus('Enter your name and a message.')
      return
    }
    if (save([note, ...notes], 'Saved on this browser.')) form.reset()
  }

  return (
    <section className="fanbook pad night" id="fanbook" aria-labelledby="fan-heading">
      <div>
        <h2 id="fan-heading">Fanbook</h2>
        <p>Which Sonny moment stays with you?</p>
        <p>Entries stay in this browser. They aren’t published or sent to Son.</p>
      </div>
      <form onSubmit={submit}>
        <label>Name<input name="name" required maxLength={42} autoComplete="given-name"/></label>
        <label>City (optional)<input name="place" maxLength={50}/></label>
        <label>Team<select name="team" defaultValue="Tottenham Hotspur">
          {careerChapters.map(c => <option key={c.club}>{c.club}</option>)}
        </select></label>
        <label>Your message<textarea name="message" rows={3} maxLength={540} required/></label>
        <button type="submit" className="submit">Save entry <ArrowUpRight size={19}/></button>
        <span role="status">{status}</span>
      </form>
      {notes.length > 0 && <ul>{notes.map(note =>
        <li key={note.id}>
          <b>{[note.name, note.place, note.team].filter(Boolean).join(' · ')}</b>
          <p>{note.message}</p>
          <button aria-label={'Delete entry by ' + note.name} onClick={() => {
            if (window.confirm('Delete this entry from your fanbook?')) {
              save(notes.filter(item => item.id !== note.id), 'Entry removed.')
            }
          }}><Trash2 size={20}/></button>
        </li>
      )}</ul>}
    </section>
  )
}
