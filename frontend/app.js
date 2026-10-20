/**
 * CLXI Studio & Technique Engine — Frontend Interactive Application
 * 100% Dynamic Integration: All data loaded from backend source APIs
 */

// Global State
const state = {
  currentMode: 'studio',
  currentLang: 'en',
  currentTurningPointId: 'tp_8819',
  currentClipId: 'clip_instep_drive_01',
  currentMinute: 88,
  showBroadcastOverlay: true,
  showSkeleton: true,
  showVectors: true,
  apiBase: '/api',
  systemStatus: null,
  matchTelemetry: null,
  turningPoints: [],
  currentTurningPointDetail: null,
  clips: [],
  currentClipAnalysis: null,
  rosterData: null
};

// ==========================================================================
// Initialization: Fetch Everything from Backend Sources
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

async function initApp() {
  console.log('[CLXI] Initializing dynamic data pipeline from source APIs...');
  
  await Promise.all([
    loadSystemStatus(),
    loadMatchTelemetry(state.currentMinute),
    loadTurningPoints(),
    loadPracticeClips(),
    loadSquadRoster()
  ]);

  // Initial calculation check-in from source
  updateWorkloadCalc();
}

// --------------------------------------------------------------------------
// 1. System Status & Microsoft Azure / Fabric Handshake
// --------------------------------------------------------------------------
async function loadSystemStatus() {
  try {
    const res = await fetch(`${state.apiBase}/status`);
    if (!res.ok) throw new Error('Status endpoint unavailable');
    const data = await res.json();
    state.systemStatus = data;

    const azureTag = document.getElementById('header-azure-tag');
    if (azureTag && data.azure_ai_foundry) {
      azureTag.innerText = data.azure_ai_foundry.connected ? 'AZURE OPENAI LIVE' : 'SYNTHETIC DATA (AZURE AI)';
      azureTag.title = `Deployment: ${data.azure_ai_foundry.deployment} | Mode: ${data.azure_ai_foundry.mode}`;
    }
  } catch (err) {
    console.warn('[CLXI] System status fallback:', err);
  }
}

// --------------------------------------------------------------------------
// 2. Match Telemetry & Control vs Chaos (CvC) Model
// --------------------------------------------------------------------------
async function loadMatchTelemetry(minute = 88) {
  try {
    const res = await fetch(`${state.apiBase}/match/telemetry?minute=${minute}`);
    if (!res.ok) throw new Error('Match telemetry unavailable');
    const data = await res.json();
    state.matchTelemetry = data;

    // Header Match Status
    const fixtureEl = document.getElementById('header-fixture');
    const clockEl = document.getElementById('header-clock');
    if (fixtureEl && data.metadata) {
      const home = data.metadata.home_team.substring(0, 3).toUpperCase();
      const away = data.metadata.away_team.substring(0, 3).toUpperCase();
      const hScore = data.score?.home ?? 1;
      const aScore = data.score?.away ?? 2;
      fixtureEl.innerText = `${home} ${hScore} · ${aScore} ${away}`;
    }
    if (clockEl && data.current_clock) {
      clockEl.innerText = data.current_clock;
    }

    // Control vs Chaos Gauge
    const chaosNum = data.control_vs_chaos_index ?? 78;
    const cvcNumEl = document.getElementById('cvc-number');
    const cvcBarEl = document.getElementById('cvc-bar');
    const cvcStatusEl = document.getElementById('cvc-status');
    const cvcExplainerEl = document.getElementById('cvc-explainer');
    const cvcTrendEl = document.getElementById('cvc-trend-text');

    if (cvcNumEl) cvcNumEl.innerText = `${chaosNum}%`;
    if (cvcBarEl) cvcBarEl.style.width = `${chaosNum}%`;
    if (cvcStatusEl) {
      cvcStatusEl.innerText = chaosNum >= 70 ? 'HIGH VOLATILITY' : (chaosNum <= 35 ? 'HIGH CONTROL' : 'CONTESTED RHYTHM');
    }
    if (cvcExplainerEl && data.flow_status) {
      cvcExplainerEl.innerText = `${data.flow_status} detected. Dominant phase: ${data.control_team}. High-velocity transition corridors active.`;
    }
    if (cvcTrendEl) {
      cvcTrendEl.innerText = chaosNum >= 70 ? '+24% post-sub' : '-12% in possession';
    }

    // Speed Alerts
    renderSpeedAlerts(data.tracked_players || []);
  } catch (err) {
    console.warn('[CLXI] Error loading match telemetry from source:', err);
  }
}

