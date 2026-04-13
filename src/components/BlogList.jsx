import { BlogCard } from './BlogCard'
import { EmptyState } from './EmptyState'

export function BlogList({ blogs }) {
  if (blogs.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="blog-list" aria-label="Latest articles">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  )
}
