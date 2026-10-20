"""Unit and smoke tests for CLXI backend engines and multi-agent swarm using standard unittest."""

import unittest
from backend.vision_engine import VisionEngine
from backend.simulator import SyntheticMatchSimulator
from backend.turning_point_engine import TurningPointEngine
from backend.workload_engine import WorkloadEngine
from backend.agents.observer_agent import ObserverAgent
from backend.agents.causal_agent import CausalAgent
from backend.agents.coach_agent import CoachAgent
from backend.agents.studio_agent import StudioAgent

class TestCLXIBackend(unittest.TestCase):

    def setUp(self):
        self.vision = VisionEngine()
        self.sim = SyntheticMatchSimulator()
        self.tp_engine = TurningPointEngine()
        self.w_engine = WorkloadEngine()
        self.obs = ObserverAgent()
        self.causal = CausalAgent()
        self.coach = CoachAgent()
        self.studio = StudioAgent()

    def test_vision_engine_analysis(self):
        clips = self.vision.get_available_clips()
        self.assertGreaterEqual(len(clips), 3)

        result = self.vision.analyze_clip("clip_instep_drive_01")
        self.assertEqual(result["technique"], "instep_drive_shot")
        self.assertIn("metrics", result)
        self.assertIn("skeleton_ar", result)
        self.assertGreater(len(result["fix_this_first_cues"]), 0)
        self.assertIn("recommended_drill", result)
        self.assertEqual(result["skeleton_ar"]["plant_foot"]["offset_cm"], 28.5)

    def test_synthetic_match_simulator(self):
        state = self.sim.get_match_state(current_minute=72)
        self.assertIn("control_vs_chaos_index", state)
        self.assertTrue(0 <= state["control_vs_chaos_index"] <= 100)
        self.assertGreaterEqual(len(state["tracked_players"]), 3)
        
        saka = next(p for p in state["tracked_players"] if p["id"] == "p_saka")
        self.assertGreater(saka["sprint_speed_kmh"], 30.0)

    def test_turning_point_engine(self):
        points = self.tp_engine.get_all_turning_points()
        self.assertGreaterEqual(len(points), 2)
        haaland_tp = points[0]
        self.assertEqual(haaland_tp["player"], "Erling Haaland")
        self.assertEqual(haaland_tp["biomechanical_reconstruction"]["strike_speed_kmh"], 114.7)
        self.assertGreaterEqual(len(haaland_tp["biomechanical_reconstruction"]["ar_markers"]), 3)

    def test_workload_engine_and_disclaimer(self):
        summary = self.w_engine.get_team_roster_summary()
        self.assertIn("disclaimer", summary)
        self.assertIn("NON-MEDICAL", summary["disclaimer"])

        session_res = self.w_engine.calculate_session_load(duration_min=90, rpe=9, historical_chronic_avg=1800.0)
        self.assertIn(session_res["watch_status"], ["ELEVATED_WATCH", "HIGH_WATCH"])
        self.assertIn("estimated_acwr", session_res)

    def test_multi_agent_pipeline(self):
        clip_res = self.vision.analyze_clip("clip_instep_drive_01")
        anomalies = self.obs.observe_technique(clip_res["metrics"], clip_res["technique"])
        self.assertGreater(len(anomalies), 0)

        explanation = self.causal.explain_technique_causality(clip_res["technique"], anomalies, clip_res["metrics"])
        self.assertIn("root_cause_explanation", explanation)
        self.assertIn("Plant foot", explanation["root_cause_explanation"])

        feedback = self.coach.format_coaching_feedback(clip_res["fix_this_first_cues"], clip_res["recommended_drill"], clip_res["overall_score"])
        self.assertIn("fix_this_first_cues", feedback)

        for lang in ["en", "es", "fr", "ja"]:
            narrative = self.studio.get_multilingual_story(lang)
            self.assertIn("narrative", narrative)
            self.assertGreater(len(narrative["narrative"]), 20)

    def test_spatial_calculations(self):
        from backend.spatial_calculations import PlanarHomographyProjector, ActionSpotter, KinematicVelocityCalculator

        # Test Homography Projection
        projector = PlanarHomographyProjector()
        pitch_x, pitch_y = projector.project_screen_to_pitch(50.0, 50.0)
        self.assertTrue(0.0 <= pitch_x <= 100.0)
        self.assertTrue(0.0 <= pitch_y <= 100.0)

        # Test Action Spotting
        spotter = ActionSpotter()
        strike_action = spotter.spot_action_at_timestamp(
            minute=88, second=19,
            kinematics={"ball_speed_kmh": 114.7, "pressure_pct": 88.0, "in_penalty_box": True}
        )
        self.assertEqual(strike_action["action_class"], "shot_on_target")
        self.assertGreaterEqual(strike_action["confidence_score"], 0.85)

        pass_action = spotter.spot_action_at_timestamp(
            minute=23, second=14,
            kinematics={"ball_speed_kmh": 68.4, "pressure_pct": 82.0, "in_penalty_box": False}
        )
        self.assertEqual(pass_action["action_class"], "line_breaking_pass")

        # Test Kinematic Velocity & Pass Difficulty
        v_calc = KinematicVelocityCalculator()
        speed = v_calc.calculate_ball_velocity(pos1_m=(86.5, 45.0), pos2_m=(100.0, 48.5), delta_time_sec=0.42)
        self.assertGreater(speed, 90.0)

        diff = v_calc.calculate_pass_difficulty(distance_m=34.2, receiver_pressure_pct=82.0, interceptors_in_cone=3)
        self.assertTrue(0.0 <= diff <= 1.0)
        self.assertGreaterEqual(diff, 0.70)

if __name__ == "__main__":
    unittest.main()