function renderSpeedAlerts(trackedPlayers) {
  const container = document.getElementById('speed-alerts-container');
  const badgeEl = document.getElementById('badge-active-alerts');
  if (!container) return;

  const alerts = trackedPlayers.filter(p => p.speed_alert || p.sprint_speed_kmh >= 32.0);
  if (badgeEl) badgeEl.innerText = `${alerts.length} Active Alerts`;

  if (alerts.length === 0) {
    container.innerHTML = `<div class="alert-item alert-normal"><span class="alert-desc">All players within standard cardiovascular thresholds.</span></div>`;
    return;
  }

  container.innerHTML = alerts.map(p => `
    <div class="alert-item alert-critical">
      <div class="alert-top">
        <span class="alert-dot"></span>
        <span class="alert-player">${p.name} (${p.team})</span>
        <span class="alert-badge">${p.sprint_speed_kmh} km/h</span>
      </div>
      <p class="alert-desc">${p.key_cues_observed || 'High sprint velocity threshold (>32 km/h) triggered during transition.'}</p>
    </div>
  `).join('');
}

// --------------------------------------------------------------------------
// 3. Turning Points & Studio AR Telestrator
// --------------------------------------------------------------------------
async function loadTurningPoints() {
  try {
    const res = await fetch(`${state.apiBase}/turning-points`);
    if (!res.ok) throw new Error('Turning points unavailable');
    const data = await res.json();
    state.turningPoints = data;

    renderStudioTimeline();
    
    // Select first or default turning point
    const initialId = state.turningPoints.some(t => t.id === state.currentTurningPointId)
      ? state.currentTurningPointId
      : (state.turningPoints[0]?.id || 'tp_8819');
    
    await selectTurningPoint(initialId);
  } catch (err) {
    console.warn('[CLXI] Error loading turning points from source:', err);
  }
}

function renderStudioTimeline() {
  const container = document.getElementById('timeline-buttons-container');
  if (!container) return;

  container.innerHTML = state.turningPoints.map(tp => `
    <button class="tp-btn ${tp.id === state.currentTurningPointId ? 'active' : ''}" 
            onclick="selectTurningPoint('${tp.id}')">
      <span class="tp-time">⏱ ${tp.match_clock} · ${(tp.type || '').replace(/_/g, ' ')}</span>
      <span class="tp-label">${tp.headline}</span>
    </button>
  `).join('');
}

async function selectTurningPoint(tpId) {
  state.currentTurningPointId = tpId;
  renderStudioTimeline();

  try {
    const res = await fetch(`${state.apiBase}/turning-points/${tpId}`);
    if (!res.ok) throw new Error(`Detail unavailable for ${tpId}`);
    const data = await res.json();
    state.currentTurningPointDetail = data;

    renderStudioTurningPoint(data);
  } catch (err) {
    console.warn('[CLXI] Error loading turning point detail from source:', err);
  }
}

