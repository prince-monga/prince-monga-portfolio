import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, CheckCircle2, Clock3 } from 'lucide-react'
import { publicApi } from '../lib/publicApi'
import { usePublicFetch } from '../hooks/usePublicFetch'

export default function DailyBuilding() {
  const { data } = usePublicFetch(() => publicApi.journal.list({ limit: 1 }))
  const latest = data?.data?.[0] ?? null

  const dateLabel = latest
    ? new Date(latest.activity_date).toLocaleDateString('en-IN', {
        weekday: 'short', month: 'short', day: 'numeric',
      })
    : null

  return (
    <section
      aria-labelledby="building-heading"
      className="home-section section-padding container-wide"
    >
      <div className="home-section-heading mb-6">
        <div>
          <p className="eyebrow mb-2">In progress</p>
          <h2
            id="building-heading"
            className="text-xl font-bold text-neutral-900 dark:text-neutral-100"
          >
            Daily building
          </h2>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            A running log of what I'm working on each day.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <Link
            to="/journal"
            className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Journal <ArrowRight size={14} />
          </Link>
          <Link
            to="/streak"
            className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Streak <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {latest ? (
        <div className="home-building-card surface-card rounded-2xl p-5 sm:p-6">
          <div className="home-building-status">
            <span><span className="home-building-pulse" /> Latest update</span>
            <time dateTime={latest.activity_date}><CalendarDays size={13} /> {dateLabel}</time>
          </div>
          <div className="home-building-grid">
            <div className="home-building-summary">
              <p className="eyebrow">Today’s focus</p>
              <h3>{latest.summary}</h3>
              {latest.minutes_worked && (
                <span className="home-building-time"><Clock3 size={13} /> {latest.minutes_worked} minutes logged</span>
              )}
            </div>
            {latest.work_completed && (
              <div className="home-building-work">
                <p><CheckCircle2 size={15} /> Work completed</p>
                <span>{latest.work_completed}</span>
              </div>
            )}
          </div>
          <div className="home-building-footer">
            <Link to="/journal">Open daily journal <ArrowRight size={13} /></Link>
            <Link to="/streak">View progress <ArrowRight size={13} /></Link>
          </div>
        </div>
      ) : (
        <div className="border border-dashed border-neutral-200 dark:border-neutral-800 rounded-lg p-8 max-w-2xl">
          <p className="text-sm text-neutral-400 dark:text-neutral-600 mb-1">
            No public entries yet.
          </p>
          <p className="text-xs text-neutral-400 dark:text-neutral-600 mb-4">
            Daily work logs will appear here once published. No fabricated streaks.
          </p>
          <div className="flex gap-4">
            <Link to="/journal" className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
              View journal →
            </Link>
            <Link to="/streak" className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
              View streak →
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}
