// App.js
import React, { useEffect, useState } from "react";
import AdminLogin from "./components/AdminLogin";
import MainApp from "./MainApp";
import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import "./App.css";
import BlogList from "./pages/BlogList";
import BlogEditor from "./components/BlogEditor";
import BlogDetail from "./pages/BlogDetail";
import BillboardList from "./pages/BillboardList";
import BillboardEditor from "./pages/BillboardEditor";
import BillboardDetail from "./pages/BillboardDetail";
import TagManager from "./pages/TagManager";
import ProductList from "./pages/ProductList";
import ProductEditor from "./pages/ProductEditor";
import ProductDetail from "./pages/ProductDetail";

export default function App() {
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const saved = sessionStorage.getItem("admin");
    console.log(saved);
    if (saved) {
      setAdmin(JSON.parse(saved));
    }
  }, []);

  console.log(admin);

  // if (!admin) {
  //   return <AdminLogin onLogin={(a) => setAdmin(a)} />;
  // }

  // return <MainApp admin={admin} onLogout={() => setAdmin(null)} />;
  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={<AdminLogin onLogin={(a) => setAdmin(a)} admin={admin} />}
        />

        {admin && (
          <>
            <Route
              path="/"
              element={
                <MainApp
                  admin={admin}
                  onLogout={() => {
                    sessionStorage.removeItem("admin");
                    setAdmin(null);
                  }}
                />
              }
            />
            <Route path="/blogs" element={<BlogList />} />
            <Route path="/blogs/create" element={<BlogEditor />} />
            <Route path="/blogs/edit/:id" element={<BlogEditor />} />
            <Route path="/blogs/:id" element={<BlogDetail />} />
            <Route path="/billboards" element={<BillboardList />} />
            <Route path="/billboards/create" element={<BillboardEditor />} />
            <Route path="/billboards/edit/:id" element={<BillboardEditor />} />
            <Route path="/billboards/:id" element={<BillboardDetail />} />
            <Route
              path="/tags/billboard"
              element={<TagManager type="billboard" />}
            />
            <Route
              path="/tags/product"
              element={<TagManager type="product" />}
            />
            <Route path="/tags/blog" element={<TagManager type="blog" />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/create" element={<ProductEditor />} />
            <Route path="/products/edit/:id" element={<ProductEditor />} />
            <Route path="/products/:id" element={<ProductDetail />} />
          </>
        )}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
