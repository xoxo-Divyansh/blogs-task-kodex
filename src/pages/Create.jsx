import { Link, useNavigate } from 'react-router-dom'
import { BlogForm } from '../components/BlogForm'
import { useBlogs } from '../context/BlogContext'

export function Create() {
  const navigate = useNavigate()
  const { addBlog } = useBlogs()

  const handleCreate = (blogData) => {
    addBlog(blogData)
    navigate('/')
  }

  return (
    <section className="editor-page">
      <div className="editor-header">
        <p className="eyebrow">New Article</p>
        <h1>Create an article</h1>
        <p className="page-copy">
          Add a title and content. The article is saved in this browser.
        </p>
      </div>
      <BlogForm
        submitLabel="Add post"
        onSubmit={handleCreate}
        actions={
          <Link className="button ghost" to="/">
            Cancel
          </Link>
        }
      />
    </section>
  )
}
