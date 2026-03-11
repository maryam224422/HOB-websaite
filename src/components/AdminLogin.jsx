// Updated AdminLogin.js with modern styling
import React, { useEffect, useState } from "react";
import { databases } from "../appwriteConfig";
import { useNavigate } from "react-router-dom";

const databaseId = "68ebc2dd001e7dd5406d";
const adminCollectionId = "admincollection";

export default function AdminLogin({ onLogin, admin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (admin) {
      navigate("/"); // go to home automatically
    }
  }, [admin, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await databases.listDocuments(databaseId, adminCollectionId);
      const admin = res.documents.find(
        (doc) => doc.username === username && doc.password === password
      );

      if (admin) {
        sessionStorage.setItem("admin", JSON.stringify(admin));
        onLogin(admin);
        navigate("/");
      } else {
        setError("Invalid username or password");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Admin Portal</h1>
          <p>Access your dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-control"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control"
              disabled={loading}
            />
          </div>

          <button type="submit" disabled={loading} className="hedbut">
            {loading ? (
              <>
                <div className="loading-spinner"></div>
                Authenticating...
              </>
            ) : (
              "🔐 Login"
            )}
          </button>
        </form>

        {error && <div className="message error">{error}</div>}
      </div>
    </div>
  );
}
