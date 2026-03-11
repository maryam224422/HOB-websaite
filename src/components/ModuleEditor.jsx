// Updated ModuleEditor.js
import React, { useState } from "react";
import { databases, DATABASE_ID, MODULES_COLLECTION } from "../appwriteConfig";

export default function ModuleEditor({ item }) {
  const [progress, setProgress] = useState(item.progress);
  const [status, setStatus] = useState(item.status || "Locked");
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      await databases.updateDocument(
        DATABASE_ID,
        MODULES_COLLECTION,
        item.$id,
        {
          progress: String(progress) || 0,
          status,
        }
      );
      // You could add a toast notification here instead of alert
    } catch (error) {
      console.error("Error saving module:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="editor-item">
      <strong>{item.title}</strong>
      <div className="editor-controls">
        <input
          type="number"
          value={progress}
          onChange={(e) => setProgress(e.target.value)}
          placeholder="Progress %"
          min="0"
          max="100"
          disabled={saving}
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          disabled={saving}
        >
          <option value="Locked">Locked</option>
          <option value="Upcoming">Upcoming</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <button onClick={save} disabled={saving} className="btn-primary">
          {saving ? "Saving..." : "Save"}
        </button>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <span
        className={`status-badge status-${status
          .toLowerCase()
          .replace(" ", "-")}`}
      >
        {status}
      </span>
    </div>
  );
}
