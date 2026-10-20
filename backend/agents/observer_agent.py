"""
CLXI Observer Agent
Continuously monitors video biomechanical keyframes and synthetic match telemetry
to detect physical technique faults and tactical systemic anomalies.
"""

from typing import Dict, List, Any

class ObserverAgent:
    """Detects kinematic and tactical anomalies across video and telemetry streams."""

    def observe_technique(self, metrics: Dict[str, Any], technique: str) -> List[Dict[str, Any]]:
        """Identifies physical technique flaws in kicking kinematics."""
        anomalies = []
        plant_dist = metrics.get("plant_foot_distance_cm", 20.0)
        hip_deg = metrics.get("hip_rotation_deg", 55.0)
        ankle_locked = metrics.get("ankle_locked", True)
        chest_over = metrics.get("chest_over_ball", True)

        if technique == "instep_drive_shot":
            if plant_dist > 22.0:
                anomalies.append({
                    "id": "anom_plant_wide",
                    "joint": "plant_foot",
                    "observed": f"{plant_dist}cm",
                    "threshold": "15-20cm",
                    "severity": "HIGH",
                    "tag": "PLANT_FOOT_OFFSET_WIDE"
                })
            elif plant_dist < 13.0:
                anomalies.append({
                    "id": "anom_plant_cramped",
                    "joint": "plant_foot",
                    "observed": f"{plant_dist}cm",
                    "threshold": "15-20cm",
                    "severity": "MEDIUM",
                    "tag": "PLANT_FOOT_CRAMPED"
                })

            if hip_deg < 50.0:
                anomalies.append({
                    "id": "anom_hip_stiff",
                    "joint": "hip_axis",
                    "observed": f"{hip_deg}°",
                    "threshold": "50-65°",
                    "severity": "MEDIUM",
                    "tag": "HIP_DECELERATION_EARLY"
                })

            if not chest_over:
                anomalies.append({
                    "id": "anom_torso_lean",
                    "joint": "torso",
                    "observed": "Posterior tilt",
                    "threshold": "Chest over ball",
                    "severity": "LOW",
                    "tag": "TORSO_LEANING_BACK"
                })

        elif technique == "inside_foot_pass":
            if not ankle_locked:
                anomalies.append({
                    "id": "anom_loose_ankle",
                    "joint": "ankle_lock",
                    "observed": "Loose / plantarflexed",
                    "threshold": "Locked dorsiflexion",
                    "severity": "HIGH",
                    "tag": "ANKLE_UNLOCKED"
                })

        return anomalies

    def observe_match_telemetry(self, match_state: Dict[str, Any]) -> List[Dict[str, Any]]:
        """Identifies systemic tactical anomalies from synthetic match events."""
        anomalies = []
        cvc = match_state.get("control_vs_chaos_index", 50)
        if cvc >= 70:
            anomalies.append({
                "type": "CHAOS_SURGE",
                "index_value": cvc,
                "description": "High turnover density in defensive third causing rapid transition counter-attacks."
            })

        for player in match_state.get("tracked_players", []):
            if player.get("speed_alert"):
                anomalies.append({
                    "type": "PHYSICAL_SPRINT_SPIKE",
                    "player": player["name"],
                    "speed_kmh": player["sprint_speed_kmh"],
                    "description": f"{player['name']} exceeded top sprint threshold at {player['sprint_speed_kmh']} km/h."
                })

        return anomalies
