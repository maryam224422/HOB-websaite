// Updated MainApp.js - Enhanced navigation
import React, { useState } from "react";
import UsersList from "./pages/UsersList";
import ProductsList from "./pages/ProductsList";
import ProductDetails from "./pages/ProductDetails";
import UserDetails from "./pages/UserDetails";
import AdminDashboard from "./components/AdminDashboard";
import { useNavigate, useNavigation } from "react-router-dom";

export default function MainApp({ admin, onLogout }) {
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activePanel, setActivePanel] = useState("users");
  const [showAdminSettings, setShowAdminSettings] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  const handleUserSelect = (user) => {
    setSelectedUser(user);
    setSelectedProduct(null);
    setActivePanel("userDetails");
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setActivePanel("productDetails");
  };

  const closeOverlay = () => {
    setActivePanel(selectedUser ? "products" : "users");
    setSelectedProduct(null);
  };

  const handleBackToUsers = () => {
    setSelectedUser(null);
    setSelectedProduct(null);
    setActivePanel("users");
  };

  const handleBackToProducts = () => {
    setSelectedProduct(null);
    setActivePanel("products");
  };

  return (
    <div className="admin-app">
      {/* Header */}

      <header className="header_container">
        <div className="header-left">
          <h1>Admin Dashboard</h1>
          <span className="admin-badge">Welcome, {admin.username}</span>
          {selectedUser && (
            <span className="context-badge">Viewing: {selectedUser.name}</span>
          )}
          {selectedProduct && (
            <span className="context-badge">
              Product: {selectedProduct.title}
            </span>
          )}
        </div>

        {/* ===== MOBILE MENU BUTTON ===== */}
        <button
          className="header_menu_btn"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          ☰
        </button>

        {/* ===== ACTION BUTTONS ===== */}
        <div className={`header_actions ${menuOpen ? "open" : ""}`}>
          <button className="header_btn" onClick={() => navigate("/products")}>
            🛒 Products
          </button>
          <button
            className="header_btn"
            onClick={() => navigate("/billboards")}
          >
            🪧 Billboards
          </button>
          <button className="header_btn" onClick={() => navigate("/blogs")}>
            📝 Field Note
          </button>
          <button
            className="header_btn"
            onClick={() => setShowAdminSettings(true)}
          >
            ⚙️ Settings
          </button>
          <button className="header_logout" onClick={onLogout}>
            🚪 Logout
          </button>
        </div>
      </header>

      {/* Main Navigation */}
      <nav className="admin-nav">
        <button
          className={`nav-btn ${activePanel === "users" ? "active" : ""}`}
          onClick={handleBackToUsers}
        >
          👥 All Users
        </button>
        {selectedUser && (
          <button
            className={`nav-btn ${activePanel === "products" ? "active" : ""}`}
            onClick={handleBackToProducts}
          >
            📦 User's Products
          </button>
        )}
        {selectedProduct && (
          <button
            className={`nav-btn ${
              activePanel === "productDetails" ? "active" : ""
            }`}
            onClick={() => setActivePanel("productDetails")}
          >
            🔍 Product Details
          </button>
        )}
      </nav>

      {/* Main Content */}
      <main className="admin-main">
        {activePanel === "users" && (
          <div className="content-panel">
            <UsersList onSelectUser={handleUserSelect} />
          </div>
        )}

        {activePanel === "products" && selectedUser && (
          <div className="content-panel">
            <ProductsList
              user={selectedUser}
              onSelectProduct={handleProductSelect}
            />
          </div>
        )}
      </main>

      {/* Overlay Panels */}
      {activePanel === "userDetails" && selectedUser && (
        <div className="overlay-panel active">
          <div className="overlay-content">
            <div className="overlay-header">
              <h2>User Details - {selectedUser.name}</h2>
              <button className="close-btn" onClick={closeOverlay}>
                ✕
              </button>
            </div>
            <UserDetails user={selectedUser} />
          </div>
        </div>
      )}

      {activePanel === "productDetails" && selectedProduct && (
        <div className="overlay-panel active">
          <div className="overlay-content">
            <div className="overlay-header">
              <h2>Product Details - {selectedProduct.title}</h2>
              <button className="close-btn" onClick={closeOverlay}>
                ✕
              </button>
            </div>
            <ProductDetails product={selectedProduct} />
          </div>
        </div>
      )}

      {/* Admin Settings Overlay */}
      {showAdminSettings && (
        <div className="overlay-panel active">
          <div className="overlay-content settings-panel">
            <div className="overlay-header">
              <h2>Admin Settings</h2>
              <button
                className="close-btn"
                onClick={() => setShowAdminSettings(false)}
              >
                ✕
              </button>
            </div>
            <AdminDashboard
              admin={admin}
              onUpdate={(updatedAdmin) => {
                // Handle admin update if needed
                setShowAdminSettings(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
