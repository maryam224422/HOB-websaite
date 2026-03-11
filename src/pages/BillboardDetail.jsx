import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getBillboard, deleteBillboard } from "../service/billboardService";
import { useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";

export default function BillboardDetail() {
  const { id } = useParams();
  const [billboard, setBillboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this billboard?"
    );
    if (!confirmDelete) return;

    try {
      await deleteBillboard(billboard.$id);
      alert("Billboard deleted successfully!");
      navigate("/billboards");
    } catch (error) {
      console.error(error);
      alert("Failed to delete billboard.");
    }
  };

  useEffect(() => {
    loadBillboard();
  }, [id]);

  const loadBillboard = async () => {
    try {
      const doc = await getBillboard(id);
      setBillboard(doc);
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

  if (!billboard)
    return (
      <div style={{ textAlign: "center", padding: "100px", color: "#ff6b6b" }}>
        Billboard not found
      </div>
    );

  const cleanHTML = DOMPurify.sanitize(billboard.text || "");

  return (
    <div className="blog-detail-container">
      <div className="detheder">
        <Link to="/billboards" className="back-link">
          Back to billboards
        </Link>
        <div className="lts">
          <Link to={`/billboards/edit/${billboard.$id}`} className="hedbut">
            Edit
          </Link>
          <button onClick={handleDelete} className="delete-button">
            Delete
          </button>
        </div>
      </div>

      <h1 className="blog-title">{billboard.title}</h1>
      {billboard.subtitle && (
        <p className="blog-description">{billboard.subtitle}</p>
      )}

      {billboard.author && (
        <p className="billbord-author">By {billboard.author}</p>
      )}
      {billboard.image && (
        <img
          src={billboard.image}
          alt={billboard.title}
          className="blog-image"
        />
      )}

      <div
        className="blog-content"
        dangerouslySetInnerHTML={{ __html: cleanHTML }}
      />
    </div>
  );
}
