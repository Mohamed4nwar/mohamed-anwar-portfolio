import { useState } from 'react'
import { Menu, X, Shield } from 'lucide-react'

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        <Shield size={23} />
        <span>MA<span className="cyan">.</span></span>
      </a>

      <div className={`nav-links ${open ? 'nav-open' : ''}`}>
        {links.map(([name, href]) => (
          <a
            key={name}
            href={href}
            onClick={() => setOpen(false)}
          >
            {name}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-cta">
        Let's Talk
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
    </nav>
  )
}