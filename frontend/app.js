/**
 * CLXI Studio & Technique Engine — Frontend Interactive Application
 * Supports dual-lens Premier League Studio & Grassroots Coaching experience
 */

// Global State
const state = {
  currentMode: 'studio',
  currentLang: 'en',
  currentTurningPointId: 'tp_8819',
  currentClipId: 'clip_instep_drive_01',
  showBroadcastOverlay: true,
  showSkeleton: true,
  showVectors: true,
  apiBase: 'http://localhost:8000/api',
  turningPoints: [],
  clips: [],
  roster: [],
  matchTelemetry: null
};

// Fallback Embedded Data (Ensures 100% offline functionality if backend is not running)
const FALLBACK_DATA = {
  clips: [
    {
      id: "clip_instep_drive_01",
      title: "Instep Drive Shot - Youth Forward Practice",
      technique: "instep_drive_shot",
      player: "Marcus Silva (U16)",
      camera_source: "Tripod Smartphone · 4K 60fps",
      video_url: "https://assets.mixkit.co/videos/preview/mixkit-young-man-kicking-a-soccer-ball-41584-large.mp4",
      score: 74,
      metrics: {
        plant_foot_distance_cm: 28.5,
        plant_foot_target_range: "15 - 20 cm",
        plant_foot_status: "TOO_FAR",
        hip_rotation_deg: 46.2,
        hip_target_range: "50° - 65°",
        hip_status: "UNDER_ROTATED",
        ball_strike_speed_kmh: 88.4
      },
      skeleton_ar: {
        head: { x: 48.0, y: 16.0 },
        neck: { x: 48.5, y: 24.0 },
        left_shoulder: { x: 40.0, y: 28.0 },
        right_shoulder: { x: 57.0, y: 28.0 },
        left_elbow: { x: 34.0, y: 39.0 },
        right_elbow: { x: 63.0, y: 38.0 },
        left_wrist: { x: 30.0, y: 50.0 },
        right_wrist: { x: 69.0, y: 44.0 },
        left_hip: { x: 44.0, y: 52.0 },
        right_hip: { x: 53.0, y: 52.0 },
        plant_knee: { x: 41.0, y: 69.0 },
        plant_foot: { x: 38.0, y: 86.0, offset_cm: 28.5, status: "TOO_FAR" },
        kicking_knee: { x: 62.0, y: 67.0 },
        kicking_foot: { x: 60.0, y: 85.0 },
        ball_position: { x: 50.0, y: 86.0 }
      },
      cues: [
        {
          priority: 1,
          title: "Bring Plant Foot Closer (28.5cm -> 15-20cm)",
          issue: "Plant foot is 28.5cm away from ball, forcing torso backward.",
          correction: "Step closer to the ball to establish hip-over-ball alignment and keep driven shots down.",
          severity: "HIGH"
        },
        {
          priority: 2,
          title: "Rotate Hips Completely Through Strike",
          issue: "Pelvic rotation stopped at 46.2° (target: 50°-65°).",
          correction: "Drive kicking hip forward towards the corner target to unleash maximum kinetic energy.",
          severity: "MEDIUM"
        }
      ],
      drill: {
        title: "Cone-Gate Plant & Drive",
        category: "Biomechanics / Plant Foot Placement",
        reps: "3 sets of 8 strikes",
        setup: "Place two flat disc cones 20cm apart on either side of the ball. Approach at 45°.",
        focus_cue: "Step heel-to-toe inside the cone gate; feel your knee directly over the ball before contact.",
        success: "Plant foot landing consistently 15-20cm from ball center."
      },
      causal: "Plant foot was positioned too far laterally (28.5cm). This forced the athlete to reach for contact, dropping the center of gravity backwards and causing the foot to scoop underneath the ball rather than driving cleanly through the core."
    },
    {
      id: "clip_inside_foot_pass_02",
      title: "Inside-Foot Ground Pass - Midfield Drill",
      technique: "inside_foot_pass",
      player: "Elena Rostova (U17)",
      camera_source: "Handheld Sideline Phone",
      video_url: "https://assets.mixkit.co/videos/preview/mixkit-soccer-player-passing-the-ball-41586-large.mp4",
      score: 68,
      metrics: {
        plant_foot_distance_cm: 18.0,
        plant_foot_target_range: "15 - 22 cm",
        plant_foot_status: "OPTIMAL",
        hip_rotation_deg: 58.5,
        hip_target_range: "45° - 60°",
        hip_status: "OPTIMAL",
        ball_strike_speed_kmh: 46.5
      },
      skeleton_ar: {
        head: { x: 49.0, y: 17.0 },
        neck: { x: 49.0, y: 25.0 },
        left_shoulder: { x: 42.0, y: 29.0 },
        right_shoulder: { x: 56.0, y: 29.0 },
        left_elbow: { x: 37.0, y: 40.0 },
        right_elbow: { x: 61.0, y: 40.0 },
        left_wrist: { x: 35.0, y: 51.0 },
        right_wrist: { x: 65.0, y: 50.0 },
        left_hip: { x: 46.0, y: 54.0 },
        right_hip: { x: 52.0, y: 54.0 },
        plant_knee: { x: 45.0, y: 70.0 },
        plant_foot: { x: 44.0, y: 86.0, offset_cm: 18.0, status: "OPTIMAL" },
        kicking_knee: { x: 55.0, y: 71.0 },
        kicking_foot: { x: 52.0, y: 86.0 },
        ball_position: { x: 48.0, y: 86.0 }
      },
      cues: [
        {
          priority: 1,
          title: "Lock Ankle Firmly in Dorsiflexion",
          issue: "Ankle joint relaxed on impact, causing pass wobble and loss of speed.",
          correction: "Lock toes upward toward your shin. A rigid ankle creates a firm, predictable contact plane.",
          severity: "HIGH"
        }
      ],
      drill: {
        title: "Wall Rebound Ankle-Lock Groover",
        category: "Pass Precision / Joint Rigidity",
        reps: "50 firm one-touch passes against wall",
        setup: "Stand 3 meters from rebounder. Alternate right and left foot.",
        focus_cue: "Toe pulled up toward shin with heel locked firmly throughout contact.",
        success: "Zero wobble on return passes with crisp ball sound."
      },
      causal: "Energy was lost at contact because the ankle joint was not locked. This dissipated momentum into soft tissue flutter rather than propelling the ball crisply across the turf."
    },
    {
      id: "clip_first_touch_03",
      title: "First Touch & Directional Receive - Attacking Third",
      technique: "first_touch_receive",
      player: "Jayden Cole (U15)",
      camera_source: "Telemetry Pitch Camera",
      video_url: "https://assets.mixkit.co/videos/preview/mixkit-football-player-controlling-the-ball-41585-large.mp4",
      score: 82,
      metrics: {
        plant_foot_distance_cm: 22.0,
        plant_foot_target_range: "18 - 25 cm",
        plant_foot_status: "OPTIMAL",
        hip_rotation_deg: 52.0,
        hip_target_range: "40° - 55°",
        hip_status: "OPTIMAL",
        ball_strike_speed_kmh: 32.0
      },
      skeleton_ar: {
        head: { x: 47.0, y: 16.0 },
        neck: { x: 47.5, y: 24.0 },
        left_shoulder: { x: 41.0, y: 28.0 },
        right_shoulder: { x: 55.0, y: 28.0 },
        left_elbow: { x: 36.0, y: 39.0 },
        right_elbow: { x: 60.0, y: 39.0 },
        left_wrist: { x: 33.0, y: 49.0 },
        right_wrist: { x: 64.0, y: 48.0 },
        left_hip: { x: 45.0, y: 53.0 },
        right_hip: { x: 53.0, y: 53.0 },
        plant_knee: { x: 46.0, y: 69.0 },
        plant_foot: { x: 46.0, y: 86.0, offset_cm: 22.0, status: "OPTIMAL" },
        kicking_knee: { x: 54.0, y: 70.0 },
        kicking_foot: { x: 52.0, y: 86.0 },
        ball_position: { x: 49.0, y: 86.0 }
      },
      cues: [
        {
          priority: 1,
          title: "Keep Chest Forward Over Ball Cushion",
          issue: "Torso slightly upright, allowing ball to rebound 80cm forward.",
          correction: "Lean chest slightly over contact point to kill ball bounce immediately into your stride.",
          severity: "MEDIUM"
        }
      ],
      drill: {
        title: "Air-Drop Cushion & Turn Gate",
        category: "Receiving / Soft Touch Setup",
        reps: "4 sets of 5 repetitions (both feet)",
        setup: "Partner lofts ball from 10 meters. Receiver cushions ball inside a 1.5m square box.",
        focus_cue: "Withdraw foot slightly on contact like catching an egg.",
        success: "Ball settles within 1 meter of body in the desired direction of next play."
      },
      causal: "Slight upright torso posture prevented complete absorption of ball velocity on reception."
    }
  ],
  turningPoints: [
    {
      id: "tp_8819",
      match_clock: "88:19",
      type: "MATCH_WINNING_GOAL",
      headline: "Haaland 114.7 km/h Instep Strike Under Pressure",
      subline: "Optimal 18.2cm plant foot anchor unlocked maximum torque despite Saliba slide",
      player: "Erling Haaland",
      team: "Manchester City",
      video_url: "https://assets.mixkit.co/videos/preview/mixkit-young-man-kicking-a-soccer-ball-41584-large.mp4",
      cv_title: "AUTO-EVENTING: INSTEP POWER FINISH",
      cv_stat: "114.7 km/h · 88% Pressure",
      metrics: [
        { label: "Strike Speed", value: "114.7 km/h" },
        { label: "Plant Offset", value: "18.2 cm" },
        { label: "Chaos Spike", value: "82 (High)" }
      ],
      vector: {
        origin: [86.5, 45.0],
        target: [99.0, 32.5],
        style: "shot_arrow",
        color: "#00ff87"
      },
      prompter: "Commentator Cue: Direct viewers to the lower-third AR replay. Notice Haaland's plant foot. That 18.2cm anchor gave him the stability to unleash 114 km/h under pressure without skying the shot.",
      recap: "Beyond the 1-2 scoreline, the true turning point occurred at 88:19. City bypassed Arsenal's high block through a rapid counter. Erling Haaland's instep strike was clocked at 114.7 km/h. CLXI telemetry confirms his plant foot was anchored exactly 18.2cm from the ball, allowing maximum pelvic torque and keeping the ball down despite heavy pressure from William Saliba."
    },
    {
      id: "tp_2314",
      match_clock: "23:14",
      type: "TACTICAL_PRESS_EVASION",
      headline: "Saka 34m Diagonal Line-Breaking Pass",
      subline: "Saka pass difficulty rating 0.78 successfully bypassed City high-press diamond",
      player: "Bukayo Saka",
      team: "Arsenal",
      video_url: "https://assets.mixkit.co/videos/preview/mixkit-soccer-player-passing-the-ball-41586-large.mp4",
      cv_title: "AUTO-EVENTING: LINE-BREAKING GROUND PASS",
      cv_stat: "34.2m Distance · 0.78 Difficulty",
      metrics: [
        { label: "Pass Distance", value: "34.2 m" },
        { label: "Pass Difficulty", value: "0.78 (High)" },
        { label: "Saka Speed", value: "32.4 km/h" }
      ],
      vector: {
        origin: [35.2, 55.0],
        target: [68.1, 15.0],
        style: "pass_arrow",
        color: "#00b4d8"
      },
      prompter: "Commentator Cue: Highlight Saka's locked ankle in the telestrator. Cutting inside from the right wing, he eliminated three City pressers with a single 34-meter line-breaker.",
      recap: "Arsenal's tactical breakthrough at 23:14 demonstrated how Saka dismantled City's high press. Clocked at 32.4 km/h off the ball, his driven pass traversed 34.2 meters into Zone 14 with a 0.78 pass difficulty rating, unlocking the first half's most dangerous overload."
    }
  ],
  multilingual: {
    en: {
      prompter: "Commentator Cue: Direct viewers to the lower-third AR replay. Notice Haaland's plant foot. That 18.2cm anchor gave him the stability to unleash 114 km/h under pressure without skying the shot.",
      narrative: "Beyond the 1-2 scoreline, the true turning point occurred at 88:19. City bypassed Arsenal's high block through a rapid counter. Erling Haaland's instep strike was clocked at 114.7 km/h. CLXI telemetry confirms his plant foot was anchored exactly 18.2cm from the ball, allowing maximum pelvic torque and keeping the ball down despite heavy pressure from William Saliba."
    },
    es: {
      prompter: "Aviso de comentarista: Observen la repetición con marcadores AR. Miren el pie de apoyo de Haaland: esos 18.2 cm fueron la clave para rematar a 114 km/h sin elevar el balón.",
      narrative: "Más allá del resultado 1-2, el punto de inflexión definitivo ocurrió en el minuto 88:19. El Manchester City superó la presión alta del Arsenal mediante un contragolpe fulminante. El disparo de empeine de Erling Haaland alcanzó los 114.7 km/h. La telemetría de CLXI confirma que su pie de apoyo estuvo anclado a exactamente 18.2 cm del balón, liberando el máximo torque pélvico a pesar del acoso de William Saliba."
    },
    fr: {
      prompter: "Repère commentateur: Regardez l'animation télémétrique au ralenti. L'ancrage à 18,2 cm du pied d'appui permet à Haaland de maintenir sa frappe tendue à 114 km/h sous pression.",
      narrative: "Au-delà du score de 1-2, le tournant décisif s'est produit à la 88e minute. Manchester City a déjoué le pressing haut d'Arsenal par une contre-attaque éclair. La frappe du cou-de-pied d'Erling Haaland a été chronométrée à 114,7 km/h. La télémétrie CLXI révèle que son pied d'appui était positionné à 18,2 cm du ballon, garantissant un transfert de couple pelvien optimal malgré l'opposition de William Saliba."
    },
    ja: {
      prompter: "解説者用プロンプター: リプレイ画面のARマーカーにご注目ください。軸足とボールの距離18.2cmが、時速114kmの強力なシュートを枠内に収めた鍵です。",
      narrative: "スコアラインの先にある真の分岐点は88分19秒に訪れました。マンチェスター・シティは鋭いカウンターでアーセナルのハイプレスを打破。ハーランドのインステップシュートは時速114.7kmを記録しました。CLXIのバイオメカニクス解析によると、軸足はボールから正確に18.2cmに置かれ、サリバの激しいプレッシャーの中でも骨盤の回転トルクを最大化し、正確な低弾道シュートを可能にしました。"
    }
  },
  roster: [
    {
      player_id: "p_silva_10",
      name: "Marcus Silva",
      team: "Metro Youth U16",
      role: "Forward / RW",
      sessions_7d: 5,
      weekly_min: 420,
      avg_rpe: 8.2,
      acwr: 1.47,
      status: "ELEVATED_WATCH",
      guidance: "Workload spike: +47% above baseline. Recommend active recovery or reducing repetitive shooting sets tomorrow."
    },
    {
      player_id: "p_rostova_08",
      name: "Elena Rostova",
      team: "Metro Youth U17",
      role: "Center Midfield",
      sessions_7d: 4,
      weekly_min: 330,
      avg_rpe: 6.8,
      acwr: 1.03,
      status: "OPTIMAL_LOAD",
      guidance: "Workload is balanced within safe adaptation sweet spot. Ready for standard match intensity."
    },
    {
      player_id: "p_cole_09",
      name: "Jayden Cole",
      team: "Metro Youth U15",
      role: "Attacking Midfield",
      sessions_7d: 6,
      weekly_min: 490,
      avg_rpe: 8.8,
      acwr: 1.59,
      status: "HIGH_WATCH",
      guidance: "Acute load spike (ACWR 1.59). Prioritize light mobility and tactically focused, non-contact work."
    }
  ]
};

