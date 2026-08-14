export default function Results() {
  return (
    <div>
      <section>
        <h1>Results</h1>
        <p>This page tracks the quantitative outcomes of our experiments. Data will be populated as experiments conclude.</p>

        <div style={{ marginTop: "var(--spacing-2xl)" }}>
          <h2 style={{ borderBottom: "1px solid var(--border-color)", paddingBottom: "var(--spacing-sm)" }}>Evaluation Metrics</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--spacing-xl)", marginTop: "var(--spacing-xl)" }}>
            
            <div style={{ padding: "var(--spacing-lg)", backgroundColor: "var(--sidebar-bg)", borderRadius: "8px" }}>
              <h3 style={{ color: "var(--accent-primary)" }}>Survey</h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li><strong>Coverage %:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
                <li><strong>Flight distance:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
                <li><strong>Frames captured:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
                <li><strong>Mission duration:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
              </ul>
            </div>

            <div style={{ padding: "var(--spacing-lg)", backgroundColor: "var(--sidebar-bg)", borderRadius: "8px" }}>
              <h3 style={{ color: "var(--accent-primary)" }}>Vision</h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li><strong>Detection accuracy:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
                <li><strong>Precision:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
                <li><strong>Recall:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
                <li><strong>IoU:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
              </ul>
            </div>

            <div style={{ padding: "var(--spacing-lg)", backgroundColor: "var(--sidebar-bg)", borderRadius: "8px" }}>
              <h3 style={{ color: "var(--accent-primary)" }}>Digital Twin</h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li><strong>Spatial consistency:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
                <li><strong>Update latency:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
                <li><strong>State completeness:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
              </ul>
            </div>

            <div style={{ padding: "var(--spacing-lg)", backgroundColor: "var(--sidebar-bg)", borderRadius: "8px" }}>
              <h3 style={{ color: "var(--accent-primary)" }}>Management</h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li><strong>Recommendation accuracy:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
                <li><strong>Water-saving potential:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
                <li><strong>Response time:</strong> <span style={{ color: "var(--text-muted)" }}>[Experiment in progress]</span></li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
