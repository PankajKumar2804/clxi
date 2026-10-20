# CLXI: Project Pitch & Submission Description

**Project Title**: CLXI — The Player-Centric Match Reconstruction & Technique Intelligence Engine  
**Tagline**: *"Get into spec of sport & it's a Goal"*  
**Hackathon Challenge**: The Synthetic Match Insights Engine for Premier League Studio (Microsoft & Premier League)  
**Creation Date**: October 19–20, 2026  
**Keywords**: `Microsoft-Decision-1`, `Match Reconstruction`, `Turning-Point Detection`, `Auto-Eventing`  

---

## 1. Short Elevator Pitch (Under 100 Words)
**CLXI** bridges elite Premier League studio match reconstruction with grassroots player development. Using synthetic match telemetry and phone/camera video analysis, CLXI explains football *beyond the scoreline* by turning everyday practice clips and match events into explainable technique biomechanics, turning-point reconstructions, and non-medical workload risk signals. 

Powered by Microsoft Azure AI Foundry, Semantic Kernel patterns, and high-frequency synthetic football event streams, CLXI empowers broadcasters with synchronized AR telestration and automated multilingual recaps, while giving overloaded coaches and players instant "Fix This First" cues and tailored drill cards in under 60 seconds.

---

## 2. What Problem Does It Solve?
1. **The Broadcaster & Studio Problem**: Traditional broadcasts show static scores or isolated statistics (possession %, raw shot counts) that fail to explain *why* pivotal moments happened. Studios lack real-time biomechanical and spatiotemporal reconstruction to explain the precise physical and tactical factors behind game-winning strikes, line-breaking passes, or defensive transition breakdowns.
2. **The Coach & Player Problem**: Grassroots coaches running crowded team practices (U12–U18) are overloaded and cannot consistently deliver individualized, in-the-moment biomechanical feedback. Subtle form issues (e.g., plant foot placement, un-locked ankles) persist and slow improvement, while sudden unmonitored workload spikes silently increase overuse injury risks.

---

## 3. What Did We Build?
A unified, responsive full-stack platform featuring a 5-stage pipeline:
1. **Ingest**: Synthetic spatiotemporal match event streams ($x,y$ pitch coordinates, line-breaking passes, pressure intensity) + practice video clips (instep drive shot, inside-foot pass, first touch).
2. **Interpret**: Computer vision pose kinematics (plant foot distance, pelvic hip rotation angle, follow-through) + speed metrics (ball velocity up to 114.7 km/h, pass difficulty rating).
3. **Explain**: Causal Multi-Agent Swarm (**Tactical Observer**, **Causal Explainer**, **Coach Agent**, **Studio Narrative Director**) attributing *why* moments unfolded.
4. **Render**: Synchronized, machine-readable broadcast lower-thirds (`LOWER_THIRD_TACTICAL_FLASH`, `AR_MARKER_TELESTRATOR`) + interactive video AR skeleton playback.
5. **Personalize**:
   - **Premier League Studio Mode**: Match reconstruction, Control vs. Chaos ($CvC$) index, and multilingual recaps (**English, Spanish, French, Japanese**).
   - **Player & Coach Mode**: Objective Technique Score ($0–100$), prioritized 1–3 "Fix This First" action cards, tailored drill cards, and side-by-side progression tracking.
   - **Coach Workload Dashboard**: Session-RPE workload tracking, Acute-to-Chronic Workload Ratios (ACWR), and "Watch Workload" early warning flags (strictly non-medical).

---

## 4. Microsoft & Azure Technologies Used
- **Microsoft Azure AI Foundry & OpenAI Models**: High-reasoning agentic orchestration powering causal root-cause explanations and multilingual broadcast storytelling.
- **Semantic Kernel Architecture**: Multi-agent collaborative swarm coordinating sensory perception, causal diagnostics, and presentation synthesis.
- **Azure App Service & Azure Static Web Apps**: Host-ready architecture for fast, global, low-latency streaming of telemetry payloads.
- **Azure Cosmos DB Vector Search Pattern**: Architectural pattern for fast spatiotemporal match scenario retrieval and historical similarity clustering.

---

## 5. Strict Hackathon Data Requirement Compliance
- **Requirement**: *"Projects must use synthetic, football-realistic data. No real Premier League match data is redistributed to participants."*
- **CLXI Implementation**:
  - **100% Synthetic Telemetry**: All match events, $x,y$ pitch coordinate vectors, shot speeds, passing angles, and player tracking positions are computed using our first-party synthetic telemetry physics generator (`backend/simulator.py`).
  - **Zero Proprietary Data Redistribution**: No proprietary Premier League telemetry feeds, event logs, or tracking datasets are distributed or bundled with this codebase.
  - **Football-Realistic Calibration**: Coordinate spaces ($105\text{m} \times 68\text{m}$ pitch dimensions) and physics models (instep drive plant foot offsets of $18.2\text{ cm}$, ball speeds of $114.7\text{ km/h}$) strictly emulate elite football realism.
