import { NavLink } from 'react-router-dom'
import { Github, Linkedin, Shield } from 'lucide-react'
import { siteConfig } from '../data/content'
import { useSiteSettings } from '../context/SiteSettings'
import { useAnalyticsConsent } from './AnalyticsConsent'
import BrandMark from './BrandMark'

const footerSections = [
  {
    heading: 'Work',
    links: [
      { to: '/projects', label: 'Projects' },
      { to: '/services', label: 'Services' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    heading: 'Writing & Learning',
    links: [
      { to: '/blog', label: 'Blog' },
      { to: '/journal', label: 'Journal' },
      { to: '/streak', label: 'Build Streak' },
    ],
  },
  {
    heading: 'About',
    links: [
      { to: '/about', label: 'About me' },
      { to: '/journey', label: 'Journey' },
    ],
  },
]

export default function Footer() {
  const { settings } = useSiteSettings()
  const { isConfigured, openPreferences } = useAnalyticsConsent()
  const year = new Date().getFullYear()
  const hasGithub = Boolean(settings.githubUrl)
  const hasLinkedin = Boolean(settings.linkedinUrl)

  return (
    <footer className="modern-footer mt-8">
      <div className="section-padding container-wide py-14">
        {/* Top row */}
        <div className="modern-footer-grid mb-10">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <NavLink to="/" className="brand-link mb-3 inline-flex" aria-label={`${settings.displayName} — home`}>
              <BrandMark />
            </NavLink>
            <p className="modern-footer-tagline">
              {settings.tagline}
            </p>
            {(hasGithub || hasLinkedin) && (
              <div className="modern-socials mt-4 flex items-center gap-2.5">
                {hasGithub && (
                  <a
                    href={settings.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="modern-footer-social"
                  >
                    <Github size={15} />
                  </a>
                )}
                {hasLinkedin && (
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="modern-footer-social"
                  >
                    <Linkedin size={15} />
                  </a>
                )}
                <a
                  href={siteConfig.tryhackme}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TryHackMe"
                  className="modern-footer-social"
                >
                  <Shield size={15} />
                </a>
              </div>
            )}
          </div>

          {/* Nav sections */}
          {footerSections.map(section => (
            <nav key={section.heading} aria-label={`${section.heading} links`}>
              <p className="modern-footer-heading">
                {section.heading}
              </p>
              <ul className="space-y-2" role="list">
                {section.links.map(link => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      className="modern-footer-link"
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom row */}
        <div className="modern-footer-bottom">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-xs text-neutral-400 dark:text-neutral-600">
              &copy; {year} Prince Monga. Built with React, Vite, and Tailwind CSS.
            </p>
            {isConfigured && (
              <button
                type="button"
                onClick={openPreferences}
                className="text-xs text-neutral-500 underline underline-offset-2 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
              >
                Analytics preferences
              </button>
            )}
          </div>
          <p className="text-xs text-neutral-400 dark:text-neutral-600">
            Gurugram, Haryana, India
          </p>
        </div>
      </div>
    </footer>
  )
}
