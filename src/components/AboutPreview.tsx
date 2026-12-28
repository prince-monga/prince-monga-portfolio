import { Link } from 'react-router-dom'
import { ArrowRight, BriefcaseBusiness, GraduationCap, ShieldCheck } from 'lucide-react'

export default function AboutPreview() {
  return (
    <section
      aria-labelledby="about-heading"
      className="home-section section-padding container-wide"
    >
      <div className="home-about-grid">
        <div className="home-about-main">
          <div className="home-about-heading">
            <span className="home-about-mark" aria-hidden="true">PM</span>
            <div>
              <p className="eyebrow mb-2">Background / Direction</p>
              <h2 id="about-heading" className="text-xl font-bold text-neutral-950 dark:text-neutral-100">
                A bit about me
              </h2>
            </div>
          </div>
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
            className="home-about-link mt-5"
          >
            More about me <ArrowRight size={14} />
          </Link>
        </div>

        <aside className="home-about-now" aria-label="Current focus">
          <p className="home-about-now-label">Currently</p>
          <ul className="home-about-focus">
            {[
              { icon: BriefcaseBusiness, text: 'Tech Intern at Diginature / Octawave Media' },
              { icon: GraduationCap, text: 'MCA in Cyber Security at LPU Online' },
              { icon: ShieldCheck, text: 'Burp Suite, XSS, SQL injection, and OWASP labs' },
              { icon: ShieldCheck, text: 'Network reconnaissance with Nmap and Kali Linux' },
            ].map(({ icon: Icon, text }) => (
              <li key={text}>
                <span className="home-about-focus-icon" aria-hidden="true"><Icon size={15} /></span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
