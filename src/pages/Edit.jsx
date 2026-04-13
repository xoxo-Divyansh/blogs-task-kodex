import { Link, useNavigate, useParams } from 'react-router-dom'
import { BlogForm } from '../components/BlogForm'
import { useBlogs } from '../context/BlogContext'

export function Edit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { deleteBlog, getBlogById, updateBlog } = useBlogs()
  const blog = getBlogById(id)

  const handleUpdate = (blogData) => {
    updateBlog(id, blogData)
    navigate('/')
  }

  const handleDelete = () => {
    const shouldDelete = window.confirm(`Delete "${blog.title}"?`)

    if (shouldDelete) {
      deleteBlog(id)
      navigate('/')
    }
  }

  if (!blog) {
    return (
      <section className="editor-page">
        <p className="eyebrow">Missing Article</p>
        <h1>That article is not available.</h1>
        <p className="page-copy">
          It may have been deleted or the link may be old.
        </p>
        <Link className="button primary compact" to="/">
          Back home
        </Link>
      </section>
    )
  }

  return (
    <section className="editor-page">
      <div className="editor-header">
        <Link className="editor-back" to="/">
          Back to articles
        </Link>
        <p className="eyebrow">Edit Article</p>
        <h1>Update your article</h1>
        <p className="page-copy">
          Make changes and keep the latest version in this browser.
        </p>
      </div>
      <BlogForm
        initialValues={{
          title: blog.title,
          content: blog.content,
        }}
        submitLabel="Update post"
        onSubmit={handleUpdate}
        actions={
          <button
            className="button danger"
            type="button"
            onClick={handleDelete}
          >
            Delete article
          </button>
        }
      />
    </section>
  )
}
