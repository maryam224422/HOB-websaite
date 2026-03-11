// src/pages/BlogDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getBlog, deleteBlog } from "../service/blogService";
import DOMPurify from "dompurify";
import { useNavigate } from "react-router-dom";

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );
    if (!confirmDelete) return;

    try {
      await deleteBlogWithImage(blog.$id, blog.imageId);
      alert("Blog deleted successfully!");
      navigate("/blogs");
    } catch (error) {
      console.error(error);
      alert("Failed to delete blog.");
    }
  };

  useEffect(() => {
    loadBlog();
  }, [id]);

  const loadBlog = async () => {
    try {
      const doc = await getBlog(id);
      setBlog(doc);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div
        style={{
          textAlign: "center",
          padding: "100px",
          color: "#00d4ff",
          fontSize: "1.5rem",
        }}
      >
        Loading...
      </div>
    );
  if (!blog)
    return (
      <div style={{ textAlign: "center", padding: "100px", color: "#ff6b6b" }}>
        Blog not found
      </div>
    );

  const cleanHTML = DOMPurify.sanitize(blog.text || "");
  const tagsArray = blog.tags ? JSON.parse(blog.tags) : [];

  return (
    <div className="blog-detail-container">
      <div className="detheder">
        <Link to="/blogs" className="back-link">
          Back to blogs
        </Link>
        <div className="lts">
          <Link to={`/blogs/edit/${blog.$id}`} className="hedbut">
            Edit Post
          </Link>
          <button onClick={handleDelete} className="delete-button">
            Delete Post
          </button>
        </div>
      </div>

      <h1 className="blog-title">{blog.title}</h1>
      <p className="blog-description">{blog.description}</p>
      <div className="blog-meta">
        <span>By {blog.author}</span>
        <span>•</span>
        <span>{blog.number}</span>
        <span>•</span>
        <span>{new Date(blog.$createdAt).toLocaleDateString()}</span>
      </div>
      <div className="blog-tags">
        {tagsArray.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <img src={blog.image} alt={blog.title} className="blog-image" />

      <div
        className="blog-content"
        dangerouslySetInnerHTML={{ __html: cleanHTML }}
      />
    </div>
  );
}
