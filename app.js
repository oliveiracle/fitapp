'use strict';
/* =============================================
   CLEINO FIT — Bodybuilding System
   ============================================= */

// ─── WORKOUT DATA ──────────────────────────────────────────────────────────────

const PLAN = {
  1: {
    name: 'CHEST + TRICEPS',
    sub: 'Push Day A',
    color: '#8b5cf6',
    exercises: [
      { id:'fbp',  name:'Flat Barbell Bench Press',     muscle:'Chest',               sets:4, reps:'8–10',     rest:90,  tips:'Retract scapula. Bar to lower chest. Full lockout at top. Control the descent.',        yt:'barbell bench press form tutorial bodybuilding' },
      { id:'idp',  name:'Incline Dumbbell Press',       muscle:'Upper Chest',          sets:4, reps:'10–12',    rest:75,  tips:'30–45° incline. Slight arc on descent. Squeeze upper chest at top.',                   yt:'incline dumbbell press proper form' },
      { id:'pcf',  name:'Pec Deck Fly',                 muscle:'Inner Chest',          sets:3, reps:'12–15',    rest:60,  tips:'Slight elbow bend. Feel the stretch. Squeeze hard at peak contraction.',               yt:'pec deck fly chest form tutorial' },
      { id:'cdip', name:'Weighted Chest Dips',          muscle:'Chest / Triceps',      sets:3, reps:'10–12',    rest:75,  tips:'Lean forward 15–30° to target chest. Deep range. Drive through palms.',               yt:'chest dips form bodybuilding' },
      { id:'cgbp', name:'Close-Grip Bench Press',       muscle:'Triceps',              sets:3, reps:'10–12',    rest:75,  tips:'Shoulder-width grip. Tuck elbows at 45°. Full lockout. Squeeze triceps.',              yt:'close grip bench press form' },
      { id:'rpd',  name:'Tricep Rope Pushdown',         muscle:'Triceps (all heads)',   sets:4, reps:'12–15',    rest:60,  tips:'Spread rope at bottom. Elbows pinned to sides. Lean slightly forward.',               yt:'tricep rope pushdown form tutorial' },
      { id:'ohe',  name:'Overhead Tricep Extension',    muscle:'Triceps Long Head',    sets:3, reps:'12–15',    rest:60,  tips:'Keep elbows close to head. Full stretch at bottom. Squeeze hard at top.',              yt:'overhead tricep extension dumbbell form' },
    ]
  },
  2: {
    name: 'BACK + BICEPS',
    sub: 'Pull Day A',
    color: '#06b6d4',
    exercises: [
      { id:'cdl',  name:'Conventional Deadlift',        muscle:'Full Back / Glutes',   sets:4, reps:'5–6',      rest:120, tips:'Bar over mid-foot. Neutral spine. Drive hips through at lockout. Big breath.',        yt:'conventional deadlift form tutorial' },
      { id:'bbr',  name:'Bent-Over Barbell Row',        muscle:'Back Width / Thickness',sets:4, reps:'8–10',    rest:90,  tips:'45° torso. Pull to lower ribcage. Lead with elbows. Hold 1s at peak.',               yt:'bent over barbell row proper form bodybuilding' },
      { id:'lpd',  name:'Lat Pulldown',                 muscle:'Lats',                 sets:4, reps:'10–12',    rest:75,  tips:'Lean back 15°. Pull to upper chest. Full arm extension at top.',                     yt:'lat pulldown proper form tutorial' },
      { id:'scr',  name:'Seated Cable Row',             muscle:'Mid Back',             sets:3, reps:'12–15',    rest:60,  tips:'Chest tall. Drive elbows back. Pause 1s at peak. Slow 3s return.',                   yt:'seated cable row proper form' },
      { id:'fpu',  name:'Face Pull',                    muscle:'Rear Delts / Upper Back',sets:3,reps:'15–20',   rest:60,  tips:'Rope to face level. External rotation at peak. High cable attachment.',              yt:'face pull form tutorial proper' },
      { id:'bbc',  name:'Barbell Curl',                 muscle:'Biceps',               sets:4, reps:'10–12',    rest:75,  tips:'No swinging. Full supination at top. Slow 3s descent. Feel the stretch.',            yt:'barbell curl proper form tutorial' },
      { id:'hmc',  name:'Hammer Curl',                  muscle:'Brachialis / Biceps',  sets:3, reps:'12–15',    rest:60,  tips:'Neutral grip throughout. Alternate arms. Deliberate control on negative.',           yt:'hammer curl proper form tutorial' },
    ]
  },
  3: {
    name: 'LEGS',
    sub: 'Leg Day',
    color: '#f59e0b',
    exercises: [
      { id:'bsq',  name:'Barbell Back Squat',           muscle:'Quads / Glutes / Hams',sets:4, reps:'8–10',     rest:120, tips:'Hip-width stance. Break hips and knees together. Drive knees out. Chest up.',       yt:'barbell back squat form tutorial' },
      { id:'rdl',  name:'Romanian Deadlift',            muscle:'Hamstrings / Glutes',  sets:4, reps:'10–12',    rest:90,  tips:'Push hips back. Slight knee bend. Feel deep hamstring stretch. Bar close to legs.', yt:'romanian deadlift form tutorial' },
      { id:'lgp',  name:'Leg Press',                    muscle:'Quads / Glutes',       sets:4, reps:'12–15',    rest:75,  tips:'Don\'t lock knees at top. Full range. Feet shoulder-width at mid-platform.',        yt:'leg press form tutorial bodybuilding' },
      { id:'lgx',  name:'Leg Extension',                muscle:'Quads (Isolation)',     sets:3, reps:'15–20',    rest:60,  tips:'Squeeze at full extension. Slow 3s negative. Feel the burn in the quad.',           yt:'leg extension machine proper form' },
      { id:'lgc',  name:'Lying Leg Curl',               muscle:'Hamstrings',           sets:3, reps:'12–15',    rest:60,  tips:'Curl toward glutes. Pause at peak. Controlled 3s negative.',                       yt:'lying leg curl form tutorial' },
      { id:'scr2', name:'Standing Calf Raise',          muscle:'Gastrocnemius',        sets:4, reps:'20–25',    rest:45,  tips:'Full range — deep stretch to full contraction. Pause 1s at top. Slow tempo.',       yt:'standing calf raise form tutorial' },
      { id:'stcr', name:'Seated Calf Raise',            muscle:'Soleus',               sets:3, reps:'20–25',    rest:45,  tips:'Heels below platform. Deliberate and slow. Full contraction at top.',               yt:'seated calf raise form tutorial' },
    ]
  },
  4: {
    name: 'SHOULDERS + TRAPS',
    sub: 'Push Day B',
    color: '#ef4444',
    exercises: [
      { id:'ohp',  name:'Overhead Barbell Press',       muscle:'Front / Side Delts',   sets:4, reps:'8–10',     rest:90,  tips:'Bar in front. Straight bar path. Squeeze glutes at top. Full lockout.',            yt:'overhead press barbell form tutorial' },
      { id:'dlr',  name:'Dumbbell Lateral Raise',       muscle:'Side Delts',           sets:4, reps:'15–20',    rest:60,  tips:'Slight forward lean. Lead with elbows, not hands. Stop at shoulder height.',        yt:'dumbbell lateral raise proper form' },
      { id:'clr',  name:'Cable Lateral Raise',          muscle:'Side Delts (constant)', sets:3, reps:'15–20',   rest:60,  tips:'Cable from opposite side. Constant tension — no rest at top or bottom.',          yt:'cable lateral raise form tutorial' },
      { id:'rdf',  name:'Rear Delt Fly (Pec Deck Rev)',  muscle:'Rear Delts',          sets:4, reps:'15–20',    rest:60,  tips:'Arms parallel to floor. Squeeze rear delts at peak. Control the return.',          yt:'reverse pec deck rear delt form' },
      { id:'bbs',  name:'Barbell Shrug',                muscle:'Upper Traps',          sets:4, reps:'15–20',    rest:60,  tips:'Straight up shrug — no rolling. Hold 1s at top. Heavy weight.',                   yt:'barbell shrug form tutorial' },
      { id:'arp',  name:'Arnold Press',                 muscle:'All Delt Heads',        sets:3, reps:'12–15',   rest:75,  tips:'Rotate palms as you press up. Full ROM. Control the descent with rotation.',       yt:'arnold press form tutorial' },
    ]
  },
  5: {
    name: 'ARMS + ABS',
    sub: 'Arms & Core Day',
    color: '#10b981',
    exercises: [
      { id:'ezc',  name:'EZ-Bar Curl',                  muscle:'Biceps',               sets:4, reps:'10–12',    rest:75,  tips:'Supinate at top. Elbows fixed at sides. Slow 3s negative.',                        yt:'ez bar curl form tutorial' },
      { id:'skc',  name:'Skull Crushers (EZ-Bar)',      muscle:'Triceps',              sets:4, reps:'10–12',    rest:75,  tips:'Lower to forehead. Elbows fixed and vertical. Full extension at top.',              yt:'skull crushers form tutorial EZ bar' },
      { id:'inc',  name:'Incline Dumbbell Curl',        muscle:'Biceps Long Head',     sets:3, reps:'12–15',    rest:60,  tips:'Arms hang freely. Supinate as you curl. Feel deep stretch at bottom.',             yt:'incline dumbbell curl form tutorial' },
      { id:'trd',  name:'Tricep Dips (Bodyweight)',     muscle:'Triceps',              sets:3, reps:'12–15',    rest:60,  tips:'Vertical torso. Elbows point back. Lock out at top.',                              yt:'tricep dips bench form tutorial' },
      { id:'coc',  name:'Concentration Curl',           muscle:'Biceps Peak',          sets:3, reps:'12–15',    rest:60,  tips:'Elbow braced on inner thigh. Full supination at top. Slow and deliberate.',        yt:'concentration curl form tutorial' },
      { id:'hlr',  name:'Hanging Leg Raise',            muscle:'Lower Abs',            sets:4, reps:'15–20',    rest:60,  tips:'Tuck pelvis at top. Control descent. Minimise momentum and swinging.',             yt:'hanging leg raise form tutorial' },
      { id:'cbc',  name:'Cable Crunch',                 muscle:'Upper Abs',            sets:4, reps:'15–20',    rest:60,  tips:'Crunch spine — not hips. Rope to forehead level. Hold peak 1s.',                  yt:'cable crunch form tutorial bodybuilding' },
      { id:'rut',  name:'Russian Twist',                muscle:'Obliques',             sets:3, reps:'20 each',  rest:45,  tips:'Feet elevated. Full rotation each side. Hold weight plate or medicine ball.',     yt:'russian twist obliques form tutorial' },
      { id:'plk',  name:'Plank',                        muscle:'Core (Full)',           sets:3, reps:'60s',      rest:45,  tips:'Neutral spine. Squeeze abs, glutes and quads. Breathe normally throughout.',       yt:'plank proper form tutorial core' },
    ]
  },
  6: {
    name: 'CARDIO + CONDITIONING',
    sub: 'Fat Loss & Core',
    color: '#f97316',
    exercises: [
      { id:'hiit', name:'HIIT Treadmill',               muscle:'Cardio / Fat Loss',    sets:8, reps:'30s sprint / 90s walk', rest:0, tips:'Sprint 9–12 km/h for 30s. Walk 5 km/h for 90s. 8–10 rounds. Max effort on sprints.',  yt:'HIIT treadmill workout fat loss beginners' },
      { id:'jrp',  name:'Jump Rope',                    muscle:'Cardio / Calves',      sets:3, reps:'3 min',    rest:60,  tips:'Stay on balls of feet. Elbows close to body. Build up to double-unders.',           yt:'jump rope workout cardio fat loss' },
      { id:'btr',  name:'Battle Ropes',                 muscle:'Full Body HIIT',       sets:4, reps:'30s',      rest:30,  tips:'Alternate waves. Drive from hips. Core stays tight throughout.',                  yt:'battle ropes workout form tutorial' },
      { id:'mtn',  name:'Mountain Climbers',            muscle:'Core / Cardio',        sets:3, reps:'40 total', rest:45,  tips:'Keep hips level. Drive knees explosively. Fast controlled pace.',                 yt:'mountain climbers exercise proper form' },
      { id:'vst',  name:'V-Sit Hold',                   muscle:'Lower Abs / Core',     sets:3, reps:'45s',      rest:45,  tips:'Balance on tailbone. Arms parallel to floor. Legs at 45°. Squeeze core.',         yt:'v sit abs exercise tutorial' },
      { id:'bcc',  name:'Bicycle Crunch',               muscle:'Abs / Obliques',       sets:3, reps:'30 each',  rest:45,  tips:'Opposite elbow to knee. Slow and deliberate. Full trunk rotation.',               yt:'bicycle crunch abs obliques form' },
      { id:'abw',  name:'Ab Wheel Rollout',             muscle:'Deep Core',            sets:3, reps:'10–15',    rest:60,  tips:'Brace core hard. Don\'t let hips drop. Go only as far as control allows.',        yt:'ab wheel rollout form tutorial core' },
    ]
  },
  0: {
    name: 'REST & RECOVERY',
    sub: 'Active Recovery Day',
    color: '#6366f1',
    isRest: true,
    exercises: []
  }
};

