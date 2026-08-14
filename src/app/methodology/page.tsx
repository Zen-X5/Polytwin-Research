export default function Methodology() {
  const phases = [
    {
      id: "01",
      title: "Survey",
      description: "ROS/Gazebo drone simulation",
      steps: ["perimeter scan", "interior scan", "image capture", "telemetry"],
    },
    {
      id: "02",
      title: "Vision",
      description: "Images + drone pose",
      steps: ["computer vision", "structural / spatial information"],
    },
    {
      id: "03",
      title: "Twin Construction",
      description: "Spatial information",
      steps: ["polyhouse representation", "zones / crop beds / infrastructure"],
    },
    {
      id: "04",
      title: "Environmental State",
      description: "Sensor simulation",
      steps: ["temperature", "humidity", "soil moisture", "light"],
    },
    {
      id: "05",
      title: "Intelligence",
      description: "Twin state + environmental state",
      steps: ["analysis", "recommendation"],
    },
    {
      id: "06",
      title: "Validation",
      description: "Compare",
      steps: ["Expected state vs simulated observation vs generated recommendation"],
    },
  ];

  return (
    <div>
      <section>
        <h1>Methodology</h1>
        <p>Our research follows a rigorous six-phase experimental pipeline.</p>

        <div style={{ marginTop: "var(--spacing-2xl)", display: "flex", flexDirection: "column", gap: "var(--spacing-xl)" }}>
          {phases.map((phase) => (
            <div
              key={phase.id}
              style={{
                display: "flex",
                gap: "var(--spacing-lg)",
                backgroundColor: "white",
                padding: "var(--spacing-xl)",
                borderRadius: "12px",
                border: "1px solid var(--border-color)",
                boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
              }}
            >
              <div
                style={{
                  fontSize: "3rem",
                  fontWeight: 700,
                  color: "var(--border-color)",
                  lineHeight: 1,
                  fontFamily: "var(--font-mono)",
                }}
              >
                {phase.id}
              </div>
              <div>
                <h3 style={{ marginBottom: "var(--spacing-xs)", color: "var(--accent-primary)" }}>{phase.title}</h3>
                <p style={{ fontWeight: 500, color: "var(--text-primary)", marginBottom: "var(--spacing-md)" }}>
                  {phase.description}
                </p>
                <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
                  {phase.steps.map((step, idx) => (
                    <li key={idx} style={{ marginBottom: "var(--spacing-xs)" }}>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
