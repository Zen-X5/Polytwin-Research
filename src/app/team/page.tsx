import Link from 'next/link';

export default function Team() {
  const teamMembers = [
    {
      name: "Rashel Akhter",
      role: "Backend & Data Layer",
      email: "rashelakhter@gmail.com",
      imageUrl: "/images/rashel.png" // e.g. "/images/team/rashel.jpg"
    },
    {
      name: "Moumita Baishya",
      role: "Frontend & Dashboard",
      email: "baishyamoumita737@gmail.com",
      imageUrl: "/images/moumita.jpeg"
    },
    {
      name: "Sahid Ahmed",
      role: "AI / Vision Module",
      email: "sahidwork123@gmail.com",
      imageUrl: "/images/sahid.jpeg"
    },
    {
      name: "Bitopan Kalita",
      role: "ROS & IoT Simulation",
      email: "bitopankalita868@gmail.com",
      imageUrl: "/images/bitopan.png"
    }
  ];

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", paddingBottom: "var(--spacing-3xl)" }}>

      {/* Header */}
      <section style={{ textAlign: "center", marginBottom: "var(--spacing-3xl)" }}>
        <h3 style={{ color: "var(--accent-primary)", letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "1rem", marginBottom: "var(--spacing-sm)" }}>
          LOGIC LOOP
        </h3>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "var(--spacing-md)" }}>
          Research & Development Team behind PolyTwin
        </h1>
        <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)", maxWidth: "800px", margin: "0 auto", lineHeight: 1.6 }}>
          PolyTwin is being developed by Logic Loop, an interdisciplinary team working across software engineering, AI/vision, robotics, IoT simulation, and intelligent agricultural systems.
        </p>
      </section>

      {/* Team Cards */}
      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "var(--spacing-lg)"
        }}>
          {teamMembers.map((member, index) => (
            <div key={index} style={{
              background: "white",
              border: "1px solid var(--border-color)",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
              display: "flex",
              flexDirection: "column"
            }}>
              {/* Photo Area */}
              {member.imageUrl ? (
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  style={{ width: "100%", height: "180px", objectFit: "cover" }}
                />
              ) : (
                <div style={{
                  height: "180px",
                  background: "var(--sidebar-bg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-muted)",
                  fontSize: "3rem",
                  fontWeight: 300
                }}>
                  {member.name.charAt(0)}
                </div>
              )}

              <div style={{ padding: "var(--spacing-lg)", flex: 1, display: "flex", flexDirection: "column" }}>
                <h3 style={{ margin: "0 0 var(--spacing-sm) 0", fontSize: "1.2rem", color: "var(--text-primary)" }}>
                  {member.name}
                </h3>

                <hr style={{ border: "none", borderTop: "1px solid var(--border-color)", margin: "var(--spacing-md) 0" }} />

                <p style={{ margin: "0 0 var(--spacing-lg) 0", color: "var(--accent-primary)", fontWeight: 600, fontSize: "0.95rem" }}>
                  {member.role}
                </p>

                <div style={{ marginTop: "auto" }}>
                  <a
                    href={`mailto:${member.email}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      color: "var(--text-secondary)",
                      textDecoration: "none",
                      fontSize: "0.85rem",
                      wordBreak: "break-all"
                    }}
                  >
                    <span>&#9993;</span> {member.email}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section >

      {/* What We Build */}
      < section style={{
        textAlign: "center",
        background: "var(--sidebar-bg)",
        padding: "var(--spacing-2xl)",
        borderRadius: "12px",
        border: "1px solid var(--border-color)"
      }
      }>
        <h3 style={{ color: "var(--text-muted)", letterSpacing: "0.15em", textTransform: "uppercase", fontSize: "0.9rem", marginBottom: "var(--spacing-xl)" }}>
          WHAT WE BUILD
        </h3>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--spacing-xl)",
          fontWeight: 700,
          color: "var(--text-primary)",
          fontSize: "1.1rem"
        }}>
          <span>DRONE</span>
          <span style={{ color: "var(--border-color)" }}>|</span>
          <span>AI / VISION</span>
          <span style={{ color: "var(--border-color)" }}>|</span>
          <span>DIGITAL TWIN</span>
          <span style={{ color: "var(--border-color)" }}>|</span>
          <span>IoT</span>
          <span style={{ color: "var(--border-color)" }}>|</span>
          <span>INTELLIGENCE</span>
        </div>
      </section >

    </div >
  );
}
