import Link from 'next/link';
import styles from './sensors.module.css';

export default function Sensors() {
  const sensorData = [
    { 
      name: "Temperature", 
      current: "24.6 °C", 
      status: "Good", 
      statusType: "normal", 
      range: "20–28 °C", 
    },
    { 
      name: "Relative Humidity", 
      current: "66%", 
      status: "Good", 
      statusType: "normal", 
      range: "60–70%", 
    },
    { 
      name: "Soil Moisture", 
      current: "51%", 
      status: "Suitable", 
      statusType: "normal", 
      range: "45–55% VWC*", 
    },
    { 
      name: "Daily Light Integral", 
      current: "22.4 mol/m²/day", 
      status: "Good", 
      statusType: "normal", 
      range: "≈15–30 mol/m²/day", 
    },
  ];

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", paddingBottom: "var(--spacing-3xl)" }}>
      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--spacing-md)" }}>
          <h1 style={{ margin: 0 }}>Sensor Research</h1>
          <span style={{ 
            background: "var(--accent-light)", 
            color: "var(--accent-primary)", 
            padding: "4px 12px", 
            borderRadius: "16px", 
            fontSize: "0.85rem", 
            fontWeight: 600,
            border: "1px solid var(--accent-primary)" 
          }}>
            Simulation Mode
          </span>
        </div>
        
        <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
          Virtual sensor lab testing IoT data ingestion and state updates, calibrated with research-backed reference ranges for a tomato/cucumber polyhouse prototype.
        </p>

        <div style={{ 
          background: "white", 
          border: "1px solid var(--border-color)", 
          borderRadius: "12px", 
          padding: "var(--spacing-xl)",
          marginTop: "var(--spacing-2xl)",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)"
        }}>
          <h3 style={{ marginBottom: "var(--spacing-lg)" }}>Environmental State</h3>
          
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid var(--border-color)", textAlign: "left", color: "var(--text-muted)", fontSize: "0.9rem", textTransform: "uppercase" }}>
                <th style={{ padding: "var(--spacing-sm)" }}>Sensor</th>
                <th style={{ padding: "var(--spacing-sm)" }}>Current</th>
                <th style={{ padding: "var(--spacing-sm)" }}>Prototype Range</th>
                <th style={{ padding: "var(--spacing-sm)" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {sensorData.map((s, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid var(--border-color)" }}>
                  <td style={{ padding: "var(--spacing-md) var(--spacing-sm)", fontWeight: 500, color: "var(--text-primary)" }}>{s.name}</td>
                  <td style={{ padding: "var(--spacing-md) var(--spacing-sm)", fontFamily: "monospace", fontSize: "1.05rem", color: "var(--text-secondary)" }}>{s.current}</td>
                  <td style={{ padding: "var(--spacing-md) var(--spacing-sm)", color: "var(--text-muted)", fontSize: "0.95rem" }}>{s.range}</td>
                  <td style={{ padding: "var(--spacing-md) var(--spacing-sm)" }}>
                    <span style={{ 
                      padding: "4px 8px", 
                      borderRadius: "4px", 
                      fontSize: "0.85rem", 
                      fontWeight: 600,
                      background: s.statusType === 'normal' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                      color: s.statusType === 'normal' ? '#16a34a' : '#ef4444'
                    }}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "var(--spacing-md)", fontStyle: "italic" }}>
            * Soil-moisture thresholds are prototype values based on literature conditions and require calibration for the selected soil/substrate and sensor.
          </p>

          <div style={{ marginTop: "var(--spacing-xl)", padding: "var(--spacing-xl)", background: "var(--bg-color)", borderRadius: "8px", border: "1px dashed var(--border-color)", textAlign: "center" }}>
            <p style={{ color: "var(--text-muted)", margin: 0 }}>Live Timeseries Data Visualization (Simulated)</p>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <h2 style={{ fontSize: "1.2rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "var(--spacing-sm)", marginBottom: "var(--spacing-xl)" }}>
          Context-Aware Intelligence Architecture
        </h2>
        
        <p style={{ marginBottom: "var(--spacing-lg)", color: "var(--text-secondary)", lineHeight: 1.6 }}>
          Rather than hard-coding universal thresholds, the simulator architecture links environmental data to the Digital Twin's spatial context. The correct range depends on the crop, growth stage, and substrate.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-xl)", alignItems: "center" }}>
          
          <div style={{ flex: "1 1 200px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-xs)", fontFamily: "monospace", color: "var(--text-secondary)", background: "white", padding: "var(--spacing-xl)", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
              <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>Sensor Reading</div>
              <div style={{ color: "var(--accent-primary)" }}>&darr;</div>
              <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>Crop Profile</div>
              <div style={{ color: "var(--accent-primary)" }}>&darr;</div>
              <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>Growth Stage</div>
              <div style={{ color: "var(--accent-primary)" }}>&darr;</div>
              <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>Reference Threshold</div>
              <div style={{ color: "var(--accent-primary)" }}>&darr;</div>
              <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>Current State</div>
              <div style={{ color: "var(--accent-primary)" }}>&darr;</div>
              <div style={{ fontWeight: 600, color: "var(--accent-primary)" }}>Recommendation</div>
            </div>
          </div>

          <div style={{ flex: "2 1 400px" }}>
            <pre style={{ margin: 0, height: "100%", border: "2px solid var(--accent-primary)", background: "var(--accent-light)" }}>
{`{
  "crop": "tomato",
  "growth_stage": "vegetative",
  "environment": {
    "temperature_c": 24.6,
    "relative_humidity_percent": 66,
    "soil_moisture_vwc_percent": 51,
    "dli_mol_m2_day": 22.4
  }
}`}
            </pre>
          </div>
        </div>
      </section>

      <div style={{ padding: "var(--spacing-xl)", background: "white", borderLeft: "4px solid var(--text-muted)", borderRadius: "0 8px 8px 0", boxShadow: "0 2px 4px rgba(0,0,0,0.02)", marginBottom: "var(--spacing-3xl)" }}>
        <h4 style={{ margin: "0 0 var(--spacing-sm) 0", color: "var(--text-primary)" }}>Hardware Mode</h4>
        <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.5 }}>
          The architecture is designed to transition from <strong>Simulation Mode</strong> (using ROS/Gazebo plugins and scripts) 
          to <strong>Hardware Mode</strong> simply by replacing the MQTT data source with physical IoT nodes.
        </p>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/digital-twin" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
          &larr; Digital Twin Research
        </Link>
        <Link href="/upcoming" style={{ color: "var(--accent-primary)", textDecoration: "none", fontWeight: 600 }}>
          Experiments & Results &rarr;
        </Link>
      </div>
    </div>
  );
}
