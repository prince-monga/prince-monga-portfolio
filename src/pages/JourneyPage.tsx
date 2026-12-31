import { Link } from 'react-router-dom'
import { GraduationCap, Briefcase, BookOpen, Star, Loader2 } from 'lucide-react'
import PageMeta from '../components/PageMeta'
import ContentImage from '../components/ContentImage'
import { publicApi, type ApiJourneyEvent } from '../lib/publicApi'
import { journey as staticJourney } from '../data/content'
import { usePublicFetch } from '../hooks/usePublicFetch'

type Category = 'education' | 'experience' | 'learning' | 'milestone'

const typeIcon: Record<Category, React.ReactNode> = {
  education: <GraduationCap size={13} />,
  experience: <Briefcase size={13} />,
  learning: <BookOpen size={13} />,
  milestone: <Star size={13} />,
}

const typeLabel: Record<Category, string> = {
  education: 'Education',
  experience: 'Experience',
  learning: 'Learning',
  milestone: 'Milestone',
}

function formatEventDate(dateStr: string) {
  // event_date is YYYY-MM-DD
  const [year, month] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, 1).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })
}

interface DisplayEvent {
  id: string
  date: string
  title: string
  description: string
  category: Category
  imageUrl?: string | null
  imageAlt?: string
  imageCaption?: string
  isCurrent?: boolean
}

function fromApi(e: ApiJourneyEvent): DisplayEvent {
  return {
    id: String(e.id),
    date: formatEventDate(e.event_date),
    title: e.title,
    description: e.description,
    category: e.category as Category,
    imageUrl: e.image_url,
    imageAlt: e.image_alt_text,
    imageCaption: e.image_caption,
  }
}

export default function JourneyPage() {
  const { data, loading } = usePublicFetch(() => publicApi.journey.list())

  const events: DisplayEvent[] = (() => {
    const journeyOrder = ['j6', 'j7', 'j4', 'j5', 'j3', 'j2', 'j1']
    const orderedJourney = [
      ...journeyOrder
        .map(id => staticJourney.find(m => m.id === id))
        .filter((m): m is (typeof staticJourney)[number] => Boolean(m)),
      ...staticJourney.filter(m => !journeyOrder.includes(m.id)),
    ]
    const staticEvents = orderedJourney.map(m => ({
      id: m.id,
      date: m.period,
      title: m.title,
      description: m.description,
      category: m.type as Category,
      isCurrent: m.tags?.includes('Current'),
    }))
    const apiEvents = (data?.data ?? []).map(fromApi)
    const staticTitles = new Set(staticEvents.map(event => event.title.toLowerCase()))
    return [
      ...staticEvents,
      ...apiEvents.filter(event => !staticTitles.has(event.title.toLowerCase())),
    ]
  })()

  return (
    <>
      <PageMeta
        title="Journey | Prince Monga"
        description="Prince Monga's professional journey, from BCA and Podosphere Technologies to a current Tech Intern role at Diginature and MCA Cyber Security studies."
        slug="journey"
      />

      <main id="main-content" className="section-padding container-narrow public-page-shell journey-page-shell">
        <header className="editorial-page-header journey-page-header">
          <div>
            <p className="eyebrow mb-3">Education / Work / Learning</p>
            <h1 className="page-title">My journey</h1>
          </div>
          <p className="journey-page-intro">
            A story of learning, building, and taking on harder problems — starting with what I am doing now.
          </p>
        </header>

        <div className="journey-overview" role="group" aria-label="Journey overview">
          <div>
            <span>Now</span>
            <strong>Tech Intern</strong>
            <small>Diginature</small>
          </div>
          <div>
            <span>Study</span>
            <strong>MCA Cyber Security</strong>
            <small>LPU Online</small>
          </div>
          <div>
            <span>Focus</span>
            <strong>Secure web systems</strong>
            <small>Labs + building</small>
          </div>
        </div>

        {/* Legend */}
        <div className="journey-legend">
          {(Object.keys(typeLabel) as Category[]).map(type => (
            <span
              key={type}
              className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400"
            >
              <span className="text-blue-600 dark:text-blue-400">{typeIcon[type]}</span>
              {typeLabel[type]}
            </span>
          ))}
        </div>

        {loading && (
          <div className="flex items-center gap-2 py-4 text-sm text-neutral-400">
            <Loader2 size={14} className="animate-spin" aria-hidden="true" />
            Loading timeline…
          </div>
        )}

        {/* Timeline */}
        {events.length > 0 && (
          <ol className="journey-timeline">
            {events.map((ev, i) => {
              const cat = typeIcon[ev.category] ? ev.category : 'learning'
              return (
                <li
                  key={ev.id}
                  className={`journey-timeline-item ${i === 0 ? 'journey-timeline-current' : ''} ${i < events.length - 1 ? 'pb-10' : ''}`}
                >
                  <span aria-hidden="true" className="journey-timeline-dot" />
                  <span aria-hidden="true" className="journey-timeline-index">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Type badge */}
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="inline-flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400">
                      {typeIcon[cat as Category]}
                      {typeLabel[cat as Category]}
                    </span>
                    {ev.isCurrent && (
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                        Current
                      </span>
                    )}
                  </div>

                  <time className="text-xs font-mono text-neutral-400 dark:text-neutral-500 block mb-1">
                    {ev.date}
                  </time>

                  <h2 className="journey-item-title">
                    {ev.title}
                  </h2>

                  <p className="journey-item-description">
                    {ev.description}
                  </p>

                  {ev.imageUrl && (
                    <figure className="mt-4 max-w-xl">
                      <ContentImage
                        src={ev.imageUrl}
                        alt={ev.imageAlt?.trim() || ev.title}
                        className="max-h-96 w-full rounded-lg border border-neutral-200 object-cover dark:border-neutral-800"
                      />
                      {ev.imageCaption && (
                        <figcaption className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                          {ev.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </li>
              )
            })}
          </ol>
        )}

        {!loading && events.length === 0 && (
          <p className="text-sm text-neutral-400 dark:text-neutral-600 py-8">
            No journey events yet.
          </p>
        )}

        <div className="mt-12 pt-8 border-t border-neutral-100 dark:border-neutral-800 flex flex-wrap gap-4">
          <Link to="/about" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            More about me →
          </Link>
          <Link to="/projects" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            See my projects →
          </Link>
        </div>
      </main>
    </>
  )
}
