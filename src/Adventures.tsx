import { useEffect, useState, type ComponentType, type CSSProperties } from 'react'
import { memories, type Memory } from './memories'
import './adventures.css'

type GameProps = { win: (souvenir?: string) => void }

function Midnight({win}: GameProps) {
  const [minute, set] = useState(55)
  return <><div className="clockface" style={{'--angle': minute*6+'deg'} as CSSProperties}><b>XII</b><i/></div><p>Wind the clock till midnight.</p><label>11:{minute === 60 ? '59' : minute} PM <input aria-label="Wind the minute hand" type="range" min="55" max="60" value={minute} onChange={e=>{const n=+e.target.value;set(n);if(n===60)win()}}/></label></>
}

function Cafe({win}:GameProps) {
  const [milk,set]=useState(0)
  return <><div className="latte"><i style={{opacity:milk/3}}>♥</i></div><p>Pour three little circles of oat milk. There’s something hiding in the foam.</p><button onClick={()=>{set(milk+1);if(milk===2)win()}}>Pour milk · {milk}/3</button></>
}

function Bike({win}:GameProps) {
  const [km,set]=useState(0)
  return <><div className="lake"><span style={{left:km*13+'%'}}>🚲</span></div><p>Ride from the ferry dock to our picnic spot. Alternate pedals to keep moving.</p><div className="controls">{['Left pedal','Right pedal'].map((s,i)=><button key={s} disabled={km%2!==i} onClick={()=>{set(km+1);if(km===5)win()}}>{s}</button>)}</div></>
}

function Woods({win}:GameProps) {
  const [wish,set]=useState('')
  return <><div className="forest-lights" aria-hidden="true">✧ · ✦ · ✧</div><form onSubmit={e=>{e.preventDefault();if(wish.trim())win('Your wish: '+wish.trim())}}><label>Write a wish for our new year.<input maxLength={100} value={wish} onChange={e=>set(e.target.value)} placeholder="This year, I wish we…" required/></label><button disabled={!wish.trim()}>Release a firefly</button></form></>
}

function Race({win}:GameProps) {
  const [signal,set]=useState<'ready'|'wait'|'go'>('ready')
  const [hint,hintSet]=useState('Wait for green, then sprint.')
  useEffect(()=>{if(signal!=='wait')return;const id=setTimeout(()=>set('go'),1500);return()=>clearTimeout(id)},[signal])
  return <><div className={'track signal-'+signal}><b/><b/><b/></div><p role="status">{signal==='go'?'GREEN! Go, bb!':hint}</p><button onClick={()=>{if(signal==='ready'){set('wait');hintSet('On your marks…')}else if(signal==='go')win();else {set('ready');hintSet('False start! Take another run.')}}}>{signal==='ready'?'Take your mark':'Sprint!'}</button></>
}

function Camp({win}:GameProps) {
  const [heat,set]=useState(0)
  useEffect(()=>{const id=setInterval(()=>set(h=>(h+1)%11),650);return()=>clearInterval(id)},[])
  const [hint,say]=useState('Pull the marshmallow off when it turns golden.')
  return <><div className="embers"><i style={{background:heat<4?'#fff2d4':heat<9?'#d89440':'#653722'}}/></div><p>{hint}</p><output>{heat<4?'Still pale':heat<9?'Golden brown':'Extra toasty'}</output><button onClick={()=>{if(heat>=4&&heat<9)win();else say('Another marshmallow coming up. Watch for golden brown!')}}>Lift the skewer</button></>
}

function Barista({win}:GameProps) {
  const [size,setSize]=useState('thimble');const [finish,setFinish]=useState('one dramatic wink')
  return <><div className="receipt"><b>GIGGLE CAFÉ</b><hr/><label>Vessel<select value={size} onChange={e=>setSize(e.target.value)}>{['thimble','soup bowl','very fancy bucket'].map(x=><option key={x}>{x}</option>)}</select></label><label>Serving suggestion<select value={finish} onChange={e=>setFinish(e.target.value)}>{['one dramatic wink','a tiny umbrella','seven compliments'].map(x=><option key={x}>{x}</option>)}</select></label><hr/>TABLE FOR TWO</div><button onClick={()=>win('Your order: one '+size+' of tap water with '+finish+'. On the house.')} >Print our order</button></>
}

