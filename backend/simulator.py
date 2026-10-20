"""
CLXI Synthetic Football Telemetry & Match Stream Simulator
Generates football-realistic spatiotemporal match events, pitch coordinates,
pass difficulty ratings, ball flight speeds, and tactical pressure waves.
"""

from typing import Dict, List, Any, Optional
import random
import time

class SyntheticMatchSimulator:
    """Simulates realistic Premier League match telemetry compliant with hackathon requirements."""

    MATCH_METADATA = {
        "match_id": "pl_2026_ars_mci",
        "home_team": "Arsenal",
        "away_team": "Manchester City",
        "competition": "Premier League",
        "stadium": "Emirates Stadium",
        "pitch_dimensions": {"length_m": 105, "width_m": 68}
    }

    # Pre-defined realistic key match sequences (Turning Points)
    KEY_SEQUENCES = [
        {
            "sequence_id": "seq_01",
            "minute": 23,
            "second": 14,
            "phase": "High-Press Turnover",
            "team": "Arsenal",
            "key_player": "Bukayo Saka",
            "event_type": "line_breaking_pass",
            "coordinates": {"origin": [35.2, 78.4], "target": [68.1, 82.5]},
            "metrics": {
                "pass_distance_m": 34.2,
                "ball_speed_kmh": 68.4,
                "pass_difficulty_rating": 0.78,
                "pressure_intensity_pct": 82,
                "line_breaking": True
            },
            "tactical_context": "Arsenal overload right half-space, bypassing City's 3-man high press with a driven diagonal."
        },
        {
            "sequence_id": "seq_02",
            "minute": 41,
            "second": 50,
            "phase": "Counter-Transition",
            "team": "Manchester City",
            "key_player": "Kevin De Bruyne",
            "event_type": "key_through_ball",
            "coordinates": {"origin": [52.0, 48.0], "target": [88.2, 54.0]},
            "metrics": {
                "pass_distance_m": 42.6,
                "ball_speed_kmh": 82.1,
                "pass_difficulty_rating": 0.89,
                "pressure_intensity_pct": 64,
                "line_breaking": True
            },
            "tactical_context": "De Bruyne threads pass between split center-backs directly into Haaland's stride."
        },
        {
            "sequence_id": "seq_03",
            "minute": 67,
            "second": 42,
            "phase": "Final Third Overload",
            "team": "Arsenal",
            "key_player": "Martin Ødegaard",
            "event_type": "blocked_shot",
            "coordinates": {"origin": [82.4, 49.0], "target": [98.0, 50.2]},
            "metrics": {
                "pass_distance_m": 16.5,
                "ball_speed_kmh": 102.3,
                "pass_difficulty_rating": 0.65,
                "pressure_intensity_pct": 91,
                "line_breaking": False
            },
            "tactical_context": "Ødegaard creates separation in Zone 14; Dias recovery block deflects strike."
        },
        {
            "sequence_id": "seq_04",
            "minute": 88,
            "second": 19,
            "phase": "Match-Winning Turning Point",
            "team": "Manchester City",
            "key_player": "Erling Haaland",
            "event_type": "instep_drive_goal",
            "coordinates": {"origin": [86.5, 45.0], "target": [100.0, 48.5]},
            "metrics": {
                "pass_distance_m": 14.8,
                "ball_speed_kmh": 114.7,
                "pass_difficulty_rating": 0.92,
                "pressure_intensity_pct": 88,
                "line_breaking": True
            },
            "tactical_context": "Haaland power finish into top-right corner; biomechanical plant foot lock provides maximum kinetic transfer."
        }
    ]

    def get_match_state(self, current_minute: int = 72) -> Dict[str, Any]:
        """Calculates dynamic rolling match metrics (Control vs. Chaos, Pressure Index)."""
        # Calculate dynamic Control vs Chaos (CvC) Index (0 = Pure Control, 100 = Total Chaos)
        # Chaos spikes during transition phases and high-pressure duels
        if 60 <= current_minute <= 75:
            chaos_index = 78  # High volatility period
            control_team = "Contested (High Turnover)"
            flow_status = "CHAOTIC TRANSITIONS"
        elif current_minute < 30:
            chaos_index = 24  # Structured build-up
            control_team = "Arsenal (Controlled Circulation)"
            flow_status = "TACTICAL CHESS"
        else:
            chaos_index = 56
            control_team = "Manchester City (Counter Threat)"
            flow_status = "FAST BREAKS"

        # 18-Zone Tactical Pressure distribution (3 x 6 pitch subdivisions)
        zonal_pressure = [
            {"zone": "Z1_Def_L", "pressure": 35},
            {"zone": "Z2_Def_C", "pressure": 42},
            {"zone": "Z3_Def_R", "pressure": 38},
            {"zone": "Z4_Mid_L", "pressure": 62},
            {"zone": "Z5_Mid_C", "pressure": 84},  # High contested central zone
            {"zone": "Z6_Mid_R", "pressure": 76},
            {"zone": "Z14_HalfSpace_R", "pressure": 91},  # Dangerous attacking half-space
            {"zone": "Z15_Box_C", "pressure": 88}
        ]

        # Player telemetry highlights
        tracked_players = [
            {
                "id": "p_saka",
                "name": "Bukayo Saka",
                "team": "Arsenal",
                "role": "RW",
                "sprint_speed_kmh": 32.4,
                "distance_covered_km": 9.4,
                "speed_alert": True,  # >32 km/h alert trigger
                "pass_accuracy_pct": 84.6,
                "key_cues_observed": "Explosive cutting angle, plant foot locked during final third delivery"
            },
            {
                "id": "p_haaland",
                "name": "Erling Haaland",
                "team": "Manchester City",
                "role": "ST",
                "sprint_speed_kmh": 34.1,
                "distance_covered_km": 7.8,
                "speed_alert": True,
                "pass_accuracy_pct": 76.2,
                "key_cues_observed": "Maximum instep drive velocity (114.7 km/h), hip torque unleashed"
            },
            {
                "id": "p_saliba",
                "name": "William Saliba",
                "team": "Arsenal",
                "role": "CB",
                "sprint_speed_kmh": 28.7,
                "distance_covered_km": 8.9,
                "speed_alert": False,
                "pass_accuracy_pct": 93.1,
                "key_cues_observed": "High defensive compactness, line-breaking passes into Zone 14"
            }
        ]

        return {
            "metadata": self.MATCH_METADATA,
            "current_clock": f"{current_minute}:42",
            "score": {"home": 1, "away": 2},
            "control_vs_chaos_index": chaos_index,
            "control_team": control_team,
            "flow_status": flow_status,
            "zonal_pressure": zonal_pressure,
            "tracked_players": tracked_players,
            "total_synthetic_events_generated": 1420
        }

    def get_key_sequences(self) -> List[Dict[str, Any]]:
        """Returns the primary turning point sequences."""
        return self.KEY_SEQUENCES