// ─── STATE ────────────────────────────────────────────────────────────────────

const state = {
  selectedDay: null,
  todayDay: new Date().getDay(), // 0=Sun … 6=Sat
  completedSets: {},    // { "exerciseId": [true,true,false,false] }
  weights: {},          // { "exerciseId": "85" }
  timer: {
    active: false,
    duration: 0,
    remaining: 0,
    interval: null,
    nextExName: ''
  }
};

const TODAY_KEY = () => `cleino-fit-${new Date().toISOString().slice(0,10)}`;

// ─── CANVAS PARTICLES ─────────────────────────────────────────────────────────

(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let W, H, particles;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function Particle() {
    this.reset();
  }
  Particle.prototype.reset = function() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.r  = Math.random() * 1.2 + 0.3;
    this.vx = (Math.random() - 0.5) * 0.2;
    this.vy = (Math.random() - 0.5) * 0.2;
    this.a  = Math.random() * 0.5 + 0.1;
  };
  Particle.prototype.update = function() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  };
  Particle.prototype.draw = function() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(139,92,246,${this.a})`;
    ctx.fill();
  };

  function init() {
    resize();
    particles = Array.from({length: 120}, () => new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  init();
  loop();
})();

// ─── DATE / TIME ──────────────────────────────────────────────────────────────

function updateClock() {
  const now  = new Date();
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  document.getElementById('header-date').textContent =
    `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  document.getElementById('header-time').textContent =
    now.toLocaleTimeString('en-GB', {hour:'2-digit', minute:'2-digit', second:'2-digit'});
}
updateClock();
setInterval(updateClock, 1000);

