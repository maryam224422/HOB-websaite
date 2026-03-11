import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import {
  createBillboard,
  getBillboard,
  updateBillboard,
} from "../service/billboardService";
import { storage, BLOG_IMAGES_BUCKET, ID } from "../appwriteConfig";
import { getBillboardTags } from "../service/tagService";

const modules = {
  toolbar: [["bold", "italic", "underline"], ["link", "image"], ["clean"]],
};
const formats = ["bold", "italic", "underline", "link", "image"];

export default function BillboardEditor() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    text: "",
    image: "",
    imageId: "",
    buttonText: "",
    buttonLink: "",
  });
  const [author, setAuthor] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [availableTags, setAvailableTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);

  // Load available tags
  useEffect(() => {
    loadTags();
  }, []);

  const loadTags = async () => {
    try {
      const res = await getBillboardTags();
      setAvailableTags(res.documents);
    } catch (err) {
      console.error("Failed to load tags:", err);
    }
  };

  const toggleTag = (tagName) => {
    if (selectedTags.includes(tagName))
      setSelectedTags(selectedTags.filter((t) => t !== tagName));
    else setSelectedTags([...selectedTags, tagName]);
  };

  // Load billboard for editing
  useEffect(() => {
    if (isEdit) loadBillboard();
  }, [id]);

  const loadBillboard = async () => {
    try {
      const board = await getBillboard(id);
      setForm({
        title: board.title,
        subtitle: board.subtitle,
        text: board.text || "",
        image: board.image,
        imageId: board.imageId,
        buttonText: board.buttonText,
        buttonLink: board.buttonLink,
      });
      setAuthor(board.author || "");
      setSelectedTags(board.tags || []);
      setImagePreview(board.image);
    } catch (err) {
      alert("Failed to load billboard");
    }
  };

  // Handle image upload
  const handleImageChange = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await storage.createFile(
        BLOG_IMAGES_BUCKET,
        ID.unique(),
        file
      );
      const url = storage.getFileView(BLOG_IMAGES_BUCKET, uploaded.$id);
      setForm({ ...form, image: url.toString(), imageId: uploaded.$id });
      setImagePreview(url.toString());
    } catch (err) {
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.image) {
      alert("Please upload an image first");
      return;
    }

    setSaving(true);

    const payload = {
      ...form,
      author,
      tags: JSON.stringify(selectedTags),
    };

    try {
      if (isEdit) {
        await updateBillboard(id, payload);
      } else {
        await createBillboard(payload);
      }
      navigate("/billboards");
    } catch (err) {
      alert("Save failed: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="conc">
      <h1 className="text-3xl font-bold mb-8">
        {isEdit ? "Edit Billboard" : "Create Billboard"}
      </h1>

      <form onSubmit={handleSubmit} className="formp">
        <input
          type="text"
          placeholder="Title"
          className="inputc"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />

        <input
          type="text"
          placeholder="Subtitle"
          className="inputc"
          value={form.subtitle}
          onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
          required
        />

        <input
          type="text"
          placeholder="Author"
          className="inputc"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />

        {/* Tag Selection */}
        <label
          style={{
            margin: 0,
          }}
        >
          Add tags
        </label>
        <div
          className="tag-select"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          {availableTags.map((tag) => (
            <label
              key={tag.$id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 12px",
                border: "1px solid #ccc",
                color: selectedTags.includes(tag.name) ? "#fff" : "#333",
                cursor: "pointer",
                userSelect: "none",
                transition: "all 0.2s",
              }}
            >
              <input
                type="checkbox"
                checked={selectedTags.includes(tag.name)}
                onChange={() => toggleTag(tag.name)}
              />{" "}
              {tag.name}
            </label>
          ))}
        </div>

        <input
          type="text"
          placeholder="Button Text"
          className="inputc"
          value={form.buttonText}
          onChange={(e) => setForm({ ...form, buttonText: e.target.value })}
        />

        <input
          type="text"
          placeholder="Button Link"
          className="inputc"
          value={form.buttonLink}
          onChange={(e) => setForm({ ...form, buttonLink: e.target.value })}
        />

        {/* Image Upload */}
        <div className="mb-6">
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full max-h-96 object-cover mb-4"
            />
          )}
          <div className="kk" onClick={() => fileInputRef.current.click()}>
            {uploading ? "Uploading..." : "Drop or click image"}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => handleImageChange(e.target.files[0])}
            className="hidden"
          />
        </div>

        {/* Text Editor */}
        <ReactQuill
          value={form.text}
          onChange={(text) => setForm({ ...form, text })}
          modules={modules}
          formats={formats}
        />

        <div className="spacesc mt-4">
          <button type="submit" className="hedbut" disabled={uploading}>
            {saving
              ? isEdit
                ? "Updating..."
                : "Publishing..."
              : isEdit
              ? "Update"
              : "Publish"}
          </button>
          <button
            type="button"
            className="hedbut"
            onClick={() => navigate("/billboards")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