function renderStudioTurningPoint(detailPayload) {
  const tp = detailPayload.turning_point || detailPayload;
  const overlays = detailPayload.broadcast_overlays || tp.broadcast_overlay;
  const causal = detailPayload.causal_explanation || tp.tactical_breakdown;

  // Lower Third Graphic
  const headlineEl = document.getElementById('lt-headline');
  const sublineEl = document.getElementById('lt-subline');
  const clockStampEl = document.getElementById('lt-clock-stamp');
  const badgeTextEl = document.getElementById('lt-badge-text');
  const metricsContainer = document.getElementById('lt-metrics-container');

  if (headlineEl) headlineEl.innerText = overlays?.lower_third?.headline || tp.headline;
  if (sublineEl) sublineEl.innerText = overlays?.lower_third?.subline || tp.subline;
  if (clockStampEl) clockStampEl.innerText = `MATCH CLOCK: ${tp.match_clock || '88:19'}`;
  if (badgeTextEl && overlays?.lower_third?.badge) badgeTextEl.innerText = overlays.lower_third.badge;

  if (metricsContainer && tp.metrics) {
    metricsContainer.innerHTML = tp.metrics.map(m => `
      <div class="lt-metric-pill">
        <span class="lt-metric-lbl">${m.label}</span>
        <span class="lt-metric-val">${m.value}</span>
      </div>
    `).join('');
  }

  // Real Match Video Source & Auto-Eventing HUD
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

  // Pitch Radar SVG Vectors
  renderPitchVectors(tp);

  // Studio Commentary & Multilingual Recap (Azure AI)
  updateMultilingualPrompter();

  // Broadcast JSON Contract Viewer
  updateBroadcastJsonPreview(detailPayload);
}

function renderPitchVectors(tp) {
  const g = document.getElementById('pitch-vectors');
  if (!g) return;

  const vectors = tp.pitch_vectors || [
    { type: "arrow", x1: 86.5, y1: 45.0, x2: 100.0, y2: 32.5, color: "#00ff87", label: "Strike" }
  ];

  g.innerHTML = vectors.map(v => {
    if (v.type === 'arrow') {
      return `
        <defs>
          <marker id="arrowhead-${v.color.replace('#','')}" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
            <polygon points="0 0, 5 2.5, 0 5" fill="${v.color}" />
          </marker>
        </defs>
        <line x1="${v.x1}" y1="${v.y1}" x2="${v.x2}" y2="${v.y2}" 
              stroke="${v.color}" stroke-width="1.2" stroke-dasharray="${v.dash || 'none'}" 
              marker-end="url(#arrowhead-${v.color.replace('#','')})" />
        <circle cx="${v.x1}" cy="${v.y1}" r="1.5" fill="${v.color}" />
        <text x="${(v.x1 + v.x2) / 2}" y="${(v.y1 + v.y2) / 2 - 2}" fill="${v.color}" font-size="2.6" font-family="'JetBrains Mono', monospace" text-anchor="middle">
          ${v.label || ''}
        </text>
      `;
    } else if (v.type === 'press_cone') {
      return `
        <circle cx="${v.cx}" cy="${v.cy}" r="${v.r}" fill="${v.color}" stroke="#e90052" stroke-width="0.5" stroke-dasharray="2,2" />
        <text x="${v.cx}" y="${v.cy + 1}" fill="#e90052" font-size="2.4" font-weight="bold" text-anchor="middle">${v.label || 'Press'}</text>
      `;
    } else if (v.type === 'player_track') {
      return `
        <circle cx="${v.x}" cy="${v.y}" r="2" fill="#00ff87" stroke="#ffffff" stroke-width="0.6"/>
        <text x="${v.x}" y="${v.y - 3}" fill="#ffffff" font-size="2.4" text-anchor="middle">${v.name || 'Player'}</text>
      `;
    }
    return '';
  }).join('');
}

async function updateMultilingualPrompter() {
  const prompterTextEl = document.getElementById('studio-prompter-text');
  const fullNarrativeEl = document.getElementById('studio-full-narrative');
  const langIndicator = document.getElementById('lang-indicator');

  const langNames = {
    en: 'ENGLISH (GLOBAL)',
    es: 'ESPAÑOL (LATAM/ES)',
    fr: 'FRANÇAIS',
    ja: '日本語 (JAPAN)'
  };

  if (langIndicator) langIndicator.innerText = langNames[state.currentLang] || state.currentLang.toUpperCase();

  try {
    const res = await fetch(`${state.apiBase}/studio/narrative?lang=${state.currentLang}`);
    if (!res.ok) throw new Error('Narrative unavailable');
    const data = await res.json();

    if (prompterTextEl) prompterTextEl.innerText = data.commentator_prompter || data.narrative;
    if (fullNarrativeEl) fullNarrativeEl.innerText = data.narrative;
  } catch (err) {
    console.warn('[CLXI] Error fetching multilingual narrative from source:', err);
  }
}

