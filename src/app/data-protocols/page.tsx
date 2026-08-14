"use client";

import { useState } from "react";
import styles from "./protocols.module.css";

export default function DataProtocols() {
  const [activeTab, setActiveTab] = useState("frame");

  const tabs = [
    { id: "frame", label: "SurveyFrame Schema" },
    { id: "telemetry", label: "TelemetryLog Schema" },
    { id: "event", label: "MissionEvent Schema" },
  ];

  return (
    <div style={{ paddingBottom: "var(--spacing-3xl)" }}>
      <section>
        <h1>Data & Message Protocols</h1>
        <p>Database Schemas (Mongoose) for data exchange and storage between the drone observation layer and the digital twin.</p>

        <div className={styles.tabsContainer}>
          <div className={styles.tabList}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`${styles.tabButton} ${activeTab === tab.id ? styles.active : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={styles.tabContent}>
            {activeTab === "frame" && (
              <div>
                <h3>SurveyFrame Schema</h3>
                <p>Stores individual frame metadata and the corresponding drone pose/camera intrinsics at the time of capture.</p>
                <pre>
{`{
  missionId: { type: String, ref: "Mission", required: true, index: true },
  droneId: { type: String, required: true, index: true },
  frameId: { type: String, required: true },
  sequenceNumber: { type: Number, required: true },
  stage: { type: String, enum: ["perimeter_scan", "interior_scan"], required: true, index: true },
  timestamp: { type: Date, required: true, index: true },

  image: {
    url: { type: String, required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true }
  },

  dronePose: {
    position: {
      xM: { type: Number, required: true },
      yM: { type: Number, required: true },
      zM: { type: Number, required: true }
    },
    orientation: {
      rollDeg: { type: Number, required: true },
      pitchDeg: { type: Number, required: true },
      yawDeg: { type: Number, required: true }
    }
  },

  camera: {
    fovDeg: { type: Number, required: true },
    gimbalPitchDeg: { type: Number, required: true },
    gimbalYawDeg: { type: Number, required: true }
  }
}
// Index: { missionId: 1, frameId: 1 } (unique: true)`}
                </pre>
              </div>
            )}
            
            {activeTab === "telemetry" && (
              <div>
                <h3>TelemetryLog Schema</h3>
                <p>High-frequency state updates from the UAV, stored for playback and spatial alignment.</p>
                <pre>
{`{
  missionId: { type: String, ref: "Mission", required: true, index: true },
  droneId: { type: String, required: true, index: true },
  timestamp: { type: Date, required: true, index: true },
  stage: { type: String, enum: ["perimeter_scan", "interior_scan"], required: true, index: true },

  position: {
    xM: { type: Number, required: true },
    yM: { type: Number, required: true },
    zM: { type: Number, required: true }
  },

  altitudeM: { type: Number, required: true },
  speedMps: { type: Number, required: true },
  headingDeg: { type: Number, required: true },
  batteryPercent: { type: Number, required: true, min: 0, max: 100 }
}`}
                </pre>
              </div>
            )}

            {activeTab === "event" && (
              <div>
                <h3>MissionEvent Schema</h3>
                <p>Standardized events emitted during the drone's lifecycle, marking transitions and statistics.</p>
                <pre>
{`{
  missionId: { type: String, ref: "Mission", required: true, index: true },
  droneId: { type: String, required: true, index: true },
  
  eventType: {
    type: String,
    enum: [
      "takeoff_started",
      "perimeter_scan_started",
      "perimeter_scan_completed",
      "interior_scan_started",
      "interior_scan_completed",
      "landing_started",
      "landing_completed",
      "mission_completed"
    ],
    required: true,
    index: true
  },

  stage: {
    type: String,
    enum: ["perimeter_scan", "interior_scan", "landing", null],
    default: null
  },

  timestamp: { type: Date, required: true, index: true },

  statistics: {
    framesCaptured: { type: Number, default: null },
    flightDistanceM: { type: Number, default: null },
    durationSeconds: { type: Number, default: null },
    coveragePercent: { type: Number, default: null }
  }
}`}
                </pre>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
