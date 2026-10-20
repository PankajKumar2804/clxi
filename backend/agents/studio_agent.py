"""
CLXI Studio Narrative & Multilingual Broadcast Agent
Produces synchronized commentator teleprompter narratives, machine-readable
lower-third graphic payloads, and multi-language match storytelling (EN, ES, FR, JA).
"""

from typing import Dict, List, Any
from ..azure_ai import AzureAIService

class StudioAgent:
    """Delivers studio broadcast assets and multilingual real-time storytelling powered by Azure AI."""

    def __init__(self):
        self.azure_ai = AzureAIService()

    MULTILINGUAL_NARRATIVES = {
        "en": {
            "title": "CLXI Match Intelligence: Arsenal 1 - 2 Manchester City",
            "narrative": (
                "Beyond the 1-2 scoreline, the true turning point occurred at 88:19. "
                "City bypassed Arsenal's high block through a rapid counter. Erling Haaland's "
                "instep strike was clocked at a blistering 114.7 km/h. CLXI telemetry confirms his "
                "plant foot was anchored exactly 18.2cm from the ball, allowing maximum pelvic torque "
                "and keeping the ball down despite heavy pressure from William Saliba."
            ),
            "commentator_prompter": (
                "Commentator Cue: Draw viewer attention to the lower-third replay. Notice Haaland's plant foot. "
                "That 18.2cm anchor gave him the stability to unleash 114 km/h under pressure."
            ),
            "chaos_commentary": "Match volatility peaked at 82% Chaos during the final 15 minutes as both defensive structures stretched."
        },
        "es": {
            "title": "Inteligencia Táctica CLXI: Arsenal 1 - 2 Manchester City",
            "narrative": (
                "Más allá del resultado 1-2, el punto de inflexión definitivo ocurrió en el minuto 88:19. "
                "El Manchester City superó la presión alta del Arsenal mediante un contragolpe fulminante. "
                "El disparo de empeine de Erling Haaland alcanzó los 114.7 km/h. La telemetría de CLXI "
                "confirma que su pie de apoyo estuvo anclado a exactamente 18.2 cm del balón, liberando "
                "el máximo torque pélvico a pesar del acoso de William Saliba."
            ),
            "commentator_prompter": (
                "Aviso de comentarista: Observen la repetición con marcadores AR. Miren el pie de apoyo de Haaland: "
                "esos 18.2 cm fueron la clave para rematar a 114 km/h sin elevar el balón."
            ),
            "chaos_commentary": "El índice de Caos alcanzó un pico de 82% en los últimos 15 minutos debido a las transiciones desbordadas."
        },
        "fr": {
            "title": "Analyse Tactique CLXI: Arsenal 1 - 2 Manchester City",
            "narrative": (
                "Au-delà du score de 1-2, le tournant décisif s'est produit à la 88e minute. "
                "Manchester City a déjoué le pressing haut d'Arsenal par une contre-attaque éclair. "
                "La frappe du cou-de-pied d'Erling Haaland a été chronométrée à 114,7 km/h. La télémétrie "
                "CLXI révèle que son pied d'appui était positionné à 18,2 cm du ballon, garantissant un "
                "transfert de couple pelvien optimal malgré l'opposition de William Saliba."
            ),
            "commentator_prompter": (
                "Repère commentateur: Regardez l'animation télémétrique au ralenti. L'ancrage à 18,2 cm du pied d'appui "
                "permet à Haaland de maintenir sa frappe tendue à 114 km/h sous pression."
            ),
            "chaos_commentary": "L'indice de Chaos a culminé à 82% dans le dernier quart d'heure avec des transitions d'une intensité rare."
        },
        "ja": {
            "title": "CLXI マッチインテリジェンス: アーセナル 1 - 2 マンチェスター・シティ",
            "narrative": (
                "スコアラインの先にある真の分岐点は88分19秒に訪れました。マンチェスター・シティは鋭いカウンターで"
                "アーセナルのハイプレスを打破。ハーランドのインステップシュートは時速114.7kmを記録しました。"
                "CLXIのバイオメカニクス解析によると、軸足はボールから正確に18.2cmに置かれ、サリバの激しいプレッシャーの"
                "中でも骨盤の回転トルクを最大化し、正確な低弾道シュートを可能にしました。"
            ),
            "commentator_prompter": (
                "解説者用プロンプター: リプレイ画面のARマーカーにご注目ください。軸足とボールの距離18.2cmが、"
                "時速114kmの強力なシュートを枠内に収めた鍵です。"
            ),
            "chaos_commentary": "終盤15分間、両チームの激しいトランジションによりカオス指数（CvC）は82%に急上昇しました。"
        }
    }

    def generate_broadcast_overlays(self, turning_point: Dict[str, Any]) -> Dict[str, Any]:
        """Generates machine-readable lower-third and telestrator payloads."""
        headline = turning_point.get("headline", "TURNING POINT RECONSTRUCTION")
        player = turning_point.get("player", "Player")
        metrics = turning_point.get("biomechanical_reconstruction", {})

        return {
            "render_target": "BROADCAST_GRAPHICS_OVERLAY_V2",
            "timestamp": turning_point.get("match_clock", "88:19"),
            "lower_third": {
                "headline": headline,
                "subline": f"{player} strike speed: {metrics.get('strike_speed_kmh', 0)} km/h | Plant offset: {metrics.get('plant_foot_offset_cm', 0)}cm",
                "badge": "CLXI BIOMECHANICAL INSIGHT"
            },
            "ar_telestrator": {
                "overlay_active": True,
                "markers": metrics.get("ar_markers", [])
            }
        }

    def get_multilingual_story(self, language_code: str = "en") -> Dict[str, Any]:
        """Returns match narrative and commentary in the requested language via Azure AI."""
        lang = language_code.lower()
        if self.azure_ai.is_configured:
            match_context = {
                "fixture": "Arsenal 1 - 2 Manchester City",
                "match_clock": "88:19",
                "phase": "High-Block Counter"
            }
            telemetry = {"cvc_chaos_index_pct": 82.0}
            biomechanics = {
                "player": "Erling Haaland",
                "strike_speed_kmh": 114.7,
                "plant_foot_offset_cm": 18.2
            }
            return self.azure_ai.generate_tactical_narrative(match_context, telemetry, biomechanics, lang)

        if lang not in self.MULTILINGUAL_NARRATIVES:
            lang = "en"
        return self.MULTILINGUAL_NARRATIVES[lang]

