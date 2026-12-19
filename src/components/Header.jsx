// test
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('#home')

  const resumeFile = '/shivanshu_kashyap.pdf'

  const links = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#achivements', label: 'Achievements' },
    { href: '#research', label: 'Research' },
    { href: '#contact', label: 'Contact' },
    { href: resumeFile, label: 'Resume', isButton: true },
  ]

  const onLinkClick = (href) => {
    setActiveLink(href)
    setIsMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 bg-[#faf7f2]/85 backdrop-blur-md border-b border-orange-200/60 z-50 w-full"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" onClick={() => onLinkClick('#home')} className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-orange-500 text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
              SK
            </span>
            <span className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight truncate">
              Shivanshu Kashyap
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1.5">
            {links.map(({ href, label, isButton }) => {
              const isActive = activeLink === href
              if (isButton) {
                return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-2 px-5 py-2 text-white rounded-full bg-orange-500 hover:bg-orange-600 transition-all shadow-sm text-sm font-semibold"
                  >
                    {label}
                  </a>
                )
              }
              return (
                <a
                  key={label}
                  href={href}
                  onClick={() => onLinkClick(href)}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-orange-500/10 text-orange-600 font-semibold'
                      : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  {label}
                </a>
              )
            })}
          </div>

          <button
            className="lg:hidden p-2 rounded-xl text-gray-700 hover:text-orange-600 hover:bg-orange-50 focus:outline-none transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="pt-4 pb-2 flex flex-col gap-1.5 border-t border-orange-100 mt-3">
                {links.map(({ href, label, isButton }) =>
                  isButton ? (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setIsMenuOpen(false)}
                      className="mt-2 w-full text-center px-4 py-2.5 text-white bg-orange-500 rounded-full hover:bg-orange-600 transition-all font-semibold text-sm"
                    >
                      {label}
                    </a>
                  ) : (
                    <a
                      key={label}
                      href={href}
                      onClick={() => onLinkClick(href)}
                      className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        activeLink === href
                          ? 'bg-orange-500/10 text-orange-600 font-semibold'
                          : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                      }`}
                    >
                      {label}
                    </a>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}

export default Header