import { Link } from 'react-router-dom'
import { CalendarDaysIcon, UserIcon } from './IconMark'

const formatDate = (date) => {
  const value = new Date(date)

  if (Number.isNaN(value.getTime())) {
    return 'Today'
  }

  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(value)
}

export function BlogCard({ blog }) {
  const tags = blog.tags.slice(0, 3)

  return (
    <Link className="blog-card" to={`/edit/${blog.id}`}>
      <header className="card-header">
        <div className="tag-list">
          {tags.map((tag) => (
            <span className="badge" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <h2>{blog.title}</h2>
      </header>

      <div className="card-content">
        <p>{blog.excerpt}</p>
      </div>

      <footer className="card-footer">
        <span>
          <UserIcon className="footer-icon" />
          {blog.authorName}
        </span>
        <span>
          <CalendarDaysIcon className="footer-icon" />
          {formatDate(blog.createdAt)}
        </span>
      </footer>
    </Link>
  )
}