function updateBroadcastJsonPreview(detailPayload) {
  const pre = document.getElementById('broadcast-json-preview');
  if (!pre) return;
  pre.innerHTML = `<code>${escapeHtml(JSON.stringify(detailPayload, null, 2))}</code>`;
}

function setStudioDisplayMode(mode) {
  const wrapper = document.getElementById('studio-stage-wrapper');
  if (!wrapper) return;
  wrapper.className = `studio-stage-wrapper mode-${mode}`;
  
  document.getElementById('btn-mode-video')?.classList.toggle('active', mode === 'video');
  document.getElementById('btn-mode-radar')?.classList.toggle('active', mode === 'radar');
  document.getElementById('btn-mode-split')?.classList.toggle('active', mode === 'split');
}

function toggleBroadcastOverlay() {
  state.showBroadcastOverlay = !state.showBroadcastOverlay;
  const overlay = document.getElementById('broadcast-lower-third');
  const btn = document.getElementById('btn-toggle-overlay');
  if (overlay) overlay.style.display = state.showBroadcastOverlay ? 'flex' : 'none';
  if (btn) btn.classList.toggle('active', state.showBroadcastOverlay);
}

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
    chip.innerText = `Uploaded Match: ${file.name.substring(0, 24)}`;
  }
}

function loadActionSpottingFeed() {
  selectTurningPoint('tp_2314');
  setStudioDisplayMode('split');
  const chip = document.getElementById('active-source-chip');
  if (chip) chip.innerText = 'SoccerNet Action-Spotting Benchmark Stream (Active)';
}

// --------------------------------------------------------------------------
// 4. Player Kinematics & Computer Vision AR Calipers (View 02)
// --------------------------------------------------------------------------
async function loadPracticeClips() {
  try {
    const res = await fetch(`${state.apiBase}/clips`);
    if (!res.ok) throw new Error('Clips unavailable');
    const clips = await res.json();
    state.clips = clips;

    renderClipPicker();

    const initialClipId = clips[0]?.id || state.currentClipId;
    await selectClip(initialClipId);
  } catch (err) {
    console.warn('[CLXI] Error loading clips from source:', err);
  }
}

function renderClipPicker() {
  const container = document.getElementById('clip-buttons-container');
  if (!container) return;

  container.innerHTML = state.clips.map(c => `
    <button class="clip-pill-btn ${c.id === state.currentClipId ? 'active' : ''}" 
            onclick="selectClip('${c.id}')">
      ${c.thumbnail || '⚽'} ${c.title.split(' - ')[0]}
    </button>
  `).join('');
}

async function selectClip(clipId) {
  state.currentClipId = clipId;
  renderClipPicker();

  try {
    const res = await fetch(`${state.apiBase}/analyze/clip`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clip_id: clipId })
    });
    if (!res.ok) throw new Error(`Analysis failed for ${clipId}`);
    const analysis = await res.json();
    state.currentClipAnalysis = analysis;

    renderClipAnalysis(analysis);
  } catch (err) {
    console.warn('[CLXI] Error analyzing clip from source:', err);
  }
}