// ─── LOCAL STORAGE ────────────────────────────────────────────────────────────

function saveState() {
  const data = { sets: state.completedSets, weights: state.weights };
  localStorage.setItem(TODAY_KEY(), JSON.stringify(data));
}

function loadState() {
  const raw = localStorage.getItem(TODAY_KEY());
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    state.completedSets = data.sets   || {};
    state.weights       = data.weights || {};
  } catch(e) { /* ignore */ }
}

// ─── DAY SELECTION ────────────────────────────────────────────────────────────

function selectDay(day) {
  state.selectedDay = day;
  document.querySelectorAll('.day-btn').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.day) === day);
  });
  renderWorkout(day);
  updateBanner(day);
}

function markTodayButton() {
  const todayBtn = document.querySelector(`.day-btn[data-day="${state.todayDay}"]`);
  if (todayBtn) todayBtn.classList.add('today-marker');
}

// Week nav clicks
document.getElementById('week-nav').addEventListener('click', e => {
  const btn = e.target.closest('.day-btn');
  if (!btn) return;
  selectDay(parseInt(btn.dataset.day));
});

// ─── BANNER ───────────────────────────────────────────────────────────────────

function updateBanner(day) {
  const plan = PLAN[day];
  const DAY_NAMES = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

  document.getElementById('today-day-name').textContent    = DAY_NAMES[day].toUpperCase();
  document.getElementById('today-workout-name').textContent = plan.name;
  document.getElementById('today-sub').textContent          = plan.sub;

  const exs  = plan.exercises;
  const sets  = exs.reduce((a, e) => a + e.sets, 0);
  const mins  = Math.round(exs.reduce((a, e) => a + (e.sets * (e.rest + 45)), 0) / 60);

  document.getElementById('ex-count').textContent    = exs.length;
  document.getElementById('sets-count').textContent  = sets;
  document.getElementById('vol-est').textContent     = '~' + mins;

  updateProgressBar(day);
}

