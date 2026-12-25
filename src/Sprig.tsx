export default function Sprig() {
  return <span className="sprig">{Array.from({length: 22}, (_, i) =>
    <i key={i} style={{left: i * 4 + '%', width: 32 - i + '%'}} />)}</span>
}
