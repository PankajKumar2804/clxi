"""
CLXI Main API Service
FastAPI entry point coordinating Computer Vision Biomechanics, Synthetic Match Telemetry,
Turning-Point Detection, Non-Medical Workload Tracking, and Multi-Agent Studio Intelligence.
"""

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from typing import Dict, List, Any, Optional
import os

from .vision_engine import VisionEngine
from .simulator import SyntheticMatchSimulator
from .turning_point_engine import TurningPointEngine
from .workload_engine import WorkloadEngine
from .spatial_calculations import PlanarHomographyProjector, ActionSpotter, KinematicVelocityCalculator
from .agents.observer_agent import ObserverAgent
from .agents.causal_agent import CausalAgent
from .agents.coach_agent import CoachAgent
from .agents.studio_agent import StudioAgent

app = FastAPI(
    title="CLXI Studio & Technique Intelligence Engine",
    description="The Player-Centric Match Reconstruction & Technique Insights Platform for Premier League Studio",
    version="2.0.0"
)

# Enable CORS for local dev and frontend embedding
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize engines & multi-agent swarm
vision_engine = VisionEngine()
match_sim = SyntheticMatchSimulator()
tp_engine = TurningPointEngine()
workload_engine = WorkloadEngine()
homography_projector = PlanarHomographyProjector()
action_spotter = ActionSpotter()
velocity_calc = KinematicVelocityCalculator()

observer_agent = ObserverAgent()
causal_agent = CausalAgent()
coach_agent = CoachAgent()
studio_agent = StudioAgent()

# Request Models
class ClipAnalysisRequest(BaseModel):
    clip_id: str
    custom_metrics: Optional[Dict[str, Any]] = None

class SessionLogRequest(BaseModel):
    duration_minutes: int = Field(..., ge=5, le=300)
    rpe_score: int = Field(..., ge=1, le=10)
    chronic_baseline: Optional[float] = 2200.0

class HomographyRequest(BaseModel):
    u_pct: float = Field(..., ge=0.0, le=100.0)
    v_pct: float = Field(..., ge=0.0, le=100.0)

class ActionSpotRequest(BaseModel):
    minute: int = Field(..., ge=0, le=120)
    second: int = Field(..., ge=0, le=59)
    kinematics: Dict[str, Any]

class VelocityRequest(BaseModel):
    pos1_m: List[float]
    pos2_m: List[float]
    delta_time_sec: float = Field(..., gt=0.0)

class PassDifficultyRequest(BaseModel):
    distance_m: float = Field(..., gt=0.0)
    receiver_pressure_pct: float = Field(..., ge=0.0, le=100.0)
    interceptors_in_cone: int = Field(..., ge=0)

@app.get("/api/status")
def get_system_status():
    from .azure_ai import AzureAIService
    azure_svc = AzureAIService()
    return {
        "system": "CLXI Studio & Technique Engine",
        "tagline": "Get into spec of sport & it's a Goal",
        "version": "2.0.0",
        "status": "ONLINE",
        "cloud_provider": "Microsoft Azure",
        "azure_ai_foundry": {
            "deployment": azure_svc.deployment_name,
            "connected": azure_svc.is_configured,
            "mode": "Azure OpenAI Live" if azure_svc.is_configured else "Synthetic Realism Simulation (Offline Zero-Failure)"
        },
        "microsoft_fabric": {
            "lakehouse": "PremierLeagueMatchIntelligence",
            "delta_table": "synthetic_match_telemetry",
            "status": "READY"
        },
        "hero_tech": ["Microsoft Azure AI Foundry", "Semantic Kernel Multi-Agent Swarm", "Microsoft Fabric Delta Lake", "Spatiotemporal Kinematics"],
        "pipeline_stages": ["Ingest", "Interpret", "Explain", "Render", "Personalize"]
    }


@app.get("/api/clips")
def list_available_clips():
    """Returns list of open-source practice & match clips for technique analysis."""
    return vision_engine.get_available_clips()

