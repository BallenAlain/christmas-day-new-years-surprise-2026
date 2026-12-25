import { useState } from 'react'
import Sprig from './Sprig'
import './album.css'
import { Adventure } from './Adventures'
import { memories } from './memories'

const photo = (id: string) => import.meta.env.BASE_URL + 'photos/' + id + '.webp'
const storageKey = 'bb-christmas-hunt-2026'

function readLog(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return memories.filter(m => Array.isArray(saved) && saved.includes(m.id)).map(m => m.id)
  } catch { return [] }
}

export default function Hunt({route}: {route:string}) {
  const [found,setFound] = useState(readLog)
  const memory = memories.find(m => route === '#hunt/'+m.id)
  const log = route === '#hunt/log'
  const complete = found.length === memories.length
  function collect() {
    if (!memory || found.includes(memory.id)) return
    const next = [...new Set([...readLog(), ...found, memory.id])]
    setFound(next)
    try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch { /* Keep progress for this visit. */ }
  }
  return <main className={memory || log ? "hunt" : "hunt album"}>
    <nav aria-label="Hunt navigation"><a href="#hunt">Photo hunt</a><a href="#hunt/log" aria-current={log ? 'page' : undefined}>Collection log · {found.length}/{memories.length}</a></nav>
    <div className="hunt-inner">
      {memory ? <Adventure key={memory.id} memory={memory} collect={collect}/> :
      log ? <><h1>Collection log</h1><p>{complete ? 'Every little treasure, found by you. Here’s to a whole new year of us. ♥' : 'Your keepsakes, one memory at a time.'}</p>
        <ul className="log-list">{memories.map(m => <li key={m.id}><a href={'#hunt/'+m.id}><span>{found.includes(m.id) ? m.answer : '✧'}</span><div>{found.includes(m.id) ? m.reward : m.title}<small>{found.includes(m.id) ? 'Collected' : 'Waiting to be found'}</small></div></a></li>)}</ul></> :
      <><div className="album-cover">
          <img className="cover-landscape" src={photo('magical_forest')} alt=""/>
          <div className="cover-branch greenery left" aria-hidden="true"><Sprig/><Sprig/><Sprig/></div>
          <div className="cover-letter"><h1>A holiday hunt <em>for bb</em></h1><p>Pick a memory and play to uncover its keepsake.</p></div>
          <div className="cover-prints" aria-hidden="true">
            <img src={photo('funny_christmas')} alt=""/><img src={photo('cute_couple_1')} alt=""/>
            <i>♥</i>
          </div>
        </div>
        <div className="photo-grid">{memories.map(m => <a key={m.id} href={'#hunt/'+m.id}><img loading="lazy" src={photo(m.id)} alt=""/><span>{m.title}</span>{found.includes(m.id) && <b aria-label="Collected">✓</b>}</a>)}</div></>}
      <a className="hunt-link" href="#card">↩ Christmas card</a>
    </div>
  </main>
}
