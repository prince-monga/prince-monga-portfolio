import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { publicApi, type ApiBlogPost } from '../lib/publicApi'
import { usePublicFetch } from '../hooks/usePublicFetch'
import ContentImage from './ContentImage'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function LatestWriting() {
  const { data } = usePublicFetch(() => publicApi.blog.list({ limit: 4 }))

  const posts: ApiBlogPost[] = data?.data ?? []

  return (
    <section
      aria-labelledby="writing-heading"
      className="home-section section-padding container-wide"
    >
      <div className="home-section-heading">
        <div>
          <p className="eyebrow mb-2">Notes & insights</p>
          <h2
            id="writing-heading"
            className="text-xl font-bold text-neutral-900 dark:text-neutral-100"
          >
            Writing
          </h2>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Technical articles, learning notes, and personal reflections.
          </p>
        </div>
        {posts.length > 0 && (
          <Link
            to="/blog"
            className="home-section-link"
          >
            All posts <ArrowRight size={14} />
          </Link>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="py-6">
          <p className="text-sm text-neutral-400 dark:text-neutral-600">
            No articles published yet. Writing is in progress.
          </p>
          <Link
            to="/blog"
            className="mt-3 inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Visit the blog <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        <>
          <div className="home-writing-layout">
            {posts[0] && (
              <article className="home-writing-feature interactive-card">
                <Link to={`/blog/${posts[0].slug}`} className="home-writing-feature-cover" aria-label={`Read ${posts[0].title}`}>
                  {posts[0].cover_image_url ? (
                    <ContentImage
                      src={posts[0].cover_image_url}
                      alt={posts[0].cover_image_alt || posts[0].title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="home-writing-fallback">
                      <span>{(posts[0].category || 'Writing').slice(0, 1).toUpperCase()}</span>
                    </div>
                  )}
                </Link>
                <div className="home-writing-feature-copy">
                  <div className="home-writing-meta">
                    <span>{posts[0].category}</span>
                    {posts[0].published_at && <time dateTime={posts[0].published_at}>{formatDate(posts[0].published_at)}</time>}
                  </div>
                  <h3>
                    <Link to={`/blog/${posts[0].slug}`}>{posts[0].title}</Link>
                  </h3>
                  <p>{posts[0].excerpt}</p>
                  <Link to={`/blog/${posts[0].slug}`} className="home-writing-read">
                    Read article <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            )}

            <div className="home-writing-list">
              {posts.slice(1, 4).map((post, index) => (
                <article key={post.id} className="home-writing-list-card">
                  <span className="home-writing-number">{String(index + 2).padStart(2, '0')}</span>
                  <div>
                    <div className="home-writing-meta">
                      <span>{post.category}</span>
                      {post.published_at && <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>}
                    </div>
                    <h3>
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                  </div>
                  <Link to={`/blog/${post.slug}`} className="home-writing-arrow" aria-label={`Read ${post.title}`}>
                    <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-6 sm:hidden">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              All posts <ArrowRight size={14} />
            </Link>
          </div>
        </>
      )}
    </section>
  )
}
