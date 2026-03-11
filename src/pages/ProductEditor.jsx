import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  databases,
  DATABASE_ID,
  PRODUCTSS_COLLECTION,
  ID,
} from "../appwriteConfig";
import { getProductTags } from "../service/tagService";

export default function ProductEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    title: "",
    badge: "",
    description: "",
    details: "",
    who: "",
    whatYouGet: [],
    results: "",
    investment: "",
    buttons: [],
    testimonial: "",
    tags: [],
    price: 0,
    modules: [],
    analytics: [],
    Activated: true,
  });
  const [loading, setLoading] = useState(false);
  const [arrayInputs, setArrayInputs] = useState({
    whatYouGet: "",
    buttons: "",
    tags: "",
  });
  const [availableTags, setAvailableTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState(product.tags || []);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const res = await getProductTags();
        setAvailableTags(res.documents);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTags();
  }, []);

  const toggleTag = (tagName) => {
    setSelectedTags((prev) =>
      prev.includes(tagName)
        ? prev.filter((t) => t !== tagName)
        : [...prev, tagName]
    );
  };

  useEffect(() => {
    if (id) {
      const fetchProduct = async () => {
        try {
          const res = await databases.getDocument(
            DATABASE_ID,
            PRODUCTSS_COLLECTION,
            id
          );
          const parsedProduct = {
            ...res,
            whatYouGet: JSON.parse(res.whatYouGet || "[]"),
            buttons: JSON.parse(res.buttons || "[]"),
            tags: JSON.parse(res.tags || "[]"),
            modules: JSON.parse(res.modules || "[]"),
            analytics: JSON.parse(res.analytics || "[]"),
          };
          setProduct(parsedProduct);

          // ⚡ Set selectedTags for the checkbox UI
          setSelectedTags(parsedProduct.tags);
        } catch (err) {
          console.error(err);
        }
      };
      fetchProduct();
    }
  }, [id]);

  const handleArrayAdd = (field) => {
    if (!arrayInputs[field]) return;
    setProduct((prev) => ({
      ...prev,
      [field]: [...prev[field], arrayInputs[field]],
    }));
    setArrayInputs((prev) => ({ ...prev, [field]: "" }));
  };

  const handleArrayDelete = (field, index) => {
    setProduct((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const data = {
        ...product,
        whatYouGet: JSON.stringify(product.whatYouGet),
        buttons: JSON.stringify(product.buttons),
        tags: JSON.stringify(selectedTags),
        modules: JSON.stringify(product.modules),
        analytics: JSON.stringify(product.analytics),
      };
      if (id) {
        await databases.updateDocument(
          DATABASE_ID,
          PRODUCTSS_COLLECTION,
          id,
          data
        );
      } else {
        await databases.createDocument(
          DATABASE_ID,
          PRODUCTSS_COLLECTION,
          ID.unique(),
          data
        );
      }
      navigate("/products");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pro-editor">
      <h2>{id ? "Edit Product" : "Create Product"}</h2>
      <input
        placeholder="Title"
        value={product.title}
        onChange={(e) => setProduct({ ...product, title: e.target.value })}
      />
      <input
        placeholder="Badge"
        value={product.badge}
        onChange={(e) => setProduct({ ...product, badge: e.target.value })}
      />
      <textarea
        placeholder="Description"
        value={product.description}
        onChange={(e) =>
          setProduct({ ...product, description: e.target.value })
        }
      />
      <textarea
        placeholder="Details"
        value={product.details}
        onChange={(e) => setProduct({ ...product, details: e.target.value })}
      />
      <input
        placeholder="Who"
        value={product.who}
        onChange={(e) => setProduct({ ...product, who: e.target.value })}
      />
      <input
        placeholder="Results"
        value={product.results}
        onChange={(e) => setProduct({ ...product, results: e.target.value })}
      />
      <input
        placeholder="Investment"
        value={product.investment}
        onChange={(e) => setProduct({ ...product, investment: e.target.value })}
      />
      <textarea
        placeholder="Testimonials"
        value={product.testimonial}
        onChange={(e) =>
          setProduct({ ...product, testimonial: e.target.value })
        }
      />
      <input
        type="number"
        placeholder="Price"
        value={product.price}
        onChange={(e) =>
          setProduct({ ...product, price: parseInt(e.target.value) })
        }
      />
      <label>
        Activated:
        <input
          type="checkbox"
          checked={product.Activated}
          onChange={(e) =>
            setProduct({ ...product, Activated: e.target.checked })
          }
        />
      </label>

      {/* Arrays: WhatYouGet, Buttons, Tags */}
      {/* {["whatYouGet", "buttons", "tags"].map((field) => ( */}
      {["whatYouGet", "buttons"].map((field) => (
        <div key={field} className="pro-array-field">
          <h4>{field}</h4>
          <div className="pro-array-list">
            {product[field].map((item, idx) => (
              <div key={idx} className="pro-array-item">
                {item}{" "}
                <button onClick={() => handleArrayDelete(field, idx)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
          <input
            placeholder={`Add to ${field}`}
            value={arrayInputs[field]}
            onChange={(e) =>
              setArrayInputs((prev) => ({ ...prev, [field]: e.target.value }))
            }
          />

          <button onClick={() => handleArrayAdd(field)}>Add</button>
        </div>
      ))}

      <div className="pro-array-field">
        <label style={{ margin: 0 }}>Add tags</label>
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
                backgroundColor: selectedTags.includes(tag.name)
                  ? "#000"
                  : "#fff",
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
      </div>

      {/* Modules & Analytics (JSON object arrays) */}
      {["modules", "analytics"].map((field) => (
        <div key={field} className="pro-array-field">
          <h4>{field}</h4>

          {product[field].map((item, idx) => (
            <div key={idx} className="pro-array-item">
              <input
                placeholder="Title"
                value={item.title}
                onChange={(e) => {
                  const updated = [...product[field]];
                  updated[idx].title = e.target.value;
                  setProduct((prev) => ({ ...prev, [field]: updated }));
                }}
              />
              <input
                placeholder={field === "modules" ? "Subtitle" : "Value"}
                value={field === "modules" ? item.subtitle : item.value}
                onChange={(e) => {
                  const updated = [...product[field]];
                  if (field === "modules")
                    updated[idx].subtitle = e.target.value;
                  else updated[idx].value = e.target.value;
                  setProduct((prev) => ({ ...prev, [field]: updated }));
                }}
              />
              {field === "analytics" && (
                <select
                  value={item.type}
                  onChange={(e) => {
                    const updated = [...product[field]];
                    updated[idx].type = e.target.value;
                    setProduct((prev) => ({ ...prev, [field]: updated }));
                  }}
                >
                  <option value="number">Number</option>
                  <option value="percent">Percent</option>
                  <option value="currency">Currency</option>
                </select>
              )}
              <button onClick={() => handleArrayDelete(field, idx)}>
                Delete
              </button>
            </div>
          ))}

          <button
            onClick={() =>
              setProduct((prev) => ({
                ...prev,
                [field]: [
                  ...prev[field],
                  field === "modules"
                    ? { title: "", subtitle: "" }
                    : { title: "", value: "", type: "number" },
                ],
              }))
            }
          >
            Add New {field === "modules" ? "Module" : "Analytics"}
          </button>
        </div>
      ))}

      <button onClick={handleSave} disabled={loading} className="pro-save-btn">
        {loading ? "Saving..." : "Save Product"}
      </button>
    </div>
  );
}
