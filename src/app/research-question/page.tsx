"use client";

import React, { useState } from 'react';
import Link from 'next/link';

const faqItems = [
  {
    question: "What is PolyTwin?",
    answer: "PolyTwin is an experimental research platform designed to build a 'Living Digital Twin' for intelligent polyhouse management. It combines autonomous drone surveying, computer vision, and IoT sensor data to create a real-time, spatial representation of agricultural environments."
  },
  {
    question: "Why use a drone for polyhouse surveying?",
    answer: "Drones can autonomously navigate complex indoor environments, capturing high-resolution spatial data and visual imagery that static sensors miss. This allows for frequent, comprehensive updates to the physical state of the crops and infrastructure."
  },
  {
    question: "Is the drone real or simulated?",
    answer: "For the scope of this research phase, the drone and its environment are simulated using ROS 2 and Gazebo. This allows us to safely develop and test the navigation and vision pipelines before deploying to physical hardware."
  },
  {
    question: "What information does the drone send?",
    answer: "The drone transmits real-time telemetry (position, orientation) and RGB camera frames. These frames are processed by an AI vision pipeline to extract spatial bounding boxes of crop beds and structural elements."
  },
  {
    question: "How does the digital twin get updated?",
    answer: "The digital twin acts as a central state manager. It consumes the spatial JSON data from the AI vision pipeline and fuses it with simulated environmental sensor data, continuously updating its internal tree structure representing the polyhouse."
  },
  {
    question: "Are the environmental sensors real?",
    answer: "Currently, environmental sensors (temperature, humidity, soil moisture) are simulated through a virtual IoT backend to test data fusion. The architecture is designed to seamlessly integrate with real MQTT-based sensors in the future."
  },
  {
    question: "Where does AI fit into the architecture?",
    answer: "AI, specifically a custom YOLOv8 model, sits between the drone's raw camera feed and the digital twin. It is responsible for semantic segmentation—identifying what is a crop, what is infrastructure, and precisely where they are located."
  },
  {
    question: "Does the system automatically control irrigation?",
    answer: "Not yet. Currently, the system focuses on 'Decision Intelligence', meaning it highlights areas requiring attention (like a dry crop bed) and provides actionable recommendations to the farmer, rather than executing automated control."
  },
  {
    question: "How is the system evaluated?",
    answer: "Evaluation metrics include navigation success rate, vision pipeline processing speed (FPS), segmentation accuracy (mAP), and the latency of updating the digital twin state. These metrics dictate the viability of the real-time feedback loop."
  }
];

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ borderBottom: "1px solid var(--border-color)", padding: "var(--spacing-md) 0" }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "none",
          border: "none",
          padding: "var(--spacing-sm) 0",
          cursor: "pointer",
          fontSize: "1.05rem",
          fontWeight: 500,
          color: isOpen ? "var(--accent-primary)" : "var(--text-primary)",
          textAlign: "left"
        }}
      >
        <span>{question}</span>
        <span style={{ fontSize: "1.2rem", fontWeight: 300, color: "var(--text-muted)" }}>
          {isOpen ? '−' : '+'}
        </span>
      </button>
      {isOpen && (
        <div style={{ 
          padding: "var(--spacing-md) 0 var(--spacing-sm) 0", 
          color: "var(--text-secondary)",
          lineHeight: 1.6,
          fontSize: "0.95rem"
        }}>
          {answer}
        </div>
      )}
    </div>
  );
}

export default function ResearchQuestion() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", paddingBottom: "var(--spacing-3xl)" }}>
      
      {/* Header */}
      <h1 style={{ marginBottom: "var(--spacing-2xl)" }}>RESEARCH QUESTION</h1>

      {/* Central Question */}
      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <h3 style={{ fontSize: "0.9rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "var(--spacing-md)" }}>
          Central Research Question
        </h3>
        <div
          style={{
            padding: "var(--spacing-xl) var(--spacing-2xl)",
            backgroundColor: "white",
            border: "1px solid var(--border-color)",
            borderLeft: "4px solid var(--accent-primary)",
            borderRadius: "0 8px 8px 0",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)"
          }}
        >
          <p style={{ fontSize: "1.3rem", margin: 0, color: "var(--text-primary)", fontWeight: 500, fontStyle: "italic", lineHeight: 1.5 }}>
            "Can a continuously updated digital representation of a polyhouse combine spatial information from autonomous aerial surveys with real-time environmental data to support intelligent agricultural management?"
          </p>
        </div>
      </section>

      {/* 2x2 Grid of sub-questions */}
      <section style={{ marginBottom: "var(--spacing-3xl)" }}>
        <h3 style={{ fontSize: "0.9rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "var(--spacing-lg)" }}>
          Research Questions
        </h3>
        
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
          gap: "var(--spacing-lg)" 
        }}>
          
          <div style={{ background: "white", border: "1px solid var(--border-color)", padding: "var(--spacing-xl)", borderRadius: "8px" }}>
            <h4 style={{ color: "var(--accent-primary)", marginBottom: "var(--spacing-xs)" }}>RQ1</h4>
            <h3 style={{ marginBottom: "var(--spacing-md)" }}>Spatial Reconstruction</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>Can drone imagery and pose data be converted into useful spatial information?</p>
          </div>

          <div style={{ background: "white", border: "1px solid var(--border-color)", padding: "var(--spacing-xl)", borderRadius: "8px" }}>
            <h4 style={{ color: "var(--accent-primary)", marginBottom: "var(--spacing-xs)" }}>RQ2</h4>
            <h3 style={{ marginBottom: "var(--spacing-md)" }}>Digital Twin</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>How can that information be represented as a continuously updated digital twin?</p>
          </div>

          <div style={{ background: "white", border: "1px solid var(--border-color)", padding: "var(--spacing-xl)", borderRadius: "8px" }}>
            <h4 style={{ color: "var(--accent-primary)", marginBottom: "var(--spacing-xs)" }}>RQ3</h4>
            <h3 style={{ marginBottom: "var(--spacing-md)" }}>Sensor Fusion</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>How can spatial information be combined with temperature, humidity, soil moisture, etc.?</p>
          </div>

          <div style={{ background: "white", border: "1px solid var(--border-color)", padding: "var(--spacing-xl)", borderRadius: "8px" }}>
            <h4 style={{ color: "var(--accent-primary)", marginBottom: "var(--spacing-xs)" }}>RQ4</h4>
            <h3 style={{ marginBottom: "var(--spacing-md)" }}>Decision Intelligence</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>How can this fused twin state be used to drive actionable management decisions?</p>
          </div>

        </div>
      </section>

      {/* Separator */}
      <hr style={{ border: "0", borderTop: "1px solid var(--border-color)", margin: "var(--spacing-3xl) 0" }} />

      {/* FAQ Section */}
      <section>
        <h3 style={{ fontSize: "0.9rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "var(--spacing-lg)" }}>
          Research Questions & Clarifications
        </h3>
        
        <div style={{ background: "white", border: "1px solid var(--border-color)", borderRadius: "8px", padding: "var(--spacing-xl)" }}>
          {faqItems.map((item, index) => (
            <FAQItem key={index} question={item.question} answer={item.answer} />
          ))}
        </div>
      </section>

      {/* Navigation Footer */}
      <div style={{ marginTop: "var(--spacing-3xl)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/literature-review" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
          &larr; Literature Review
        </Link>
        <Link href="/motivation" style={{ color: "var(--accent-primary)", textDecoration: "none", fontWeight: 600 }}>
          Research Motivation &rarr;
        </Link>
      </div>

    </div>
  );
}
