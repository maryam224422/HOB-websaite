// Updated ProductDetails.js - Enhanced for better product display
import React, { useEffect, useState } from "react";
import {
  databases,
  DATABASE_ID,
  MODULES_COLLECTION,
  ANALYTICS_COLLECTION,
  Query,
} from "../appwriteConfig";
import AnalyticsEditor from "../components/AnalyticsEditor";
import ModuleEditor from "../components/ModuleEditor";

export default function ProductDetails({ product }) {
  const [modules, setModules] = useState([]);
  const [analytics, setAnalytics] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!product) {
      setModules([]);
      setAnalytics([]);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        const [modulesRes, analyticsRes] = await Promise.all([
          databases.listDocuments(DATABASE_ID, MODULES_COLLECTION, [
            Query.equal("productId", product.$id),
          ]),
          databases.listDocuments(DATABASE_ID, ANALYTICS_COLLECTION, [
            Query.equal("productId", product.$id),
          ]),
        ]);
        setModules(modulesRes.documents);
        setAnalytics(analyticsRes.documents);
      } catch (error) {
        console.error("Error fetching product details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [product]);

  if (!product) return <p>Select a product to view details</p>;

  return (
    <div className="product-details-content">
      <div className="product-header-card">
        <h3>Product Details</h3>
        <div className="info-grid">
          <div className="info-item">
            <label>Product Name:</label>
            <span>{product.title}</span>
          </div>
          <div className="info-item">
            <label>Product ID:</label>
            <span className="code">{product.$id}</span>
          </div>
          <div className="info-item">
            <label>Created:</label>
            <span>{new Date(product.$createdAt).toLocaleString()}</span>
          </div>
          <div className="info-item">
            <label>Updated:</label>
            <span>{new Date(product.$updatedAt).toLocaleString()}</span>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading product data...</p>
        </div>
      ) : (
        <>
          <div className="analytics-section">
            <div className="section-header">
              <h3>Analytics ({analytics.length})</h3>
            </div>
            {analytics.length === 0 ? (
              <p className="no-data">
                No analytics data available for this product
              </p>
            ) : (
              <div className="analytics-grid">
                {analytics.map((a) => (
                  <AnalyticsEditor key={a.$id} item={a} />
                ))}
              </div>
            )}
          </div>

          <div className="modules-section">
            <div className="section-header">
              <h3>Modules ({modules.length})</h3>
            </div>
            {modules.length === 0 ? (
              <p className="no-data">No modules available for this product</p>
            ) : (
              <div className="modules-grid">
                {modules.map((m) => (
                  <ModuleEditor key={m.$id} item={m} />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
