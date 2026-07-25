import Parallax from './Parallax.jsx'

export default function NavyBackdrop() {
  return (
    <Parallax speed={0.06} className="on-navy-bg">
      <svg viewBox="0 0 1200 500" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        {[60, 130, 200, 270, 340].map((r) => (
          <circle key={r} cx="1000" cy="80" r={r} fill="none" stroke="var(--gold)" strokeWidth="0.6" opacity="0.35" />
        ))}
        {[50, 110, 170].map((r) => (
          <circle key={r} cx="120" cy="440" r={r} fill="none" stroke="var(--gold)" strokeWidth="0.6" opacity="0.3" />
        ))}
      </svg>
    </Parallax>
  )
}
