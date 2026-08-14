import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  const statusItems = [
    { name: "Drone Simulation", status: "UNDER DEVELOPMENT", type: "active" },
    { name: "Vision Pipeline", status: "RESEARCH", type: "research" },
    { name: "Digital Twin", status: "RESEARCH", type: "research" },
    { name: "IoT Simulation", status: "RESEARCH", type: "research" },
    { name: "Intelligence", status: "RESEARCH", type: "research" },
  ];

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroHeader}>
          <h1 className={styles.title}>PolyTwin Research</h1>
          <a href="#" className={styles.mainProjectLink}>Main Project ↗</a>
        </div>

        <h2 className={styles.subtitle}>
          Building a Living Digital Twin<br />
          for Intelligent Polyhouse Management
        </h2>

        <p className={styles.description}>
          An experimental research platform investigating how autonomous aerial
          surveying, computer vision, spatial digital twins, and environmental
          sensing can work together to support data-driven agricultural decisions.
        </p>

        <div className={styles.heroActions}>
          <Link href="/research-question" className={styles.primaryButton}>
            Explore Research
          </Link>
          <Link href="/architecture" className={styles.secondaryButton}>
            View Architecture
          </Link>
        </div>

        <div className={styles.heroFlow}>
          <span>DRONE</span> &rarr; <span>AI</span> &rarr; <span>TWIN</span> &rarr; <span>SENSORS</span> &rarr; <span>DECISIONS</span>
        </div>
      </section>

      {/* Research At A Glance */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>RESEARCH AT A GLANCE</h3>
        <div className={styles.glanceGrid}>
          <div className={styles.glanceItem}>
            <div className={styles.glanceIcon}>🚁</div>
            <h4>Autonomous Surveying</h4>
          </div>
          <div className={styles.glanceItem}>
            <div className={styles.glanceIcon}>🧠</div>
            <h4>Computer Vision</h4>
          </div>
          <div className={styles.glanceItem}>
            <div className={styles.glanceIcon}>🗺️</div>
            <h4>Digital Twin</h4>
          </div>
          <div className={styles.glanceItem}>
            <div className={styles.glanceIcon}>💧</div>
            <h4>Environmental Sensing</h4>
          </div>
          <div className={styles.glanceItem}>
            <div className={styles.glanceIcon}>🤖</div>
            <h4>Intelligent Management</h4>
          </div>
        </div>
      </section>

      {/* Current Status */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>CURRENT STATUS</h3>
        <div className={styles.statusList}>
          {statusItems.map((item) => (
            <div key={item.name} className={styles.statusRow}>
              <span className={styles.statusName}>{item.name}</span>
              <span className={styles.statusBadgeWrapper}>
                <span className={styles.statusDot} data-type={item.type}></span> {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* The Research Question */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>THE RESEARCH QUESTION</h3>
        <div className={styles.questionBox}>
          <p>
            "Can a continuously updated digital representation of a polyhouse combine spatial information from
            autonomous aerial surveys with real-time environmental data to support intelligent
            agricultural management?"
          </p>
          <div className={styles.questionAction}>
            <Link href="/research-question" className={styles.linkButton}>Explore &rarr;</Link>
          </div>
        </div>
      </section>

      {/* How the Research Connects */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>HOW THE RESEARCH CONNECTS</h3>
        <div className={styles.connectionFlow}>
          <div className={styles.connItem}>PHYSICAL WORLD</div>
          <div className={styles.connArrow}>&darr;</div>
          <div className={styles.connItem}>Drone + Sensors</div>
          <div className={styles.connArrow}>&darr;</div>
          <div className={styles.connItem}>Data Layer</div>
          <div className={styles.connArrow}>&darr;</div>
          <div className={styles.connItem}>AI / Vision</div>
          <div className={styles.connArrow}>&darr;</div>
          <div className={styles.connItemHighlight}>DIGITAL TWIN</div>
          <div className={styles.connArrow}>&darr;</div>
          <div className={styles.connItem}>Intelligent Decisions</div>
        </div>
      </section>

      {/* Latest Research */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>LATEST RESEARCH</h3>
        <div className={styles.latestGrid}>
          <div className={styles.latestCard}>
            <h4>Autonomous Survey</h4>
            <div className={styles.divider}></div>
            <p>ROS-based simulation</p>
            <p className={styles.latestStatus}>Status: Active</p>
          </div>
          <div className={styles.latestCard}>
            <h4>Mission Protocol</h4>
            <div className={styles.divider}></div>
            <p>Frame + telemetry</p>
            <p className={styles.latestStatus}>Status: Designed</p>
          </div>
        </div>
        <div className={styles.centerAction}>
          <Link href="/experiments" className={styles.secondaryButton}>View Experiments</Link>
        </div>
      </section>

      {/* Team */}
      <section className={styles.teamSection}>
        <h3 className={styles.sectionTitle}>BUILT BY TEAM LOGIC LOOP</h3>
        <p className={styles.teamNames}>Rashel &middot; Moumita &middot; Sahid &middot; Bitupan</p>
      </section>
    </div>
  );
}
