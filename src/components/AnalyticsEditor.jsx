// Updated AnalyticsEditor.js with Naira currency
import React, { useState, useEffect } from "react";
import {
  databases,
  DATABASE_ID,
  ANALYTICS_COLLECTION,
} from "../appwriteConfig";

export default function AnalyticsEditor({ item }) {
  const [value, setValue] = useState(item.value || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Determine input type and formatting based on analytics type
  const getInputConfig = () => {
    const type = (item.type?.toLowerCase() || "number").trim();

    switch (type) {
      case "currency":
      case "money":
      case "price":
        return {
          type: "text",
          placeholder: "0.00",
          prefix: "₦",
          formatValue: (val) => {
            if (!val || val === "") return "";

            // Remove existing currency symbols and commas
            const num = val.toString().replace(/[₦$,]/g, "").trim();
            if (num === "" || isNaN(num)) return "";

            // Format as Nigerian Naira
            const formatted = new Intl.NumberFormat("en-NG", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            }).format(parseFloat(num));

            return `₦${formatted}`;
          },
          parseValue: (val) => {
            // Remove currency symbols and commas for storage
            const num = val.toString().replace(/[₦$,]/g, "").trim();
            return num === "" ? "" : parseFloat(num).toFixed(2);
          },
          validate: (val) => {
            const num = val.toString().replace(/[₦$,]/g, "").trim();
            if (num === "") return true; // Allow empty
            return !isNaN(num) && parseFloat(num) >= 0;
          },
        };

      case "percentage":
      case "percent":
        return {
          type: "text",
          placeholder: "0",
          suffix: "%",
          formatValue: (val) => {
            if (!val || val === "") return "";

            // Remove existing percentage symbols
            const num = val.toString().replace(/[%]/g, "").trim();
            if (num === "" || isNaN(num)) return "";

            // Ensure it's a valid percentage (0-100)
            const percentage = Math.min(100, Math.max(0, parseFloat(num) || 0));
            return `${percentage}%`;
          },
          parseValue: (val) => {
            // Remove percentage symbol for storage
            const num = val.toString().replace(/[%]/g, "").trim();
            return num === ""
              ? ""
              : Math.min(100, Math.max(0, parseFloat(num) || 0)).toString();
          },
          validate: (val) => {
            const num = val.toString().replace(/[%]/g, "").trim();
            if (num === "") return true; // Allow empty
            const percentage = parseFloat(num);
            return !isNaN(percentage) && percentage >= 0 && percentage <= 100;
          },
        };

      case "number":
      case "integer":
      case "float":
      default:
        return {
          type: "number",
          placeholder: "Enter value...",
          formatValue: (val) => val,
          parseValue: (val) => val,
          validate: (val) => {
            if (val === "") return true; // Allow empty
            return !isNaN(val);
          },
        };
    }
  };

  const inputConfig = getInputConfig();

  // Format initial value on component mount
  useEffect(() => {
    if (item.value) {
      setValue(inputConfig.formatValue(item.value));
    }
  }, [item.value]);

  const handleInputChange = (e) => {
    const rawValue = e.target.value;
    setError("");

    // For currency, allow typing without immediate formatting
    if (inputConfig.prefix === "₦") {
      // Remove any existing formatting for smooth typing
      const cleanValue = rawValue.replace(/[₦,]/g, "");
      setValue(cleanValue);
    } else {
      if (inputConfig.validate(rawValue)) {
        setValue(inputConfig.formatValue(rawValue));
      } else {
        setValue(rawValue);
      }
    }
  };

  const handleInputBlur = (e) => {
    const rawValue = e.target.value;

    if (!inputConfig.validate(rawValue)) {
      setError(
        `Please enter a valid ${
          inputConfig.prefix
            ? "amount"
            : inputConfig.suffix
            ? "percentage"
            : "number"
        }`
      );
      // Revert to last valid value
      setValue(inputConfig.formatValue(item.value || ""));
      return;
    }

    // Always format on blur
    setValue(inputConfig.formatValue(rawValue));
    setError("");
  };

  const handleKeyPress = (e) => {
    // Allow only numbers and specific control keys for currency
    if (inputConfig.prefix === "₦") {
      const charCode = e.which ? e.which : e.keyCode;
      if (
        (charCode < 48 || charCode > 57) && // numbers
        charCode !== 46 && // decimal point
        charCode !== 8 && // backspace
        charCode !== 9 && // tab
        charCode !== 37 && // left arrow
        charCode !== 39 // right arrow
      ) {
        e.preventDefault();
      }
    }
  };

  const save = async () => {
    const currentFormattedValue = inputConfig.formatValue(item.value || "");
    if (value === currentFormattedValue) {
      return; // No changes
    }

    // Final validation before saving
    if (!inputConfig.validate(value)) {
      setError(
        `Invalid ${
          inputConfig.prefix
            ? "amount"
            : inputConfig.suffix
            ? "percentage"
            : "number"
        } format`
      );
      return;
    }

    setSaving(true);
    setError("");

    try {
      const valueToSave = inputConfig.parseValue(value);

      await databases.updateDocument(
        DATABASE_ID,
        ANALYTICS_COLLECTION,
        item.$id,
        { value: valueToSave }
      );

      // Success - clear any errors
      setError("");
    } catch (error) {
      console.error("Error saving analytics:", error);
      setError("Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const getDisplayValue = () => {
    if (!value) return "";

    try {
      // For currency, show formatted value, for others show as is
      if (inputConfig.prefix === "₦" && value) {
        const num = value.toString().replace(/[₦,]/g, "");
        if (num === "" || isNaN(num)) return value;
        return inputConfig.formatValue(num);
      }
      return value;
    } catch (error) {
      return value; // Fallback to raw value
    }
  };

  return (
    <div className="editor-item">
      <div className="editor-header">
        <strong>{item.title}</strong>
        <span
          className="analytics-type-badge"
          data-type={item.type?.toLowerCase() || "number"}
        >
          {item.type || "number"}
        </span>
      </div>

      <div className="editor-controls">
        <div className="input-with-format">
          {inputConfig.prefix && (
            <span className="input-prefix">{inputConfig.prefix}</span>
          )}
          <input
            type={inputConfig.type}
            value={getDisplayValue()}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            onKeyPress={handleKeyPress}
            placeholder={inputConfig.placeholder}
            disabled={saving}
            className={`form-control ${
              inputConfig.prefix ? "currency-input" : ""
            } ${inputConfig.suffix ? "percentage-input" : ""}`}
            step={inputConfig.type === "number" ? "any" : undefined}
            min={inputConfig.suffix ? "0" : undefined}
            max={inputConfig.suffix ? "100" : undefined}
          />
          {inputConfig.suffix && (
            <span className="input-suffix">{inputConfig.suffix}</span>
          )}
        </div>
        <button onClick={save} disabled={saving} className="btn-primary">
          {saving ? (
            <>
              <div className="loading-spinner"></div>
              Saving...
            </>
          ) : (
            "Save"
          )}
        </button>
      </div>

      {error && <div className="message error">{error}</div>}

      <div className="analytics-info">
        <small>
          Type: {item.type || "number"} • ID: {item.$id}
        </small>
        {item.description && <small>• {item.description}</small>}
      </div>
    </div>
  );
}