function updateProgressBar(day) {
  const exs = PLAN[day].exercises;
  if (!exs.length) { setProgress(0); return; }

  let totalSets = 0, doneSets = 0;
  exs.forEach(ex => {
    totalSets += ex.sets;
    const completed = state.completedSets[ex.id] || [];
    doneSets += completed.filter(Boolean).length;
  });

  const pct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
  setProgress(pct);
}

function setProgress(pct) {
  document.getElementById('today-progress-fill').style.width = pct + '%';
  document.getElementById('progress-pct').textContent = pct + '%';
}

// ─── RENDER WORKOUT ───────────────────────────────────────────────────────────

function renderWorkout(day) {
  const list = document.getElementById('exercise-list');
  list.innerHTML = '';
  const plan = PLAN[day];

  if (plan.isRest) {
    list.innerHTML = `
      <div class="rest-day-card">
        <div class="rest-day-icon">😴</div>
        <h2>Rest & Recovery Day</h2>
        <p>Your muscles grow during rest, not during the workout. Today is just as important as any training day.</p>
        <div class="rest-tips">
          <span class="rest-tip-chip">💧 Stay hydrated</span>
          <span class="rest-tip-chip">😴 8+ hours sleep</span>
          <span class="rest-tip-chip">🥩 Hit your protein</span>
          <span class="rest-tip-chip">🚶 Light walk</span>
          <span class="rest-tip-chip">🧘 Stretch / foam roll</span>
        </div>
      </div>`;
    return;
  }

  plan.exercises.forEach((ex, idx) => {
    const completed = state.completedSets[ex.id] || Array(ex.sets).fill(false);
    // Ensure array length matches sets
    while (completed.length < ex.sets) completed.push(false);
    state.completedSets[ex.id] = completed;

    const allDone = completed.every(Boolean);
    const weight  = state.weights[ex.id] || '';
    const ytUrl   = `https://www.youtube.com/results?search_query=${encodeURIComponent(ex.yt)}`;

    const card = document.createElement('div');
    card.className = `exercise-card${allDone ? ' completed' : ''}`;
    card.dataset.exId = ex.id;

    // Build set circles
    const setCircles = Array.from({length: ex.sets}, (_, i) => `
      <div class="set-box${completed[i] ? ' done' : ''}" data-set="${i}" title="Click to mark set ${i+1}">
        <div class="set-circle">S${i+1}</div>
        <span class="set-reps-label">${ex.reps}</span>
      </div>
    `).join('');

    const restLabel = ex.rest > 0
      ? `${ex.rest}s rest`
      : 'No rest / continuous';

    card.innerHTML = `
      <div class="ex-header">
        <span class="ex-num">${String(idx+1).padStart(2,'0')}</span>
        <div class="ex-main">
          <div class="ex-name">${ex.name}</div>
          <div class="ex-meta">
            <span class="ex-tag muscle-tag">${ex.muscle}</span>
            <span class="ex-tag">${ex.sets} sets × ${ex.reps}</span>
            <span class="ex-tag">${restLabel}</span>
          </div>
        </div>
        <div class="ex-actions">
          <a href="${ytUrl}" target="_blank" rel="noopener" class="ex-video-btn">
            <i class="fab fa-youtube"></i> <span>Demo</span>
          </a>
          <button class="ex-toggle" aria-label="Expand">
            <i class="fas fa-chevron-down"></i>
          </button>
        </div>
      </div>
      <div class="ex-details">
        <div class="ex-tip-box">
          <strong>Form tip:</strong> ${ex.tips}
        </div>
        <div class="ex-details-grid" style="margin-top:16px;">
          <div>
            <div class="sets-label">TRACK SETS</div>
            <div class="sets-row">${setCircles}</div>
            ${ex.rest > 0 ? `<button class="rest-timer-btn" data-rest="${ex.rest}" data-name="${ex.name}">
              <i class="fas fa-stopwatch"></i> Start ${ex.rest}s Rest Timer
            </button>` : ''}
          </div>
          <div>
            <div class="sets-label">WEIGHT USED</div>
            <div class="weight-row">
              <span class="weight-label">Today's weight:</span>
              <input type="number" class="weight-input" placeholder="0" value="${weight}" min="0" step="2.5" data-ex="${ex.id}" />
              <span class="weight-unit">kg</span>
            </div>
            <div class="sets-label" style="margin-top:16px;">EXERCISE STATS</div>
            <div class="ex-tag" style="margin-top:6px;">Volume: <strong id="vol-${ex.id}">${calcVolume(ex.id, ex.sets, ex.reps, weight)}</strong></div>
          </div>
        </div>
      </div>`;

    list.appendChild(card);

    // Toggle expand
    card.querySelector('.ex-toggle').addEventListener('click', () => {
      const details = card.querySelector('.ex-details');
      const icon    = card.querySelector('.ex-toggle');
      const open    = details.classList.toggle('open');
      icon.classList.toggle('open', open);
    });

    // Set tracking
    card.querySelectorAll('.set-box').forEach(box => {
      box.addEventListener('click', () => {
        const setIdx = parseInt(box.dataset.set);
        toggleSet(ex.id, setIdx, box, card, day);
      });
    });

    // Rest timer button
    const rtBtn = card.querySelector('.rest-timer-btn');
    if (rtBtn) {
      rtBtn.addEventListener('click', () => {
        const nextIdx = idx + 1;
        const nextName = plan.exercises[nextIdx] ? plan.exercises[nextIdx].name : 'Next exercise';
        startTimer(parseInt(rtBtn.dataset.rest), nextName);
      });
    }

    // Weight input
    card.querySelector('.weight-input').addEventListener('input', e => {
      state.weights[ex.id] = e.target.value;
      const volEl = document.getElementById(`vol-${ex.id}`);
      if (volEl) volEl.textContent = calcVolume(ex.id, ex.sets, ex.reps, e.target.value);
      saveState();
    });
  });
}

