import Sprig from './Sprig'
import { useEffect, useState } from 'react'
import Hunt from './Hunt'

const photo = (name: string) => import.meta.env.BASE_URL + 'photos/' + name + '.webp'

export default function App() {
  const [route, setRoute] = useState(window.location.hash)
  const [noseRun, setNoseRun] = useState(0)
  useEffect(() => {
    const navigate = () => {
      setRoute(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  if (route === '#hunt' || route.startsWith('#hunt/')) return <Hunt route={route}/>
  return (
    <main className="night">
      <div className="trimmings" aria-hidden="true">
        <div className="greenery left"><Sprig/><Sprig/><Sprig/></div>
        <div className="greenery right"><Sprig/><Sprig/><Sprig/></div>
        <i className="bauble one"/><i className="bauble two"/><i className="bauble three"/>
        <div className="snow">{Array.from({length: 55}, (_, i) =>
          <i key={i} style={{left: ((i * 47) % 101) + '%', animationDuration: (7 + i % 9) + 's', animationDelay: -(i * 2.31) + 's', width: 2 + i % 4, height: 2 + i % 4}} />)}</div>
      </div>
      <article className="card">
        <header>
          <span role="img" aria-label="Christmas tree">🎄</span>
          <b aria-hidden="true">✦</b>
          <span role="img" aria-label="New Year fireworks">🎆</span>
        </header>
        <div className="spread">
          <div className="portrait">
            <div className="clock" aria-hidden="true"/>
            <figure><div className="baby-photo"><img src={photo('smiling_baby')} alt="A little bb with a big smile"/>{noseRun > 0 && (
              <i key={noseRun} className="rudolph" aria-hidden="true" onAnimationEnd={event => {
                if (event.animationName === 'nose-visibility') setNoseRun(0)
              }}/>
            )}</div><figcaption aria-hidden="true">♥</figcaption></figure>
            <button id="rudolph-seal" className="seal" aria-label="Light up the Rudolph nose" onClick={() => setNoseRun(run => run + 1)}>✴</button>
            <label className="seal-cue" htmlFor="rudolph-seal">
              <span>Click me</span>
              <svg width="54" height="26" viewBox="0 0 54 26" fill="none" aria-hidden="true">
                <path d="M2 21C12 26 28 21 26 14S14 14 20 20S42 18 50 3M41 7L50 3L50 12"
                  stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </label>
          </div>
          <section className="letter">
            <h1><span>Merry Christmas</span> <em>bb</em></h1>
            <p>i hope you are happi and we continue to have lots of fun and spend looooots of time together in the new year!</p>
            <p className="signoff">I LOVE YOU <span aria-hidden="true">♥</span></p>
            <button className="gift" onClick={() => { window.location.hash = 'hunt' }}>Whats dis? <span aria-hidden="true">→</span></button>
          </section>
        </div>
        <footer aria-hidden="true"><span/>✧<span/></footer>
      </article>
    </main>
  )
}
