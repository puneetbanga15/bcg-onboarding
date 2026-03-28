// BCG Onboarding Platform — State Management
const APP_KEY = 'bcg_onboarding';

function getState() {
  const raw = localStorage.getItem(APP_KEY);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

function saveState(state) {
  localStorage.setItem(APP_KEY, JSON.stringify(state));
}

function initState(name, email) {
  const state = {
    userName: name,
    userEmail: email,
    loginTime: new Date().toISOString(),
    modules: {
      module1: { status: 'unlocked', score: null, attempts: 0, completedAt: null },
      module2: { status: 'locked',   score: null, attempts: 0, completedAt: null },
      module3: { status: 'locked',   score: null, attempts: 0, completedAt: null },
      module4: { status: 'locked',   score: null, attempts: 0, completedAt: null },
      module5: { status: 'locked',   score: null, attempts: 0, completedAt: null },
      module6: { status: 'locked',   score: null, attempts: 0, completedAt: null }
    },
    checklist: {},
    overallComplete: false,
    certificateDate: null
  };
  saveState(state);
  return state;
}

function requireAuth() {
  const state = getState();
  if (!state) {
    window.location.href = 'index.html';
    return null;
  }
  return state;
}

function getModuleKey(n) { return 'module' + n; }

function unlockNextModule(state, completedNum) {
  const next = 'module' + (completedNum + 1);
  if (state.modules[next]) {
    state.modules[next].status = 'unlocked';
  }
}

function recordQuizResult(moduleNum, score, passed) {
  const state = getState();
  const key = getModuleKey(moduleNum);
  state.modules[key].attempts += 1;
  state.modules[key].score = score;
  if (passed) {
    state.modules[key].status = 'completed';
    state.modules[key].completedAt = new Date().toISOString();
    unlockNextModule(state, moduleNum);
  }
  saveState(state);
  return state;
}

function recordChecklistItem(itemId, checked) {
  const state = getState();
  state.checklist[itemId] = checked;
  saveState(state);
}

function checkChecklistComplete(totalItems) {
  const state = getState();
  const checked = Object.values(state.checklist).filter(Boolean).length;
  if (checked === totalItems) {
    state.modules.module6.status = 'completed';
    state.modules.module6.score = 100;
    state.modules.module6.completedAt = new Date().toISOString();
    state.overallComplete = true;
    state.certificateDate = new Date().toISOString();
    saveState(state);
    return true;
  }
  return false;
}

function getOverallProgress(state) {
  const keys = ['module1','module2','module3','module4','module5','module6'];
  const completed = keys.filter(k => state.modules[k].status === 'completed').length;
  return { completed, total: 6, pct: Math.round((completed / 6) * 100) };
}

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function logout() {
  localStorage.removeItem(APP_KEY);
  window.location.href = 'index.html';
}

// Render nav user info
function renderNavUser() {
  const state = getState();
  if (!state) return;
  const el = document.getElementById('nav-user');
  if (el) el.textContent = state.userName.split(' ')[0];
}

// Shared module header renderer
function renderModuleStatus(moduleNum) {
  const state = getState();
  if (!state) return;
  const key = getModuleKey(moduleNum);
  const mod = state.modules[key];
  const badge = document.getElementById('module-status-badge');
  if (!badge) return;
  if (mod.status === 'completed') {
    badge.innerHTML = `<span class="badge badge-success">✓ Completed — ${mod.score}%</span>`;
  } else if (mod.status === 'locked') {
    badge.innerHTML = `<span class="badge badge-locked">🔒 Locked</span>`;
  } else {
    badge.innerHTML = `<span class="badge badge-progress">In Progress</span>`;
  }
}
