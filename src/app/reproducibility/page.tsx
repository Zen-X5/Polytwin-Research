export default function Reproducibility() {
  return (
    <div>
      <section>
        <h1>Reproducibility</h1>
        <p>A core tenet of our research is reproducibility. Below are the details required to replicate the PolyTwin experiments.</p>

        <div style={{ marginTop: "var(--spacing-2xl)", display: "flex", flexDirection: "column", gap: "var(--spacing-xl)" }}>
          
          <div style={{ border: "1px solid var(--border-color)", borderRadius: "8px", overflow: "hidden" }}>
            <div style={{ backgroundColor: "var(--sidebar-bg)", padding: "var(--spacing-md) var(--spacing-xl)", borderBottom: "1px solid var(--border-color)" }}>
              <h3 style={{ margin: 0 }}>Environment</h3>
            </div>
            <div style={{ padding: "var(--spacing-xl)" }}>
              <ul style={{ margin: 0 }}>
                <li>ROS 2 (Humble)</li>
                <li>Gazebo Classic</li>
                <li>Python 3.10</li>
                <li>Next.js 14</li>
                <li>FastAPI</li>
              </ul>
            </div>
          </div>

          <div style={{ border: "1px solid var(--border-color)", borderRadius: "8px", overflow: "hidden" }}>
            <div style={{ backgroundColor: "var(--sidebar-bg)", padding: "var(--spacing-md) var(--spacing-xl)", borderBottom: "1px solid var(--border-color)" }}>
              <h3 style={{ margin: 0 }}>Simulation</h3>
            </div>
            <div style={{ padding: "var(--spacing-xl)" }}>
              <ul style={{ margin: 0 }}>
                <li>Drone configuration: PX4 SITL</li>
                <li>Flight path: Pre-defined waypoints (YAML)</li>
                <li>Polyhouse model: Custom SDF model</li>
                <li>Sensor configuration: Gazebo plugins</li>
              </ul>
            </div>
          </div>

          <div style={{ border: "1px solid var(--border-color)", borderRadius: "8px", overflow: "hidden" }}>
            <div style={{ backgroundColor: "var(--sidebar-bg)", padding: "var(--spacing-md) var(--spacing-xl)", borderBottom: "1px solid var(--border-color)" }}>
              <h3 style={{ margin: 0 }}>Data & AI</h3>
            </div>
            <div style={{ padding: "var(--spacing-xl)" }}>
              <ul style={{ margin: 0 }}>
                <li>Frame schema: PolyTwin Vision Spec v1</li>
                <li>Telemetry schema: MAVLink mapped JSON</li>
                <li>AI Model: YOLOv8 nano</li>
              </ul>
            </div>
          </div>

        </div>

        <div style={{ marginTop: "var(--spacing-3xl)", textAlign: "center" }}>
          <a href="#" style={{
            display: "inline-block",
            padding: "var(--spacing-md) var(--spacing-xl)",
            backgroundColor: "#24292e",
            color: "white",
            borderRadius: "6px",
            fontWeight: 600
          }}>
            GitHub &rarr; Run Experiment
          </a>
          <p style={{ marginTop: "var(--spacing-sm)", fontSize: "0.9rem", color: "var(--text-muted)" }}>Repository link will be available upon publication.</p>
        </div>
      </section>
    </div>
  );
}
