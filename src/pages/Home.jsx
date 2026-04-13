import { BlogList } from '../components/BlogList'
import { useBlogs } from '../context/BlogContext'

export function Home() {
  const { blogs } = useBlogs()
  const articleLabel = blogs.length === 1 ? 'article' : 'articles'

  return (
    <>
      <section className="hero-section">
        <h1>
          Welcome to <span>Inkwell</span>
        </h1>
        <p>
          Discover thoughtful articles on technology, programming, and software
          engineering from passionate writers.
        </p>
      </section>

      <section className="articles-section">
        <div className="section-heading">
          <h2>Latest Articles</h2>
          <span className="article-meta">
            {blogs.length} {articleLabel}
          </span>
        </div>

        <BlogList blogs={blogs} />
      </section>
    </>
  )
}
