# Implementation Plan: CLXI Studio & Technique Engine
**Project**: CLXI — The Player-Centric Match Reconstruction & Technique Intelligence Engine  
**Tagline**: *"Get into spec of sport & it's a Goal"*  
**Target Directory**: `C:\Users\panka\.gemini\antigravity-ide\scratch\clxi-engine`  
**Author**: Amra (Principal Software Engineer & Solution Architect)  
**Status**: APPROVED IN PRINCIPLE  

---

## Work Breakdown & Milestones

### Phase 1: Core Biomechanics & Computer Vision Engine (`backend/vision_engine.py`)
- Define key joint kinematic models:
  - Plant foot placement: distance from ball ($10-35\text{ cm}$), angle offset.
  - Hip axis rotation: pelvic torque angle ($30-70^\circ$).
  - Ankle lock firmness & foot angle for inside-foot pass.
  - Chest over ball / body cushioning for first touch.
- Support pre-loaded open-source realistic sample clips for:
  - `instep_drive_shot` (Instep Drive Shot)
  - `inside_foot_pass` (Inside-Foot Pass)
  - `first_touch_receive` (First Touch / Receiving)
- Compute quantitative Technique Scores ($0-100$) and extract prioritized 1–3 "Fix This First" cues.

### Phase 2: Synthetic Telemetry & Studio Turning-Point Engine (`backend/simulator.py`, `backend/turning_point_engine.py`)
- Implement synthetic spatiotemporal match generator:
  - Match clock, team possession, $x,y$ pitch coordinates, line-breaking passes.
  - Pass quality model: pass distance, pass difficulty ($0.0-1.0$), pass speed.
  - Speed metrics: ball flight speed, shot speed ($70-130\text{ km/h}$).
- Implement Turning-Point Detection:
  - Detects pivotal moments (Goals, Close Misses, Defensive Turnovers).
  - Pairs tactical context with AR biomechanical strike reconstruction.

### Phase 3: Workload Risk Engine (`backend/workload_engine.py`)
- Implement session load calculation: $\text{Session Load} = \text{Minutes} \times \text{RPE (1–10)}$.
- Calculate rolling 7-day acute to 28-day chronic workload ratio (ACWR).
- Generate "Watch Workload" warning signals for spikes $>1.4$ with training adjustment advice.
- Enforce explicit non-medical disclaimer on all outputs.

### Phase 4: Multi-Agent Intelligence Swarm (`backend/agents/`)
- `observer_agent.py`: Identifies technique flaws and tactical anomalies.
- `causal_agent.py`: Dissects *why* the turning point or technique flaw occurred.
- `coach_agent.py`: Selects personalized drill cards with structured setups and reps.
- `studio_agent.py`: Generates studio broadcast lower-thirds, commentator prompters, and multilingual recaps (EN, ES, FR, JA).

### Phase 5: FastAPI Backend Services (`backend/main.py`)
- `GET /api/clips`: List sample clips (Instep Drive, Inside-Foot Pass, First Touch).
- `POST /api/analyze/clip`: Run technique analysis and return AR skeleton points, cues, and drill card.
- `GET /api/turning-points`: Retrieve reconstructed match turning points with studio overlays.
- `POST /api/workload/calculate`: Compute workload load, ACWR, and watch signals.
- `GET /api/studio/recap?lang=en`: Multilingual studio narrative and match recap.

### Phase 6: Broadcast & Coach Web Application (`frontend/`)
- Dark-mode luxury sports UI inspired by Premier League broadcast suites and high-craft athletic tooling.
- **Player & Coach Analysis View**:
  - Interactive video canvas with rendered AR skeletal overlay (joint markers, plant foot vector, angle readouts).
  - Objective Technique Score circular gauge.
  - Prioritized "Fix This First" action cards.
  - Interactive Tailored Drill Card.
  - Side-by-side before/after progression comparison.
- **Premier League Studio Turning-Point View**:
  - Live match reconstruction timeline.
  - Broadcast graphics preview (Lower-Third, Speed Bug, Ball Velocity Vector).
  - Live commentator prompter.
  - Multilingual narrative selector (EN, ES, FR, JA).
- **Coach Workload Dashboard View**:
  - Squad roster watch list, weekly workload trend sparklines, and workload spike alerts.

### Phase 7: Verification, Test Suite & Submission Artifacts
- Unit and integration tests (`tests/test_vision.py`, `tests/test_turning_points.py`, `tests/test_workload.py`).
- Elevator Pitch document & 2-Minute Demo Video script and storyboard.
- Comprehensive GitHub `README.md` with system diagrams and architecture notes.
