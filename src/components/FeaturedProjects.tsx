import { Link } from 'react-router-dom'
import { Github, ExternalLink, ArrowRight } from 'lucide-react'
import { publicApi, type ApiProject } from '../lib/publicApi'
import { projects as staticProjects } from '../data/content'
import { usePublicFetch } from '../hooks/usePublicFetch'
import ContentImage from './ContentImage'
import { Code2, Database, Globe2, Layers3, ShieldCheck } from 'lucide-react'

function projectVisual(category: string, title: string) {
  const normalized = category.toLowerCase()
  if (normalized.includes('backend')) return { Icon: Database, label: 'API', accent: 'cyan' as const }
  if (normalized.includes('security') || normalized.includes('cyber')) return { Icon: ShieldCheck, label: 'SEC', accent: 'violet' as const }
  if (normalized.includes('frontend')) return { Icon: Globe2, label: 'UI', accent: 'cyan' as const }
  if (normalized.includes('full')) return { Icon: Layers3, label: 'STACK', accent: 'violet' as const }
  return { Icon: Code2, label: title.slice(0, 3).toUpperCase(), accent: 'violet' as const }
}

function ProjectCard({ project }: { project: ApiProject }) {
  const visual = projectVisual(project.category, project.title)
  const VisualIcon = visual.Icon
  return (
    <article className="home-project-card interactive-card">
      <div className="home-project-visual">
        {project.image_url ? (
          <ContentImage
            src={project.image_url}
            alt={project.image_alt_text}
            className="h-full w-full object-cover"
          />
        ) : (
          <>
            <div className="home-project-grid" aria-hidden="true" />
            <div className={`home-project-mark home-project-mark-${visual.accent}`} aria-hidden="true">
              <VisualIcon size={24} strokeWidth={1.7} />
            </div>
            <span className="home-project-index" aria-hidden="true">
              {visual.label}
            </span>
          </>
        )}
      </div>

      <div className="home-project-copy">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="eyebrow text-[0.62rem]">{project.category}</span>
          <span className="home-project-status">
            <span />
            Complete
          </span>
        </div>
        <h3 className="text-xl font-semibold leading-tight text-neutral-950 dark:text-neutral-100">
          <Link
            to={`/projects/${project.slug}`}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
          {project.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map(t => (
            <span
              key={t}
              className="rounded-md border border-neutral-200/70 bg-neutral-100/70 px-2 py-1 text-[0.68rem] font-mono text-neutral-600 dark:border-neutral-700/60 dark:bg-neutral-800/70 dark:text-neutral-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="home-project-actions">
        {project.repository_url && (
          <a
            href={project.repository_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} source code on GitHub`}
            className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
          >
            <Github size={13} /> Source
          </a>
        )}
        {project.live_demo_url && (
          <a
            href={project.live_demo_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live demo`}
            className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
          >
            <ExternalLink size={13} /> Live
          </a>
        )}
        <Link
          to={`/projects/${project.slug}`}
          className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-300"
        >
          Details →
        </Link>
      </div>
    </article>
  )
}

// Convert static project to ApiProject shape for display
function staticToApi(p: typeof staticProjects[0]): ApiProject {
  return {
    id: parseInt(p.id.replace('project-', ''), 10) || 0,
    title: p.title,
    slug: p.slug,
    summary: p.problem,
    description: p.description,
    technologies: p.tech,
    category: p.category,
    repository_url: p.repoUrl ?? null,
    live_demo_url: p.liveUrl ?? null,
    image_url: null,
    image_asset_id: null,
    image_alt_text: '',
    gallery_images: [],
    featured: p.featured ?? false,
    status: 'published',
    created_at: '',
    updated_at: '',
  }
}

export default function FeaturedProjects() {
  const { data } = usePublicFetch(() => publicApi.projects.list({ featured: true, limit: 6 }))

  const featuredSlugs = [
    'rivique-beauty',
    'lodha-evergreen-react-transformation',
    'jammu-hotel',
    'owasp-juice-shop-security-assessment',
  ]

  const displayProjects: ApiProject[] = (() => {
    const staticFeatured = featuredSlugs
      .map(slug => staticProjects.find(p => p.slug === slug))
      .filter((p): p is typeof staticProjects[number] => Boolean(p))
      .map(staticToApi)
    const apiBySlug = new Map((data?.data ?? []).map(p => [p.slug, p]))

    const merged = staticFeatured.map(staticProject =>
      apiBySlug.get(staticProject.slug) ?? staticProject
    )
    return merged.slice(0, 4)
  })()

  if (displayProjects.length === 0) return null

  return (
    <section
      aria-labelledby="projects-heading"
      className="home-section section-padding container-wide"
    >
      <div className="home-section-heading">
        <div>
          <p className="eyebrow mb-2">Selected work</p>
          <h2
            id="projects-heading"
            className="text-xl font-bold text-neutral-900 dark:text-neutral-100"
          >
            Projects
          </h2>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Things I've built or am currently building.
          </p>
        </div>
        <Link
          to="/projects"
          className="home-section-link"
        >
          All projects <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {displayProjects.map(p => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      <div className="mt-6 sm:hidden">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
        >
          All projects <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  )
}