function calcVolume(exId, sets, reps, weight) {
  if (!weight || isNaN(parseFloat(weight))) return '— kg';
  const w   = parseFloat(weight);
  // Use middle of rep range
  const repMatch = String(reps).match(/(\d+)/);
  const r   = repMatch ? parseInt(repMatch[1]) : 10;
  const vol = Math.round(sets * r * w);
  return `${vol} kg`;
}

// ─── SET TRACKING ─────────────────────────────────────────────────────────────

function toggleSet(exId, setIdx, boxEl, cardEl, day) {
  if (!state.completedSets[exId]) {
    state.completedSets[exId] = Array(PLAN[day].exercises.find(e=>e.id===exId).sets).fill(false);
  }
  state.completedSets[exId][setIdx] = !state.completedSets[exId][setIdx];
  boxEl.classList.toggle('done', state.completedSets[exId][setIdx]);

  const allDone = state.completedSets[exId].every(Boolean);
  cardEl.classList.toggle('completed', allDone);

  saveState();
  updateProgressBar(day);
}

// ─── REST TIMER ───────────────────────────────────────────────────────────────

const CIRCUMFERENCE = 2 * Math.PI * 52; // matches r=52 in SVG

function startTimer(seconds, nextExName) {
  if (state.timer.active) clearTimer();

  state.timer.active   = true;
  state.timer.duration = seconds;
  state.timer.remaining = seconds;
  state.timer.nextExName = nextExName;

  const overlay  = document.getElementById('rest-timer');
  const display  = document.getElementById('timer-display');
  const ring     = document.getElementById('timer-ring');
  const nameEl   = document.getElementById('timer-exercise-name');

  overlay.classList.remove('hidden');
  nameEl.textContent = `Next: ${nextExName}`;
  ring.style.stroke = '#8b5cf6';

  function tick() {
    const r = state.timer.remaining;
    display.textContent = formatTime(r);
    const pct = r / state.timer.duration;
    ring.style.strokeDashoffset = CIRCUMFERENCE * (1 - pct);
    if (pct < 0.33) ring.style.stroke = '#10b981';
    else if (pct < 0.66) ring.style.stroke = '#f59e0b';
    else ring.style.stroke = '#8b5cf6';

    if (r <= 0) {
      clearTimer();
      display.textContent = 'GO!';
      ring.style.stroke = '#10b981';
      // Vibrate if supported
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      setTimeout(() => overlay.classList.add('hidden'), 1500);
      return;
    }
    state.timer.remaining--;
  }

  tick();
  state.timer.interval = setInterval(tick, 1000);
}

