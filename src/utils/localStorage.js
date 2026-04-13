import { sampleBlogs } from './sampleBlogs'

const STORAGE_KEY = 'blog_posts'

const createExcerpt = (content) => {
  const plainText = content.replace(/[#`*_>-]/g, '').replace(/\s+/g, ' ').trim()

  if (plainText.length <= 120) {
    return plainText
  }

  return `${plainText.slice(0, 120).trim()}...`
}

const isValidBlog = (blog) =>
  blog &&
  typeof blog.id === 'string' &&
  typeof blog.title === 'string' &&
  typeof blog.content === 'string'

const normalizeBlogs = (blogs) =>
  blogs.filter(isValidBlog).map((blog) => ({
    id: blog.id,
    title: blog.title,
    content: blog.content,
    excerpt: blog.excerpt || createExcerpt(blog.content),
    authorId: blog.authorId || 'local-author',
    authorName: blog.authorName || 'Local Writer',
    createdAt: blog.createdAt || new Date().toISOString(),
    updatedAt: blog.updatedAt || blog.createdAt || new Date().toISOString(),
    published: blog.published ?? true,
    tags: Array.isArray(blog.tags) ? blog.tags : ['Draft', 'Inkwell'],
  }))

export const loadBlogs = () => {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const savedData = window.localStorage.getItem(STORAGE_KEY)

    if (!savedData) {
      return sampleBlogs
    }

    const parsedData = JSON.parse(savedData)

    if (Array.isArray(parsedData)) {
      return normalizeBlogs(parsedData)
    }

    if (Array.isArray(parsedData?.blogs)) {
      return normalizeBlogs(parsedData.blogs)
    }

    return sampleBlogs
  } catch {
    return sampleBlogs
  }
}

export const saveBlogs = (blogs) => {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs))
  } catch {
    // LocalStorage can fail in private windows or when storage is full.
  }
}
