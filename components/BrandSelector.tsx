"use client";

import Image from "next/image";
import { brands, brandIds } from "@/lib/contracts";
import type { BrandId } from "@/lib/contracts";

interface BrandSelectorProps {
  value: BrandId | "";
  onChange: (brand: BrandId) => void;
  error?: string;
}

export function BrandSelector({ value, onChange, error }: BrandSelectorProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label
        style={{
          display: "block",
          fontFamily: "var(--font-body)",
          fontSize: 13,
          fontWeight: 600,
          color: "var(--navy-700)",
        }}
      >
        Marca <span style={{ color: "var(--red-500)" }}>*</span>
      </label>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {brandIds.map((id) => {
          const brand = brands[id];
          const selected = value === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px 16px",
                borderRadius: "var(--radius-md)",
                border: selected
                  ? "2px solid var(--accent-strong)"
                  : "1.5px solid var(--gray-100)",
                background: selected ? "var(--accent-soft)" : "#fff",
                cursor: "pointer",
                transition: "border-color 180ms, box-shadow 180ms, background 180ms",
                boxShadow: selected
                  ? "0 0 0 4px var(--focus-ring)"
                  : "var(--shadow-xs)",
                outline: "none",
              }}
            >
              {/* Logo */}
              <div
                style={{
                  width: 80,
                  height: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 0,
                  flexShrink: 0,
                }}
              >
                <Image
                  src={`/logos/${id}.png`}
                  alt={brand.label}
                  width={80}
                  height={40}
                  style={{
                    objectFit: "contain",
                    maxWidth: 80,
                    maxHeight: 40,
                    filter: selected
                      ? "none"
                      : "grayscale(30%) opacity(0.75)",
                    transition: "filter 200ms",
                  }}
                />
              </div>


              {/* Selected check */}
              {selected && (
                <span
                  style={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    width: 18,
                    height: 18,
                    background: "var(--accent-strong)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {error && (
        <p
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            margin: 0,
            fontFamily: "var(--font-body)",
            fontSize: 12,
            color: "var(--red-500)",
          }}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
