import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, Loader2, ArrowRight, Clock3, CalendarDays, TrendingUp, Tags } from 'lucide-react'
import PageMeta from '../components/PageMeta'
import { publicApi, type ApiBlogPost } from '../lib/publicApi'
import { blogPosts as staticPosts, contentSettings } from '../data/content'
import { usePublicFetch } from '../hooks/usePublicFetch'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    year: 'numeric', month: 'short', day: 'numeric',
  })
}

function extractCoverImage(post: ApiBlogPost): string | null {
  if (post.cover_image_url) return post.cover_image_url
  if (typeof post.content !== 'string') return null
  const match = post.content.match(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/i)
  return match?.[1] ?? null
}

export default function BlogPage() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const { data, loading, error } = usePublicFetch(() =>
    publicApi.blog.list({ limit: 50 })
  )

  // Published API posts win on duplicate slugs; static demos fill missing previews.
  const allPosts = useMemo(() => {
    const publishedApiPosts = (data?.data ?? [])
      .filter(post => post.status === 'published')
      .map(post => ({
        ...post,
        cover_image_url: extractCoverImage(post),
      }))
    const apiSlugs = new Set(publishedApiPosts.map(post => post.slug))
    const staticPublished = staticPosts
      .filter(post => post.status === 'published' && (contentSettings.demoMode || !post.isDemo))
      .filter(post => !apiSlugs.has(post.slug))
      .map(p => ({
        id: Number(p.id.replace('b', '')),
        title: p.title,
        slug: p.slug ?? '',
        excerpt: p.excerpt,
        content: p.content ?? '',
        category: p.category,
        tags: p.tags,
        seo_title: p.seoTitle ?? null,
        meta_description: p.description ?? null,
        cover_image_url: null,
        status: 'published',
        published_at: p.date ?? null,
        created_at: p.date ?? '',
        updated_at: p.date ?? '',
        reading_time_minutes: p.readingTimeMinutes,
        is_demo: p.isDemo,
      } as ApiBlogPost))
    return [...publishedApiPosts, ...staticPublished]
  }, [data])

  const categories = useMemo(
    () => ['All', ...new Set(allPosts.map(post => post.category).filter(Boolean))],
    [allPosts]
  )

  const filtered = useMemo(() => {
    return allPosts.filter(post => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory
      const q = query.toLowerCase()
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some(t => t.toLowerCase().includes(q))
      return matchesCategory && matchesSearch
    })
  }, [allPosts, query, activeCategory])

  const hasContent = allPosts.length > 0
  const sortedPosts = useMemo(
    () => [...filtered].sort((a, b) =>
      String(b.published_at ?? b.created_at ?? '').localeCompare(String(a.published_at ?? a.created_at ?? ''))
    ),
    [filtered]
  )
  const showFeatured = activeCategory === 'All' && query.trim() === '' && sortedPosts.length > 0
  const featuredPost = showFeatured ? sortedPosts[0] : null
  const articlePosts = showFeatured ? sortedPosts.slice(1) : sortedPosts
  const recentPosts = [...allPosts]
    .sort((a, b) =>
      String(b.published_at ?? b.created_at ?? '').localeCompare(String(a.published_at ?? a.created_at ?? ''))
    )
    .slice(0, 5)

  return (
    <>
      <PageMeta
        title="Blog | Prince Monga"
        description="Technical writing by Prince Monga — JavaScript, React, Node.js, backend development, and learning in public."
        slug="blog"
      />

      <main id="main-content" className="section-padding container-wide public-page-shell blog-page-shell">
        <header className="blog-masthead">
          <div>
            <p className="eyebrow mb-3">Notes / Engineering / Growth</p>
            <h1 className="page-title">The Writing Desk</h1>
          </div>
          <p>
            Practical lessons from full-stack development, cybersecurity, and the work of learning in public.
          </p>
        </header>

        <div className="blog-toolbar">
          <div className="blog-search">
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search articles..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              aria-label="Search articles"
              className="blog-search-input"
            />
          </div>

          <div role="group" aria-label="Filter by category" className="blog-filters">
            {categories.slice(0, 8).map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={activeCategory === cat ? 'blog-filter active' : 'blog-filter'}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="flex items-center gap-2 py-4 text-sm text-neutral-400">
            <Loader2 size={14} className="animate-spin" aria-hidden="true" />
            Loading articles…
          </div>
        )}

        {error && allPosts.length > 0 && (
          <p role="status" className="mb-5 text-xs text-amber-700 dark:text-amber-300">
            Live articles could not be refreshed. Showing available published and demo content.
          </p>
        )}

        {error && allPosts.length === 0 && (
          <div role="alert" className="mb-6 border border-red-200 dark:border-red-900 rounded-md p-4 text-sm text-red-700 dark:text-red-300">
            Articles could not be loaded. Please try again later.
          </div>
        )}

        {!loading && !hasContent && (
          <div className="py-12 text-center">
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
              No articles published yet.
            </p>
            <p className="text-xs text-neutral-400 dark:text-neutral-600">
              Check back soon — writing is in progress.
            </p>
          </div>
        )}

        {!loading && hasContent && (
          sortedPosts.length === 0 ? (
            <p className="blog-empty">No articles match your search.</p>
          ) : (
            <div className="blog-editorial-layout">
              <div className="blog-main-column">
                {featuredPost && (
                  <article className="blog-featured-card">
                    <Link
                      to={`/blog/${featuredPost.slug}`}
                      className="blog-featured-cover"
                      aria-label={`Read ${featuredPost.title}`}
                    >
                      {featuredPost.cover_image_url ? (
                        <img
                          src={featuredPost.cover_image_url}
                          alt={featuredPost.cover_image_alt || featuredPost.title}
                          loading="eager"
                        />
                      ) : (
                        <div className="blog-featured-fallback">
                          <span>{(featuredPost.category || 'Writing').slice(0, 1).toUpperCase()}</span>
                        </div>
                      )}
                    </Link>
                    <div className="blog-featured-copy">
                      <div className="blog-meta">
                        <span>{featuredPost.category}</span>
                        {featuredPost.published_at && <time dateTime={featuredPost.published_at}>{formatDate(featuredPost.published_at)}</time>}
                        {featuredPost.reading_time_minutes && <span><Clock3 size={12} /> {featuredPost.reading_time_minutes} min</span>}
                      </div>
                      <h2><Link to={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link></h2>
                      <p>{featuredPost.excerpt}</p>
                      <Link className="blog-read-link" to={`/blog/${featuredPost.slug}`}>
                        Read featured article <ArrowRight size={14} />
                      </Link>
                    </div>
                  </article>
                )}

                <div className="blog-section-heading">
                  <div>
                    <p className="eyebrow">Latest stories</p>
                    <h2>{activeCategory === 'All' ? 'Recent articles' : activeCategory}</h2>
                  </div>
                  <span>{sortedPosts.length} article{sortedPosts.length !== 1 ? 's' : ''}</span>
                </div>

                <div className="blog-article-list">
                  {articlePosts.map((post, index) => (
                    <article className="blog-grid-card" key={post.slug}>
                      <Link to={`/blog/${post.slug}`} className="blog-grid-cover" aria-label={`Read ${post.title}`}>
                        {post.cover_image_url ? (
                          <img
                            src={post.cover_image_url}
                            alt={post.cover_image_alt || post.title}
                            loading="lazy"
                          />
                        ) : (
                          <div className="blog-grid-fallback">
                            <span>{(post.category || 'Writing').slice(0, 1).toUpperCase()}</span>
                            <small>{String(index + (featuredPost ? 2 : 1)).padStart(2, '0')}</small>
                          </div>
                        )}
                      </Link>
                      <div className="blog-grid-copy">
                        <div className="blog-meta">
                          <span>{post.category}</span>
                          {post.published_at && <time dateTime={post.published_at}><CalendarDays size={12} /> {formatDate(post.published_at)}</time>}
                          {post.reading_time_minutes && <span><Clock3 size={12} /> {post.reading_time_minutes} min</span>}
                        </div>
                        <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
                        <p>{post.excerpt}</p>
                        <div className="blog-grid-footer">
                          <div className="blog-tags">
                            {post.tags.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}
                          </div>
                          <Link to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
                            <ArrowRight size={16} />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <aside className="blog-sidebar" aria-label="Blog sidebar">
                <section className="blog-sidebar-card blog-author-card">
                  <p className="eyebrow">About the writer</p>
                  <h2>Prince Monga</h2>
                  <p>Developer and cybersecurity learner documenting practical work, lessons, and ideas.</p>
                  <Link to="/about">More about me <ArrowRight size={13} /></Link>
                </section>

                <section className="blog-sidebar-card">
                  <h2><TrendingUp size={15} /> Recent posts</h2>
                  <ol className="blog-recent-list">
                    {recentPosts.map((post, index) => (
                      <li key={post.slug}>
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <div>
                          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                          {post.published_at && <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>}
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>

                <section className="blog-sidebar-card">
                  <h2><Tags size={15} /> Popular topics</h2>
                  <div className="blog-topic-cloud">
                    {categories.filter(cat => cat !== 'All').slice(0, 10).map(category => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => {
                          setQuery('')
                          setActiveCategory(category)
                        }}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </section>
              </aside>
            </div>
          )
        )}
      </main>
    </>
  )
}
