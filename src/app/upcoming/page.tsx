import Link from "next/link";

export default function Upcoming() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", paddingBottom: "var(--spacing-3xl)", textAlign: "center", paddingTop: "10vh" }}>
      
      <div style={{ marginBottom: "var(--spacing-xl)" }}>
        <div style={{ 
          display: "inline-flex", 
          alignItems: "center", 
          justifyContent: "center", 
          width: "80px", 
          height: "80px", 
          borderRadius: "50%", 
          background: "var(--accent-light)", 
          color: "var(--accent-primary)",
          fontSize: "2.5rem",
          marginBottom: "var(--spacing-lg)"
        }}>
          &#9874; {/* Hammer and pick icon */}
        </div>
        <h1 style={{ marginBottom: "var(--spacing-sm)" }}>Research Under Development</h1>
        <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto", lineHeight: 1.6 }}>
          This section of the PolyTwin research platform is currently being developed.
        </p>
      </div>

      <div style={{ 
        background: "white", 
        border: "1px solid var(--border-color)", 
        borderRadius: "12px", 
        padding: "var(--spacing-2xl)", 
        maxWidth: "600px", 
        margin: "0 auto var(--spacing-3xl) auto",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)"
      }}>
        <h3 style={{ marginBottom: "var(--spacing-md)", color: "var(--text-primary)" }}>Upcoming Content</h3>
        <ul style={{ 
          listStyle: "none", 
          padding: 0, 
          margin: 0, 
          color: "var(--text-secondary)", 
          display: "flex", 
          flexDirection: "column", 
          gap: "var(--spacing-sm)",
          textAlign: "left"
        }}>
          <li style={{ display: "flex", alignItems: "center", gap: "var(--spacing-md)" }}>
            <span style={{ color: "var(--accent-primary)" }}>&#9680;</span> Physical Experiments & Setup
          </li>
          <li style={{ display: "flex", alignItems: "center", gap: "var(--spacing-md)" }}>
            <span style={{ color: "var(--accent-primary)" }}>&#9680;</span> Results & Evaluation Metrics
          </li>
          <li style={{ display: "flex", alignItems: "center", gap: "var(--spacing-md)" }}>
            <span style={{ color: "var(--accent-primary)" }}>&#9680;</span> Reproducibility Guidelines
          </li>
          <li style={{ display: "flex", alignItems: "center", gap: "var(--spacing-md)" }}>
            <span style={{ color: "var(--accent-primary)" }}>&#9680;</span> Research Logs & Publications
          </li>
        </ul>
      </div>

      <Link 
        href="/" 
        style={{ 
          display: "inline-block",
          padding: "var(--spacing-md) var(--spacing-2xl)", 
          background: "var(--text-primary)", 
          color: "white", 
          textDecoration: "none", 
          borderRadius: "8px",
          fontWeight: 600,
          transition: "background 0.2s ease"
        }}
      >
        Return to Home
      </Link>
    </div>
  );
}
