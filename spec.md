# Product Specification: CLXI Studio & Technique Engine
**System**: CLXI — The Player-Centric Match Reconstruction & Technique Intelligence Engine  
**Tagline**: *"Get into spec of sport & it's a Goal"*  
**Hackathon Challenge**: *The Synthetic Match Insights Engine for Premier League Studio* (Microsoft & Premier League)  
**Author**: Amra (Principal Software Engineer & Solution Architect)  
**Status**: APPROVED IN PRINCIPLE (Awaiting Final Review)  
**Version**: 2.0.0

---

## 1. Executive Summary
**CLXI** bridges elite Premier League studio match reconstruction with grassroots player technique and workload intelligence. 

By unifying synthetic match telemetry and phone/telemetry video clip analysis, CLXI addresses two critical gaps:
1. **Studio & Broadcast Gap**: Explaining the *biomechanical and tactical turning points* behind critical match events (e.g. why a game-winning shot curled into the top corner or why a key transition pass failed, supported by AR marker reconstruction, ball speed, and pass difficulty).
2. **Player & Coach Development Gap**: Overloaded coaches cannot provide individualized biomechanical feedback. CLXI turns everyday video clips into actionable technique cues (*"Fix this first"*), customized drill cards, and lightweight non-medical workload risk signals.

---

## 2. The 5-Stage Pipeline Implementation

```mermaid
flowchart LR
    A["Stage (a): Ingest<br/>Video Clips & Synthetic Telemetry"] --> B["Stage (b): Interpret<br/>Pose AR Markers, Speed & Ball Metrics"]
    B --> C["Stage (c): Explain<br/>Turning-Point & Technique Root-Cause"]
    C --> D["Stage (d): Render<br/>Studio AR Telestrator & Coach Dashboard"]
    D --> E["Stage (e): Personalize<br/>Studio Mode, Coach Mode, Player Mode & Multilingual"]
```

### Stage (a): Ingest
- **Video Inputs**: Short practice/match clips (instep drive, inside-foot pass, first-touch reception) from open-source repository or user upload.
- **Synthetic Telemetry Stream**: Synthetic spatiotemporal match events ($x,y$ coordinates, pass distance, receiver pressure, ball speed, shot speed, match clock).

### Stage (b): Interpret (Metrics & Biomechanics)
- **Computer Vision & AR Pose Extraction**:
  - *Instep Drive Shot*: Plant foot placement (distance from ball), hip rotation angle, follow-through extension.
  - *Inside-Foot Pass*: Ankle lock firmness, open body angle ($45^\circ - 60^\circ$), contact point.
  - *First Touch / Receiving*: Body shape cushioning, chest over ball, next-action directional setup.
- **Speed & Pass Quality Engine**: Ball speed ($70 - 130\text{ km/h}$), pass difficulty rating ($0.0 - 1.0$), line-breaking classification.
- **Workload Risk Signal**: Computes session load index ($Duration \times RPE$) to flag acute spikes (guidance only, non-medical).

### Stage (c): Explain (Turning-Point Detection & Causal Reasoning)
- **Turning-Point Detection**: Flags the exact micro-moment that determined the outcome of a play or technique failure.
- **"Why It Matters" Intelligence**:
  - *Studio Example*: *"Haaland's 89th-minute winner succeeded because his plant foot was locked exactly 18cm from the ball, generating 108 km/h strike speed."*
  - *Player Example*: *"Pass sliced wide right: your plant foot was pointed 25° away from the target and ankle was unlocked at strike."*

### Stage (d): Render
- **Studio AR Telestrator**: Synchronized machine-readable broadcast overlays (Lower-Third, Speed Bug, Ball Velocity Vector, AR Skeleton Markers).
- **Coach & Player Interface**: Clean, interactive clip viewer with toggleable AR joint overlays, technique score gauge, and side-by-side progression slider.

### Stage (e): Personalize
- **Three Core Operating Modes**:
  1. **Premier League Studio Mode**: High-level match reconstruction, Control vs. Chaos ($CvC$) index, turning points, broadcast lower-thirds.
  2. **Coach Dashboard Mode**: Team roster view, clip review queue, and player workload watch summary.
  3. **Player Training Mode**: 1–3 prioritized actionable cues, customized drill cards, and progress history.
- **Multilingual Support**: Live narrative synthesis in **English, Spanish, French, and Japanese**.

---

## 3. Core MVP Feature Matrix & Acceptance Criteria

| Feature Area | Component | Acceptance Criteria (Definition of Done) |
| :--- | :--- | :--- |
| **Clip & Pose Engine** | Open-source/Upload Clip Ingestion | Ingests clips for Instep Drive, Inside-Foot Pass, and First Touch; renders AR skeletal markers and angle measurements. |
| **Technique Feedback** | Scoring & Cues | Generates an objective Technique Score (0–100) + 1 to 3 prioritized "Fix This First" cues within $<2$ seconds. |
| **Drill Generation** | Tailored Drill Cards | Automatically maps detected biomechanical flaw to a structured drill with setup instructions, reps, and success criteria. |
| **Workload Signal** | Session Load Tracker | Lightweight input (minutes + RPE 1–10); calculates workload trend and surfaces visual "Watch Workload" flag with clear non-medical disclaimer. |
| **Studio Turning Points** | Match Reconstruction | Reconstructs synthetic match turning points with ball speed, shot speed, pass quality, and tactical cause overlays. |
| **Broadcast Delivery** | Machine-Readable Overlays | Outputs standardized broadcast JSON payloads with timestamps for lower-thirds and telestrator overlays. |
| **Global Storytelling** | Multilingual Engine | Generates narratives across EN, ES, FR, JA with context-appropriate sports terminology. |

---

## 4. Test & Verification Plan
1. **Biomechanics Angle Evals**: Verify angle calculations (plant foot offset, hip rotation, knee over ball) are mathematically bounded and robust to noisy inputs.
2. **End-to-End Latency**: Video frame/clip analysis to coaching cues in under 1.5 seconds.
3. **Studio Overlay Contract Compliance**: Output matches the broadcast rendering partner JSON specification.
4. **Safety Disclaimer Verification**: Explicit non-medical disclaimer strictly embedded in all workload and injury risk modules.
