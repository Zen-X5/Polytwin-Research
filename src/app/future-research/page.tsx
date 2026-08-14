export default function FutureResearch() {
  const directions = [
    {
      title: "Real Drone Validation",
      desc: "Move from simulated UAV (Gazebo) to physical UAV deployment in a real polyhouse."
    },
    {
      title: "Real Sensor Validation",
      desc: "Replace simulated sensor streams with physical IoT sensor node deployments."
    },
    {
      title: "Improved Spatial Reconstruction",
      desc: "More accurate 3D/2D twin generation using advanced photogrammetry or NeRFs."
    },
    {
      title: "Multi-Zone Intelligence",
      desc: "Develop localized, zone-specific microclimate recommendations."
    },
    {
      title: "Predictive Management",
      desc: "Utilize historical twin states to predict environmental changes before they happen."
    },
    {
      title: "Multi-Polyhouse Digital Twin",
      desc: "Scale the architecture from managing one polyhouse to an interconnected network of polyhouses."
    }
  ];

  return (
    <div>
      <section>
        <h1>Future Research Directions</h1>
        <p>The roadmap for advancing the PolyTwin platform beyond the initial simulation phase.</p>

        <div style={{ marginTop: "var(--spacing-2xl)", display: "flex", flexDirection: "column", gap: "var(--spacing-lg)" }}>
          {directions.map((dir, idx) => (
            <div key={idx} style={{ padding: "var(--spacing-lg)", borderLeft: "4px solid var(--accent-primary)", backgroundColor: "var(--sidebar-bg)", borderRadius: "0 8px 8px 0" }}>
              <h3 style={{ margin: "0 0 var(--spacing-sm) 0", color: "var(--text-primary)" }}>{dir.title}</h3>
              <p style={{ margin: 0 }}>{dir.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
