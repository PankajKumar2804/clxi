"""
CLXI Microsoft Azure AI Connector
Integrates with Microsoft Azure AI Foundry and Azure OpenAI Services.
Provides structured reasoning for match turning points, studio commentary,
and tactical explanations with an automatic local fallback when offline.
"""

import os
import json
from typing import Dict, Any, Optional

class AzureAIService:
    """Manages interactions with Azure OpenAI and Azure AI Foundry endpoints."""

    def __init__(self):
        self.endpoint = os.getenv("AZURE_OPENAI_ENDPOINT", "").strip()
        self.api_key = os.getenv("AZURE_OPENAI_API_KEY", "").strip()
        self.deployment_name = os.getenv("AZURE_OPENAI_DEPLOYMENT_NAME", "gpt-4o").strip()
        self.api_version = os.getenv("AZURE_OPENAI_API_VERSION", "2024-08-01-preview").strip()
        
        self.is_configured = bool(self.endpoint and self.api_key)
        self.client = None

        if self.is_configured:
            try:
                from openai import AzureOpenAI
                self.client = AzureOpenAI(
                    azure_endpoint=self.endpoint,
                    api_key=self.api_key,
                    api_version=self.api_version
                )
            except ImportError:
                # Fallback if openai package is not installed in the current environment
                self.is_configured = False

    def generate_tactical_narrative(
        self,
        match_context: Dict[str, Any],
        telemetry: Dict[str, Any],
        biomechanics: Dict[str, Any],
        language: str = "en"
    ) -> Dict[str, Any]:
        """
        Calls Azure OpenAI to synthesize a broadcast commentary payload.
        Falls back to local synthetic narrative generator if unconfigured or offline.
        """
        if not self.is_configured or not self.client:
            return self._fallback_narrative(match_context, telemetry, biomechanics, language)

        system_prompt = (
            "You are the Premier League Match Intelligence AI Engine running on Microsoft Azure AI Foundry. "
            "You receive spatiotemporal football tracking data, physics vectors, and biomechanics. "
            "Generate an explainable, broadcast-ready Studio Narrative in valid JSON with: "
            "'title', 'narrative', 'commentator_prompter', 'chaos_commentary', and 'lower_third_flash'."
        )

        user_content = json.dumps({
            "match_context": match_context,
            "telemetry": telemetry,
            "biomechanics": biomechanics,
            "language": language
        })

        try:
            response = self.client.chat.completions.create(
                model=self.deployment_name,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_content}
                ],
                response_format={"type": "json_object"},
                temperature=0.3,
                max_tokens=600
            )
            raw_json = response.choices[0].message.content
            return json.loads(raw_json)
        except Exception:
            # Fallback gracefully so the system never crashes
            return self._fallback_narrative(match_context, telemetry, biomechanics, language)

    def _fallback_narrative(
        self,
        match_context: Dict[str, Any],
        telemetry: Dict[str, Any],
        biomechanics: Dict[str, Any],
        language: str = "en"
    ) -> Dict[str, Any]:
        """High-fidelity local synthetic narrative matching Premier League broadcast spec."""
        player = biomechanics.get("player", "Erling Haaland")
        speed = biomechanics.get("strike_speed_kmh", 114.7)
        plant_offset = biomechanics.get("plant_foot_offset_cm", 18.2)
        clock = match_context.get("match_clock", "88:19")
        chaos = telemetry.get("cvc_chaos_index_pct", 82.0)

        narratives = {
            "en": {
                "title": f"CLXI Match Intelligence: {match_context.get('fixture', 'Arsenal 1 - 2 Man City')}",
                "narrative": (
                    f"Beyond the scoreline, the true turning point occurred at {clock}. "
                    f"{player}'s strike was clocked at a blistering {speed} km/h. CLXI telemetry confirms his "
                    f"plant foot was anchored exactly {plant_offset}cm from the ball, allowing maximum pelvic torque "
                    f"and keeping the ball down despite heavy defensive pressure."
                ),
                "commentator_prompter": (
                    f"Commentator Cue: Focus attention on {player}'s plant foot in the AR replay. "
                    f"That {plant_offset}cm anchor provided the biomechanical stability to generate {speed} km/h under pressure."
                ),
                "chaos_commentary": f"Match volatility peaked at {chaos}% Chaos during the final 15 minutes as both defensive shapes stretched.",
                "lower_third_flash": f"{player.upper()}: {speed} km/h Strike | {plant_offset}cm Plant Offset"
            },
            "es": {
                "title": f"Inteligencia Táctica CLXI: {match_context.get('fixture', 'Arsenal 1 - 2 Man City')}",
                "narrative": (
                    f"El punto de inflexión definitivo ocurrió en el minuto {clock}. "
                    f"El disparo de {player} alcanzó los {speed} km/h. La telemetría de CLXI "
                    f"confirma que su pie de apoyo estuvo anclado a {plant_offset} cm del balón, liberando "
                    f"el máximo torque pélvico."
                ),
                "commentator_prompter": (
                    f"Aviso de comentarista: Observen el pie de apoyo de {player}. "
                    f"Esos {plant_offset} cm fueron la clave para rematar a {speed} km/h."
                ),
                "chaos_commentary": f"El índice de Caos alcanzó un pico de {chaos}% en los minutos finales.",
                "lower_third_flash": f"{player.upper()}: Disparo a {speed} km/h | {plant_offset}cm Apoyo"
            }
        }

        return narratives.get(language, narratives["en"])
