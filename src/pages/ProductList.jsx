import React, { useEffect, useState } from "react";
import {
  databases,
  DATABASE_ID,
  PRODUCTSS_COLLECTION,
  Query,
} from "../appwriteConfig";
import { useNavigate } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await databases.listDocuments(
        DATABASE_ID,
        PRODUCTSS_COLLECTION
      );
      setProducts(res.documents);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    try {
      await databases.deleteDocument(DATABASE_ID, PRODUCTSS_COLLECTION, id);
      setProducts(products.filter((p) => p.$id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <p>Loading products...</p>;

  return (
    <div className="pro-container">
      <div className="pro-header">
        <h2>Products ({products.length})</h2>
        <button
          className="pro-add-btn"
          onClick={() => navigate("/tags/product")}
        >
          Tag Product
        </button>
        <button
          className="pro-add-btn"
          onClick={() => navigate("/products/create")}
        >
          Add Product
        </button>
      </div>
      <div className="pro-grid">
        {products.map((p) => (
          <div
            key={p.$id}
            className="pro-card"
            onClick={() => navigate(`/products/${p.$id}`)}
          >
            <div className="pro-content">
              <h3 className="pro-title">{p.title}</h3>
              <p className="pro-badge">{p.badge}</p>
              <p className="pro-description">{p.description}</p>
              <div className="pro-tags">
                {JSON.parse(p.tags || "[]").map((t, idx) => (
                  <span key={idx} className="pro-tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="pro-footer">
                <button
                  onClick={() => navigate(`/products/edit/${p.$id}`)}
                  className="pro-edit-btn"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.$id)}
                  className="pro-delete-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
