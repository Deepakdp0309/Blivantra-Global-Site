const destinations = [
  { key: 'europe', label: 'Europe', sub: 'Rotterdam · Hamburg', x: 250, y: 95, cx: 320, cy: 150 },
  { key: 'japan', label: 'Japan', sub: 'Yokohama · Osaka', x: 700, y: 120, cx: 560, cy: 170 },
  { key: 'africa', label: 'Africa', sub: 'Mombasa · Durban', x: 300, y: 330, cx: 350, cy: 260 },
  { key: 'australia', label: 'Australia', sub: 'Sydney · Fremantle', x: 690, y: 350, cx: 560, cy: 280 },
]

const origin = { x: 445, y: 232 }

export default function TradeRouteMap() {
  return (
    <div className="route-map">
      <svg viewBox="0 0 900 420" role="img" aria-label="Map of export trade routes from Mumbai, India to Europe, Japan, Africa and Australia">
        <g opacity="0.5">
          {Array.from({ length: 14 }).map((_, row) =>
            Array.from({ length: 30 }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={20 + col * 30}
                cy={20 + row * 30}
                r="1"
                className="route-land"
              />
            ))
          )}
        </g>

        {destinations.map((d, i) => (
          <path
            key={d.key}
            className={`route-path d${i + 1}`}
            d={`M ${origin.x} ${origin.y} Q ${d.cx} ${d.cy} ${d.x} ${d.y}`}
          />
        ))}

        <circle cx={origin.x} cy={origin.y} r="5" className="route-origin" />
        <circle cx={origin.x} cy={origin.y} r="10" fill="none" stroke="var(--gold)" strokeWidth="1" opacity="0.5" />
        <text x={origin.x + 14} y={origin.y - 10} className="route-label">Mumbai</text>
        <text x={origin.x + 14} y={origin.y + 5} className="route-label-sub">Origin — India</text>

        {destinations.map((d) => (
          <g key={d.key}>
            <circle cx={d.x} cy={d.y} r="4" className="route-dot" />
            <text x={d.x + 12} y={d.y - 6} className="route-label">{d.label}</text>
            <text x={d.x + 12} y={d.y + 9} className="route-label-sub">{d.sub}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}
