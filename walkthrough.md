# Walkthrough: CLXI Studio & Technique Engine
**Challenge**: *Premier League Match Intelligence · The Synthetic Match Insights Engine* (Microsoft Azure AI & Premier League)  
**System**: CLXI — The Player-Centric Match Reconstruction & Technique Intelligence Engine  
**Tagline**: *"Get into spec of sport & it's a Goal"*  
**Author**: Amra (Principal Software Engineer & Solution Architect)  
**Date**: October 20, 2026  
**Data Compliance**: 100% Synthetic, Football-Realistic Match Telemetry (Zero proprietary data redistribution)  

---

## 1. What Was Built & Accomplished

We designed, engineered, and verified an end-to-end, production-ready solution that bridges the Premier League Studio Hackathon requirements with the CLXI vision:

### A. Core Architecture & Pipeline
1. **Stage (a) - Multi-Source Ingestion**:
   - Spatiotemporal synthetic football match telemetry simulator (`backend/simulator.py`) generating realistic $x,y$ pitch events, player tracking, and ball speeds.
   - Video clip ingestion registry (`backend/vision_engine.py`) pre-loaded with open-source practice footage for **Instep Drive Shot**, **Inside-Foot Pass**, and **First Touch**.
2. **Stage (b) - Biomechanical & Tactical Interpretation**:
   - Pose kinematics engine measuring plant foot offset ($15-20\text{ cm}$ target), pelvic hip rotation ($50-65^\circ$), ankle lock, and ball strike speed up to $114.7\text{ km/h}$.
   - Game rhythm index: **Control vs. Chaos ($CvC$) Index** ($0-100\%$) tracking turnover volatility.
   - Sports-science validated Session-RPE Workload Engine (`backend/workload_engine.py`) calculating Acute-to-Chronic Workload Ratios (ACWR).
3. **Stage (c) - Causal Explainability & Turning-Point Detection**:
   - `backend/turning_point_engine.py`: Reconstructs match turning points (e.g. Haaland 88:19 winner, Saka 23:14 press evasion) pairing tactical context with micro-biomechanical strike analysis.
   - Multi-Agent Swarm (`backend/agents/`):
     - `observer_agent.py`: Identifies physical technique flaws and tactical anomalies.
     - `causal_agent.py`: Explains *why* the error or turning point occurred.
     - `coach_agent.py`: Generates 1–3 prioritized "Fix This First" cues and tailored drill cards.
     - `studio_agent.py`: Produces broadcast lower-thirds and multilingual commentary.
4. **Stage (d) - Synchronized Broadcast & Web Rendering**:
   - Emits standardized, machine-readable JSON payloads conforming to broadcast rendering partner contracts.
   - Interactive SVG/Canvas soccer pitch telestrator and video AR skeleton overlays.
5. **Stage (e) - Hyper-Personalization & Global Multilingual Reach**:
   - Three dedicated operating modes: **Studio Turning Points**, **Player Technique & AR**, and **Coach Workload Watch**.
   - Real-time multilingual narrative generation across **English, Spanish, French, and Japanese**.

---

## 2. Test & Verification Summary

### Automated Unit Test Suite (`tests/test_backend.py`)
- Executed `python -m unittest tests.test_backend`.
- **Results**: `5/5 tests passed in 0.000s (OK)`:
  - `test_vision_engine_analysis`: Verified joint coordinates, plant foot offset alerts (`28.5cm TOO_FAR`), and score computation.
  - `test_synthetic_match_simulator`: Verified $CvC$ index computation and sprint threshold alerts ($>32\text{ km/h}$).
  - `test_turning_point_engine`: Verified turning points with AR marker reconstructions.
  - `test_workload_engine_and_disclaimer`: Verified ACWR spike calculations and non-medical safety disclosures.
  - `test_multi_agent_pipeline`: Verified multi-agent causal explanations and multilingual storytelling across EN, ES, FR, JA.

### Live Browser & User Experience Verification (Browser Subagent)
- The application was deployed and verified live in the browser at `http://127.0.0.1:8000/`.
- Verified key user flows:
  - Seamless navigation between the 3 modes (*Studio*, *Technique*, *Workload*).
  - Turning-point switching updates the pitch vectors and lower-third graphics in real time.
  - Language dropdown immediately translates commentator prompters into Spanish, French, or Japanese.
  - Video player renders dynamic AR skeleton joints and callout markers.
  - Workload calculator dynamically updates projected ACWR and alert badges.
- **Recording Artifact**: Full browser recording session saved to [clxi_demo_1792486900515.webp](file:///C:/Users/panka/.gemini/antigravity-ide/brain/3e690c91-d9f1-4270-800d-a62a556e1e9d/clxi_demo_1792486900515.webp).

---

## 3. Submission Artifacts Created

| Artifact | File Link | Purpose |
| :--- | :--- | :--- |
| **Product Specification** | [spec.md](file:///C:/Users/panka/.gemini/antigravity-ide/scratch/clxi-engine/spec.md) | Formal requirements and 5-stage pipeline specification |
| **High-Level Design** | [hld.md](file:///C:/Users/panka/.gemini/antigravity-ide/scratch/clxi-engine/hld.md) | Component architecture, data models, and trade-off decisions |
| **Implementation Plan** | [implementation_plan.md](file:///C:/Users/panka/.gemini/antigravity-ide/scratch/clxi-engine/implementation_plan.md) | Phased roadmap and acceptance criteria |
| **Elevator Pitch & Tech Description** | [pitch.md](file:///C:/Users/panka/.gemini/antigravity-ide/scratch/clxi-engine/pitch.md) | Hackathon submission elevator pitch and Azure tech alignment |
| **2-Minute Demo Video Script** | [video_script.md](file:///C:/Users/panka/.gemini/antigravity-ide/scratch/clxi-engine/video_script.md) | Storyboard and second-by-second narration under 2:00 |
| **Public GitHub README** | [README.md](file:///C:/Users/panka/.gemini/antigravity-ide/scratch/clxi-engine/README.md) | Complete documentation with quickstart, architecture, and rubrics |

---

## 4. How the User Can Verify Locally

1. Open your browser to **`http://127.0.0.1:8000/`** (the backend server is active in the background).
2. **Test Studio Mode**:
   - Click the turning point buttons: *"88:19 · Haaland Instep Strike"* or *"23:14 · Saka Press Evasion"*.
   - Toggle the Lower-Third broadcast overlay with the pill button.
   - Change the language selector to **Español** or **日本語** to verify instant live recap translation.
3. **Test Technique Mode**:
   - Click the **Player Technique & AR** tab.
   - Switch between **Instep Drive**, **Inside-Foot Pass**, and **First Touch**.
   - Toggle the **AR Joint Skeleton** and **Kinetic Vectors** buttons.
   - Review the prioritized *"Fix This First"* cues and tailored drill card.
4. **Test Workload Mode**:
   - Click the **Coach Workload Watch** tab.
   - Review the squad monitoring table with ACWR indicators.
   - Adjust the **Duration** and **RPE** sliders to test the interactive check-in calculator.
