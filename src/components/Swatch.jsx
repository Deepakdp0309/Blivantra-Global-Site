const icons = {
  onion: (
    <>
      {[26, 20, 14, 8].map((r) => (
        <ellipse key={r} cx="32" cy="32" rx={r} ry={r * 0.92} fill="none" stroke={r === 26 ? 'var(--ink)' : 'var(--gold)'} strokeWidth="1.3" />
      ))}
      <path d="M32 6 L32 14 M32 50 L32 58" stroke="var(--ink)" strokeWidth="1.3" />
    </>
  ),
  garlic: (
    <>
      <path d="M32 12 C46 20 46 40 32 54 C18 40 18 20 32 12 Z" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      <path d="M32 12 L32 54" stroke="var(--gold)" strokeWidth="1.2" />
      <path d="M22 24 C28 28 36 28 42 24" stroke="var(--gold)" strokeWidth="1" fill="none" />
      <path d="M20 34 C28 39 36 39 44 34" stroke="var(--gold)" strokeWidth="1" fill="none" />
    </>
  ),
  powder: (
    <>
      <path d="M18 10 L46 10 L50 54 L14 54 Z" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      <path d="M14 40 L50 40" stroke="var(--gold)" strokeWidth="1.4" />
      <circle cx="24" cy="46" r="1.6" fill="var(--gold)" />
      <circle cx="32" cy="48" r="1.6" fill="var(--gold)" />
      <circle cx="40" cy="45" r="1.6" fill="var(--gold)" />
    </>
  ),
  flakes: (
    <>
      <path d="M20 20 L34 14 L44 26 L36 40 L20 36 Z" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      <path d="M22 40 L32 36 L40 46 L30 52 Z" fill="none" stroke="var(--gold)" strokeWidth="1.4" />
    </>
  ),
  granules: (
    <>
      {[[18,20],[28,16],[38,22],[46,32],[40,44],[28,48],[18,40],[16,30]].map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="2.6" fill="none" stroke={i % 2 ? 'var(--gold)' : 'var(--ink)'} strokeWidth="1.2" />
      ))}
    </>
  ),
  root: (
    <>
      <path d="M32 10 C40 10 42 20 38 30 C46 34 40 48 32 54 C24 48 18 34 26 30 C22 20 24 10 32 10 Z" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      <path d="M32 10 L28 4 M32 10 L36 4 M32 10 L32 2" stroke="var(--gold)" strokeWidth="1.2" />
    </>
  ),
  leaf: (
    <>
      <path d="M32 10 C48 16 48 40 32 56 C16 40 16 16 32 10 Z" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      <path d="M32 12 L32 54" stroke="var(--gold)" strokeWidth="1.1" />
      <path d="M32 22 L42 18 M32 30 L44 27 M32 38 L42 38 M32 22 L22 18 M32 30 L20 27 M32 38 L22 38" stroke="var(--gold)" strokeWidth="0.9" />
    </>
  ),
  seed: (
    <>
      {[[20,22,-20],[30,16,10],[40,24,-10],[46,36,20],[36,44,-15],[24,42,15],[18,32,0]].map(([cx,cy,rot],i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="4" ry="2.2" transform={`rotate(${rot} ${cx} ${cy})`} fill="none" stroke={i % 2 ? 'var(--gold)' : 'var(--ink)'} strokeWidth="1.1" />
      ))}
    </>
  ),
  blend: (
    <>
      <path d="M14 24 L50 24 L44 50 C40 54 24 54 20 50 Z" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      <path d="M20 16 C24 10 40 10 44 16" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
      <circle cx="26" cy="34" r="1.6" fill="var(--gold)" />
      <circle cx="34" cy="30" r="1.6" fill="var(--gold)" />
      <circle cx="38" cy="40" r="1.6" fill="var(--gold)" />
    </>
  ),
  flame: (
    <>
      <path
        d="M32 10 C24 22 18 28 20 38 C22 48 30 54 32 54 C34 54 42 48 44 38 C46 28 40 22 32 10 Z"
        fill="none" stroke="var(--ink)" strokeWidth="1.4"
      />
      <path d="M32 26 C28 34 28 40 32 46 C36 40 36 34 32 26 Z" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
    </>
  ),
}

export default function Swatch({ variant = 'powder' }) {
  return (
    <div className="product-swatch">
      <svg viewBox="0 0 64 64">{icons[variant] || icons.powder}</svg>
    </div>
  )
}