@app.post("/api/analyze/clip")
def analyze_video_clip(req: ClipAnalysisRequest):
    """Performs biomechanical analysis on clip, runs multi-agent diagnosis, and returns cues + drill."""
    base_result = vision_engine.analyze_clip(req.clip_id, req.custom_metrics)
    technique = base_result["technique"]
    metrics = base_result["metrics"]

    # Agent Swarm processing
    anomalies = observer_agent.observe_technique(metrics, technique)
    causal_diag = causal_agent.explain_technique_causality(technique, anomalies, metrics)
    coaching_summary = coach_agent.format_coaching_feedback(
        base_result["fix_this_first_cues"],
        base_result["recommended_drill"],
        base_result["overall_score"]
    )

    base_result["anomalies_detected"] = anomalies
    base_result["causal_diagnosis"] = causal_diag
    base_result["coaching_summary"] = coaching_summary

    return base_result

@app.get("/api/match/telemetry")
def get_match_telemetry(minute: int = Query(72, ge=1, le=95)):
    """Returns live synthetic match state, Control vs. Chaos Index, and tactical pressure."""
    state = match_sim.get_match_state(minute)
    tactical_anomalies = observer_agent.observe_match_telemetry(state)
    state["tactical_anomalies"] = tactical_anomalies
    return state

@app.get("/api/turning-points")
def get_turning_points():
    """Returns match turning points with AR biomechanical strike reconstructions."""
    return tp_engine.get_all_turning_points()

@app.get("/api/turning-points/{tp_id}")
def get_turning_point_detail(tp_id: str):
    """Returns detailed turning point analysis with machine-readable broadcast overlays."""
    tp = tp_engine.get_turning_point_by_id(tp_id)
    if not tp:
        raise HTTPException(status_code=404, detail="Turning point not found")
    
    overlays = studio_agent.generate_broadcast_overlays(tp)
    explanation = causal_agent.explain_turning_point(tp)
    return {
        "turning_point": tp,
        "broadcast_overlays": overlays,
        "causal_explanation": explanation
    }

@app.get("/api/workload/roster")
def get_workload_roster():
    """Returns squad workload monitoring overview for coaches."""
    return workload_engine.get_team_roster_summary()

@app.post("/api/workload/session")
def log_session_workload(req: SessionLogRequest):
    """Calculates session RPE, ACWR, and returns non-medical watch signals."""
    return workload_engine.calculate_session_load(
        req.duration_minutes,
        req.rpe_score,
        req.chronic_baseline or 2200.0
    )

@app.get("/api/studio/narrative")
def get_multilingual_studio_story(lang: str = Query("en", regex="^(en|es|fr|ja)$")):
    """Returns multi-language commentary and match recaps (English, Spanish, French, Japanese)."""
    return studio_agent.get_multilingual_story(lang)

@app.post("/api/calculate/homography")
def project_coordinates(req: HomographyRequest):
    """Projects screen percentage pixel coordinates to pitch metric coordinates (X, Y)."""
    pitch_x, pitch_y = homography_projector.project_screen_to_pitch(req.u_pct, req.v_pct)
    return {"screen_coords": [req.u_pct, req.v_pct], "pitch_coords": [pitch_x, pitch_y]}

@app.post("/api/calculate/action-spot")
def spot_action(req: ActionSpotRequest):
    """Classifies match action event using temporal window action spotting."""
    return action_spotter.spot_action_at_timestamp(req.minute, req.second, req.kinematics)

@app.post("/api/calculate/velocity")
def calculate_velocity(req: VelocityRequest):
    """Calculates real-world ball flight or shot velocity from two spatiotemporal positions."""
    speed = velocity_calc.calculate_ball_velocity(tuple(req.pos1_m), tuple(req.pos2_m), req.delta_time_sec)
    return {"speed_kmh": speed, "delta_time_sec": req.delta_time_sec}

@app.post("/api/calculate/pass-difficulty")
def compute_pass_difficulty(req: PassDifficultyRequest):
    """Computes mathematical pass difficulty rating in [0.0, 1.0]."""
    diff = velocity_calc.calculate_pass_difficulty(req.distance_m, req.receiver_pressure_pct, req.interceptors_in_cone)
    return {"pass_difficulty_rating": diff}

# Mount frontend directory if it exists
frontend_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "frontend")
if os.path.exists(frontend_path):
    app.mount("/", StaticFiles(directory=frontend_path, html=True), name="frontend")