function Post({win}:GameProps) {
  const [sealed,set]=useState(false)
  return <><div className={'envelope '+(sealed?'sealed':'')}><span>To bb, with love</span></div><p>{sealed?'Stamped and sealed. Send it down the chute.':'Brownie has mail for you. It needs a paw stamp.'}</p><button onClick={()=>sealed?win():set(true)}>{sealed?'Post the letter':'Press the paw stamp'}</button></>
}

function Fetch({win}:GameProps) {
  const [thrown,set]=useState(false)
  return <><div className={'lawn '+(thrown?'throw':'')}><i/><span>🐕</span></div><p>{thrown?'A very good friend brought something back.':'Somebody has been waiting all day to play fetch.'}</p><button onClick={()=>thrown?win():set(true)}>{thrown?'Open the muddy delivery':'Throw the tennis ball'}</button></>
}

function Tree({win}:GameProps) {
  const [lights,set]=useState([false,true,false])
  function flip(i:number){const next=lights.map((v,j)=>Math.abs(i-j)<=1?!v:v);set(next);if(next.every(Boolean))win()}
  return <><div className="bulbs">{lights.map((on,i)=><button key={i} aria-label={'Switch bulb '+(i+1)} aria-pressed={on} onClick={()=>flip(i)} className={on?'lit':''}>{on?'✦':'○'}</button>)}</div><p>Light all three bulbs. Each switch also flips the bulb beside it.</p></>
}

function Booth({win}:GameProps) {
  const [frame,set]=useState(0)
  return <><div className="negatives">{['wink','pout','big grin'].map((v,i)=><span className={i<frame?'exposed':''} key={v}>{i<frame?'✓':v}</span>)}</div><p>Pose with the photo. Take a wink, a pout, then the biggest grin you’ve got.</p><button onClick={()=>{set(frame+1);if(frame===2)win('Three poses, one strip. The big grin is my favourite.')}}>Snap {['the wink','the pout','the grin'][frame]}</button></>
}

function Monkey({win}:GameProps) {
  const [dial,set]=useState('')
  return <><div className="dial-screen">BANANA PHONE<br/><strong>{dial || '– – –'}</strong></div><p>Call BB on the banana hotline. Dial 2–2, then press Call.</p><div className="keypad">{[1,2,3,4,5,6].map(n=><button key={n} onClick={()=>set((dial+n).slice(-2))}>{n}</button>)}<button onClick={()=>set('')}>Clear</button><button onClick={()=>dial==='22'?win('Brrring! Hi bb. Just calling to say I’m bananas about you.'):set('')}>Call</button></div></>
}

function Trail({win}:GameProps) {
  const [step,set]=useState(0);const [hint,say]=useState('')
  const signs=['Mossy bridge','Pine bend','Lookout']
  return <><div className="topomap"><span style={{left:(15+step*28)+'%'}}>⚑</span></div><p>Follow the field notes: cross the water, turn at the evergreen, then climb for the view.</p><div className="controls">{[2,0,1].map(i=><button key={i} disabled={i<step} onClick={()=>{if(i!==step){say('Check the next landmark in the field notes.');return}set(i+1);say(signs[i]+' reached.');if(i===2)win()}}>{signs[i]}</button>)}</div><output>{hint}</output></>
}

function Picnic({win}:GameProps) {
  const [packed,set]=useState<string[]>([])
  return <><div className="basket">Picnic for two</div><p>Pack something crunchy, something sweet and something to share.</p><div className="packing">{['Crackers','Strawberries','A giant sandwich'].map(s=><label key={s}><input type="checkbox" checked={packed.includes(s)} onChange={()=>set(packed.includes(s)?packed.filter(v=>v!==s):[...packed,s])}/>{s}</label>)}</div><button disabled={packed.length!==3} onClick={()=>win()}>Unfold the picnic blanket</button></>
}

