import { useState, useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import BrandMark from './BrandMark'

const primaryLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/journey', label: 'Journey' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const secondaryLinks = [
  { to: '/journal', label: 'Journal' },
  { to: '/streak', label: 'Streak' },
  { to: '/services', label: 'Services' },
]

const allMobileLinks = [...primaryLinks, ...secondaryLinks]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Close on Escape
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const outsideHandler = (e: PointerEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !menuButtonRef.current?.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', handler)
    document.addEventListener('pointerdown', outsideHandler)
    return () => {
      document.removeEventListener('keydown', handler)
      document.removeEventListener('pointerdown', outsideHandler)
    }
  }, [open])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const closeDesktopMenu = () => {
      if (desktop.matches) setOpen(false)
    }
    closeDesktopMenu()
    desktop.addEventListener('change', closeDesktopMenu)
    return () => desktop.removeEventListener('change', closeDesktopMenu)
  }, [])

  // Close on route change (click outside handled by NavLink onClick)
  const close = () => setOpen(false)

  return (
    <header className="site-header sticky top-0 z-50">
      <nav
        className="modern-header container-wide section-padding flex items-center justify-between"
        aria-label="Primary navigation"
      >
        {/* Wordmark */}
        <NavLink to="/" className="brand-link flex-shrink-0" aria-label="Prince Monga — home">
          <BrandMark />
        </NavLink>

        <ul className="laptop-nav hidden items-center md:flex" role="list">
          {primaryLinks.map(link => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `laptop-nav-link ${isActive ? 'laptop-nav-link-active' : ''}`
                }
                end={link.to === '/'}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="modern-icon-button"
          >
            {theme === 'light' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
          </button>

          {/* Mobile menu button */}
          <button
            ref={menuButtonRef}
            className="modern-icon-button mobile-menu-button md:hidden"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="modern-mobile-menu md:hidden"
          role="region"
          aria-label="Mobile navigation menu"
        >
          <ul className="modern-mobile-grid section-padding" role="list">
            {allMobileLinks.map(link => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `modern-mobile-link block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400'
                        : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`
                  }
                  end={link.to === '/'}
                  onClick={close}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
