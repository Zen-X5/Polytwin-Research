import styles from './log.module.css';

export default function ResearchLog() {
  const logs = [
    {
      date: "AUG 2026",
      items: [
        "Drone communication protocol defined",
        "Perimeter scan simulation",
        "Interior scan simulation",
        "Frame metadata schema",
        "Digital twin architecture",
        "Sensor simulation"
      ],
      current: true
    },
    {
      date: "v0.2",
      items: ["Vision pipeline"],
      current: false
    },
    {
      date: "v0.3",
      items: ["Twin reconstruction"],
      current: false
    },
    {
      date: "v0.4",
      items: ["Sensor fusion"],
      current: false
    }
  ];

  return (
    <div>
      <section>
        <h1>Research Log</h1>
        <p>A timeline of the PolyTwin project milestones and iterations.</p>

        <div className={styles.timeline}>
          {logs.map((log, index) => (
            <div key={index} className={`${styles.timelineGroup} ${log.current ? styles.current : ''}`}>
              <div className={styles.date}>{log.date}</div>
              <div className={styles.line}></div>
              <ul className={styles.items}>
                {log.items.map((item, i) => (
                  <li key={i} className={styles.item}>
                    <span className={styles.bullet}></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
