"""
CLXI Non-Medical Workload Risk & Training Volume Engine
Calculates session load (Foster session-RPE), acute-to-chronic workload ratios (ACWR),
and surfaces non-medical watch signals to help coaches spot "too much, too soon".
"""

from typing import Dict, List, Any

class WorkloadEngine:
    """Computes athlete training loads and non-medical watch indicators."""

    NON_MEDICAL_DISCLAIMER = (
        "NON-MEDICAL GUIDANCE: CLXI workload indicators are designed strictly for sports training "
        "volume management and coach observation. They do not constitute medical diagnosis, "
        "injury prognosis, or clinical assessment."
    )

    SAMPLE_ROSTER = [
        {
            "player_id": "p_silva_10",
            "name": "Marcus Silva",
            "team": "Metro Youth U16",
            "position": "Forward / RW",
            "sessions_last_7_days": 5,
            "weekly_minutes": 420,
            "avg_rpe": 8.2,
            "acute_load_7d": 3444,    # 420 min * 8.2 RPE
            "chronic_load_28d": 2350, # Rolling weekly average
            "acwr": 1.47,             # Acute to Chronic Workload Ratio
            "watch_status": "ELEVATED_WATCH",
            "watch_color": "#ffaa00",
            "flags": [
                "Workload spike: +47% above 4-week baseline",
                "High repetition kicking volume: 84 shots logged this week"
            ],
            "guidance_cue": "Workload is spiking. Recommend active recovery or reducing repetitive shooting drills in tomorrow's training."
        },
        {
            "player_id": "p_rostova_08",
            "name": "Elena Rostova",
            "team": "Metro Youth U17",
            "position": "Center Midfield",
            "sessions_last_7_days": 4,
            "weekly_minutes": 330,
            "avg_rpe": 6.8,
            "acute_load_7d": 2244,
            "chronic_load_28d": 2180,
            "acwr": 1.03,
            "watch_status": "OPTIMAL_LOAD",
            "watch_color": "#00ff87",
            "flags": ["Workload balanced within safe adaptation sweet spot"],
            "guidance_cue": "Training load is progressive and sustainable. Ready for standard match intensity."
        },
        {
            "player_id": "p_cole_09",
            "name": "Jayden Cole",
            "team": "Metro Youth U15",
            "position": "Attacking Midfielder",
            "sessions_last_7_days": 6,
            "weekly_minutes": 490,
            "avg_rpe": 8.8,
            "acute_load_7d": 4312,
            "chronic_load_28d": 2720,
            "acwr": 1.59,
            "watch_status": "HIGH_WATCH",
            "watch_color": "#ff4d4f",
            "flags": [
                "Rapid workload jump: ACWR 1.59 exceeds recommended 1.40 threshold",
                "Back-to-back 90-minute competitive sessions logged without 48h spacing"
            ],
            "guidance_cue": "Too much, too soon detected. Prioritize light mobility and tactically focused, non-contact work."
        }
    ]

    def get_team_roster_summary(self) -> Dict[str, Any]:
        """Returns squad workload overview for coaches."""
        return {
            "team_name": "Metro Youth Academy (Combined Roster)",
            "total_players_monitored": len(self.SAMPLE_ROSTER),
            "players_on_watch": sum(1 for p in self.SAMPLE_ROSTER if p["watch_status"] != "OPTIMAL_LOAD"),
            "disclaimer": self.NON_MEDICAL_DISCLAIMER,
            "roster": self.SAMPLE_ROSTER
        }

    def calculate_session_load(self, duration_min: int, rpe: int, historical_chronic_avg: float = 2200.0) -> Dict[str, Any]:
        """Calculates workload metric for an individual newly logged session."""
        session_load = duration_min * rpe
        estimated_acute = session_load * 3.5  # Approximate weekly projection
        acwr = round(estimated_acute / historical_chronic_avg, 2) if historical_chronic_avg > 0 else 1.0

        if acwr >= 1.5:
            watch_status = "HIGH_WATCH"
            guidance = "Acute load spike detected. Adjust subsequent sessions to avoid sudden volume overload."
        elif acwr >= 1.3:
            watch_status = "ELEVATED_WATCH"
            guidance = "Workload is rising above historical baseline. Monitor fatigue and sprint repetitions closely."
        elif acwr < 0.8:
            watch_status = "LOW_LOAD"
            guidance = "Under-training signal: progressive overload needed to build conditioning base."
        else:
            watch_status = "OPTIMAL_LOAD"
            guidance = "Sweet spot: training stimulus matches current physical preparation."

        return {
            "duration_minutes": duration_min,
            "rpe_score": rpe,
            "session_load_units": session_load,
            "estimated_acwr": acwr,
            "watch_status": watch_status,
            "guidance": guidance,
            "disclaimer": self.NON_MEDICAL_DISCLAIMER
        }