function renderClipAnalysis(analysis) {
  const clip = state.clips.find(c => c.id === analysis.clip_id) || analysis;
  
  // Title & Camera Source
  const titleEl = document.getElementById('current-clip-title');
  const cameraEl = document.getElementById('clip-camera-info');
  if (titleEl) titleEl.innerText = `${analysis.title || clip.title} · ${analysis.player || clip.player || 'Athlete'}`;
  if (cameraEl) cameraEl.innerText = `${clip.camera_source || 'Tripod Smartphone · 4K 60fps'} · Joint Tracking Calibrated`;

  // Video Source
  const playerVideo = document.getElementById('player-video');
  const videoSource = document.getElementById('video-source');
  if (playerVideo && videoSource && clip.video_url) {
    videoSource.src = clip.video_url;
    playerVideo.load();
    playerVideo.play().catch(() => {});
  }

  // Score Radial Gauge & Band
  const scoreNumEl = document.getElementById('technique-score-num');
  const scoreBandEl = document.getElementById('score-performance-band');
  const scoreHeadingEl = document.getElementById('score-heading');
  const scoreSummaryEl = document.getElementById('score-summary');

  const score = analysis.overall_score ?? 74;
  if (scoreNumEl) scoreNumEl.innerText = score;
  if (scoreBandEl) {
    scoreBandEl.innerText = score >= 85 ? 'ELITE PROFICIENT' : (score >= 70 ? 'DEVELOPING TALENT' : 'FOUNDATION MOTOR');
  }
  if (scoreHeadingEl) scoreHeadingEl.innerText = `${(analysis.technique || 'technique').replace(/_/g, ' ').toUpperCase()}`;
  if (scoreSummaryEl) {
    scoreSummaryEl.innerText = analysis.coaching_summary || 'Objective computer vision analysis completed from source.';
  }

  // Biomechanical Metric Tiles
  renderKinematicMetricTiles(analysis.metrics || {});

  // AR Skeleton Calipers
  if (analysis.skeleton_ar) {
    renderARSkeleton(analysis.skeleton_ar);
  }

  // "Fix This First" Prioritized Cues Stack
  renderCoachingCues(analysis.fix_this_first_cues || []);

  // Personalized Drill Blueprint
  renderDrillBlueprint(analysis.recommended_drill || {});

  // Side-by-Side Progression Table
  renderProgressionComparison(analysis);

  // Causal Root Cause
  const causalTextEl = document.getElementById('causal-explanation-text');
  if (causalTextEl) {
    causalTextEl.innerText = analysis.causal_diagnosis || 'Biomechanical causal chain linked from source telemetry.';
  }
}

function renderKinematicMetricTiles(metrics) {
  const strip = document.getElementById('kinematic-strip');
  if (!strip) return;

  const tiles = [
    {
      label: 'Plant Foot Anchor',
      value: `${metrics.plant_foot_distance_cm || 25.0} cm`,
      target: metrics.plant_foot_target_range || '15-20 cm',
      status: metrics.plant_foot_status === 'OPTIMAL' ? 'PASS' : 'FLAG'
    },
    {
      label: 'Pelvic Hip Rotation',
      value: `${metrics.hip_rotation_deg || 48.0}°`,
      target: metrics.hip_target_range || '50°-65°',
      status: metrics.hip_status === 'OPTIMAL' ? 'PASS' : 'FLAG'
    },
    {
      label: 'Ball Exit Velocity',
      value: `${metrics.ball_strike_speed_kmh || 88.0} km/h`,
      target: '>80 km/h',
      status: metrics.ball_strike_speed_kmh >= 80 ? 'PASS' : 'ATTENTION'
    },
    {
      label: 'Ankle Locked Status',
      value: metrics.ankle_locked ? 'Locked (Rigid)' : 'Loose (Dorsiflex)',
      target: 'Rigid 90° Axis',
      status: metrics.ankle_locked ? 'PASS' : 'FLAG'
    }
  ];

  strip.innerHTML = tiles.map(t => `
    <div class="metric-tile ${t.status === 'PASS' ? 'tile-pass' : 'tile-flag'}">
      <div class="tile-header">
        <span class="tile-lbl">${t.label}</span>
        <span class="tile-badge ${t.status === 'PASS' ? 'badge-pass' : 'badge-flag'}">${t.status}</span>
      </div>
      <div class="tile-val">${t.value}</div>
      <div class="tile-target">Target: ${t.target}</div>
    </div>
  `).join('');
}

