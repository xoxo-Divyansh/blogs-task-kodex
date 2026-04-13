import { useEffect, useState } from 'react'

const emptyForm = {
  title: '',
  content: '',
}

export function BlogForm({
  initialValues = emptyForm,
  submitLabel = 'Save',
  onSubmit,
  actions = null,
}) {
  const [formData, setFormData] = useState(initialValues)
  const [error, setError] = useState('')

  useEffect(() => {
    setFormData(initialValues)
  }, [initialValues])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Title and content are required.')
      return
    }

    setError('')
    onSubmit({
      title: formData.title,
      content: formData.content,
    })
  }

  return (
    <form className="blog-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Write a clear title"
        />
      </div>

      <div className="field">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          value={formData.content}
          onChange={handleChange}
          placeholder="Add the full article or task details"
          rows="9"
        />
      </div>

      {error ? <p className="form-error">{error}</p> : null}

      <div className="form-actions">
        {actions}
        <button className="button primary" type="submit">
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
