import Link from "next/link";
import styles from "./vision.module.css";

export default function AIVision() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", paddingBottom: "var(--spacing-3xl)" }}>
      
      {/* Header section */}
      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <h1 style={{ marginBottom: "var(--spacing-md)" }}>AI / VISION RESEARCH</h1>
        <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.6, textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>
          From aerial observations to structured spatial intelligence
        </p>

        {/* Top flow diagram */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--spacing-sm)", marginTop: "var(--spacing-xl)", fontFamily: "monospace", color: "var(--text-secondary)" }}>
          <div>Drone imagery + flight metadata</div>
          <div style={{ color: "var(--accent-primary)", fontWeight: "bold" }}>&darr;</div>
          <div>PREPROCESSING</div>
          <div style={{ color: "var(--accent-primary)", fontWeight: "bold" }}>&darr;</div>
          <div>VISION UNDERSTANDING</div>
          <div style={{ color: "var(--accent-primary)", fontWeight: "bold" }}>&darr;</div>
          <div>SPATIAL EXTRACTION</div>
          <div style={{ color: "var(--accent-primary)", fontWeight: "bold" }}>&darr;</div>
          <div>STRUCTURED STATE</div>
          <div style={{ color: "var(--accent-primary)", fontWeight: "bold" }}>&darr;</div>
          <div style={{ fontWeight: 700, color: "var(--text-primary)" }}>DIGITAL TWIN</div>
        </div>
      </section>

      {/* 1. Research Objective */}
      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <h2 style={{ fontSize: "1.2rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "var(--spacing-sm)", marginBottom: "var(--spacing-xl)" }}>
          1. Research Objective
        </h2>
        
        <div style={{ padding: "var(--spacing-xl)", backgroundColor: "white", borderLeft: "4px solid var(--accent-primary)", borderRadius: "0 8px 8px 0", marginBottom: "var(--spacing-2xl)", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
          <p style={{ margin: 0, fontSize: "1.15rem", lineHeight: 1.6, color: "var(--text-primary)" }}>
            Investigate how drone imagery, combined with the drone's spatial and pose metadata, can be transformed into structured spatial information that can be incorporated into a digital representation of the polyhouse.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "var(--spacing-lg)" }}>
          <div style={{ background: "white", padding: "var(--spacing-lg)", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
            <h3 style={{ color: "var(--accent-primary)", marginBottom: "var(--spacing-sm)" }}>Observe</h3>
            <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.95rem" }}>Capture images together with position, orientation, and camera metadata.</p>
          </div>
          <div style={{ background: "white", padding: "var(--spacing-lg)", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
            <h3 style={{ color: "var(--accent-primary)", marginBottom: "var(--spacing-sm)" }}>Understand</h3>
            <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.95rem" }}>Use computer vision to identify meaningful structures and regions.</p>
          </div>
          <div style={{ background: "white", padding: "var(--spacing-lg)", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
            <h3 style={{ color: "var(--accent-primary)", marginBottom: "var(--spacing-sm)" }}>Represent</h3>
            <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.95rem" }}>Convert observations into machine-readable spatial information for the Digital Twin.</p>
          </div>
        </div>
      </section>

      {/* 2. The actual pipeline */}
      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <h2 style={{ fontSize: "1.2rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "var(--spacing-sm)", marginBottom: "var(--spacing-xl)" }}>
          2. The Observation Pipeline
        </h2>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)", alignItems: "center" }}>
          
          <div style={{ width: "100%", maxWidth: "400px", border: "1px solid var(--border-color)", borderRadius: "8px", overflow: "hidden", background: "white" }}>
            <div style={{ background: "var(--sidebar-bg)", padding: "var(--spacing-sm) var(--spacing-md)", fontWeight: 600, borderBottom: "1px solid var(--border-color)" }}>
              RAW OBSERVATION
            </div>
            <div style={{ padding: "var(--spacing-md)" }}>
              <div style={{ fontWeight: 500, marginBottom: "var(--spacing-xs)" }}>Drone Frame</div>
              <ul style={{ margin: 0, paddingLeft: "1.2rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                <li>1920 &times; 1080 image</li>
                <li>Position</li>
                <li>Orientation</li>
                <li>Camera parameters</li>
              </ul>
            </div>
          </div>

          <div style={{ color: "var(--accent-primary)", fontWeight: "bold", fontSize: "1.5rem" }}>&darr;</div>

          <div style={{ width: "100%", maxWidth: "400px", border: "1px solid var(--border-color)", borderRadius: "8px", overflow: "hidden", background: "white" }}>
            <div style={{ background: "var(--sidebar-bg)", padding: "var(--spacing-sm) var(--spacing-md)", fontWeight: 600, borderBottom: "1px solid var(--border-color)" }}>
              PREPROCESSING
            </div>
            <div style={{ padding: "var(--spacing-md)" }}>
              <ul style={{ margin: 0, paddingLeft: "1.2rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                <li>Image normalization</li>
                <li>Frame validation</li>
                <li>Pose association</li>
                <li>Timestamp synchronization</li>
              </ul>
            </div>
          </div>

          <div style={{ color: "var(--accent-primary)", fontWeight: "bold", fontSize: "1.5rem" }}>&darr;</div>

          <div style={{ width: "100%", maxWidth: "400px", border: "2px solid var(--accent-primary)", borderRadius: "8px", overflow: "hidden", background: "var(--accent-light)" }}>
            <div style={{ background: "white", padding: "var(--spacing-sm) var(--spacing-md)", fontWeight: 600, borderBottom: "1px solid var(--border-color)", color: "var(--accent-primary)" }}>
              VISION UNDERSTANDING
            </div>
            <div style={{ padding: "var(--spacing-md)" }}>
              <div style={{ fontFamily: "monospace", fontSize: "0.9rem", color: "var(--text-primary)" }}>
                Polyhouse Structure<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;│<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├── Boundary<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├── Internal Zones<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├── Crop Beds<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├── Infrastructure<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└── Relevant Spatial Features
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Spatial Context */}
      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <h2 style={{ fontSize: "1.2rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "var(--spacing-sm)", marginBottom: "var(--spacing-xl)" }}>
          3. Spatial Context
        </h2>
        <p style={{ marginBottom: "var(--spacing-lg)" }}>
          The image isn't useful just because an object was detected. The interesting question is: <strong>Where is that observation located in the polyhouse?</strong>
        </p>
        
        <div style={{ display: "flex", justifyContent: "center", gap: "var(--spacing-lg)", alignItems: "center", flexWrap: "wrap", background: "white", padding: "var(--spacing-xl)", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
          
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 600, padding: "var(--spacing-sm)", background: "var(--sidebar-bg)", borderRadius: "6px", border: "1px solid var(--border-color)" }}>IMAGE</div>
          </div>
          <div style={{ fontWeight: "bold", color: "var(--text-muted)" }}>+</div>
          
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 600, padding: "var(--spacing-sm)", background: "var(--sidebar-bg)", borderRadius: "6px", border: "1px solid var(--border-color)" }}>DRONE POSE</div>
          </div>
          <div style={{ fontWeight: "bold", color: "var(--text-muted)" }}>+</div>

          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 600, padding: "var(--spacing-sm)", background: "var(--sidebar-bg)", borderRadius: "6px", border: "1px solid var(--border-color)" }}>CAMERA PARAMETERS</div>
          </div>

          <div style={{ fontWeight: "bold", color: "var(--accent-primary)", fontSize: "1.5rem", margin: "0 var(--spacing-sm)" }}>&rarr;</div>

          <div style={{ textAlign: "center", border: "2px solid var(--accent-primary)", borderRadius: "8px", padding: "var(--spacing-sm) var(--spacing-md)", background: "var(--accent-light)" }}>
            <div style={{ fontWeight: 700, color: "var(--accent-primary)", marginBottom: "4px" }}>SPATIAL CONTEXT</div>
            <div style={{ fontSize: "0.9rem", color: "var(--text-primary)" }}>"WHAT?" + "WHERE?"</div>
          </div>

        </div>
      </section>

      {/* 4. Structured Spatial Output */}
      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <h2 style={{ fontSize: "1.2rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "var(--spacing-sm)", marginBottom: "var(--spacing-xl)" }}>
          4. Structured Spatial Output
        </h2>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-2xl)" }}>
          <div style={{ flex: "1 1 350px" }}>
            <pre style={{ margin: 0, height: "100%" }}>
{`{
  "mission_id": "66bc1234567890abcdef1234",
  "frame_id": "F-000065",
  "stage": "interior_scan",
  "observations": [
    {
      "type": "crop_bed",
      "location": {
        "x_m": 5.2,
        "y_m": 2.0
      }
    }
  ]
}`}
            </pre>
          </div>
          <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <h3 style={{ color: "var(--accent-primary)", marginBottom: "var(--spacing-md)" }}>Why JSON?</h3>
            <p style={{ lineHeight: 1.6, color: "var(--text-secondary)", fontSize: "1.05rem" }}>
              A structured representation allows observations from different frames and different sensing systems to be consumed seamlessly by the downstream Digital Twin and intelligence layers.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Image → Intelligence demonstration */}
      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <h2 style={{ fontSize: "1.2rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "var(--spacing-sm)", marginBottom: "var(--spacing-xl)" }}>
          5. Image &rarr; Intelligence Demonstration
        </h2>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--spacing-md)", background: "white", padding: "var(--spacing-2xl)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
          
          <div style={{ textAlign: "center", flex: 1, minWidth: "120px" }}>
            <div style={{ border: "1px solid var(--border-color)", padding: "var(--spacing-md)", borderRadius: "8px", background: "var(--sidebar-bg)" }}>
              <div style={{ fontWeight: 700, marginBottom: "var(--spacing-sm)" }}>IMAGE</div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>raw frame</div>
            </div>
          </div>
          <div style={{ color: "var(--accent-primary)", fontWeight: "bold" }}>&rarr;</div>

          <div style={{ textAlign: "center", flex: 1, minWidth: "120px" }}>
            <div style={{ border: "1px solid var(--border-color)", padding: "var(--spacing-md)", borderRadius: "8px", background: "var(--sidebar-bg)" }}>
              <div style={{ fontWeight: 700, marginBottom: "var(--spacing-sm)" }}>VISION</div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>detection / segment.</div>
            </div>
          </div>
          <div style={{ color: "var(--accent-primary)", fontWeight: "bold" }}>&rarr;</div>

          <div style={{ textAlign: "center", flex: 1, minWidth: "120px" }}>
            <div style={{ border: "2px solid var(--accent-primary)", padding: "var(--spacing-md)", borderRadius: "8px", background: "var(--accent-light)" }}>
              <div style={{ fontWeight: 700, marginBottom: "var(--spacing-sm)", color: "var(--accent-primary)" }}>SPATIAL<br/>CONTEXT</div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-primary)" }}>what + where</div>
            </div>
          </div>
          <div style={{ color: "var(--accent-primary)", fontWeight: "bold" }}>&rarr;</div>

          <div style={{ textAlign: "center", flex: 1, minWidth: "120px" }}>
            <div style={{ border: "1px solid var(--border-color)", padding: "var(--spacing-md)", borderRadius: "8px", background: "var(--sidebar-bg)" }}>
              <div style={{ fontWeight: 700, marginBottom: "var(--spacing-sm)" }}>SPATIAL<br/>JSON</div>
            </div>
          </div>
          <div style={{ color: "var(--accent-primary)", fontWeight: "bold" }}>&rarr;</div>

          <div style={{ textAlign: "center", flex: 1, minWidth: "120px" }}>
            <div style={{ border: "1px solid var(--border-color)", padding: "var(--spacing-md)", borderRadius: "8px", background: "var(--text-primary)", color: "white" }}>
              <div style={{ fontWeight: 700 }}>DIGITAL<br/>TWIN</div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. What goes into the Vision system? & 7. What comes out? */}
      <div style={{ display: "flex", gap: "var(--spacing-2xl)", flexWrap: "wrap", marginBottom: "var(--spacing-3xl)" }}>
        
        <section style={{ flex: "1 1 400px" }}>
          <h2 style={{ fontSize: "1.2rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "var(--spacing-sm)", marginBottom: "var(--spacing-xl)" }}>
            6. What Goes Into Vision?
          </h2>
          <table style={{ width: "100%", borderCollapse: "collapse", background: "white", borderRadius: "8px", overflow: "hidden", border: "1px solid var(--border-color)", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
            <thead>
              <tr style={{ background: "var(--sidebar-bg)", borderBottom: "1px solid var(--border-color)", textAlign: "left" }}>
                <th style={{ padding: "var(--spacing-sm) var(--spacing-md)", fontWeight: 600 }}>Input</th>
                <th style={{ padding: "var(--spacing-sm) var(--spacing-md)", fontWeight: 600 }}>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", fontWeight: 500 }}>Drone Image</td>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", color: "var(--text-secondary)" }}>Visual information</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", fontWeight: 500 }}>Frame ID</td>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", color: "var(--text-secondary)" }}>Observation identity</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", fontWeight: 500 }}>Timestamp</td>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", color: "var(--text-secondary)" }}>Temporal association</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", fontWeight: 500 }}>Drone Position</td>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", color: "var(--text-secondary)" }}>Spatial reference</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", fontWeight: 500 }}>Drone Orientation</td>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", color: "var(--text-secondary)" }}>Viewpoint/context</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", fontWeight: 500 }}>Camera Parameters</td>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", color: "var(--text-secondary)" }}>Geometric context</td>
              </tr>
              <tr>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", fontWeight: 500 }}>Survey Stage</td>
                <td style={{ padding: "var(--spacing-sm) var(--spacing-md)", color: "var(--text-secondary)" }}>Perimeter/interior context</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section style={{ flex: "1 1 300px" }}>
          <h2 style={{ fontSize: "1.2rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "var(--spacing-sm)", marginBottom: "var(--spacing-xl)" }}>
            7. What Comes Out?
          </h2>
          <div style={{ background: "white", padding: "var(--spacing-xl)", borderRadius: "8px", border: "1px solid var(--border-color)", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
            <h3 style={{ marginBottom: "var(--spacing-md)" }}>Observation</h3>
            <ul style={{ margin: 0, paddingLeft: "0", listStyle: "none", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
              <li>&rarr; type</li>
              <li>&rarr; location</li>
              <li>&rarr; geometry / region</li>
              <li>&rarr; confidence</li>
              <li>&rarr; source frame</li>
            </ul>

            <div style={{ margin: "var(--spacing-md) 0", color: "var(--accent-primary)", textAlign: "center", fontSize: "1.5rem" }}>&darr;</div>
            <div style={{ textAlign: "center", fontWeight: 600, color: "var(--text-primary)", marginBottom: "var(--spacing-xs)" }}>Aggregated spatial observations</div>
            <div style={{ margin: "var(--spacing-xs) 0", color: "var(--accent-primary)", textAlign: "center", fontSize: "1.5rem" }}>&darr;</div>
            <div style={{ textAlign: "center", fontWeight: 700, color: "white", background: "var(--text-primary)", padding: "var(--spacing-sm)", borderRadius: "6px" }}>Digital Twin State</div>
          </div>
        </section>

      </div>

      {/* 8. Research Status */}
      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <h2 style={{ fontSize: "1.2rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "var(--spacing-sm)", marginBottom: "var(--spacing-xl)" }}>
          8. Research Status
        </h2>
        <div style={{ background: "white", border: "1px solid var(--border-color)", borderRadius: "8px", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "var(--spacing-md) var(--spacing-xl)", borderBottom: "1px solid var(--border-color)" }}>
            <span style={{ fontWeight: 500 }}>Drone frame ingestion</span>
            <span style={{ color: "var(--status-active)", fontWeight: 600 }}>&check; Implemented</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "var(--spacing-md) var(--spacing-xl)", borderBottom: "1px solid var(--border-color)" }}>
            <span style={{ fontWeight: 500 }}>Pose association</span>
            <span style={{ color: "var(--status-active)", fontWeight: 600 }}>&check; Designed</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "var(--spacing-md) var(--spacing-xl)", borderBottom: "1px solid var(--border-color)" }}>
            <span style={{ fontWeight: 500 }}>Vision pipeline</span>
            <span style={{ color: "var(--accent-primary)", fontWeight: 600 }}>&#9680; In development</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "var(--spacing-md) var(--spacing-xl)", borderBottom: "1px solid var(--border-color)" }}>
            <span style={{ fontWeight: 500 }}>Spatial extraction</span>
            <span style={{ color: "var(--accent-primary)", fontWeight: 600 }}>&#9680; In development</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "var(--spacing-md) var(--spacing-xl)", borderBottom: "1px solid var(--border-color)" }}>
            <span style={{ fontWeight: 500 }}>Spatial JSON schema</span>
            <span style={{ color: "var(--status-active)", fontWeight: 600 }}>&check; Designed</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "var(--spacing-md) var(--spacing-xl)" }}>
            <span style={{ fontWeight: 500 }}>Digital Twin integration</span>
            <span style={{ color: "var(--accent-primary)", fontWeight: 600 }}>&#9680; In development</span>
          </div>
        </div>
      </section>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/data-protocols" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
          &larr; Data Protocols
        </Link>
        <Link href="/digital-twin" style={{ color: "var(--accent-primary)", textDecoration: "none", fontWeight: 600 }}>
          Digital Twin Research &rarr;
        </Link>
      </div>

    </div>
  );
}