function clearTimer() {
  clearInterval(state.timer.interval);
  state.timer.active = false;
  state.timer.interval = null;
}

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
}

document.getElementById('timer-skip').addEventListener('click', () => {
  clearTimer();
  document.getElementById('rest-timer').classList.add('hidden');
});

document.getElementById('timer-add').addEventListener('click', () => {
  state.timer.remaining += 30;
  state.timer.duration  += 30;
});

// Close timer on overlay click (outside inner box)
document.getElementById('rest-timer').addEventListener('click', e => {
  if (e.target === e.currentTarget) {
    clearTimer();
    e.currentTarget.classList.add('hidden');
  }
});

// ─── FAB BUTTONS ──────────────────────────────────────────────────────────────

document.getElementById('fab-reset').addEventListener('click', () => {
  if (!confirm('Reset today\'s progress for this day?')) return;
  const exs = PLAN[state.selectedDay].exercises;
  exs.forEach(ex => {
    state.completedSets[ex.id] = Array(ex.sets).fill(false);
  });
  saveState();
  renderWorkout(state.selectedDay);
  updateProgressBar(state.selectedDay);
});

document.getElementById('fab-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── INIT ─────────────────────────────────────────────────────────────────────

loadState();
markTodayButton();
selectDay(state.todayDay); // Open today's workout on load
