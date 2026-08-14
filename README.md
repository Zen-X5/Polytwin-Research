# PolyTwin Research Platform

PolyTwin is an experimental research platform designed to build a "Living Digital Twin" of a polyhouse (greenhouse) agricultural environment. 

This repository contains the interactive research documentation and simulation dashboard, which outlines the system architecture, methodology, and live protocols for linking physical environments to digital intelligence.

## 🚀 Research Pillars

The PolyTwin architecture connects the physical world to actionable intelligence through four key layers:

1. **Observation & IoT Sensing:** Integration of drone imagery, telemetry, and distributed environmental sensors (Temperature, Humidity, Soil Moisture VWC, DLI).
2. **AI & Vision Pipeline:** Transforming raw drone observation frames and pose data into structured spatial contexts (object detection, spatial extraction).
3. **Digital Twin:** A continuously updated, machine-readable digital state of the polyhouse, fusing spatial data and environmental telemetry.
4. **Decision Intelligence:** Utilizing the Digital Twin state for automated control (irrigation, ventilation) and crop recommendations.

## 💻 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **UI/Components:** React
- **Styling:** CSS Modules / Vanilla CSS
- **Deployment:** Vercel (Recommended)

## 🛠️ Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. 

## 📂 Project Structure

- `src/app/`: Contains all the Next.js routes and pages (Architecture, AI-Vision, Sensors, Drone Survey, etc.)
- `src/components/`: Reusable React components (e.g., the global Navigation Sidebar)
- `public/`: Static assets, including team photos and architecture diagrams.

## 👥 The Team (Logic Loop)

PolyTwin is being developed by **Logic Loop**, an interdisciplinary research team:
- **Rashel Akhter** - Backend & Data Layer
- **Moumita Baishya** - Frontend & Dashboard
- **Sahid Ahmed** - AI / Vision Research
- **Bitopan Kalita** - ROS & IoT Simulation