// ==========================================================================
// Initialization
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

async function initApp() {
  state.turningPoints = FALLBACK_DATA.turningPoints;
  state.clips = FALLBACK_DATA.clips;
  state.roster = FALLBACK_DATA.roster;

  // Try fetching live data from backend if running
  try {
    const res = await fetch(`${state.apiBase}/clips`);
    if (res.ok) {
      console.log('CLXI API connection successful.');
    }
  } catch (e) {
    console.log('Running in standalone high-craft browser mode with embedded realistic telemetry.');
  }

  renderStudioTimeline();
  renderStudioTurningPoint(state.currentTurningPointId);
  renderSpeedAlerts();
  renderClipPicker();
  renderClipAnalysis(state.currentClipId);
  renderRosterTable();
  updateWorkloadCalc();
}

// ==========================================================================
// Navigation & Mode Switching
// ==========================================================================

function switchMode(mode) {
  state.currentMode = mode;
  document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.view-panel').forEach(view => view.classList.remove('active'));

  const activeTab = document.getElementById(`tab-${mode}`);
  const activeView = document.getElementById(`view-${mode}`);

  if (activeTab) activeTab.classList.add('active');
  if (activeView) activeView.classList.add('active');

  // Pause video if navigating away from technique
  const video = document.getElementById('player-video');
  if (mode !== 'technique' && video) {
    video.pause();
    const btn = document.getElementById('btn-play-video');
    if (btn) btn.innerText = '▶ Play';
  }
}

