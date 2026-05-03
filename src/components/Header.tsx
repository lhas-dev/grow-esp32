import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router'

interface NavItem {
  label: string
  to: string
  disabled?: boolean
}

const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Tents', to: '/tents' },
  { label: 'Irrigation', to: '/irrigation', disabled: true },
  { label: 'Lighting', to: '/lighting', disabled: true },
  { label: 'Diary', to: '/diary', disabled: true },
  { label: 'Alerts', to: '/alerts', disabled: true },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[var(--bg)] border-b border-[var(--border)]">
      <div className="mx-auto w-full max-w-[1126px] border-x border-[var(--border)] px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 text-lg font-semibold no-underline">
            <span className="text-[var(--accent)]">grow</span>
            <span className="text-[var(--text-h)]">esp32</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) =>
              item.disabled ? (
                <span
                  key={item.label}
                  className="px-3 py-1.5 rounded-md text-sm font-medium text-[var(--text)]/50 cursor-not-allowed flex items-center"
                >
                  {item.label}
                  <span className="ml-1.5 text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent)] font-semibold">
                    soon
                  </span>
                </span>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className="px-3 py-1.5 rounded-md text-sm font-medium text-[var(--text)] hover:text-[var(--text-h)] hover:bg-[var(--accent-bg)] transition-colors no-underline"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Hamburger button */}
          <button
            type="button"
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-md text-[var(--text)] hover:text-[var(--text-h)] hover:bg-[var(--accent-bg)] transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <nav className="md:hidden border-t border-[var(--border)] py-2">
            {navItems.map((item) =>
              item.disabled ? (
                <span
                  key={item.label}
                  className="flex items-center px-4 py-2.5 text-sm font-medium text-[var(--text)]/50 cursor-not-allowed"
                >
                  {item.label}
                  <span className="ml-1.5 text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent)] font-semibold">
                    soon
                  </span>
                </span>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium text-[var(--text)] hover:text-[var(--text-h)] hover:bg-[var(--accent-bg)] rounded-md transition-colors no-underline"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
