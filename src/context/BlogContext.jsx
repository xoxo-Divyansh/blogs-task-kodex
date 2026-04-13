/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { loadBlogs, saveBlogs } from '../utils/localStorage'

const BlogContext = createContext(null)

const createBlogId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

const createExcerpt = (content) => {
  const plainText = content.replace(/[#`*_>-]/g, '').replace(/\s+/g, ' ').trim()

  if (plainText.length <= 120) {
    return plainText
  }

  return `${plainText.slice(0, 120).trim()}...`
}

export function BlogProvider({ children }) {
  const [blogs, setBlogs] = useState(loadBlogs)

  useEffect(() => {
    saveBlogs(blogs)
  }, [blogs])

  const addBlog = useCallback((blogData) => {
    const now = new Date().toISOString()
    const blog = {
      id: createBlogId(),
      title: blogData.title.trim(),
      content: blogData.content.trim(),
      excerpt: createExcerpt(blogData.content),
      authorId: 'local-author',
      authorName: 'Local Writer',
      createdAt: now,
      updatedAt: now,
      published: true,
      tags: ['Draft', 'Inkwell'],
    }

    setBlogs((currentBlogs) => [blog, ...currentBlogs])
    return blog.id
  }, [])

  const updateBlog = useCallback((id, blogData) => {
    setBlogs((currentBlogs) =>
      currentBlogs.map((blog) =>
        blog.id === id
          ? {
              ...blog,
              title: blogData.title.trim(),
              content: blogData.content.trim(),
              excerpt: createExcerpt(blogData.content),
              updatedAt: new Date().toISOString(),
            }
          : blog,
      ),
    )
  }, [])

  const deleteBlog = useCallback((id) => {
    setBlogs((currentBlogs) => currentBlogs.filter((blog) => blog.id !== id))
  }, [])

  const getBlogById = useCallback(
    (id) => blogs.find((blog) => blog.id === id),
    [blogs],
  )

  const value = useMemo(
    () => ({
      blogs,
      addBlog,
      updateBlog,
      deleteBlog,
      getBlogById,
    }),
    [blogs, addBlog, updateBlog, deleteBlog, getBlogById],
  )

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>
}

export const useBlogs = () => {
  const context = useContext(BlogContext)

  if (!context) {
    throw new Error('useBlogs must be used inside BlogProvider')
  }

  return context
}