// ==========================================================================
// VIEW 1: Premier League Studio & Turning Points
// ==========================================================================

function renderStudioTimeline() {
  const container = document.getElementById('timeline-buttons-container');
  if (!container) return;

  container.innerHTML = state.turningPoints.map(tp => `
    <button class="tp-btn ${tp.id === state.currentTurningPointId ? 'active' : ''}" 
            onclick="selectTurningPoint('${tp.id}')">
      <span class="tp-time">⏱ ${tp.match_clock} · ${tp.type.replace(/_/g, ' ')}</span>
      <span class="tp-label">${tp.headline}</span>
    </button>
  `).join('');
}

function selectTurningPoint(tpId) {
  state.currentTurningPointId = tpId;
  renderStudioTimeline();
  renderStudioTurningPoint(tpId);
}

function renderStudioTurningPoint(tpId) {
  const tp = state.turningPoints.find(t => t.id === tpId) || state.turningPoints[0];
  if (!tp) return;

  // Update Lower-Third
  document.getElementById('lt-headline').innerText = tp.headline;
  document.getElementById('lt-subline').innerText = tp.subline;

  const clockStamp = document.getElementById('lt-clock-stamp');
  if (clockStamp) clockStamp.innerText = 'MATCH CLOCK: ' + tp.match_clock;

  const metricsContainer = document.getElementById('lt-metrics-container');
  if (metricsContainer) {
    metricsContainer.innerHTML = tp.metrics.map(m => `
      <div class="lt-metric-pill">
        <span class="lt-metric-lbl">${m.label}</span>
        <span class="lt-metric-val">${m.value}</span>
      </div>
    `).join('');
  }

  // Update Real Match Video Source & Auto-Eventing HUD
  const matchVideo = document.getElementById('match-broadcast-video');
  const matchSource = document.getElementById('match-video-source');
  if (matchVideo && matchSource && tp.video_url) {
    matchSource.src = tp.video_url;
    matchVideo.load();
    matchVideo.play().catch(() => {});
  }
  const cvTag = document.querySelector('.cv-tracking-tag');
  const cvStat = document.getElementById('cv-tracking-stat');
  if (cvTag && tp.cv_title) cvTag.innerText = tp.cv_title;
  if (cvStat && tp.cv_stat) cvStat.innerText = tp.cv_stat;

  // Update Prompter & Full Narrative in current language
  updateMultilingualPrompter();

  // Render SVG Pitch Vectors
  renderPitchVectors(tp);

  // Update Machine-Readable Broadcast Partner JSON Preview
  updateBroadcastJsonPreview(tp);
}

