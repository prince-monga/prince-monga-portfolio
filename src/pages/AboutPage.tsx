import { GraduationCap, MapPin, Code2, Shield, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import ContentImage from '../components/ContentImage'
import { siteConfig, skillGroups, certifications, githubAchievements } from '../data/content'
import { publicApi } from '../lib/publicApi'
import { usePublicFetch } from '../hooks/usePublicFetch'

export default function AboutPage() {
  const { data } = usePublicFetch(() => publicApi.siteImages.get())

  return (
    <>
      <PageMeta
        title="About | Prince Monga"
        description="About Prince Monga — full-stack developer and cybersecurity learner from Gurugram, India. Background, education, skills, and certifications."
        slug="about"
      />

      <main id="main-content" className="section-padding container-narrow public-page-shell about-page-shell">
        <header className="about-hero">
          {data?.data.profile_image_url ? (
            <ContentImage
              src={data.data.profile_image_url}
              alt={data.data.profile_image_alt.trim() || 'Profile photo of Prince Monga'}
              className="about-profile-image"
            />
          ) : (
            <div className="about-profile-monogram" aria-hidden="true">PM</div>
          )}
          <div className="about-hero-copy">
            <p className="eyebrow mb-3">About / Profile</p>
            <h1 className="page-title">Prince Monga</h1>
            <p className="about-role">Full-stack developer &amp; cybersecurity learner</p>
            <p className="about-intro">
              Building practical software, learning secure systems, and documenting the process with honesty.
            </p>
          </div>
        </header>

        <div className="about-facts" role="group" aria-label="Profile highlights">
          <div>
            <MapPin size={16} aria-hidden="true" />
            <span><small>Based in</small>{siteConfig.location}</span>
          </div>
          <div>
            <GraduationCap size={16} aria-hidden="true" />
            <span><small>Education</small>BCA 8.4 · MCA Cyber Security</span>
          </div>
          <div>
            <Code2 size={16} aria-hidden="true" />
            <span><small>Focus</small>Full-stack development</span>
          </div>
          <div>
            <Shield size={16} aria-hidden="true" />
            <span><small>Interest</small>Network security</span>
          </div>
        </div>

        {/* Bio */}
        <section aria-labelledby="bio-heading" className="about-section about-section-grid">
          <div className="about-section-label">
            <p className="eyebrow">01 / Story</p>
            <h2 id="bio-heading">Background</h2>
          </div>
          <div className="about-section-content">
            <p>
              I'm Prince — a developer from Gurugram, India. I completed my BCA at Chaudhary Devi
              Lal University in Sirsa with a CGPA of 8.4, and I'm currently pursuing an online MCA
              specialising in Cyber Security at Lovely Professional University.
            </p>
            <p>
              I started as a web development intern at Podosphere Technologies in Jaipur, where I
              built and maintained 15+ client websites using React.js, WordPress, and Shopify. I
              was promoted to team lead in the final month and received a full-time offer. That
              experience taught me how to work on real codebases under real constraints — and how
              much leadership is about communication, not just code.
            </p>
            <p>
              After that I worked part-time at VidiPixels in Sirsa, handling web operations,
              technical asset management, and site maintenance. Both roles confirmed that I learn
              best by building things and running into problems.
            </p>
            <p>
              My interests sit at the intersection of full-stack development and security. I want
              to build things that work well and are designed to be secure from the start — not
              patched after the fact.
            </p>
          </div>
        </section>

        {/* Current focus */}
        <section
          aria-labelledby="focus-heading"
          className="about-section about-section-grid"
        >
          <div className="about-section-label">
            <p className="eyebrow">02 / Now</p>
            <h2 id="focus-heading">Current focus</h2>
          </div>
          <ul className="about-focus-list">
            {[
              'Tech Intern at Diginature (c/o Octawave Media Private Limited)',
              'MCA in Cyber Security at LPU Online',
              'Building full-stack projects with React, Python/Flask, and PostgreSQL',
              'Deepening Java backend skills and secure application design',
              'Network security — Wireshark, Nmap, Kali Linux, and TryHackMe labs',
              'Documenting everything through this site',
            ].map(item => (
              <li key={item} className="flex items-start gap-2">
                <span
                  className="about-focus-dot"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section
          aria-labelledby="skills-heading"
          className="about-section about-section-grid"
        >
          <div className="about-section-label">
            <p className="eyebrow">03 / Toolkit</p>
            <h2 id="skills-heading">Technologies</h2>
          </div>
          <div className="about-skills-grid">
            {skillGroups.map(group => (
              <div
                key={group.group}
                className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4"
              >
                <span className="text-xs font-mono text-neutral-400 dark:text-neutral-600 w-36 flex-shrink-0 pt-0.5">
                  {group.group}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map(item => (
                    <span
                      key={item}
                      className="text-xs font-mono px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section
          aria-labelledby="certs-heading"
          className="about-section about-section-grid"
        >
          <div className="about-section-label">
            <p className="eyebrow">04 / Proof</p>
            <h2 id="certs-heading">Credentials</h2>
          </div>
          <ul className="about-cert-list">
            {certifications.map(cert => (
              <li key={cert.id}>
                <div>
                  <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {cert.title}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{cert.issuer}</p>
                </div>
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${cert.title} certificate`}
                    className="flex-shrink-0 text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink size={13} />
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* GitHub achievements */}
          <div className="mt-6">
            <p className="text-xs font-mono text-neutral-400 dark:text-neutral-600 mb-2">
              GitHub achievements
            </p>
            <div className="flex flex-wrap gap-2">
              {githubAchievements.map(a => (
                <span
                  key={a}
                  className="text-xs font-mono px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section
          aria-labelledby="philosophy-heading"
          className="about-section about-section-grid"
        >
          <div className="about-section-label">
            <p className="eyebrow">05 / Principles</p>
            <h2 id="philosophy-heading">How I build</h2>
          </div>
          <div className="about-section-content">
            <p>
              I care about building things that are simple, maintainable, and secure. Security
              isn't something you add at the end — it has to be part of the design from the start.
            </p>
            <p>
              I'm drawn to cost-efficient architecture. Constraints force clarity. When you can't
              throw resources at a problem, you have to actually understand it.
            </p>
            <p>
              I believe in documenting the process — not just the polished results, but the
              confusion, the wrong turns, and the moments where something finally clicked. That's
              what this site is for.
            </p>
          </div>
        </section>

        {/* This site */}
        <section aria-labelledby="site-heading">
          <h2
            id="site-heading"
            className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4"
          >
            About this site
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            Built with React, Vite, TypeScript, and Tailwind CSS on the frontend, and Node.js,
            Express, TypeScript, and PostgreSQL on the backend. The goal is a long-term digital
            home: portfolio, blog, journal, and archive all in one place.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/projects" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
              See my projects →
            </Link>
            <Link to="/journey" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
              Read my journey →
            </Link>
            <Link to="/contact" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
              Get in touch →
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}
