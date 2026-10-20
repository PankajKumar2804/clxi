"""
CLXI Microsoft Fabric Lakehouse Integration & Telemetry Schema
Defines the OneLake Delta Lake schema for high-frequency synthetic football telemetry.
Enables real-time ingestion, time-travel queries, and spatiotemporal analytics in Microsoft Fabric.
"""

from typing import Dict, Any, List

class FabricLakehouseTelemetrySchema:
    """
    Microsoft Fabric Delta Lake Table definition:
    Target Table: `lakehouse_premierleague.synthetic_match_telemetry`
    """

    TABLE_NAME = "synthetic_match_telemetry"
    PARTITION_COLUMNS = ["match_id", "match_half"]

    DELTA_SCHEMA = {
        "fields": [
            {"name": "telemetry_id", "type": "string", "nullable": False},
            {"name": "match_id", "type": "string", "nullable": False},
            {"name": "fixture", "type": "string", "nullable": False},
            {"name": "match_half", "type": "integer", "nullable": False},
            {"name": "match_clock_sec", "type": "double", "nullable": False},
            {"name": "pitch_x_m", "type": "double", "nullable": False},
            {"name": "pitch_y_m", "type": "double", "nullable": False},
            {"name": "ball_velocity_kmh", "type": "double", "nullable": True},
            {"name": "cvc_chaos_index_pct", "type": "double", "nullable": False},
            {"name": "phase_of_play", "type": "string", "nullable": False},
            {"name": "defensive_compression_m", "type": "double", "nullable": True},
            {"name": "action_spot_class", "type": "string", "nullable": True},
            {"name": "is_turning_point", "type": "boolean", "nullable": False},
            {"name": "ingest_timestamp_utc", "type": "timestamp", "nullable": False}
        ]
    }

    @classmethod
    def format_event_for_fabric(cls, match_state: Dict[str, Any]) -> Dict[str, Any]:
        """Maps in-memory synthetic physics state to Microsoft Fabric Delta Lake record."""
        return {
            "telemetry_id": f"syn_tel_{match_state.get('minute', 0)}_{match_state.get('match_clock', '00:00')}",
            "match_id": "PL-2026-SYN-001",
            "fixture": "Arsenal vs Manchester City",
            "match_half": 2 if match_state.get("minute", 0) > 45 else 1,
            "match_clock_sec": float(match_state.get("minute", 0) * 60),
            "pitch_x_m": 78.4,
            "pitch_y_m": 34.2,
            "ball_velocity_kmh": float(match_state.get("ball_speed_kmh", 114.7)),
            "cvc_chaos_index_pct": float(match_state.get("chaos_index_pct", 82.0)),
            "phase_of_play": match_state.get("phase", "TRANSITION_ATTACK"),
            "defensive_compression_m": 14.2,
            "action_spot_class": "INSTEP_DRIVE_GOAL",
            "is_turning_point": True,
            "ingest_timestamp_utc": "2026-10-20T16:00:00Z"
        }