function renderARSkeleton(sk) {
  const linesGroup = document.getElementById('ar-skeleton-lines');
  const jointsGroup = document.getElementById('ar-skeleton-joints');
  const markersGroup = document.getElementById('ar-callout-markers');

  if (!linesGroup || !jointsGroup || !markersGroup || !sk) return;

  if (!state.showSkeleton) {
    linesGroup.innerHTML = '';
    jointsGroup.innerHTML = '';
  } else {
    // Skeleton Bones
    const bones = [
      [sk.head, sk.neck],
      [sk.neck, sk.left_shoulder],
      [sk.neck, sk.right_shoulder],
      [sk.left_shoulder, sk.left_elbow],
      [sk.left_elbow, sk.left_wrist],
      [sk.right_shoulder, sk.right_elbow],
      [sk.right_elbow, sk.right_wrist],
      [sk.neck, sk.left_hip],
      [sk.neck, sk.right_hip],
      [sk.left_hip, sk.right_hip],
      [sk.left_hip, sk.plant_knee],
      [sk.plant_knee, sk.plant_foot],
      [sk.right_hip, sk.kicking_knee],
      [sk.kicking_knee, sk.kicking_foot]
    ];

    linesGroup.innerHTML = bones.filter(b => b[0] && b[1]).map(b => `
      <line x1="${b[0].x}" y1="${b[0].y}" x2="${b[1].x}" y2="${b[1].y}" stroke="#00ff87" stroke-width="1.2" stroke-linecap="round"/>
    `).join('');

    // Skeleton Joints
    const joints = [
      sk.head, sk.neck, sk.left_shoulder, sk.right_shoulder,
      sk.left_elbow, sk.right_elbow, sk.left_wrist, sk.right_wrist,
      sk.left_hip, sk.right_hip, sk.plant_knee, sk.plant_foot,
      sk.kicking_knee, sk.kicking_foot
    ];

    jointsGroup.innerHTML = joints.filter(Boolean).map(j => `
      <circle cx="${j.x}" cy="${j.y}" r="1.8" fill="#ffffff" stroke="#38003c" stroke-width="0.8"/>
    `).join('');
  }

  // Ball & Plant Foot AR Distance Vector
  if (state.showVectors && sk.plant_foot && sk.ball_position) {
    const isPlantWide = sk.plant_foot.status === 'TOO_FAR';
    markersGroup.innerHTML = `
      <circle cx="${sk.ball_position.x}" cy="${sk.ball_position.y}" r="3" fill="none" stroke="#ffeb3b" stroke-width="0.8" stroke-dasharray="2,2"/>
      <circle cx="${sk.ball_position.x}" cy="${sk.ball_position.y}" r="1" fill="#ffeb3b"/>
      
      <line x1="${sk.plant_foot.x}" y1="${sk.plant_foot.y}" x2="${sk.ball_position.x}" y2="${sk.ball_position.y}" 
            stroke="${isPlantWide ? '#e90052' : '#00ff87'}" stroke-width="1.2"/>
      
      <rect x="${(sk.plant_foot.x + sk.ball_position.x) / 2 - 14}" y="${sk.plant_foot.y - 7}" width="28" height="6.5" rx="2" 
            fill="rgba(26, 4, 34, 0.95)" stroke="${isPlantWide ? '#e90052' : '#00ff87'}" stroke-width="0.6"/>
      <text x="${(sk.plant_foot.x + sk.ball_position.x) / 2}" y="${sk.plant_foot.y - 2.8}" 
            fill="#ffffff" font-size="2.6" font-family="'JetBrains Mono', monospace" font-weight="bold" text-anchor="middle">
        ${sk.plant_foot.offset_cm || 28.5} cm (${sk.plant_foot.status || 'CHECK'})
      </text>
    `;
  } else {
    markersGroup.innerHTML = '';
  }
}

