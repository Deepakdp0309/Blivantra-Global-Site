import { NavLink } from 'react-router-dom'
import { useState } from 'react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/export-terms', label: 'Export terms' },
  { to: '/insights', label: 'Insights' },
  { to: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="nav">
      <div className="nav-inner">
        <NavLink to="/" className="brand">Blivantra <span className="co">GLOBAL</span></NavLink>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} className={({ isActive }) => (isActive ? 'active' : '')} end={l.to === '/'}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <button className="nav-toggle" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      {open && (
        <ul className="nav-links" style={{ display: 'flex', flexDirection: 'column', padding: '0 32px 20px', gap: 16 }}>
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} onClick={() => setOpen(false)}>{l.label}</NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
