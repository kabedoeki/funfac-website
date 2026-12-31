import './DotGrid.css'

const DOTS = 9

export default function DotGrid() {
  return (
    <div className="dot-grid" aria-hidden="true">
      {Array.from({ length: DOTS }, (_, index) => (
        <div className="dot-grid__dot" key={index} />
      ))}
    </div>
  )
}