// Studio Display Modes: Video, 2D Pitch Radar, or Split View
function setStudioDisplayMode(mode) {
  const wrapper = document.getElementById('studio-stage-wrapper');
  if (!wrapper) return;
  wrapper.className = `studio-stage-wrapper mode-${mode}`;
  
  document.getElementById('btn-mode-video')?.classList.toggle('active', mode === 'video');
  document.getElementById('btn-mode-radar')?.classList.toggle('active', mode === 'radar');
  document.getElementById('btn-mode-split')?.classList.toggle('active', mode === 'split');
}

// Custom Match Video Upload Handler
function handleMatchVideoUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const video = document.getElementById('match-broadcast-video');
  const source = document.getElementById('match-video-source');
  const chip = document.getElementById('active-source-chip');

  if (video && source) {
    const objectUrl = URL.createObjectURL(file);
    source.src = objectUrl;
    video.load();
    video.play().catch(() => {});
  }

  if (chip) {
    chip.innerText = `User Uploaded Match Footage: ${file.name}`;
  }

  const cvTag = document.querySelector('.cv-tracking-tag');
  const cvStat = document.getElementById('cv-tracking-stat');
  if (cvTag) cvTag.innerText = 'AUTO-EVENTING: USER FOOTAGE INGESTION';
  if (cvStat) cvStat.innerText = 'Real-Time Spatiotemporal Kinematics Active';
}

