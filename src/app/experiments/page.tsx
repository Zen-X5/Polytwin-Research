import { Fragment } from "react";

export default function Experiments() {
  const experiments = [
    {
      id: "01",
      title: "Autonomous Polyhouse Survey",
      fields: {
        Goal: "Navigate a predefined path within a simulated polyhouse without collision.",
        Method: "ROS 2 + Nav2 + Gazebo.",
        Configuration: "Standard 20x10m polyhouse model.",
        "Expected output": "Complete coverage of all crop beds.",
        "Observed output": "TBD"
      }
    },
    {
      id: "02",
      title: "Spatial Information Extraction",
      fields: {
        Input: "RGB frames from drone simulation.",
        Model: "Custom YOLOv8 segmentation model.",
        Output: "JSON bounding boxes and masks for infrastructure and beds.",
        Evaluation: "TBD"
      }
    },
    {
      id: "03",
      title: "Digital Twin State Reconstruction",
      fields: {
        "Initial state": "Empty twin structure.",
        "Observed state": "Spatial JSON from Experiment 02.",
        "Updated state": "Twin populated with identified zones and beds."
      }
    },
    {
      id: "04",
      title: "Sensor Fusion",
      fields: {
        "Drone-derived spatial information": "Mapped crop beds.",
        "Environmental sensor data": "Simulated soil moisture and temp.",
        "→": "",
        "Unified twin state": "Beds mapped with live environmental values."
      }
    },
    {
      id: "05",
      title: "Intelligent Management",
      fields: {
        "Twin state": "Unified state from Experiment 04.",
        "→": "",
        "Recommendation": "Targeted irrigation for Zone A, Bed 2."
      }
    }
  ];

  return (
    <div>
      <section>
        <h1>Experiments</h1>
        <p>The core research is broken down into specific, testable experiments.</p>

        <div style={{ marginTop: "var(--spacing-2xl)", display: "flex", flexDirection: "column", gap: "var(--spacing-2xl)" }}>
          {experiments.map((exp) => (
            <div key={exp.id} style={{ borderBottom: "1px solid var(--border-color)", paddingBottom: "var(--spacing-xl)" }}>
              <h3 style={{ color: "var(--accent-primary)", marginBottom: "var(--spacing-md)" }}>
                Experiment {exp.id} — {exp.title}
              </h3>
              
              <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "var(--spacing-sm)" }}>
                {Object.entries(exp.fields).map(([key, val], idx) => (
                  <Fragment key={idx}>
                    {key !== "→" ? (
                      <>
                        <div style={{ fontWeight: 600, color: "var(--text-secondary)" }}>{key}</div>
                        <div style={{ color: "var(--text-primary)" }}>{val}</div>
                      </>
                    ) : (
                      <div style={{ gridColumn: "1 / -1", textAlign: "center", fontWeight: "bold", color: "var(--text-muted)", margin: "var(--spacing-sm) 0" }}>
                        &darr;
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
