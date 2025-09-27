// src/components/GroupByTabs.jsx
"use client";
import React from "react";

export default function GroupByTabs({ value, onChange }) {
  const containerStyle = {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: "4px",
    borderRadius: "6px",
    border: "1px solid #e2e8f0", // light gray border
  };

  const baseButtonStyle = {
    padding: "6px 12px",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    background: "transparent",
  };

  const activeButtonStyle = {
    backgroundColor: "#4f46e5", // indigo-600
    color: "#fff",
  };

  const inactiveButtonStyle = {
    color: "#475569", // slate-600
    backgroundColor: "transparent",
  };

  return (
    <div style={containerStyle}>
      <button
        onClick={() => onChange("person")}
        style={{
          ...baseButtonStyle,
          ...(value === "person" ? activeButtonStyle : inactiveButtonStyle),
        }}
      >
        Group by Person
      </button>
      <button
        onClick={() => onChange("label")}
        style={{
          ...baseButtonStyle,
          marginLeft: "4px",
          ...(value === "label" ? activeButtonStyle : inactiveButtonStyle),
        }}
      >
        Group by Label
      </button>
    </div>
  );
}
