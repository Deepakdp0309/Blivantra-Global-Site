export default function OnionMark() {
  return (
    <div className="swirl">
      <svg viewBox="0 0 400 310" role="img" aria-label="Line illustration of a dried onion cross-section">
        <g transform="translate(200,150)">
          {[130, 105, 80, 56, 34].map((r) => (
            <ellipse key={r} className="swirl-ring" rx={r} ry={r * 0.86} />
          ))}
          <path
            className="swirl-line"
            d="M 0,-130 C 40,-90 40,-50 0,-34 C -30,-20 -30,10 0,24 C 26,36 26,60 0,80 C -18,92 -18,112 0,130"
          />
          <path
            className="swirl-line"
            d="M -130,0 C -90,-24 -50,-24 -34,0 C -20,20 10,20 24,0 C 36,-16 60,-16 80,0 C 92,10 112,10 130,0"
          />
        </g>
        <text x="26" y="278" className="swirl-label">DEHYDRATED &amp; MILLED — 100% NATURAL</text>
      </svg>
    </div>
  )
}