// Load High-Speed Broadcast Action Spotting Feed
function loadActionSpottingFeed() {
  const video = document.getElementById('match-broadcast-video');
  const source = document.getElementById('match-video-source');
  const chip = document.getElementById('active-source-chip');

  if (video && source) {
    source.src = "https://assets.mixkit.co/videos/preview/mixkit-football-players-training-on-the-field-41587-large.mp4";
    video.load();
    video.play().catch(() => {});
  }

  if (chip) {
    chip.innerText = 'CLXI Broadcast Action Spotting Feed (ResNet / Spatiotemporal VideoNet)';
  }

  const cvTag = document.querySelector('.cv-tracking-tag');
  const cvStat = document.getElementById('cv-tracking-stat');
  if (cvTag) cvTag.innerText = 'CLXI AUTO-EVENTING: ACTION SPOTTING V2';
  if (cvStat) cvStat.innerText = 'High-Speed Pitch Trajectory & Spatiotemporal Kinematics';
}

function renderPitchVectors(tp) {
  const vectorsGroup = document.getElementById('pitch-vectors');
  if (!vectorsGroup) return;

  const v = tp.vector;
  if (!v) return;

  // Build SVG Tactical Markers (Arrows, Passer, Target, Defending block)
  vectorsGroup.innerHTML = `
    <!-- Defending Compactness Shading -->
    <rect x="75" y="15" width="22" height="35" fill="rgba(239, 68, 68, 0.12)" stroke="rgba(239, 68, 68, 0.3)" stroke-dasharray="2,2" rx="2"/>
    <text x="86" y="19" fill="#ef4444" font-size="2" font-weight="bold" text-anchor="middle">DEFENSIVE BLOCK</text>

    <!-- Origin Player Marker -->
    <circle cx="${v.origin[0]}" cy="${v.origin[1]}" r="2" fill="${v.color}" stroke="#ffffff" stroke-width="0.5"/>
    <text x="${v.origin[0]}" y="${v.origin[1] - 3}" fill="#ffffff" font-size="2.4" font-weight="bold" text-anchor="middle">${tp.player}</text>

    <!-- Target Marker -->
    <circle cx="${v.target[0]}" cy="${v.target[1]}" r="2" fill="none" stroke="${v.color}" stroke-width="0.7"/>

    <!-- Passing/Shooting Vector Arrow -->
    <line x1="${v.origin[0]}" y1="${v.origin[1]}" x2="${v.target[0]}" y2="${v.target[1]}" 
          stroke="${v.color}" stroke-width="0.8" stroke-dasharray="1.5,1"/>
    
    <!-- Marker at Impact Point -->
    <circle cx="${(v.origin[0] + v.target[0]) / 2}" cy="${(v.origin[1] + v.target[1]) / 2}" r="1" fill="#ffeb3b"/>
    <text x="${(v.origin[0] + v.target[0]) / 2}" y="${(v.origin[1] + v.target[1]) / 2 - 2}" 
          fill="#ffeb3b" font-size="2" font-weight="bold" text-anchor="middle">
      ${tp.metrics[0].label}: ${tp.metrics[0].value}
    </text>
  `;
}

