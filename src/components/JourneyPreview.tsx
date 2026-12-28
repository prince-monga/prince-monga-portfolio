import { Link } from 'react-router-dom'
import { ArrowRight, BriefcaseBusiness, GraduationCap, ShieldCheck } from 'lucide-react'
import { journey } from '../data/content'

// Prioritise the newest professional role, current learning, and broader projects.
const preview = [
  journey.find(item => item.id === 'j6'),
  journey.find(item => item.id === 'j5'),
  journey.find(item => item.id === 'j7'),
].filter((item): item is typeof journey[number] => Boolean(item))

export default function JourneyPreview() {
  const iconFor = (id: string) =>
    id === 'j6' ? BriefcaseBusiness : id === 'j7' ? ShieldCheck : GraduationCap
  return (
    <section
      aria-labelledby="journey-heading"
      className="home-section section-padding container-wide"
    >
      <div className="home-section-heading">
        <div>
          <p className="eyebrow mb-2">Growth record</p>
          <h2
            id="journey-heading"
            className="text-xl font-bold text-neutral-900 dark:text-neutral-100"
          >
            Journey
          </h2>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Where I've been and where I'm headed.
          </p>
        </div>
        <Link
          to="/journey"
          className="home-section-link"
        >
          Full timeline <ArrowRight size={14} />
        </Link>
      </div>

      <ol className="home-timeline">
        {preview.map((milestone, i) => (
          <li key={milestone.id} className={milestone.tags?.includes('Current') ? 'home-timeline-current' : ''}>
            {(() => {
              const Icon = iconFor(milestone.id)
              return (
                <>
                  <div className="home-timeline-top">
                    <span className="home-timeline-icon" aria-hidden="true"><Icon size={17} /></span>
                    <span className="home-timeline-index">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <time>{milestone.period}</time>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                  {milestone.tags && (
                    <div className="home-timeline-tags">
                      {milestone.tags.map(tag => (
                        <span key={tag} className={tag === 'Current' ? 'current' : ''}>{tag}</span>
                      ))}
                    </div>
                  )}
                </>
              )
            })()}
          </li>
        ))}
      </ol>

      <div className="mt-6">
        <Link
          to="/journey"
          className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline sm:hidden"
        >
          Full timeline <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  )
}
