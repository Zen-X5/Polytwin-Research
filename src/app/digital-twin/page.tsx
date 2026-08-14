import styles from './twin.module.css';

export default function DigitalTwin() {
  return (
    <div>
      <section>
        <h1>Digital Twin Research</h1>
        
        <div className={styles.statementBox}>
          <p>
            The digital twin is <strong>not simply a 3D visualization</strong>. It represents the 
            evolving state of the physical polyhouse and provides a common context for 
            spatial and environmental data.
          </p>
        </div>

        <div className={styles.stateContainer}>
          <h3>Twin State Representation</h3>
          <pre className={styles.tree}>
{`Polyhouse
├── Zone A
│   ├── Crop Beds
│   │   ├── Bed A1 (Tomato)
│   │   └── Bed A2 (Tomato)
│   ├── Soil Moisture: 42%
│   └── Temperature: 28.5°C
│
├── Zone B
│   ├── Crop Beds
│   │   ├── Bed B1 (Cucumber)
│   │   └── Bed B2 (Cucumber)
│   ├── Soil Moisture: 38%
│   └── Temperature: 29.1°C
│
└── Infrastructure
    ├── Ventilation
    │   ├── Roof Vent (Open 50%)
    │   └── Side Vent (Closed)
    ├── Irrigation
    │   ├── Drip Line A (Active)
    │   └── Drip Line B (Inactive)
    └── Sensors
        ├── Node 01 (Active)
        └── Node 02 (Active)`}
          </pre>
        </div>

      </section>
    </div>
  );
}