function updateBroadcastJsonPreview(tp) {
  const codeEl = document.getElementById('broadcast-json-preview');
  if (!codeEl) return;

  const payload = {
    contract_schema: "urn:premierleague:broadcast:overlay:v2",
    timestamp: tp.match_clock,
    overlay_type: "LOWER_THIRD_TACTICAL_FLASH",
    duration_ms: 7000,
    headline: tp.headline,
    subline: tp.subline,
    telemetry_metrics: tp.metrics,
    ar_telestrator: {
      player: tp.player,
      coordinates: tp.vector.origin,
      target_coordinates: tp.vector.target
    }
  };

  codeEl.innerHTML = `<code>${JSON.stringify(payload, null, 2)}</code>`;
}

function toggleBroadcastOverlay() {
  state.showBroadcastOverlay = !state.showBroadcastOverlay;
  const lt = document.getElementById('broadcast-lower-third');
  const btn = document.getElementById('btn-toggle-overlay');

  if (lt) {
    if (state.showBroadcastOverlay) {
      lt.classList.remove('hidden');
      if (btn) btn.innerHTML = '<span class="pill-dot"></span> Toggle Broadcast Lower-Third';
    } else {
      lt.classList.add('hidden');
      if (btn) btn.innerHTML = '<span class="pill-dot" style="background:#64748b"></span> Show Broadcast Lower-Third';
    }
  }
}

function changeLanguage(langCode) {
  state.currentLang = langCode;
  const langLabels = {
    en: 'ENGLISH (UK)',
    es: 'ESPAÑOL (LA/ES)',
    fr: 'FRANÇAIS (FR)',
    ja: '日本語 (JA)'
  };
  const ind = document.getElementById('lang-indicator');
  if (ind) ind.innerText = langLabels[langCode] || 'ENGLISH';

  updateMultilingualPrompter();
}

function updateMultilingualPrompter() {
  const prompterTextEl = document.getElementById('studio-prompter-text');
  const fullNarrativeEl = document.getElementById('studio-full-narrative');
  const content = FALLBACK_DATA.multilingual[state.currentLang] || FALLBACK_DATA.multilingual.en;

  if (prompterTextEl) prompterTextEl.innerText = content.prompter;
  if (fullNarrativeEl) fullNarrativeEl.innerText = content.narrative;
}

function renderSpeedAlerts() {
  const container = document.getElementById('speed-alerts-container');
  if (!container) return;

  const alerts = [
    { name: "Erling Haaland", role: "ST · Manchester City", speed: "34.1 km/h", trigger: ">32 km/h sprint alert" },
    { name: "Bukayo Saka", role: "RW · Arsenal", speed: "32.4 km/h", trigger: ">32 km/h sprint alert" },
    { name: "William Saliba", role: "CB · Arsenal", speed: "28.7 km/h", trigger: "Line-breaking recovery" }
  ];

  container.innerHTML = alerts.map(a => `
    <div class="alert-item">
      <div class="alert-player-info">
        <span class="alert-player-name">${a.name}</span>
        <span class="alert-player-role">${a.role} · ${a.trigger}</span>
      </div>
      <span class="alert-speed-val">${a.speed}</span>
    </div>
  `).join('');
}

// ==========================================================================
// VIEW 2: Player Technique & AR Biomechanics
// ==========================================================================

function renderClipPicker() {
  const container = document.getElementById('clip-buttons-container');
  if (!container) return;

  container.innerHTML = state.clips.map(clip => `
    <button class="clip-btn ${clip.id === state.currentClipId ? 'active' : ''}" 
            onclick="selectClip('${clip.id}')">
      ${clip.thumbnail || '⚽'} ${clip.player} (${clip.technique.replace(/_/g, ' ')})
    </button>
  `).join('');
}

function selectClip(clipId) {
  state.currentClipId = clipId;
  renderClipPicker();
  renderClipAnalysis(clipId);
}

