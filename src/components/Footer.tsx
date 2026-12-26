import { Shield } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">
        <Shield size={21} />
        MA<span className="cyan">.</span>
      </a>

      <p>
        © {new Date().getFullYear()} Mohamed Anwar.
        All rights reserved.
      </p>

      <a href="#home" className="back-top">
        Back to top ↑
      </a>
    </footer>
  )
}