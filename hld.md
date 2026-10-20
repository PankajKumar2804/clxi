# High-Level Design (HLD): CLXI Studio & Technique Engine
**System**: CLXI — The Player-Centric Match Reconstruction & Technique Intelligence Engine  
**Tagline**: *"Get into spec of sport & it's a Goal"*  
**Architecture**: Python FastAPI Backend + MediaPipe/Pose Biomechanics Engine + Agentic Reasoning Swarm + Broadcast & Coach Web Studio  
**Author**: Amra (Principal Software Engineer & Solution Architect)  
**Status**: READY FOR REVIEW  

---

## 1. System Overview & Component Interactions

```mermaid
flowchart TB
    subgraph INGESTION["Stage 1: Multi-Modal Ingestion"]
        VID["Video Clip Ingestion<br/>(Instep Drive, Inside-Foot Pass, First Touch)"]
        SYN["Synthetic Telemetry Stream<br/>(Pitch $x,y$, Pass Difficulty, Pressure)"]
    end

    subgraph BIOMECHANICS["Stage 2: Vision & Telemetry Engine"]
        POSE["Pose & AR Marker Extraction<br/>(Plant foot offset, Hip angle, Ankle lock)"]
        METRIC["Speed & Ball Flight Engine<br/>(Ball speed, Shot speed, Pass quality)"]
        WORKLOAD["Workload Risk Engine<br/>(Duration $\times$ RPE $\to$ Watch Signal)"]
    end

    subgraph AGENT_SWARM["Stage 3: Multi-Agent Intelligence Swarm"]
        OBS["Observer Agent<br/>(Detects Technique Flaws & Tactical Outliers)"]
        CAUSAL["Causal Intelligence Agent<br/>(Root-Cause Attribution & Turning-Point Reasoning)"]
        COACH["Coach & Drill Agent<br/>(Generates 1–3 Prioritized Cues & Drill Cards)"]
        STUDIO["Studio Narrative Director<br/>(Broadcast Overlays, Recaps & Multilingual Streams)"]
    end

    subgraph OUTPUTS["Stage 4 & 5: Unified Experiences"]
        STUDIO_UI["Premier League Studio Mode<br/>(Match Reconstruction, AR Telestrator, Lower-Thirds)"]
        COACH_UI["Coach Dashboard Mode<br/>(Roster Review, Side-by-Side Progression, Workload Watch)"]
        PLAYER_UI["Player Training Mode<br/>(Interactive AR Skeletons, Fix This First Cues, Drills)"]
    end

    VID --> POSE
    SYN --> METRIC
    POSE --> METRIC
    POSE --> WORKLOAD
    METRIC --> OBS
    POSE --> OBS
    OBS --> CAUSAL
    CAUSAL --> COACH
    CAUSAL --> STUDIO
    STUDIO --> STUDIO_UI
    COACH --> COACH_UI
    COACH --> PLAYER_UI
```

---

## 2. Architectural Trade-Off Analysis

### Trade-Off 1: Video Pose Processing Architecture
- **Option A: Heavyweight Server-Side Neural Net (e.g. 500MB PyTorch/YOLO-Pose container)**
  - *Pros:* High theoretical precision on 4K multi-view videos.
  - *Cons:* Slow inference latency ($>8\text{ seconds}$ per clip), requires GPU hosting, prone to timeout during hackathon live demos.
- **Option B: Lightweight Spatiotemporal Pose Extractor with Client/Server Synthetic Keyframe Telemetry (Chosen)**
  - *Pros:* Instant sub-second inference ($<300\text{ms}$), runs deterministically in standard CPU environments, renders SVG/Canvas AR markers smoothly on any browser or mobile viewport.
  - *Architect's Recommendation:* **Option B is selected** for instant demo responsiveness and zero infrastructure friction.

### Trade-Off 2: Workload Signal Modeling
- **Option A: Complex Biomechanical Strain Estimator**
  - *Pros:* Sounds cutting-edge.
  - *Cons:* Claims false medical accuracy on consumer video; violates hackathon ethics policies.
  - *Architect's Recommendation:* **Reject.**
- **Option B: Sports-Science Validated Session-RPE (Foster sRPE / ACWR) Index (Chosen)**
  - *Pros:* Industry-standard sports science metric ($Load = Duration \times RPE$), transparent, safe, and explicitly labeled as non-medical training guidance.
  - *Architect's Recommendation:* **Option B is selected.**

