import React, { useEffect, useState } from "react";
import {
  getBillboardTags,
  createBillboardTag,
  updateBillboardTag,
  deleteBillboardTag,
  getBlogTags,
  createBlogTag,
  updateBlogTag,
  deleteBlogTag,
  getProductTags,
  createProductTag,
  updateProductTag,
  deleteProductTag,
} from "../service/tagService";

export default function TagManager({ type }) {
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState("");
  const [editing, setEditing] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false); // for create/update/delete

  const loadTags = async () => {
    setLoading(true);
    try {
      if (type === "billboard") {
        const res = await getBillboardTags();
        setTags(res.documents);
      } else if (type === "blog") {
        const res = await getBlogTags();
        setTags(res.documents);
      } else if (type === "product") {
        const res = await getProductTags();
        setTags(res.documents);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTags();
  }, [type]);

  const handleCreate = async () => {
    if (!newTag.trim()) return;
    setActionLoading(true);
    try {
      if (type === "billboard") await createBillboardTag(newTag.trim());
      else if (type === "blog") await createBlogTag(newTag.trim());
      else if (type === "product") await createProductTag(newTag.trim());

      setNewTag("");
      loadTags();
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdate = async (id) => {
    if (!editValue.trim()) return;
    setActionLoading(true);
    try {
      if (type === "billboard") await updateBillboardTag(id, editValue.trim());
      else if (type === "blog") await updateBlogTag(id, editValue.trim());
      else if (type === "product") await updateProductTag(id, editValue.trim());

      setEditing(null);
      setEditValue("");
      loadTags();
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this tag?")) return;
    setActionLoading(true);
    try {
      if (type === "billboard") await deleteBillboardTag(id);
      else if (type === "blog") await deleteBlogTag(id);
      else if (type === "product") await deleteProductTag(id);

      loadTags();
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div
      className="tag-manager"
      style={{
        maxWidth: "600px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ddd",
      }}
    >
      <h1
        style={{
          fontSize: "1.75rem",
          marginBottom: "20px",
          textAlign: "center",
        }}
      >
        Manage{" "}
        {type === "billboard"
          ? "Billboard"
          : type === "blog"
          ? "Blog"
          : "Product"}{" "}
        Tags
      </h1>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          value={newTag}
          onChange={(e) => setNewTag(e.target.value)}
          placeholder="New tag name"
          style={{
            flex: 1,
            padding: "8px 12px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={handleCreate}
          disabled={actionLoading}
          className="hedbut"
        >
          {actionLoading ? "Adding..." : "Add Tag"}
        </button>
      </div>

      {loading ? (
        <p style={{ textAlign: "center", color: "#555" }}>Loading tags...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {tags.map((tag) => (
            <li
              key={tag.$id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 12px",
                borderBottom: "1px solid #eee",
              }}
            >
              {editing === tag.$id ? (
                <>
                  <input
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    style={{
                      flex: 1,
                      padding: "6px 10px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                    }}
                  />
                  <div
                    style={{ display: "flex", gap: "6px", marginLeft: "10px" }}
                  >
                    <button
                      onClick={() => handleUpdate(tag.$id)}
                      disabled={actionLoading}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "6px",
                        background: "#28a745",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      {actionLoading ? "Saving..." : "Save"}
                    </button>
                    <button
                      onClick={() => setEditing(null)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "6px",
                        background: "#6c757d",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <span>{tag.name}</span>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button
                      onClick={() => {
                        setEditing(tag.$id);
                        setEditValue(tag.name);
                      }}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "6px",
                        background: "#ffc107",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(tag.$id)}
                      disabled={actionLoading}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "6px",
                        background: "#dc3545",
                        color: "#fff",
                        border: "none",
                        cursor: actionLoading ? "not-allowed" : "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
