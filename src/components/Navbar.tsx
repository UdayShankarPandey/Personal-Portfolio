import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Education', id: 'education' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Training', id: 'training' },
  { label: 'Research', id: 'research' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      // Check if scrolled past 50px
      setScrolled(window.scrollY > 50)

      // Determine active section only when section spans the navbar offset line.
      const sections = navLinks.map(link => document.getElementById(link.id))
      const navProbeY = 140
      let matchedSection = ''

      for (let i = 0; i < sections.length; i++) {
        const section = sections[i]
        if (!section) continue

        const rect = section.getBoundingClientRect()
        if (rect.top <= navProbeY && rect.bottom > navProbeY) {
          matchedSection = navLinks[i].id
          break
        }
      }

      if (window.scrollY < 120) {
        matchedSection = 'home'
      }

      setActiveSection(matchedSection)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/70 border-b border-neon-blue/30 backdrop-blur-lg py-3'
          : 'bg-transparent border-b border-neon-blue/10 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            window.dispatchEvent(new Event('section-transition'))
            window.history.pushState(null, '', '#home')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-2xl font-bold tracking-tighter text-gradient-cyan hover:text-neon-blue transition-colors cursor-pointer"
        >
          Uday
        </motion.a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-1 items-center">
          {navLinks.map((link) => (
            <motion.a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault()
                const element = document.getElementById(link.id)
                if (element) {
                  window.dispatchEvent(new Event('section-transition'))
                  window.history.pushState(null, '', `#${link.id}`)
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              whileHover={{ scale: 1.06, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 relative group ${
                activeSection === link.id
                  ? 'text-neon-blue'
                  : 'text-gray-400 hover:text-neon-cyan'
              }`}
            >
              {link.label}
              
              {/* Hover underline */}
              <motion.span
                animate={{ opacity: activeSection === link.id ? 1 : 0.8 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className={`absolute bottom-0 left-0 h-0.5 bg-linear-to-r from-neon-blue to-neon-purple transition-all duration-300 ${
                  activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </motion.a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setMenuOpen(!menuOpen)}
          whileTap={{ scale: 0.95 }}
          className="lg:hidden text-white text-2xl hover:text-neon-blue transition-colors"
          aria-label="Toggle menu"
        >
          <motion.div
            animate={menuOpen ? { rotate: 90 } : { rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            {menuOpen ? '✕' : '☰'}
          </motion.div>
        </motion.button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -10, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -10, height: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:hidden absolute top-full left-0 right-0 bg-black/80 border-t border-neon-blue/20 backdrop-blur-lg overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById(link.id)
                  if (element) {
                    window.dispatchEvent(new Event('section-transition'))
                    window.history.pushState(null, '', `#${link.id}`)
                    element.scrollIntoView({ behavior: 'smooth' })
                  }
                  setMenuOpen(false)
                }}
                whileHover={{ x: 8 }}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group ${
                  activeSection === link.id
                    ? 'text-neon-blue bg-neon-blue/10'
                    : 'text-gray-300 hover:text-neon-cyan hover:bg-neon-cyan/5'
                }`}
              >
                {link.label}
                
                {/* Mobile active indicator */}
                {activeSection === link.id && (
                  <motion.span
                    layoutId="mobilePill"
                    className="absolute left-0 h-full w-1 bg-linear-to-b from-neon-blue to-neon-purple rounded-r-full"
                    transition={{ duration: 0.3 }}
                  ></motion.span>
                )}
              </motion.a>
            ))}
          </div>
        </motion.nav>
      )}
    </motion.header>
  )
}
