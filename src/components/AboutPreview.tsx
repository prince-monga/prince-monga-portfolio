import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function AboutPreview() {
  return (
    <section
      aria-labelledby="about-heading"
      className="home-section section-padding container-wide"
    >
      <div className="home-about-grid">
        <div>
          <h2
            id="about-heading"
            className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-4"
          >
            A bit about me
          </h2>
          <div className="space-y-3 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            <p>
              I'm Prince, a full-stack developer and cybersecurity learner from Gurugram, India.
              I completed my BCA with a CGPA of 8.4 and am currently pursuing an MCA in Cyber
              Security while building and documenting practical software projects.
            </p>
            <p>
              I combine hands-on web development experience with a growing security practice in
              Burp Suite, OWASP testing, network reconnaissance, Linux, and secure application design.
            </p>
          </div>
          <Link
            to="/about"
            className="mt-5 inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            More about me <ArrowRight size={14} />
          </Link>
        </div>

        <div>
          <p className="text-xs font-mono text-neutral-400 dark:text-neutral-600 mb-3 uppercase tracking-wide">
            Currently
          </p>
          <ul className="space-y-2">
            {[
              'Tech Intern at Diginature / Octawave Media',
              'MCA in Cyber Security at LPU Online',
              'Web security labs: Burp Suite, XSS, and SQL injection',
              'Network reconnaissance with Nmap and Kali Linux',
            ].map(item => (
              <li key={item} className="flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 flex-shrink-0"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
