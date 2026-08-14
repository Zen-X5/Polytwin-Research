import styles from './architecture.module.css';

export default function Architecture() {
  return (
    <div>
      <section>
        <h1>Research Architecture</h1>
        <p>
          The architecture connects the physical polyhouse environment to the
          intelligent management system through a sequence of observation,
          processing, and state representation layers.
        </p>

        <div className={styles.diagramContainer}>
          <pre className={styles.diagram}>
{`                    PHYSICAL POLYHOUSE
                           │
              ┌────────────┴────────────┐
              ↓                         ↓
       DRONE OBSERVATION          IoT SENSING
              │                         │
       Images + Pose              Sensor Data
              │                         │
              └────────────┬────────────┘
                           ↓
                    DATA / PROCESSING
                           │
                ┌──────────┴──────────┐
                ↓                     ↓
          COMPUTER VISION       SENSOR PROCESSING
                │                     │
                └──────────┬──────────┘
                           ↓
                     DIGITAL TWIN
                  ─────────────────
                  Spatial State
                  Environmental State
                  Polyhouse Context
                           │
                           ↓
                 INTELLIGENCE LAYER
                           │
                ┌──────────┴──────────┐
                ↓                     ↓
          IRRIGATION            VENTILATION
         RECOMMENDATION         RECOMMENDATION`}
          </pre>
        </div>

        <div className={styles.callout}>
          <p>
            The digital twin acts as the common state representation connecting
            spatial observations with environmental intelligence.
          </p>
        </div>
      </section>
    </div>
  );
}
