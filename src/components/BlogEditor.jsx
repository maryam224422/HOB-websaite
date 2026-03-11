// components/BlogEditor.jsx
import React, { useState, useEffect, useRef } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { createBlog, updateBlog, getBlog } from "../service/blogService";
import { storage, BLOG_IMAGES_BUCKET, ID } from "../appwriteConfig";
import { useNavigate, useParams } from "react-router-dom";
import { getBlogTags } from "../service/tagService";

const modules = {
  toolbar: [
    [{ header: [1, 2, false] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["link", "image"],
    [{ align: [] }],
    ["clean"],
  ],
};

const formats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "list",
  "bulletList",
  "link",
  "image",
  "align",
];

export default function BlogEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    tags: [],
    author: "",
    number: "",
    image: "",
    imageId: "",
    text: "",
  });

  const [tagInput, setTagInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [availableTags, setAvailableTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);

  // Load tags
  useEffect(() => {
    const loadTags = async () => {
      const res = await getBlogTags();
      setAvailableTags(res.documents);
    };
    loadTags();
  }, []);

  const toggleTag = (tagName) => {
    setSelectedTags((prev) =>
      prev.includes(tagName)
        ? prev.filter((t) => t !== tagName)
        : [...prev, tagName]
    );
  };

  useEffect(() => {
    if (isEdit) loadBlog();
  }, [id]);

  // Load blog for editing
  const loadBlog = async () => {
    try {
      const blog = await getBlog(id);

      setForm({
        title: blog.title,
        description: blog.description,
        tags: blog.tags ? JSON.parse(blog.tags) : [],
        author: blog.author,
        number: blog.number,
        image: blog.image,
        imageId: blog.imageId,
        text: blog.text || "",
      });

      setSelectedTags(blog.tags ? JSON.parse(blog.tags) : []);
      setImagePreview(blog.image);
    } catch (error) {
      alert("Failed to load blog");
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

      setForm((prev) => ({
        ...prev,
        image: url.toString(),
        imageId: uploaded.$id,
      }));

      setImagePreview(url);
    } catch (error) {
      console.error(error);
      alert("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleImageChange(file);
    }
  };

  const handleDragOver = (e) => e.preventDefault();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.image) {
      alert("Please upload an image");
      return;
    }

    setSaving(true);

    const payload = {
      title: form.title,
      description: form.description,
      tags: JSON.stringify(selectedTags),
      author: form.author,
      number: form.number,
      image: form.image,
      imageId: form.imageId,
      text: form.text,
    };

    try {
      if (isEdit) {
        await updateBlog(id, payload);
      } else {
        await createBlog(payload);
      }
      navigate("/blogs");
    } catch (error) {
      alert("Save failed: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  // Fix disappearing text: ALWAYS use functional update
  const handleQuillChange = (content) => {
    setForm((prev) => ({ ...prev, text: content }));
  };

  return (
    <div className="conc">
      <h1 className="text-3xl font-bold mb-8">
        {isEdit ? "Edit Field Note" : "Create New Field Note"}
      </h1>

      <form onSubmit={handleSubmit} className="formp">
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, title: e.target.value }))
          }
          className="inputc"
          required
        />

        <textarea
          placeholder="Short description"
          value={form.description}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, description: e.target.value }))
          }
          className="textac"
          required
        />

        <input
          type="text"
          placeholder="Author name"
          value={form.author}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, author: e.target.value }))
          }
          className="inputc"
          required
        />

        {/* IMAGE UPLOAD */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-3">Cover Image</p>

          {imagePreview && (
            <div className="mb-4">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full max-h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          )}

          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
            className="kk"
            style={{ background: uploading ? "#1d1d1dff" : "#000000ff" }}
          >
            {uploading ? (
              <p>Uploading image...</p>
            ) : (
              <>
                <p className="text-lg">Drop image here or click to select</p>
                <p className="text-sm text-gray-500 mt-2">
                  Supports JPG, PNG, WebP
                </p>
              </>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => handleImageChange(e.target.files[0])}
            className="hidden"
          />
        </div>

        {/* TAGS */}
        <label>Add tags</label>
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
              }}
            >
              <input
                type="checkbox"
                checked={selectedTags.includes(tag.name)}
                onChange={() => toggleTag(tag.name)}
              />
              {tag.name}
            </label>
          ))}
        </div>

        <input
          type="text"
          placeholder="#122"
          value={form.number}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, number: e.target.value }))
          }
          className="inputc"
          required
        />

        {/* QUILL EDITOR */}
        <div className="bg-white rounded-lg border">
          <ReactQuill
            theme="snow"
            value={form.text}
            onChange={handleQuillChange}
            modules={modules}
            formats={formats}
            placeholder="Write your blog content here..."
            className="ere"
          />
        </div>

        {/* BUTTONS */}
        <div className="spacesc">
          <button type="submit" className="hedbut" disabled={uploading}>
            {saving ? (
              <div className="flex items-center gap-2">
                <span className="loader2"></span>
                {isEdit ? "Updating..." : "Publishing..."}
              </div>
            ) : (
              <>{isEdit ? "Update" : "Publish"} Field Noth</>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate("/blogs")}
            className="hedbut"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
