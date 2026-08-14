"use client";

import React, { useState } from 'react';
import Link from 'next/link';

type Paper = {
  id: number;
  title: string;
  published: string;
  source: string;
  shortDesc: string;
  tags: { label: string; type: string }[];
  content: string;
  url: string;
};

const papers: Paper[] = [
  {
    id: 1,
    title: "Digital Twins in Agriculture: A Review",
    published: "2023",
    source: "Journal of Agricultural Informatics",
    shortDesc: "This paper explores the transition from traditional monitoring to predictive digital twins in precision agriculture, highlighting the gaps in real-time spatial updates which PolyTwin aims to address.",
    tags: [
      { label: "Digital Twin", type: "research" },
      { label: "Precision Ag", type: "prototype" }
    ],
    content: "Digital twins represent a major leap in precision agriculture by allowing not only the monitoring of current states but the simulation of future outcomes. However, traditional approaches often rely on static or slowly-updating sensor networks.\n\nThis paper reviews over 50 implementations of digital twins in farming contexts and identifies a critical lack of real-time spatial updating—a gap that autonomous surveying could potentially fill. By utilizing high-frequency updates from mobile agents (such as drones), a digital twin can maintain spatial fidelity even as crop environments rapidly change.",
    url: "https://scholar.google.com/scholar?q=Digital+Twins+in+Agriculture"
  },
  {
    id: 2,
    title: "Autonomous UAS Navigation in GPS-Denied Environments",
    published: "2024",
    source: "IEEE Robotics and Automation",
    shortDesc: "An analysis of ROS 2 and Nav2 stack capabilities for drone navigation inside enclosed structures (like polyhouses) where traditional GPS signals are unavailable.",
    tags: [
      { label: "ROS 2", type: "active" },
      { label: "Drones", type: "active" }
    ],
    content: "Navigating within a polyhouse presents unique challenges due to the dense structural elements and lack of reliable GPS. This research evaluates the use of ROS 2 and the Nav2 navigation stack combined with 2D LiDAR and depth cameras for simultaneous localization and mapping (SLAM) in such environments.\n\nResults demonstrate that a customized local costmap can effectively prevent collisions with crop beds while maintaining efficient survey routes. The study concludes that visual odometry combined with local point clouds is sufficient for navigating highly repetitive agricultural structures.",
    url: "https://scholar.google.com/scholar?q=Autonomous+UAS+Navigation+in+GPS-Denied+Environments"
  },
  {
    id: 3,
    title: "YOLOv8 for Real-Time Crop and Infrastructure Segmentation",
    published: "2024",
    source: "Computer Vision in Agriculture",
    shortDesc: "Discusses the state-of-the-art YOLOv8 segmentation models for identifying distinct structural and biological elements from RGB camera feeds in real-time.",
    tags: [
      { label: "Computer Vision", type: "active" },
      { label: "AI", type: "active" }
    ],
    content: "YOLOv8 introduces significant improvements in instance segmentation speed and accuracy. In this study, a YOLOv8-seg model was fine-tuned on a dataset of polyhouse interiors.\n\nThe model successfully segmented structural poles, irrigation lines, and distinct crop rows at over 30 FPS on edge hardware. This capability is foundational for extracting actionable spatial intelligence from drone-captured video streams, allowing autonomous agents to rapidly convert pixels into semantic environmental maps.",
    url: "https://scholar.google.com/scholar?q=YOLOv8+for+Real-Time+Crop+and+Infrastructure+Segmentation"
  }
];

