"""
CLXI Causal Intelligence Agent
Translates detected anomalies into explainable "Why It Matters" root-cause diagnoses,
moving beyond raw reporting into causal biomechanical and tactical insight.
"""

from typing import Dict, List, Any

class CausalAgent:
    """Dissects causal chains behind player mechanics and match turning points."""

    def explain_technique_causality(self, technique: str, anomalies: List[Dict[str, Any]], metrics: Dict[str, Any]) -> Dict[str, Any]:
        """Explains the root cause of kicking errors and their physical consequences."""
        has_wide_plant = any(a.get("tag") == "PLANT_FOOT_OFFSET_WIDE" for a in anomalies)
        has_stiff_hip = any(a.get("tag") == "HIP_DECELERATION_EARLY" for a in anomalies)
        has_loose_ankle = any(a.get("tag") == "ANKLE_UNLOCKED" for a in anomalies)

        if has_wide_plant:
            primary_cause = (
                "Plant foot was positioned too far laterally from the ball. "
                "This forced the athlete to reach for contact, dropping the center of gravity backwards "
                "and causing the striking foot to scoop underneath the ball rather than driving through the center."
            )
            on_pitch_effect = "Shot flies high over the bar or lacks velocity."
            fix_rationale = "Moving plant foot to 15-20cm restores the vertical hip-over-ball alignment."
        elif has_loose_ankle:
            primary_cause = (
                "The ankle joint lacked isometric dorsiflexion lock at ball impact. "
                "Energy dissipated into foot flutter rather than driving through the center of the ball."
            )
            on_pitch_effect = "Pass wobbles, loses pace along the turf, and drifts off-target."
            fix_rationale = "A rigid ankle maximizes kinetic restitution (solid surface bounce)."
        else:
            primary_cause = (
                "Kinematic sequence maintained good alignment. Power was cleanly transferred through "
                "the hip kinetic chain directly through the sweet spot of the instep."
            )
            on_pitch_effect = "Clean, driven trajectory with maximum ball flight speed."
            fix_rationale = "Maintain consistency under pressure."

        return {
            "root_cause_explanation": primary_cause,
            "on_pitch_consequence": on_pitch_effect,
            "tactical_biomechanical_fix": fix_rationale,
            "causal_chain": [
                "1. Approach angle & plant anchor",
                "2. Pelvic torque & hip clearance",
                "3. Contact surface rigidity",
                "4. Ball launch velocity & trajectory"
            ]
        }

    def explain_turning_point(self, turning_point: Dict[str, Any]) -> str:
        """Explains why a pivotal match moment unfolded."""
        player = turning_point.get("player", "Player")
        t_breakdown = turning_point.get("tactical_breakdown", {})
        b_recon = turning_point.get("biomechanical_reconstruction", {})

        return (
            f"Why {player}'s moment mattered: {t_breakdown.get('tactical_catalyst', '')} "
            f"Under extreme pressure, {b_recon.get('why_it_mattered', '')}"
        )