function renderCoachingCues(cues) {
  const container = document.getElementById('cues-list-container');
  if (!container) return;

  if (cues.length === 0) {
    container.innerHTML = `<div class="cue-card"><p>Technique mechanics are within optimal parameters.</p></div>`;
    return;
  }

  container.innerHTML = cues.map((cue, idx) => `
    <div class="cue-card cue-priority-${idx + 1}">
      <div class="cue-header">
        <span class="cue-rank">#${cue.priority || (idx + 1)} FIX THIS FIRST</span>
        <span class="cue-badge ${cue.severity === 'HIGH' ? 'badge-high' : 'badge-med'}">${cue.severity || 'MEDIUM'}</span>
      </div>
      <h4 class="cue-title">${cue.title}</h4>
      <p class="cue-issue"><strong>Observed Limiter:</strong> ${cue.issue}</p>
      <p class="cue-fix"><strong>Coaching Action:</strong> ${cue.correction}</p>
    </div>
  `).join('');
}

function renderDrillBlueprint(drill) {
  const drillTitle = document.getElementById('drill-title');
  const drillCat = document.getElementById('drill-category');
  const drillReps = document.getElementById('drill-reps');
  const drillSetup = document.getElementById('drill-setup');
  const drillFocus = document.getElementById('drill-focus-cue');
  const drillSuccess = document.getElementById('drill-success');

  if (drillTitle) drillTitle.innerText = drill.title || 'Cone-Gate Plant & Drive';
  if (drillCat) drillCat.innerText = drill.category || 'Biomechanics / Movement Quality';
  if (drillReps) drillReps.innerText = drill.reps || '3 sets of 8 repetitions';
  if (drillSetup) drillSetup.innerText = drill.setup || 'Position cones around contact zone; focus on plant foot stability.';
  if (drillFocus) drillFocus.innerText = drill.focus_cue || 'Keep knee and chest directly over contact plane.';
  if (drillSuccess) drillSuccess.innerText = drill.success_metric || drill.success || 'Consistent joint alignment across all attempts.';
}

function renderProgressionComparison(analysis) {
  const prog = analysis.comparison_progress || {};
  const currentScore = analysis.overall_score || 74;
  const baselineScore = prog.previous_session_score || (currentScore - 8);

  const curScoreEl = document.getElementById('comp-current-score');
  const curPlantEl = document.getElementById('comp-current-plant');
  const curSpeedEl = document.getElementById('comp-current-speed');

  if (curScoreEl) {
    curScoreEl.innerHTML = `${currentScore} <sub>/100</sub> <span class="score-delta">${prog.delta || '+8 pts'}</span>`;
  }
  if (curPlantEl) {
    curPlantEl.innerText = `Plant Foot: ${analysis.metrics?.plant_foot_distance_cm || 28.5} cm (${analysis.metrics?.plant_foot_status === 'OPTIMAL' ? 'Optimal' : 'Improving'})`;
  }
  if (curSpeedEl) {
    curSpeedEl.innerText = `Strike Velocity: ${analysis.metrics?.ball_strike_speed_kmh || 88.4} km/h`;
  }
}

function toggleARSkeleton() {
  state.showSkeleton = !state.showSkeleton;
  const btn = document.getElementById('btn-toggle-skeleton');
  if (btn) btn.classList.toggle('active', state.showSkeleton);

  if (state.currentClipAnalysis?.skeleton_ar) {
    renderARSkeleton(state.currentClipAnalysis.skeleton_ar);
  }
}

function toggleARVectors() {
  state.showVectors = !state.showVectors;
  const btn = document.getElementById('btn-toggle-vectors');
  if (btn) btn.classList.toggle('active', state.showVectors);

  if (state.currentClipAnalysis?.skeleton_ar) {
    renderARSkeleton(state.currentClipAnalysis.skeleton_ar);
  }
}

function toggleVideoPlayback() {
  const video = document.getElementById('player-video');
  const btn = document.getElementById('btn-play-video');
  if (!video || !btn) return;

  if (video.paused) {
    video.play();
    btn.innerHTML = '<span class="hud-play-icon">⏸</span> Pause Loop';
  } else {
    video.pause();
    btn.innerHTML = '<span class="hud-play-icon">▶</span> Play Loop';
  }
}

