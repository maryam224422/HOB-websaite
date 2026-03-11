import React, { useEffect, useState } from "react";
import { databases, DATABASE_ID, USERS_COLLECTION } from "../appwriteConfig";

export default function UsersList({ onSelectUser }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const res = await databases.listDocuments(
          DATABASE_ID,
          USERS_COLLECTION
        );

        const sorted = res.documents.sort(
          (a, b) => new Date(b.$createdAt) - new Date(a.$createdAt)
        );

        setUsers(sorted);
      } catch (err) {
        console.error("Failed to load users", err);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <div className="spinner"></div>
        <p>Loading users...</p>

        <style>{`
          .spinner {
            width: 40px;
            height: 40px;
            border: 4px solid #ddd;
            border-top-color: #3c350aff;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
            margin: 0 auto 10px auto;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ marginBottom: "1rem" }}>Users</h2>

      {users.map((u) => (
        <div key={u.$id} onClick={() => onSelectUser(u)} className="mkml">
          <div>
            <strong>{u.name}</strong>
          </div>
          <div>{u.email}</div>
          <div style={{ color: "#444" }}>Cass: {u.cass}</div>
        </div>
      ))}
    </div>
  );
}
