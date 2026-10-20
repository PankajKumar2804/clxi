"""
CLXI Coach & Drill Recommendation Agent
Synthesizes root-cause analyses into 1–3 prioritized actionable cues ("Fix This First"),
tailors structured drill cards, and guides athlete training progression.
"""

from typing import Dict, List, Any

class CoachAgent:
    """Delivers prioritized, actionable coaching feedback for athletes and coaches."""

    def format_coaching_feedback(self, cues: List[Dict[str, Any]], drill: Dict[str, Any], score: int) -> Dict[str, Any]:
        """Packages coaching cues with priority ranking and drill guidance."""
        # Rank cues strictly by priority
        sorted_cues = sorted(cues, key=lambda c: c.get("priority", 99))
        primary_cue = sorted_cues[0] if sorted_cues else {
            "title": "Maintain Good Form",
            "instruction": "Clean execution across all kinematic checkpoints."
        }

        return {
            "technique_score": score,
            "performance_band": "ELITE" if score >= 85 else ("DEVELOPING" if score >= 70 else "NEEDS_ADJUSTMENT"),
            "primary_focus_area": primary_cue.get("title", ""),
            "fix_this_first_cues": sorted_cues[:3],
            "prescribed_drill": {
                "name": drill.get("title", "Foundational Repetition Drill"),
                "category": drill.get("category", "General"),
                "reps": drill.get("reps", "3 sets of 10"),
                "setup": drill.get("setup", ""),
                "focus_cue": drill.get("focus_cue", ""),
                "success_metric": drill.get("success_metric", "")
            },
            "coach_observation_note": (
                f"Athlete demonstrates strong intent. Primary limitation is {primary_cue.get('title')}. "
                f"Isolate this flaw using the {drill.get('title')} before full-field match play."
            )
        }
