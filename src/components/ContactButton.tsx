"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ContactButton() {
  const pathname = usePathname();

  // Don't show the contact button on the contact page itself
  if (pathname === "/contact") {
    return null;
  }

  return (
    <div style={{
      position: "absolute",
      top: "var(--spacing-xl)",
      right: "var(--spacing-2xl)",
      zIndex: 50
    }}>
      <Link 
        href="/contact"
        style={{
          background: "white",
          color: "var(--text-primary)",
          border: "1px solid var(--border-color)",
          padding: "8px 16px",
          borderRadius: "20px",
          fontSize: "0.85rem",
          fontWeight: 600,
          textDecoration: "none",
          boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          transition: "all 0.2s"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "var(--accent-primary)";
          e.currentTarget.style.color = "var(--accent-primary)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "var(--border-color)";
          e.currentTarget.style.color = "var(--text-primary)";
        }}
      >
        <span>&#9993;</span> Contact Us
      </Link>
    </div>
  );
}
