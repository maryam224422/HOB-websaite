// pages/BlogList.jsx
import React, { useState, useEffect } from "react";
import { getBlogs } from "../service/blogService";
import { Link } from "react-router-dom";
import DOMPurify from "dompurify";

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  console.log(blogs);
  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    try {
      const res = await getBlogs();
      setBlogs(res.documents);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading blogs...</div>;

  return (
    <div className="">
      <div className="hed">
        <h1 className="text-4xl font-bold">Field Note Posts</h1>
        <Link to="/blogs/create" className="hedbut">
          + New Field Note
        </Link>
        <Link to="/tags/blog" className="hedbut">
          + Tag Field Note
        </Link>
      </div>

      <div className="blog-grid">
        {blogs.map((blog) => (
          <Link to={`/blogs/${blog.$id}`} key={blog.$id} className="blog-card">
            <img src={blog.image} alt={blog.title} className="blog-imagee" />
            <div className="blog-contentt">
              <div className="blog-numberr">{blog.number}</div>
              <h2 className="blog-titlee">{blog.title}</h2>
              <p className="blog-descriptionn">{blog.description}</p>

              <div className="blog-tagss">
                {JSON.parse(blog.tags || "[]").map((tag, index) => (
                  <span key={index} className="blog-tagg">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="blog-footer">
                By {blog.author} •{" "}
                {new Date(blog.$createdAt).toLocaleDateString()}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