function Scoops({win}:GameProps) {
  const [stack,set]=useState<string[]>([])
  const flavours:Record<string,string>={Strawberry:'#ec8f9f',Pistachio:'#aac87b',Chocolate:'#865244'}
  return <><div className="cone">{stack.map((v,i)=><i key={i} style={{background:flavours[v],bottom:30+i*23}}/>)}</div><p>Build a double scoop for our ice cream date.</p><div className="controls">{Object.keys(flavours).map(v=><button key={v} disabled={stack.length===2} onClick={()=>set([...stack,v])}>{v}</button>)}</div>{stack.length===2&&<button onClick={()=>win('Our order: '+stack.join(' + ')+'. Two spoons, please.')} >Serve our double scoop</button>}</>
}

function Comedy({win}:GameProps) {
  const [open,set]=useState(false)
  return <><div className={'curtain '+(open?'raised':'')}>{open?'Does it smell like carrots in here?':'What did one snowman say to the other?'}</div><button onClick={()=>open?win():set(true)}>{open?'Give a standing ovation':'Cue the punchline'}</button></>
}

function Lab({win}:GameProps) {
  const [power,set]=useState(1)
  return <><div className="lab-meter" style={{'--power':power/8*100+'%'} as CSSProperties}><b>{power} V</b></div><p>The mischief machine runs on seven volts. Calibrate the power supply.</p><div className="controls"><button disabled={power<=1} onClick={()=>set(power-1)}>−1 V</button><button disabled={power>=7} onClick={()=>set(power+2)}>+2 V</button><button disabled={power!==7} onClick={()=>win()}>Ignite</button></div></>
}

function Kitchen({win}:GameProps) {
  const [flips,set]=useState(0)
  return <><div className="skillet"><i key={flips} className={flips?'flipped':''}/></div><p>{['The pan is hot. Flip the first pancake.','One golden side! Turn the second pancake.','Breakfast for two. Send it to our table.'][flips]}</p><button onClick={()=>flips===2?win():set(flips+1)}>{flips===2?'Ring the service bell':'Flip the pancake'}</button></>
}

const games:Record<string, ComponentType<GameProps>>={
  cute_couple_1:Midnight,cozy_cafe:Cafe,centre_island_biking:Bike,magical_forest:Woods,athletics:Race,camping_fun:Camp,
  cozy_cafe_funny:Barista,cute_brownie_animal:Post,best_friends_dog:Fetch,funny_christmas:Tree,funny_gf:Booth,funny_monkey:Monkey,
  hiking_fun:Trail,hiking_fun_2:Picnic,ice_cream_fanatics:Scoops,lolz:Comedy,minion:Lab,photos_with_random_chefs:Kitchen,
}

export function Adventure({memory, collect}: {memory:Memory, collect:()=>void}) {
  const [souvenir,set]=useState<string|null>(null)
  const Game=games[memory.id]
  const imageUrl = import.meta.env.BASE_URL+'photos/'+memory.id+'.webp'
  const next=memories[(memories.indexOf(memory)+1)%memories.length]
  return <article className={'adventure '+memory.id}>
    <a className="return" href="#hunt">← Photo hunt</a>
    <h1>{memory.title}</h1>
    <div className="scene-body">
      <div className="scene-photo">{memory.id === 'funny_gf' && souvenir !== null
        ? <div className="photo-strip">{['Wink', 'Pout', 'Big grin'].map(pose => <div key={pose}><img src={imageUrl} alt=""/><span>{pose}</span></div>)}</div>
        : <img src={imageUrl} alt={memory.title}/>}</div>
      <section className="workbench">
        {souvenir===null?<Game win={message=>{set(message || memory.note);collect()}}/>:
        <div className="souvenir" role="status"><span aria-hidden="true">{memory.answer}</span><h2>{memory.reward}</h2><p>{souvenir}</p><a href={'#hunt/'+next.id}>Next memory →</a><button onClick={()=>set(null)}>Play again</button></div>}
      </section>
    </div>
  </article>
}
