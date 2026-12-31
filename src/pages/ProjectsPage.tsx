import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Github, ExternalLink } from 'lucide-react'
import PageMeta from '../components/PageMeta'
import TechTag from '../components/TechTag'
import { publicApi, type ApiProject } from '../lib/publicApi'
import { projects as staticProjects, projectCategories } from '../data/content'
import { usePublicFetch } from '../hooks/usePublicFetch'
import type { Project } from '../types'
import ContentImage from '../components/ContentImage'

// Normalise API project to the shape used by the UI
function fromApi(p: ApiProject): Project {
  return {
    id: String(p.id),
    slug: p.slug,
    title: p.title,
    problem: p.summary,
    description: p.description,
    tech: p.technologies,
    category: p.category as Project['category'],
    repoUrl: p.repository_url ?? undefined,
    liveUrl: p.live_demo_url ?? undefined,
    status: p.status === 'draft' ? 'in-progress' : 'complete',
    featured: p.featured,
    imageUrl: p.image_url ?? undefined,
    imageAlt: p.image_alt_text,
    imageGallery: p.gallery_images.map(image => ({
      assetId: image.asset_id,
      url: image.url,
      altText: image.alt_text,
      caption: image.caption,
    })),
  }
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="projects-page-card interactive-card">
      <div className="projects-page-visual" aria-hidden="true">
        {project.imageUrl ? (
          <ContentImage
            src={project.imageUrl}
            alt={project.imageAlt?.trim() || project.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <>
            <div className="projects-page-grid" />
            <div className="projects-page-mark">
              <span>{project.category === 'Backend' ? 'API' : project.category === 'Full Stack' ? 'STACK' : project.category === 'Security' ? 'SEC' : project.category.slice(0, 2).toUpperCase()}</span>
            </div>
          </>
        )}
      </div>
      <div className="projects-page-content">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="eyebrow text-[0.62rem]">{project.category}</span>
              {project.status === 'in-progress' && (
                <span className="text-xs font-mono text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 px-1.5 py-0.5 rounded">
                  in progress
                </span>
              )}
        </div>
        <h2 className="text-xl font-semibold text-neutral-950 dark:text-neutral-100 leading-tight">
              <Link
                to={`/projects/${project.slug}`}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {project.title}
              </Link>
            </h2>

            <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400 leading-6">
              {project.problem}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.map(t => (
                <TechTag key={t} label={t} />
              ))}
        </div>
      </div>

      <div className="projects-page-actions">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
              className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
            >
              <Github size={13} /> Source
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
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
            className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
          >
            Details →
          </Link>
        </div>
    </article>
  )
}

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All')

  const { data, loading, error } = usePublicFetch(() => publicApi.projects.list({ limit: 50 }))

  // Use API data when available, fall back to static (non-placeholder) projects
  const allProjects: Project[] = useMemo(() => {
    const staticVisible = staticProjects.filter(p => p.status !== 'placeholder')
    const apiProjects = (data?.data ?? []).map(fromApi)
    const staticSlugs = new Set(staticVisible.map(p => p.slug))
    return [
      ...staticVisible,
      ...apiProjects.filter(p => !staticSlugs.has(p.slug)),
    ]
  }, [data])

  const filtered = useMemo(() =>
    activeCategory === 'All'
      ? allProjects
      : allProjects.filter(p => p.category === activeCategory),
    [allProjects, activeCategory]
  )

  return (
    <>
      <PageMeta
        title="Projects | Prince Monga"
        description="Full-stack development projects by Prince Monga — React, Node.js, Java, Spring Boot, and PostgreSQL."
        slug="projects"
      />

      <main id="main-content" className="section-padding container-wide public-page-shell projects-page-shell">
        <header className="projects-page-header">
          <div className="projects-page-list">
            <p className="eyebrow mb-3">Selected builds</p>
            <h1 className="page-title">Projects</h1>
          </div>
          <p>
            Full-stack products, frontend transformations, backend systems, and authorised cybersecurity
            labs — organised to show what I build and what I am learning next.
          </p>
        </header>

        {/* Category filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="projects-page-filters"
        >
          {projectCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-900/20'
                  : 'border border-neutral-200 bg-white/70 text-neutral-600 hover:border-blue-300 hover:text-blue-700 dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-400 dark:hover:border-blue-500/40 dark:hover:text-blue-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && (
          <div role="status" aria-label="Loading projects" className="grid gap-3 py-4">
            {[0, 1, 2].map(item => (
              <div key={item} className="surface-card rounded-xl p-5">
                <div className="skeleton h-4 w-1/3 rounded" />
                <div className="skeleton mt-3 h-5 w-2/3 rounded" />
                <div className="skeleton mt-3 h-4 w-full max-w-xl rounded" />
              </div>
            ))}
          </div>
        )}

        {error && !loading && allProjects.length === 0 && (
          <p className="text-sm text-neutral-400 dark:text-neutral-600 py-4">
            Could not load projects from the server. Showing local data.
          </p>
        )}

        {/* Results count */}
        {!loading && (
          <p className="text-xs text-neutral-400 dark:text-neutral-600 mb-4 font-mono">
            {filtered.length} project{filtered.length !== 1 ? 's' : ''}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </p>
        )}

        {/* Project list */}
        <div className="projects-page-list">
          {filtered.length > 0 ? (
            filtered.map(p => <ProjectRow key={p.id} project={p} />)
          ) : !loading ? (
            <p className="text-sm text-neutral-400 dark:text-neutral-600 py-8">
              No projects in this category yet.
            </p>
          ) : null}
        </div>
      </main>
    </>
  )
}
