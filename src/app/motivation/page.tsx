import Link from "next/link";

export default function Motivation() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", paddingBottom: "var(--spacing-3xl)" }}>
      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <h1 style={{ marginBottom: "var(--spacing-md)" }}>Research Motivation</h1>
        <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
          This research seeks to bridge the gap between physical polyhouse environments and intelligent digital management systems. The pipeline transforms raw physical state into actionable digital intelligence.
        </p>
      </section>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0" }}>
        
        {/* Layer 01: Physical World */}
        <div style={{ 
          width: "100%", maxWidth: "450px", 
          border: "1px solid var(--border-color)", 
          borderRadius: "12px", 
          background: "white", 
          overflow: "hidden",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)"
        }}>
          <div style={{ background: "var(--sidebar-bg)", padding: "var(--spacing-md) var(--spacing-lg)", borderBottom: "1px solid var(--border-color)", display: "flex", alignItems: "center", gap: "var(--spacing-md)" }}>
            <span style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-primary)" }}>01</span>
            <h3 style={{ margin: 0, fontSize: "1.1rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Physical World</h3>
          </div>
          <div style={{ padding: "var(--spacing-lg)", display: "flex", flexDirection: "column", gap: "var(--spacing-sm)", color: "var(--text-secondary)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--text-muted)" }}></div>
              Polyhouse
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--text-muted)" }}></div>
              Crops
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--text-muted)" }}></div>
              Environment
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--text-muted)" }}></div>
              Sensors
            </div>
          </div>
        </div>

        <div style={{ height: "40px", width: "2px", background: "var(--accent-primary)", position: "relative" }}>
          <div style={{ position: "absolute", bottom: "-4px", left: "-4px", width: "0", height: "0", borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: "6px solid var(--accent-primary)" }}></div>
        </div>
        <div style={{ height: "var(--spacing-md)" }}></div> {/* spacer */}

        {/* Layer 02: Observation */}
        <div style={{ 
          width: "100%", maxWidth: "450px", 
          border: "1px solid var(--border-color)", 
          borderRadius: "12px", 
          background: "white", 
          overflow: "hidden",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)"
        }}>
          <div style={{ background: "var(--sidebar-bg)", padding: "var(--spacing-md) var(--spacing-lg)", borderBottom: "1px solid var(--border-color)", display: "flex", alignItems: "center", gap: "var(--spacing-md)" }}>
            <span style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-primary)" }}>02</span>
            <h3 style={{ margin: 0, fontSize: "1.1rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Observation</h3>
          </div>
          <div style={{ padding: "var(--spacing-lg)", display: "flex", flexDirection: "column", gap: "var(--spacing-sm)", color: "var(--text-secondary)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--text-muted)" }}></div>
              Drone imagery
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--text-muted)" }}></div>
              Telemetry
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--text-muted)" }}></div>
              Sensor readings
            </div>
          </div>
        </div>

        <div style={{ height: "40px", width: "2px", background: "var(--accent-primary)", position: "relative" }}>
          <div style={{ position: "absolute", bottom: "-4px", left: "-4px", width: "0", height: "0", borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: "6px solid var(--accent-primary)" }}></div>
        </div>
        <div style={{ height: "var(--spacing-md)" }}></div> {/* spacer */}

        {/* Layer 03: Digital World */}
        <div style={{ 
          width: "100%", maxWidth: "450px", 
          border: "1px solid var(--border-color)", 
          borderRadius: "12px", 
          background: "white", 
          overflow: "hidden",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)"
        }}>
          <div style={{ background: "var(--sidebar-bg)", padding: "var(--spacing-md) var(--spacing-lg)", borderBottom: "1px solid var(--border-color)", display: "flex", alignItems: "center", gap: "var(--spacing-md)" }}>
            <span style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-primary)" }}>03</span>
            <h3 style={{ margin: 0, fontSize: "1.1rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Digital World</h3>
          </div>
          <div style={{ padding: "var(--spacing-lg)", display: "flex", flexDirection: "column", gap: "var(--spacing-sm)", color: "var(--text-secondary)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--text-muted)" }}></div>
              AI / Vision
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--text-muted)" }}></div>
              Spatial state
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--status-active)" }}></div>
              <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>Digital Twin</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--text-muted)" }}></div>
              Environment
            </div>
          </div>
        </div>

        <div style={{ height: "40px", width: "2px", background: "var(--accent-primary)", position: "relative" }}>
          <div style={{ position: "absolute", bottom: "-4px", left: "-4px", width: "0", height: "0", borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: "6px solid var(--accent-primary)" }}></div>
        </div>
        <div style={{ height: "var(--spacing-md)" }}></div> {/* spacer */}

        {/* Layer 04: Decision */}
        <div style={{ 
          width: "100%", maxWidth: "450px", 
          border: "2px solid var(--accent-primary)", 
          borderRadius: "12px", 
          background: "var(--accent-light)", 
          overflow: "hidden",
          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
        }}>
          <div style={{ background: "white", padding: "var(--spacing-md) var(--spacing-lg)", borderBottom: "1px solid var(--border-color)", display: "flex", alignItems: "center", gap: "var(--spacing-md)" }}>
            <span style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-primary)" }}>04</span>
            <h3 style={{ margin: 0, fontSize: "1.1rem", letterSpacing: "0.05em", textTransform: "uppercase", color: "var(--accent-primary)" }}>Decision</h3>
          </div>
          <div style={{ padding: "var(--spacing-lg)", display: "flex", flexDirection: "column", gap: "var(--spacing-sm)", color: "var(--text-secondary)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent-primary)" }}></div>
              <span style={{ fontWeight: 500, color: "var(--text-primary)" }}>Irrigation</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent-primary)" }}></div>
              <span style={{ fontWeight: 500, color: "var(--text-primary)" }}>Ventilation</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent-primary)" }}></div>
              <span style={{ fontWeight: 500, color: "var(--text-primary)" }}>Alerts</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent-primary)" }}></div>
              <span style={{ fontWeight: 500, color: "var(--text-primary)" }}>Recommendations</span>
            </div>
          </div>
        </div>

      </div>

      <div style={{ marginTop: "var(--spacing-3xl)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/research-question" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
          &larr; Research Question
        </Link>
        <Link href="/architecture" style={{ color: "var(--accent-primary)", textDecoration: "none", fontWeight: 600 }}>
          Research Architecture &rarr;
        </Link>
      </div>

    </div>
  );
}
