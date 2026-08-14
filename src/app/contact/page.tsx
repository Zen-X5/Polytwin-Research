"use client";

import { useState } from "react";
import Link from "next/link";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // Store reference before async await
    
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const formData = new FormData(form);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      description: formData.get("description"),
      feedback: formData.get("feedback"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus("success");
        form.reset(); // Use stored reference
      } else {
        const errorData = await response.text();
        console.error("Frontend Error - API returned:", response.status, errorData);
        setSubmitStatus("error");
      }
    } catch (err) {
      console.error("Frontend Fetch Exception:", err);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", paddingBottom: "var(--spacing-3xl)" }}>

      <section style={{ marginBottom: "var(--spacing-3xl)", textAlign: "center" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "var(--spacing-md)" }}>Contact Us</h1>
        <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto", lineHeight: 1.6 }}>
          Have questions about the PolyTwin research, or want to suggest new features? We'd love to hear from you.
        </p>
      </section>

      <section style={{
        background: "white",
        padding: "var(--spacing-2xl)",
        borderRadius: "12px",
        border: "1px solid var(--border-color)",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)"
      }}>
        {submitStatus === "success" ? (
          <div style={{ textAlign: "center", padding: "var(--spacing-2xl) 0" }}>
            <div style={{ fontSize: "3rem", marginBottom: "var(--spacing-md)" }}>&#127881;</div>
            <h3 style={{ color: "var(--accent-primary)", marginBottom: "var(--spacing-sm)" }}>Thank you!</h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: "var(--spacing-xl)" }}>Your feedback has been successfully submitted to the team.</p>
            <button
              onClick={() => setSubmitStatus("idle")}
              style={{
                background: "var(--text-primary)",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: 600
              }}
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-lg)" }}>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="name" style={{ fontWeight: 600, color: "var(--text-primary)" }}>Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                disabled={isSubmitting}
                style={{
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid var(--border-color)",
                  fontSize: "1rem",
                  fontFamily: "inherit"
                }}
                placeholder="Mr.Siddarth Patel"
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="email" style={{ fontWeight: 600, color: "var(--text-primary)" }}>Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                disabled={isSubmitting}
                style={{
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid var(--border-color)",
                  fontSize: "1rem",
                  fontFamily: "inherit"
                }}
                placeholder="researcher@university.edu"
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="description" style={{ fontWeight: 600, color: "var(--text-primary)" }}>Who are you? (Description)</label>
              <input
                type="text"
                id="description"
                name="description"
                required
                disabled={isSubmitting}
                style={{
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid var(--border-color)",
                  fontSize: "1rem",
                  fontFamily: "inherit"
                }}
                placeholder="e.g. Agricultural Researcher, IoT Enthusiast..."
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="feedback" style={{ fontWeight: 600, color: "var(--text-primary)" }}>Feedback / Suggestions</label>
              <textarea
                id="feedback"
                name="feedback"
                required
                disabled={isSubmitting}
                rows={5}
                style={{
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid var(--border-color)",
                  fontSize: "1rem",
                  fontFamily: "inherit",
                  resize: "vertical"
                }}
                placeholder="I love the platform! Have you considered adding..."
              ></textarea>
            </div>

            {submitStatus === "error" && (
              <div style={{ color: "#ef4444", background: "rgba(239, 68, 68, 0.1)", padding: "12px", borderRadius: "6px", fontSize: "0.95rem" }}>
                There was an error submitting your form. Please try again.
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                background: "var(--accent-primary)",
                color: "white",
                border: "none",
                padding: "14px",
                borderRadius: "6px",
                fontSize: "1rem",
                fontWeight: 600,
                cursor: isSubmitting ? "not-allowed" : "pointer",
                opacity: isSubmitting ? 0.7 : 1,
                transition: "opacity 0.2s"
              }}
            >
              {isSubmitting ? "Submitting..." : "Send Feedback"}
            </button>
          </form>
        )}
      </section>

      <div style={{ marginTop: "var(--spacing-xl)" }}>
        <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