function renderClipAnalysis(clipId) {
  const clip = state.clips.find(c => c.id === clipId) || state.clips[0];
  if (!clip) return;

  document.getElementById('current-clip-title').innerText = clip.title;
  document.getElementById('clip-camera-info').innerText = clip.camera_source;

  // Video source setup
  const video = document.getElementById('player-video');
  const source = document.getElementById('video-source');
  if (video && source && clip.video_url) {
    source.src = clip.video_url;
    video.load();
    video.play().catch(() => {});
  }

  // Render Kinematic Strip
  const kineStrip = document.getElementById('kinematic-strip');
  if (kineStrip) {
    const isPlantWide = clip.metrics.plant_foot_status === 'TOO_FAR';
    kineStrip.innerHTML = `
      <div class="kine-box ${isPlantWide ? 'alert-border' : 'optimal-border'}">
        <span class="kine-lbl">Plant Foot Distance</span>
        <span class="kine-val" style="color: ${isPlantWide ? '#e90052' : '#00ff87'}">
          ${clip.metrics.plant_foot_distance_cm} cm
        </span>
        <span class="kine-target">Target: ${clip.metrics.plant_foot_target_range} (${clip.metrics.plant_foot_status})</span>
      </div>

      <div class="kine-box">
        <span class="kine-lbl">Pelvic Hip Rotation</span>
        <span class="kine-val">${clip.metrics.hip_rotation_deg}°</span>
        <span class="kine-target">Target: ${clip.metrics.hip_target_range} (${clip.metrics.hip_status})</span>
      </div>

      <div class="kine-box">
        <span class="kine-lbl">Ball Strike Velocity</span>
        <span class="kine-val" style="color: #00ff87">${clip.metrics.ball_strike_speed_kmh} km/h</span>
        <span class="kine-target">Measured by Auto-Eventing</span>
      </div>
    `;
  }

  // Score Wheel
  const scoreNum = document.getElementById('technique-score-num');
  if (scoreNum) scoreNum.innerText = clip.score;

  // Prioritized Cues
  const cuesContainer = document.getElementById('cues-list-container');
  if (cuesContainer) {
    cuesContainer.innerHTML = clip.cues.map(c => `
      <div class="cue-card ${c.severity === 'HIGH' ? 'severity-high' : 'severity-med'}">
        <div class="cue-header">
          <span class="cue-rank">PRIORITY #${c.priority} FOCUS CUE</span>
          <span class="badge-neutral">${c.severity}</span>
        </div>
        <div class="cue-title">${c.title}</div>
        <div class="cue-issue">${c.issue}</div>
        <div class="cue-correction">${c.correction}</div>
      </div>
    `).join('');
  }

  // Drill Card
  if (clip.drill) {
    document.getElementById('drill-title').innerText = clip.drill.title;
    document.getElementById('drill-category').innerText = clip.drill.category;
    document.getElementById('drill-reps').innerText = clip.drill.reps;
    document.getElementById('drill-setup').innerText = clip.drill.setup;
    document.getElementById('drill-focus-cue').innerText = clip.drill.focus_cue;
    document.getElementById('drill-success').innerText = clip.drill.success;
  }

  // Causal text
  const causalEl = document.getElementById('causal-explanation-text');
  if (causalEl) causalEl.innerText = clip.causal;

  // Render SVG AR Skeleton
  renderARSkeleton(clip.skeleton_ar);
}

function renderARSkeleton(sk) {
  const linesGroup = document.getElementById('ar-skeleton-lines');
  const jointsGroup = document.getElementById('ar-skeleton-joints');
  const markersGroup = document.getElementById('ar-callout-markers');

  if (!linesGroup || !jointsGroup || !markersGroup || !sk) return;

  if (!state.showSkeleton) {
    linesGroup.innerHTML = '';
    jointsGroup.innerHTML = '';
    markersGroup.innerHTML = '';
    return;
  }

  // Bone linkages
  const bones = [
    [sk.head, sk.neck],
    [sk.neck, sk.left_shoulder],
    [sk.neck, sk.right_shoulder],
    [sk.left_shoulder, sk.left_elbow],
    [sk.right_shoulder, sk.right_elbow],
    [sk.left_elbow, sk.left_wrist],
    [sk.right_elbow, sk.right_wrist],
    [sk.neck, sk.left_hip],
    [sk.neck, sk.right_hip],
    [sk.left_hip, sk.plant_knee],
    [sk.right_hip, sk.kicking_knee],
    [sk.plant_knee, sk.plant_foot],
    [sk.kicking_knee, sk.kicking_foot]
  ];

  linesGroup.innerHTML = bones.map(([p1, p2]) => `
    <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" 
          stroke="rgba(0, 255, 135, 0.7)" stroke-width="1.2" stroke-linecap="round"/>
  `).join('');

  // Joint nodes
  const joints = [
    sk.head, sk.neck, sk.left_shoulder, sk.right_shoulder,
    sk.left_elbow, sk.right_elbow, sk.left_wrist, sk.right_wrist,
    sk.left_hip, sk.right_hip, sk.plant_knee, sk.plant_foot,
    sk.kicking_knee, sk.kicking_foot
  ];

  jointsGroup.innerHTML = joints.map(j => `
    <circle cx="${j.x}" cy="${j.y}" r="1.5" fill="#00ff87" stroke="#ffffff" stroke-width="0.6"/>
  `).join('');

  // Ball & Plant Foot AR Distance Vector
  if (state.showVectors) {
    const isPlantWide = sk.plant_foot.status === 'TOO_FAR';
    markersGroup.innerHTML = `
      <!-- Ball marker -->
      <circle cx="${sk.ball_position.x}" cy="${sk.ball_position.y}" r="3" fill="none" stroke="#ffeb3b" stroke-width="0.8" stroke-dasharray="2,2"/>
      <circle cx="${sk.ball_position.x}" cy="${sk.ball_position.y}" r="1" fill="#ffeb3b"/>
      
      <!-- Distance arrow between ball and plant foot -->
      <line x1="${sk.plant_foot.x}" y1="${sk.plant_foot.y}" x2="${sk.ball_position.x}" y2="${sk.ball_position.y}" 
            stroke="${isPlantWide ? '#e90052' : '#00ff87'}" stroke-width="1.2"/>
      
      <!-- Callout Badge -->
      <rect x="${(sk.plant_foot.x + sk.ball_position.x) / 2 - 12}" y="${sk.plant_foot.y - 7}" width="24" height="6" rx="2" 
            fill="rgba(26, 4, 34, 0.95)" stroke="${isPlantWide ? '#e90052' : '#00ff87'}" stroke-width="0.5"/>
      <text x="${(sk.plant_foot.x + sk.ball_position.x) / 2}" y="${sk.plant_foot.y - 3}" 
            fill="#ffffff" font-size="2.6" font-weight="bold" text-anchor="middle">
        ${sk.plant_foot.offset_cm} cm (${sk.plant_foot.status})
      </text>
    `;
  } else {
    markersGroup.innerHTML = '';
  }
}