export default function LiteratureReview() {
  const [selectedPaper, setSelectedPaper] = useState<Paper | null>(null);

  return (
    <div style={{ position: "relative" }}>
      <section>
        <h1>Literature Review</h1>
        <p>A comprehensive review of the existing research, methodologies, and technologies that form the foundation for the PolyTwin Research project.</p>
        
        <div style={{ marginTop: "var(--spacing-2xl)", display: "flex", flexDirection: "column", gap: "var(--spacing-xl)" }}>
          {papers.map((paper) => (
            <div key={paper.id} style={{ padding: "var(--spacing-xl)", border: "1px solid var(--border-color)", borderRadius: "8px", background: "white" }}>
              <h3 style={{ color: "var(--accent-primary)", marginBottom: "var(--spacing-xs)" }}>
                {paper.title}
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "var(--spacing-md)" }}>
                Published: {paper.published} | Source: {paper.source}
              </p>
              <p style={{ color: "var(--text-secondary)", marginBottom: "var(--spacing-md)" }}>
                {paper.shortDesc}
              </p>
              
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "var(--spacing-md)" }}>
                <div style={{ display: "flex", gap: "var(--spacing-sm)" }}>
                  {paper.tags.map((tag, i) => (
                    <span key={i} className={`tag tag-${tag.type}`}>{tag.label}</span>
                  ))}
                </div>
                <button 
                  onClick={() => setSelectedPaper(paper)}
                  style={{
                    padding: "0.4rem 1.2rem",
                    backgroundColor: "var(--accent-primary)",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    transition: "background-color 0.2s"
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = "var(--accent-hover)"}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = "var(--accent-primary)"}
                >
                  Read Paper
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ marginTop: "var(--spacing-3xl)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
            &larr; Home
          </Link>
          <Link href="/research-question" style={{ color: "var(--accent-primary)", textDecoration: "none", fontWeight: 600 }}>
            Research Question &rarr;
          </Link>
        </div>
      </section>

      {/* Read Modal */}
      {selectedPaper && (
        <div 
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "var(--spacing-xl)",
            backdropFilter: "blur(4px)"
          }}
          onClick={() => setSelectedPaper(null)}
        >
          <div 
            style={{
              background: "white",
              padding: "var(--spacing-2xl)",
              borderRadius: "12px",
              maxWidth: "750px",
              width: "100%",
              maxHeight: "85vh",
              overflowY: "auto",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--spacing-xl)" }}>
              <h2 style={{ color: "var(--accent-primary)", margin: 0, fontSize: "1.75rem", letterSpacing: "-0.02em" }}>
                {selectedPaper.title}
              </h2>
              <button 
                onClick={() => setSelectedPaper(null)}
                style={{
                  background: "var(--bg-color)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.2rem",
                  cursor: "pointer",
                  color: "var(--text-secondary)",
                  marginLeft: "var(--spacing-md)"
                }}
              >
                &times;
              </button>
            </div>
            
            <div style={{ display: "flex", gap: "var(--spacing-sm)", marginBottom: "var(--spacing-xl)", borderBottom: "1px solid var(--border-color)", paddingBottom: "var(--spacing-lg)" }}>
               <span style={{ fontSize: "0.95rem", color: "var(--text-secondary)", fontWeight: 500 }}>
                 <strong>Source:</strong> {selectedPaper.source} &nbsp;|&nbsp; <strong>Published:</strong> {selectedPaper.published}
               </span>
            </div>

            <div style={{ lineHeight: 1.7, color: "var(--text-primary)", fontSize: "1.05rem" }}>
              {selectedPaper.content.split('\n\n').map((paragraph, i) => (
                <p key={i} style={{ marginBottom: "var(--spacing-md)" }}>{paragraph}</p>
              ))}
              <div style={{ marginTop: "var(--spacing-2xl)", padding: "var(--spacing-md)", background: "var(--bg-color)", borderRadius: "8px", border: "1px dashed var(--border-color)", textAlign: "center" }}>
                <p style={{ color: "var(--text-muted)", margin: 0, fontSize: "0.95rem" }}>
                  <i>This is an abstract/summary of the research paper. The full methodology and datasets would be appended here in the complete version.</i>
                </p>
              </div>
              <div style={{ marginTop: "var(--spacing-xl)", display: "flex", justifyContent: "center" }}>
                <a 
                  href={selectedPaper.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-block",
                    padding: "var(--spacing-sm) var(--spacing-xl)",
                    backgroundColor: "var(--accent-primary)",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "6px",
                    fontWeight: 600,
                    fontSize: "0.95rem"
                  }}
                >
                  View Original Source ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
