import styles from './drone.module.css';

export default function DroneSurvey() {
  return (
    <div>
      <section>
        <h1>Drone Survey Research</h1>
        <p>The autonomous aerial survey is the primary physical observation mechanism for the Polyhouse Digital Twin.</p>

        <div className={styles.contentGrid}>
          <div className={styles.lifecycle}>
            <h3>Mission Lifecycle</h3>
            <div className={styles.flow}>
              <div className={styles.step}>TAKEOFF</div>
              <div className={styles.arrow}>&darr;</div>
              <div className={styles.step}>PERIMETER SCAN</div>
              <div className={styles.arrow}>&darr;</div>
              <div className={styles.stepData}>PERIMETER TELEMETRY + FRAMES</div>
              <div className={styles.arrow}>&darr;</div>
              <div className={styles.step}>PERIMETER COMPLETE</div>
              <div className={styles.arrow}>&darr;</div>
              <div className={styles.step}>INTERIOR SCAN</div>
              <div className={styles.arrow}>&darr;</div>
              <div className={styles.stepData}>INTERIOR TELEMETRY + FRAMES</div>
              <div className={styles.arrow}>&darr;</div>
              <div className={styles.step}>INTERIOR COMPLETE</div>
              <div className={styles.arrow}>&darr;</div>
              <div className={styles.step}>LANDING</div>
              <div className={styles.arrow}>&darr;</div>
              <div className={styles.step}>LANDED</div>
              <div className={styles.arrow}>&darr;</div>
              <div className={styles.step}>MISSION COMPLETE</div>
            </div>
          </div>

          <div className={styles.protocol}>
            <h3>Message Exchange Handshake Protocol</h3>
            <p>Example of mission stage completion events dispatched by the drone to the data layer:</p>

            <h4>Event: Takeoff</h4>
            <p>Drone Agent sends the takeoff notification when the survey starts.</p>
            <pre>
              {`// Drone Agent Sends:
{
  "mission_id": "66bc1234567890abcdef1234",
  "drone_id": "DRONE-001",
  "status": "taking_off",
  "timestamp": "2026-08-13T10:30:00.000Z"
}

// Digital Twin Server Responds:
{
  "success": true,
  "mission_id": "66bc1234567890abcdef1234",
  "status": "taking_off"
}`}
            </pre>

            <h4>Event: Perimeter Scan Started</h4>
            <p>Drone Agent sends the airborne status once planned altitude is reached.</p>
            <pre>
              {`// Drone Agent Sends:
{
  "mission_id": "66bc1234567890abcdef1234",
  "drone_id": "DRONE-001",
  "stage": "perimeter_scan",
  "status": "started",
  "timestamp": "2026-08-13T10:30:08.000Z"
}

// Digital Twin Server Responds:
{
  "success": true,
  "mission_id": "66bc1234567890abcdef1234",
  "stage": "perimeter_scan",
  "status": "started"
}`}
            </pre>

            <h4>Event: Perimeter/Interior Telemetry + Frames (Parallel)</h4>
            <p>Live telemetry streams every 200–500 ms. Frame captures stream concurrently.</p>
            <pre>
              {`// Drone Agent Sends (Telemetry):
{
  "mission_id": "66bc1234567890abcdef1234",
  "drone_id": "DRONE-001",
  "timestamp": "2026-08-13T10:30:12.500Z",
  "stage": "perimeter_scan",
  "position": { "x_m": 3.2, "y_m": 0.1, "z_m": 4.0 },
  "altitude_m": 4.0,
  "speed_mps": 1.2,
  "heading_deg": 90.0,
  "battery_percent": 98.9
}
// Note: Digital Twin Server doesn't need to send acknowledgement for every telemetry packet.

// Drone Agent Sends (Frame Capture):
{
  "mission_id": "66bc1234567890abcdef1234",
  "drone_id": "DRONE-001",
  "frame_id": "F-000001",
  "sequence_number": 1,
  "stage": "perimeter_scan",
  "timestamp": "2026-08-13T10:30:13.200Z",
  "image": { "url": "/media/surveys/...", "width": 1920, "height": 1080 },
  "drone_pose": { ... },
  "camera": { ... }
}

// Digital Twin Server Responds:
{
  "success": true,
  "mission_id": "66bc1234567890abcdef1234",
  "frame_id": "F-000001",
  "stored": true
}`}
            </pre>

            <h4>Event: Perimeter Scan Completion</h4>
            <p>Sent when the Perimeter scan stage finishes before moving to the next.</p>
            <pre>
              {`// Drone Agent Sends:
{
  "mission_id": "66bc1234567890abcdef1234",
  "drone_id": "DRONE-001",
  "stage": "perimeter_scan",
  "status": "completed",
  "timestamp": "2026-08-13T10:31:35.000Z",
  "statistics": { "frames_captured": 64, "flight_distance_m": 82.4, "duration_seconds": 95 }
}

// Digital Twin Server Responds:
{
  "success": true,
  "mission_id": "66bc1234567890abcdef1234",
  "stage": "perimeter_scan",
  "status": "completed"
}`}
            </pre>

            <p>Similar handshake mechanisms govern the Interior Scan, Landing, and Final Mission Completion events. This strict protocol ensures that the digital twin waits for complete data sets before attempting spatial reconstruction, preventing fragmented state updates.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