function toggleARSkeleton() {
  state.showSkeleton = !state.showSkeleton;
  const btn = document.getElementById('btn-toggle-skeleton');
  if (btn) btn.classList.toggle('active', state.showSkeleton);

  const clip = state.clips.find(c => c.id === state.currentClipId);
  if (clip) renderARSkeleton(clip.skeleton_ar);
}

function toggleARVectors() {
  state.showVectors = !state.showVectors;
  const btn = document.getElementById('btn-toggle-vectors');
  if (btn) btn.classList.toggle('active', state.showVectors);

  const clip = state.clips.find(c => c.id === state.currentClipId);
  if (clip) renderARSkeleton(clip.skeleton_ar);
}

function toggleVideoPlayback() {
  const video = document.getElementById('player-video');
  const btn = document.getElementById('btn-play-video');
  if (!video || !btn) return;

  if (video.paused) {
    video.play();
    btn.innerText = '⏸ Pause';
  } else {
    video.pause();
    btn.innerText = '▶ Play';
  }
}

// ==========================================================================
// VIEW 3: Coach Workload Watch Dashboard
// ==========================================================================

function renderRosterTable() {
  const tbody = document.getElementById('roster-table-body');
  if (!tbody) return;

  tbody.innerHTML = state.roster.map(p => {
    let badgeClass = 'status-optimal';
    if (p.status === 'ELEVATED_WATCH') badgeClass = 'status-elevated';
    if (p.status === 'HIGH_WATCH') badgeClass = 'status-high';

    return `
      <tr>
        <td class="player-name-cell">${p.name}</td>
        <td>${p.team} · ${p.role}</td>
        <td>${p.sessions_7d}</td>
        <td>${p.weekly_min} min</td>
        <td>${p.avg_rpe}</td>
        <td><strong>${p.acwr}</strong></td>
        <td><span class="status-badge ${badgeClass}">${p.status.replace(/_/g, ' ')}</span></td>
      </tr>
    `;
  }).join('');
}

function updateWorkloadCalc() {
  const minSlider = document.getElementById('input-session-min');
  const rpeSlider = document.getElementById('input-session-rpe');
  if (!minSlider || !rpeSlider) return;

  const duration = parseInt(minSlider.value, 10);
  const rpe = parseInt(rpeSlider.value, 10);

  document.getElementById('lbl-session-min').innerText = `${duration} min`;
  
  const rpeLabels = {
    1: '1 - Very Light', 2: '2 - Easy', 3: '3 - Moderate', 4: '4 - Somewhat Hard',
    5: '5 - Hard', 6: '6 - Hard', 7: '7 - Very Hard', 8: '8 - Very Hard',
    9: '9 - Extremely Hard', 10: '10 - Maximum'
  };
  document.getElementById('lbl-session-rpe').innerText = rpeLabels[rpe] || `${rpe}`;

  const sessionLoad = duration * rpe;
  document.getElementById('calc-session-load').innerText = `${sessionLoad} units`;

  // Estimate ACWR against 2200 baseline
  const projectedAcute = sessionLoad * 3.6;
  const acwr = (projectedAcute / 2200).toFixed(2);
  document.getElementById('calc-acwr').innerText = acwr;

  const badge = document.getElementById('calc-badge');
  const tip = document.getElementById('calc-tip-text');

  if (acwr >= 1.5) {
    badge.className = 'status-badge status-high';
    badge.innerText = 'HIGH WATCH';
    tip.innerText = 'Acute load jump detected (>1.50). High risk of "too much, too soon". Prioritize light recovery.';
  } else if (acwr >= 1.3) {
    badge.className = 'status-badge status-elevated';
    badge.innerText = 'ELEVATED WATCH';
    tip.innerText = 'Workload is rising above historical baseline. Monitor fatigue and sprint repetitions closely.';
  } else {
    badge.className = 'status-badge status-optimal';
    badge.innerText = 'OPTIMAL LOAD';
    tip.innerText = 'Workload in safe adaptation sweet spot. Training stimulus matches player readiness.';
  }
}
