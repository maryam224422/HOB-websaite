import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  databases,
  DATABASE_ID,
  PRODUCTSS_COLLECTION,
} from "../appwriteConfig";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await databases.getDocument(
          DATABASE_ID,
          PRODUCTSS_COLLECTION,
          id
        );
        setProduct({
          ...res,
          whatYouGet: JSON.parse(res.whatYouGet || "[]"),
          buttons: JSON.parse(res.buttons || "[]"),
          tags: JSON.parse(res.tags || "[]"),
          modules: JSON.parse(res.modules || "[]"),
          analytics: JSON.parse(res.analytics || "[]"),
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (!product) return <p>Product not found</p>;

  return (
    <div className="pro-detail-container">
      <button className="pro-back-btn" onClick={() => navigate("/products")}>
        &larr; Back to Products
      </button>

      <div className="pro-detail-card">
        <h1 className="pro-title">{product.title}</h1>
        <p className="pro-badge">{product.badge}</p>
        <p className="pro-description">{product.description}</p>
        <p>
          <strong>Details:</strong> {product.details}
        </p>
        <p>
          <strong>Who:</strong> {product.who}
        </p>
        <p>
          <strong>Results:</strong> {product.results}
        </p>
        <p>
          <strong>Investment:</strong> {product.investment}
        </p>
        <p>
          <strong>Testimonial:</strong> {product.testimonial}
        </p>
        <p>
          <strong>Price:</strong> ₦{product.price}
        </p>
        <p>
          <strong>Activated:</strong> {product.Activated ? "Yes" : "No"}
        </p>

        <div className="pro-tags">
          {product.tags.map((tag, idx) => (
            <span key={idx} className="pro-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="pro-array-section">
          <h3>What You Get:</h3>
          <ul>
            {product.whatYouGet.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="pro-array-section">
          <h3>Buttons:</h3>
          <ul>
            {product.buttons.map((btn, idx) => (
              <li key={idx}>{btn}</li>
            ))}
          </ul>
        </div>

        <div className="pro-array-section">
          <h3>Modules:</h3>
          <ul>
            {product.modules.map((mod, idx) => (
              <li key={idx}>
                <strong>{mod.title}</strong>: {mod.subtitle}
              </li>
            ))}
          </ul>
        </div>

        <div className="pro-array-section">
          <h3>Analytics:</h3>
          <ul>
            {product.analytics.map((a, idx) => (
              <li key={idx}>
                <strong>{a.title}</strong>: {a.value} ({a.type})
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