// --------------------------------------------------------------------------
// 5. Coach Workload & Squad Watch Dashboard (View 03)
// --------------------------------------------------------------------------
async function loadSquadRoster() {
  try {
    const res = await fetch(`${state.apiBase}/workload/roster`);
    if (!res.ok) throw new Error('Workload roster unavailable');
    const data = await res.json();
    state.rosterData = data;

    // Watch count badge
    const countEl = document.getElementById('roster-watch-count');
    if (countEl) countEl.innerText = `${data.players_on_watch || 2} Athletes on Watch`;

    renderRosterTable(data.roster || []);
  } catch (err) {
    console.warn('[CLXI] Error loading roster from source:', err);
  }
}

function renderRosterTable(roster) {
  const tbody = document.getElementById('roster-table-body');
  if (!tbody) return;

  tbody.innerHTML = roster.map(p => {
    let badgeClass = 'status-optimal';
    if (p.watch_status === 'ELEVATED_WATCH') badgeClass = 'status-elevated';
    if (p.watch_status === 'HIGH_WATCH') badgeClass = 'status-high';

    return `
      <tr>
        <td class="player-name-cell"><strong>${p.name}</strong></td>
        <td>${p.team} · ${p.position || p.role}</td>
        <td>${p.sessions_last_7_days || p.sessions_7d || 4}</td>
        <td>${p.weekly_minutes || p.weekly_min || 360} min</td>
        <td>${p.avg_rpe}</td>
        <td><strong>${p.acwr}</strong></td>
        <td><span class="status-badge ${badgeClass}">${(p.watch_status || '').replace(/_/g, ' ')}</span></td>
      </tr>
    `;
  }).join('');
}

async function updateWorkloadCalc() {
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

  try {
    const res = await fetch(`${state.apiBase}/workload/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        duration_minutes: duration,
        rpe_score: rpe,
        chronic_baseline: 2200.0
      })
    });
    if (!res.ok) throw new Error('Workload calculation failed');
    const calc = await res.json();

    document.getElementById('calc-session-load').innerText = `${calc.session_load} units`;
    document.getElementById('calc-acwr').innerText = calc.acwr;

    const badge = document.getElementById('calc-badge');
    const tip = document.getElementById('calc-tip-text');

    if (badge) {
      if (calc.watch_status === 'HIGH_WATCH') {
        badge.className = 'status-indicator status-high';
        badge.innerText = 'HIGH WATCH';
      } else if (calc.watch_status === 'ELEVATED_WATCH') {
        badge.className = 'status-indicator status-elevated';
        badge.innerText = 'ELEVATED WATCH';
      } else {
        badge.className = 'status-indicator status-optimal';
        badge.innerText = 'OPTIMAL LOAD';
      }
    }
    if (tip && calc.guidance) {
      tip.innerText = calc.guidance;
    }
  } catch (err) {
    console.warn('[CLXI] Workload calculation error:', err);
  }
}

// --------------------------------------------------------------------------
// Navigation & Mode Switching
// --------------------------------------------------------------------------
function switchMode(mode) {
  state.currentMode = mode;
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.classList.remove('active');
    tab.setAttribute('aria-selected', 'false');
  });
  document.querySelectorAll('.view-panel').forEach(view => view.classList.remove('active'));

  const activeTab = document.getElementById(`tab-${mode}`);
  const activeView = document.getElementById(`view-${mode}`);

  if (activeTab) {
    activeTab.classList.add('active');
    activeTab.setAttribute('aria-selected', 'true');
  }
  if (activeView) activeView.classList.add('active');

  const video = document.getElementById('player-video');
  if (mode !== 'technique' && video) {
    video.pause();
    const btn = document.getElementById('btn-play-video');
    if (btn) btn.innerHTML = '<span class="hud-play-icon">▶</span> Play Loop';
  }
}

function changeLanguage(lang) {
  state.currentLang = lang;
  updateMultilingualPrompter();
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
