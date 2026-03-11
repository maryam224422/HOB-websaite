import React, { useState } from "react";
import { databases, DATABASE_ID, ADMINS_COLLECTION } from "../appwriteConfig";

export default function AdminDashboard({ admin, onUpdate }) {
  const [username, setUsername] = useState(admin.username);
  const [password, setPassword] = useState(admin.password);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpdate = async () => {
    if (!username || !password) {
      setMessage("Both fields are required.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await databases.updateDocument(
        DATABASE_ID,
        ADMINS_COLLECTION,
        admin.$id,
        { username, password }
      );

      setMessage("✅ Admin info updated successfully.");
      onUpdate({ ...admin, username, password });
    } catch (error) {
      console.error("Update failed:", error);
      setMessage("❌ Failed to update admin info.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Settings</h2>
      <div style={{ marginBottom: 10 }}>
        <label>Username</label>
        <input
          type="text"
          value={username}
          disabled={loading}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            display: "block",
            width: "100%",
            padding: 10,
            marginTop: 5,
            borderRadius: 0,
          }}
        />
      </div>
      <div style={{ marginBottom: 10 }}>
        <label>Password</label>
        <input
          type="password"
          value={password}
          disabled={loading}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            display: "block",
            width: "100%",
            padding: 10,
            marginTop: 5,
            borderRadius: 0,
          }}
        />
      </div>

      <button
        onClick={handleUpdate}
        disabled={loading}
        style={{ padding: "8px 12px" }}
      >
        {loading ? "Updating..." : "Update Info"}
      </button>

      {message && (
        <p
          style={{
            marginTop: 10,
            color: message.includes("✅") ? "green" : "red",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}
