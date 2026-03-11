// Updated ProductsList.js - Now shows all products for a user
import React, { useEffect, useState } from "react";
import {
  databases,
  DATABASE_ID,
  PRODUCTS_COLLECTION,
  Query,
} from "../appwriteConfig";

export default function ProductsList({ user, onSelectProduct }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      setProducts([]);
      return;
    }

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await databases.listDocuments(
          DATABASE_ID,
          PRODUCTS_COLLECTION,
          [Query.equal("userId", user.$id)]
        );
        setProducts(res.documents);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [user]);

  if (!user) return <p>Select a user to view their products</p>;

  return (
    <div className="products-list">
      <div className="section-header">
        <h2>
          {user.name}'s Products ({products.length})
        </h2>
        {loading && <div className="loading-spinner small"></div>}
      </div>

      {loading && products.length === 0 ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="no-data-card">
          <h3>No Products Found</h3>
          <p>This user doesn't have any products yet.</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <div
              key={product.$id}
              className="product-card list-item"
              onClick={() => onSelectProduct(product)}
            >
              <div className="product-header">
                <h3>{product.title}</h3>
                <span className="product-badge">Product</span>
              </div>
              <div className="product-meta">
                <p>Created: {new Date(product.$createdAt).toLocaleString()}</p>
                <p>Updated: {new Date(product.$updatedAt).toLocaleString()}</p>
              </div>
              <div className="product-actions">
                <span className="click-hint">Click to view details →</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
