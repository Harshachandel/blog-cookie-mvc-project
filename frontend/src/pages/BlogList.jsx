import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { blogAPI } from '../api/client'
import { getErrorMessage } from '../utils/authUtils'
import '../styles/BlogList.css'
import { FaTrash, FaEdit, FaPen } from "react-icons/fa"


export default function BlogList() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBlogs()
  }, [])

  const handleDelete = async (id) => {
    try {
      const response = await blogAPI.deleteBlog(id)

      toast.success(response.data.message)   // ✅ backend message use karo

      fetchBlogs()
    } catch (error) {
      // const errorMsg = getErrorMessage(error)
      toast.error(error)
    }
  }


  const fetchBlogs = async () => {
    setLoading(true)
    try {
      const response = await blogAPI.getAllBlogs()
      const blogsData = response.data.data || []   // ✅ get array from data
      setBlogs(blogsData)
    } catch (error) {
      const errorMsg = getErrorMessage(error)
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading blogs...</div>
  }

  if (blogs.length === 0) {
    return (
      <div className="empty-state">
        <h2>No blogs yet</h2>
        <p>Be the first to share your story</p>
        <Link to="/create-blog" className="cta-button">Start Writing</Link>
      </div>
    )
  }

  return (
    <div className="blog-list-container">
      <div className="blog-list-header">
        <h1>Latest Stories</h1>
        <p>Discover amazing articles from our community</p>
      </div>

      <div className="blogs-grid">
        {blogs.map((blog) => (
          <article key={blog._id || blog.id} className="blog-card">
            {blog.blog_image && (
              <div className="blog-image-container">
                <img
                  src={blog.blog_image}
                  alt={blog.title}
                  className="blog-image"
                />
              </div>
            )}

            {/* <Link to={`/blog/${blog._id || blog.id}`} className="blog-link"> */}
            <div className="blog-link">
              {blog.category && (
                <span className="blog-category">{blog.category}</span>
              )}
              <h2 className="blog-title">{blog.title}</h2>
              <p className="blog-excerpt">
                {blog.content?.substring(0, 150)}...
              </p>

              <div className="blog-meta">
                <span className="author">
                  <strong>{blog.author?.name || 'Anonymous'}</strong>
                </span>
                {/* Delete  */}
                <button className="btn btn-danger" onClick={() => handleDelete(blog._id)}><FaTrash size={22} /></button>

                {/* Update  */}
                <Link to={`/edit-blog/${blog._id}`}>
                  <button className="btn btn-danger">
                    <FaPen size={22} />
                  </button>
                </Link>

                <span className="date">
                  {new Date(blog.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>


            {/* </Link> */}
          </article>
        ))}
      </div>
    </div>
  )
}
