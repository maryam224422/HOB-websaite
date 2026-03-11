// Updated UserDetails.js - Handles multiple products
import React, { useEffect, useState } from "react";
import {
  databases,
  DATABASE_ID,
  MODULES_COLLECTION,
  ANALYTICS_COLLECTION,
  PRODUCTS_COLLECTION,
  Query,
} from "../appwriteConfig";
import AnalyticsEditor from "../components/AnalyticsEditor";
import ModuleEditor from "../components/ModuleEditor";

export default function UserDetails({ user }) {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modules, setModules] = useState([]);
  const [analytics, setAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const productsRes = await databases.listDocuments(
          DATABASE_ID,
          PRODUCTS_COLLECTION,
          [Query.equal("userId", user.$id)]
        );
        setProducts(productsRes.documents);

        // Auto-select first product if available
        if (productsRes.documents.length > 0) {
          setSelectedProduct(productsRes.documents[0]);
        } else {
          setSelectedProduct(null);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleActivationToggle = async (value) => {
    try {
      const updated = await databases.updateDocument(
        DATABASE_ID,
        PRODUCTS_COLLECTION,
        selectedProduct.$id,
        { Activated: value }
      );

      // Update UI
      setSelectedProduct(updated);

      // Replace product in products list
      setProducts((prev) =>
        prev.map((p) => (p.$id === updated.$id ? updated : p))
      );
    } catch (error) {
      console.error("Failed to update activation:", error);
    }
  };

  useEffect(() => {
    if (!selectedProduct) {
      setModules([]);
      setAnalytics([]);
      return;
    }

    const fetchProductData = async () => {
      try {
        const pid = selectedProduct.$id;
        const [modulesRes, analyticsRes] = await Promise.all([
          databases.listDocuments(DATABASE_ID, MODULES_COLLECTION, [
            Query.equal("productId", pid),
          ]),
          databases.listDocuments(DATABASE_ID, ANALYTICS_COLLECTION, [
            Query.equal("productId", pid),
          ]),
        ]);
        setModules(modulesRes.documents);
        setAnalytics(analyticsRes.documents);
      } catch (error) {
        console.error("Error fetching product data:", error);
      }
    };

    fetchProductData();
  }, [selectedProduct]);

  if (!user) return <p>Select a user</p>;

  return (
    <div className="user-details-content">
      <div className="user-info-card">
        <h3>User Information</h3>
        <div className="info-grid">
          <div className="info-item">
            <label>Name:</label>
            <span>{user.name}</span>
          </div>
          <div className="info-item">
            <label>Email:</label>
            <span>{user.email}</span>
          </div>
          <div className="info-item">
            <label>CAC No:</label>
            <span className="code">{user.cass}</span>
          </div>
          <div className="info-item">
            <label>Created:</label>
            <span>{new Date(user.$createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <div className="products-section">
        <h3>Products ({products.length})</h3>
        {products.length === 0 ? (
          <p className="no-data">No products found for this user</p>
        ) : (
          <div className="products-selector">
            <label>Select Product:</label>
            <select
              value={selectedProduct?.$id || ""}
              onChange={(e) => {
                const product = products.find((p) => p.$id === e.target.value);
                setSelectedProduct(product);
              }}
              className="form-control"
            >
              {products.map((product) => (
                <option key={product.$id} value={product.$id}>
                  {product.title} -{" "}
                  {new Date(product.$createdAt).toLocaleDateString()}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {selectedProduct && (
        <>
          <div className="selected-product-info">
            <h4>Selected Product: {selectedProduct.title}</h4>
            <div className="info-grid">
              <div className="info-item">
                <label>Product ID:</label>
                <span className="code">{selectedProduct.$id}</span>
              </div>
              <div className="info-item">
                <label>Created:</label>
                <span>
                  {new Date(selectedProduct.$createdAt).toLocaleString()}
                </span>
              </div>
              <div className="info-item">
                <label>Updated:</label>
                <span>
                  {new Date(selectedProduct.$updatedAt).toLocaleString()}
                </span>
              </div>
              <div className="info-item">
                <label>Activated:</label>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={selectedProduct?.Activated}
                    onChange={(e) => handleActivationToggle(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>

                <span className="status-text">
                  {selectedProduct?.Activated ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
          </div>

          <div className="analytics-section">
            <h3>Analytics</h3>
            {analytics.length === 0 ? (
              <p className="no-data">
                No analytics data available for this product
              </p>
            ) : (
              analytics.map((a) => <AnalyticsEditor key={a.$id} item={a} />)
            )}
          </div>

          <div className="modules-section">
            <h3>Modules</h3>
            {modules.length === 0 ? (
              <p className="no-data">No modules available for this product</p>
            ) : (
              modules.map((m) => <ModuleEditor key={m.$id} item={m} />)
            )}
          </div>
        </>
      )}

      {loading && (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading user data...</p>
        </div>
      )}
    </div>
  );
}
