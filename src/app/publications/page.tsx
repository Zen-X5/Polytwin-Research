export default function Publications() {
  return (
    <div>
      <section>
        <h1>Publications & References</h1>
        <p>The PolyTwin research builds upon a foundation of existing literature in agricultural technology and robotics.</p>

        <div style={{ marginTop: "var(--spacing-2xl)" }}>
          <h2 style={{ color: "var(--accent-primary)" }}>Our Contribution</h2>
          <div style={{ backgroundColor: "var(--accent-light)", padding: "var(--spacing-xl)", borderRadius: "8px", borderLeft: "4px solid var(--accent-primary)", marginBottom: "var(--spacing-3xl)" }}>
            <p style={{ margin: 0, fontWeight: 500, color: "var(--text-primary)" }}>
              While digital twins are commonly used in manufacturing, and drones are used for broad-acre crop surveys, 
              PolyTwin introduces a methodology for using autonomous micro-UAVs in constrained, GPS-denied polyhouse 
              environments to continuously reconstruct a spatial twin and fuse it with localized IoT environmental data for precision management.
            </p>
          </div>

          <h2>Related Research Context</h2>
          <ul style={{ listStyleType: "square", paddingLeft: "var(--spacing-xl)", color: "var(--text-secondary)", lineHeight: 1.8 }}>
            <li>Digital Twins in Agriculture</li>
            <li>UAV-based agricultural monitoring</li>
            <li>Computer Vision for crop monitoring</li>
            <li>IoT-based precision agriculture</li>
            <li>Smart greenhouse management</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
