# CLXI: Studio & Technique Intelligence Engine
> *"Get into spec of sport & it's a Goal"*

[![Microsoft Azure](https://img.shields.io/badge/Microsoft-Azure_AI_Foundry-0078D4?logo=microsoftazure&logoColor=white)](https://azure.microsoft.com/)
[![Premier League](https://img.shields.io/badge/Premier_League-Inside_the_Game-38003C?logo=premierleague&logoColor=white)](https://www.premierleague.com/)
[![Python](https://img.shields.io/badge/Python-3.13+-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.151-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-00FF87.svg)](LICENSE)

An AI-powered match reconstruction and technique intelligence platform built for the **Inside the Game: Developer Hackathon** hosted by **Microsoft and the Premier League**.

---

## 🌟 The Vision
Football stories do not start and end with the scoreline. **CLXI** bridges elite Premier League studio match reconstruction with grassroots athlete technique development:
1. **For Broadcast Studios & Streaming Platforms**: Explains *why* pivotal match turning points happened through spatiotemporal telemetry, ball strike velocity up to 114.7 km/h, Control vs. Chaos ($CvC$) game rhythm metrics, and synchronized AR broadcast lower-third payloads.
2. **For Youth Coaches & Athletes (U12–U18)**: Converts everyday practice video captured on any phone or camera into objective Technique Scores, 1–3 prioritized "Fix This First" cues, tailored drill cards, and non-medical workload watch signals to prevent overuse strain.

---

## 🛡️ Hackathon Data Requirement Compliance
> **Mandatory Compliance**: *"Projects must use synthetic, football-realistic data. No real Premier League match data is redistributed to participants."*

- **100% Synthetic Telemetry**: All match coordinates, spatiotemporal tracking streams, pass difficulty vectors, ball strike velocities, and turning-point sequences are synthetically generated using first-party physics and kinematic models (`backend/simulator.py` and `backend/spatial_calculations.py`).
- **Zero Proprietary Data Redistribution**: No proprietary Premier League tracking, event, or broadcast feeds are redistributed, bundled, or required. All video demonstrations utilize royalty-free practice clips or user-uploaded video.
- **Bioméchanically & Football-Realistic**: Synthetic events are mathematically calibrated against published sports biomechanics standards (instep drive plant foot distances of 15–25 cm, strike speeds of 70–130 km/h, and high-press turnover spatial densities) to mirror elite Premier League match realism.

## 🏗️ 5-Stage Pipeline Architecture

```mermaid
flowchart LR
    A["Stage (a): Ingest<br/>Video Clips & Synthetic Match Telemetry"] --> B["Stage (b): Interpret<br/>Pose AR Markers, Speed & Pass Difficulty"]
    B --> C["Stage (c): Explain<br/>Turning-Point & Technique Root-Cause"]
    C --> D["Stage (d): Render<br/>Studio AR Telestrator & Coach Dashboard"]
    D --> E["Stage (e): Personalize<br/>Studio Mode, Coach Mode, Player Mode & Multilingual"]
```

1. **Ingest (Stage a)**: Ingests synthetic spatiotemporal match events ($x,y$ pitch coordinates, line-breaking passes, pressure intensity) + practice video clips for Instep Drive Shot, Inside-Foot Pass, and First Touch.
2. **Interpret (Stage b)**: Extracts pose kinematics (plant foot offset distance, pelvic hip rotation, ankle lock) and speed metrics (shot speed $70-130\text{ km/h}$, pass difficulty rating $0.0-1.0$).
3. **Explain (Stage c)**: Multi-Agent Swarm (**Observer Agent**, **Causal Intelligence Agent**, **Coach Agent**, **Studio Agent**) articulates the root cause of errors and turning points rather than merely reporting outcomes.
4. **Render (Stage d)**: Emits synchronized, machine-readable broadcast overlays (`LOWER_THIRD_TACTICAL_FLASH`, `AR_MARKER_TELESTRATOR`) and interactive video canvas overlays.
5. **Personalize (Stage e)**: Delivers distinct experiences for studio analysts, coaches, and players, with real-time natural language synthesis in **English, Spanish, French, and Japanese**.

---

## 🚀 Quickstart

### Prerequisites
- Python 3.10+
- Modern Web Browser (Edge, Chrome, Safari, Firefox)

### 1. Clone & Install
```bash
git clone https://github.com/your-username/clxi-engine.git
cd clxi-engine
pip install fastapi uvicorn pydantic
```

### 2. Run the Engine
```bash
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```
Open your browser to: **`http://127.0.0.1:8000/`**

### 3. Run Test Suite
```bash
python -m unittest tests.test_backend
```

---

## 📊 Core Feature Matrix

| Feature | Studio & Broadcast Lens | Player & Coach Development Lens |
| :--- | :--- | :--- |
| **Match Reconstruction** | Turning-point detection (e.g. Haaland 88:19 goal, Saka 23:14 press evasion) | Practice clip analysis (Instep drive, inside-foot pass, first touch) |
| **Biomechanical Telemetry** | Optimal plant foot anchor (18.2cm) under 88% defensive pressure | Plant foot offset alert (`28.5cm TOO_FAR`), hip rotation degrees |
| **Causal Reasoning** | Explains why transitions succeeded or broke down | Root-cause breakdown of shot trajectory errors |
| **Actionable Outputs** | Machine-readable lower-third and AR telestrator payloads | Objective score (0-100), prioritized cues, tailored drill cards |
| **Game Rhythm / Workload** | Control vs. Chaos ($CvC$) volatility index | Acute-to-Chronic Workload Ratio (ACWR) watch flags (non-medical) |
| **Global Accessibility** | Simultaneous live recaps in English, Spanish, French, Japanese | Universal plain-language cues for youth players |

---

## 🔒 Safety & Non-Medical Policy
CLXI complies strictly with health and safety ethics guidelines. All workload and fatigue metrics are based on the sports-science validated Session-RPE (Foster sRPE) framework and are explicitly labeled as **training volume management guidance**, not clinical medical diagnosis.

---

## 🏆 Hackathon Judging Rubric Alignment

1. **Technological Implementation (20%)**: Robust Python FastAPI service, zero-dependency high-craft UI, clean REST contracts, and comprehensive unit tests.
2. **Agentic Design & Innovation (20%)**: 4-agent collaborative swarm (Observer $\to$ Causal $\to$ Coach $\to$ Studio) implementing the Microsoft Semantic Kernel pattern.
3. **Real-World Impact & Applicability (20%)**: Bridges the multibillion-dollar broadcast sector with grassroots soccer development for millions of youth athletes.
4. **User Experience & Presentation (20%)**: Luxury dark Premier League broadcast aesthetic, interactive pitch telestrator, video AR skeletons, and side-by-side progression.
5. **Adherence to Category (20%)**: 100% compliant with *The Synthetic Match Insights Engine for Premier League Studio* brief, including synthetic data realism and the 5-stage pipeline.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