---

## 3. Data Models & API Contracts

### Video & Biomechanical Analysis Model (`AnalysisResult`)
```json
{
  "clip_id": "clip_instep_01",
  "player_name": "Marcus Silva",
  "technique_type": "instep_drive_shot",
  "overall_score": 74,
  "metrics": {
    "plant_foot_distance_cm": 28.5,
    "plant_foot_target_cm": "15-20",
    "hip_rotation_deg": 48.2,
    "follow_through_extension_deg": 162.0,
    "ball_strike_speed_kmh": 94.2
  },
  "prioritized_cues": [
    {
      "priority": 1,
      "title": "Bring Plant Foot Closer",
      "instruction": "Plant foot was 28.5cm away from the ball. Aim for 15-20cm to keep your chest over the ball and prevent lifting the shot over the crossbar."
    },
    {
      "priority": 2,
      "title": "Complete Hip Rotation",
      "instruction": "Rotate hips through the strike toward the target corner to maximize power transfer."
    }
  ],
  "recommended_drill": {
    "drill_name": "Cone-Gate Plant & Drive",
    "reps": "3 sets of 8 reps",
    "focus": "Step through a 20cm cone gate to groove muscle memory for plant foot placement."
  }
}
```

### Studio Turning-Point Telemetry Contract
```json
{
  "turning_point_id": "tp_8914",
  "match_clock": "88:42",
  "event_type": "GOAL",
  "player": "Erling Haaland",
  "reconstruction": {
    "tactical_context": "High-speed counter attack into Zone 14",
    "shot_speed_kmh": 112.4,
    "pass_difficulty_rating": 0.88,
    "biomechanical_key": "Perfect 18cm plant foot lock allowed maximum hip rotation torque despite heavy defender pressure.",
    "ar_marker_coordinates": [
      {"joint": "plant_foot", "x": 68.4, "y": 42.1, "status": "OPTIMAL"},
      {"joint": "hip_axis", "rotation_deg": 62.0, "status": "MAX_TORQUE"}
    ]
  },
  "studio_lower_third": {
    "headline": "TURNING POINT: BIOMECHANICAL STRIKE RECONSTRUCTION",
    "subline": "Haaland 112 km/h finish unlocked by optimal plant foot distance under pressure"
  }
}
```

### Workload Watch Signal Contract
```json
{
  "player_id": "p_silva_10",
  "session_date": "2026-10-20",
  "duration_minutes": 90,
  "rpe": 8,
  "calculated_load": 720,
  "weekly_load_sum": 3200,
  "acute_chronic_ratio": 1.48,
  "watch_flag": "ELEVATED_WATCH",
  "guidance": "Workload is 48% above 4-week average. Recommend active recovery or reduced kicking volume in tomorrow's session.",
  "disclaimer": "NON-MEDICAL GUIDANCE: For training workload management only. Not a clinical diagnosis."
}
```

---

## 4. UI Architecture & View Hierarchy
The frontend provides a seamless dual-lens experience:
1. **Studio Lens (Broadcast Control Room)**:
   - Live Match Reconstruction timeline & Turning-Point Selector.
   - Interactive Pitch & Player AR Telestrator.
   - Live Commentator Prompter & Machine-Readable Lower-Third Preview.
   - Multilingual Narrative Switcher (English, Spanish, French, Japanese).
2. **Player & Coach Lens (CLXI Development Studio)**:
   - Interactive Video Player with toggleable AR Skeletons and Biomechanical Angle Overlays.
   - Objective Technique Score Wheel & "Fix This First" prioritized cue cards.
   - Tailored Interactive Drill Cards with video diagram.
   - Side-by-Side Before/After progress comparison slider.
   - Team Coach Roster with Workload Risk Watch flags.

---

## 5. Security, Robustness & Evaluation Strategy
- **Physical Bounding Verification**: Validates all angles ($0^\circ - 180^\circ$) and coordinates to prevent rendering artifacts.
- **Fail-Safe Fallbacks**: Guaranteed response time $<150\text{ms}$ with cached heuristic templates if network or LLM APIs stall.
- **Disclaimer Enforcement**: Safety banners automatically injected into all health and workload telemetry.
