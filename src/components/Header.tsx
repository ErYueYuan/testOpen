import { useState } from 'react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">TechIntro</div>
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <a onClick={() => scrollToSection('hero')} className="nav-link">
            首页
          </a>
          <a onClick={() => scrollToSection('stats')} className="nav-link">
            数据
          </a>
          <a onClick={() => scrollToSection('technologies')} className="nav-link">
            技术栈
          </a>
          <a onClick={() => scrollToSection('features')} className="nav-link">
            特性
          </a>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger"></span>
        </button>
      </div>
    </header>
  )
}

export default Header
