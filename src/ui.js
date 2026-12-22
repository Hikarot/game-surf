/* ═══════════════════════════════════════════════════
   ui.js – HUD, menus, overlays, leaderboard system
   ═══════════════════════════════════════════════════ */

// ─── LEADERBOARD ─────────────────────────────────────────────────────────────
const Leaderboard = {
  KEY: 'surf_leaderboard_v2',
  MAX: 10,

  // Đọc từ localStorage
  load() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY) || '[]');
    } catch { return []; }
  },

  // Thêm điểm mới, trả về { rank, isNew }
  save(name, score, mode, dist, items) {
    const list = this.load();
    const entry = {
      name:  name.trim() || 'Khách',
      score: Math.floor(score),
      mode,
      dist:  Math.floor(dist),
      items,
      date:  new Date().toLocaleDateString('vi-VN')
    };
    list.push(entry);
    list.sort((a, b) => b.score - a.score);
    const trimmed = list.slice(0, this.MAX);
    localStorage.setItem(this.KEY, JSON.stringify(trimmed));

    // Tìm hạng của entry vừa thêm
    const rank = trimmed.findIndex(e =>
      e.name === entry.name &&
      e.score === entry.score &&
      e.date === entry.date
    ) + 1;
    return { rank, isNew: rank === 1 && list.length > 1 };
  },

  // Xóa toàn bộ
  clear() {
    localStorage.removeItem(this.KEY);
    localStorage.removeItem('surf_best');
  },

  // Điểm cao nhất
  getBest() {
    const list = this.load();
    return list.length > 0 ? list[0].score : 0;
  },

  // Render bảng xếp hạng vào container
  render(containerId, highlightScore = -1) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const list = this.load();

    if (list.length === 0) {
      container.innerHTML = '<div class="lb-empty">Chưa có kỷ lục nào.<br/>Hãy là người đầu tiên! 🌊</div>';
      return;
    }

    const modeIcon = { easy: '🌊', normal: '🏄', hard: '⚡' };
    const medals   = ['🥇', '🥈', '🥉'];

    container.innerHTML = list.map((e, i) => {
      const isHighlight = e.score === highlightScore && highlightScore > 0;
      return `
        <div class="lb-row${isHighlight ? ' lb-highlight' : ''}">
          <div class="lb-rank">${medals[i] || ('#' + (i + 1))}</div>
          <div class="lb-info">
            <span class="lb-name">${escHtml(e.name)}</span>
            <span class="lb-meta">${modeIcon[e.mode] || ''} ${e.date}</span>
          </div>
          <div class="lb-score">${e.score.toLocaleString()}</div>
        </div>`;
    }).join('');
  }
};

function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function clearLeaderboard() {
  if (!confirm('Xóa toàn bộ bảng xếp hạng?')) return;
  Leaderboard.clear();
  Leaderboard.render('leaderboard-list');
  document.getElementById('best-score-val').textContent = '0';
}

// ─── LIVES HUD ────────────────────────────────────────────────────────────────
const LivesHUD = {
  container: null,
  maxLives: 3,

  init(maxLives) {
    this.container = document.getElementById('lives-container');
    this.maxLives = maxLives;
    this.render(maxLives);
  },

  render(lives) {
    this.container.innerHTML = '';
    for (let i = 0; i < this.maxLives; i++) {
      const el = document.createElement('div');
      el.className = 'heart-icon' + (i >= lives ? ' lost' : '');
      el.textContent = '❤️';
      this.container.appendChild(el);
    }
  },

  loseLife(lives) {
    this.render(lives);
  }
};

// ─── SCORE HUD ────────────────────────────────────────────────────────────────
const ScoreHUD = {
  scoreEl: null,
  comboEl: null,
  comboValEl: null,
  speedEl: null,
  comboTimeout: null,

  init() {
    this.scoreEl    = document.getElementById('score-val');
    this.comboEl    = document.getElementById('combo-display');
    this.comboValEl = document.getElementById('combo-val');
    this.speedEl    = document.getElementById('speed-val');
  },

  setScore(val) {
    if (!this.scoreEl) return;
    this.scoreEl.textContent = Math.floor(val).toLocaleString();
    this.scoreEl.classList.remove('bump');
    void this.scoreEl.offsetWidth;
    this.scoreEl.classList.add('bump');
    setTimeout(() => this.scoreEl.classList.remove('bump'), 150);
  },

  setCombo(combo) {
    if (!this.comboEl) return;
    if (combo >= 2) {
      this.comboEl.classList.remove('hidden');
      this.comboValEl.textContent = '×' + combo;
      clearTimeout(this.comboTimeout);
      this.comboTimeout = setTimeout(() => this.comboEl.classList.add('hidden'), 2000);
    } else {
      this.comboEl.classList.add('hidden');
    }
  },

  setSpeed(val, isBoosting = false) {
    if (!this.speedEl) return;
    if (isBoosting) {
      this.speedEl.textContent = val + '× ⚡';
      this.speedEl.classList.add('boosting');
    } else {
      this.speedEl.textContent = val + '×';
      this.speedEl.classList.remove('boosting');
    }
  }
};

// ─── POWERUP BAR ─────────────────────────────────────────────────────────────
const PowerupBar = {
  container: null,
  chips: {},

  init() { this.container = document.getElementById('powerup-bar'); },

  show(type, duration) {
    if (this.chips[type]) {
      // refresh timer nếu đã có
      this.chips[type].total = duration;
      this.chips[type].remaining = duration;
      return;
    }
    const chip = document.createElement('div');
    chip.className = 'powerup-chip';
    const icons  = { shield: '🛡️', magnet: '🧲', slow: '🐌' };
    const colors = { shield: '#42a5f5', magnet: '#ffa726', slow: '#66bb6a' };
    const labels = { shield: 'Shield', magnet: 'Magnet', slow: 'Slow' };
    chip.innerHTML = `
      <span>${icons[type] || '⭐'}</span>
      <span>${labels[type] || type}</span>
      <div class="chip-timer">
        <div class="chip-fill" id="chip-fill-${type}" style="background:${colors[type] || '#fff'};width:100%"></div>
      </div>`;
    this.container.appendChild(chip);
    this.chips[type] = { el: chip, total: duration, remaining: duration };
  },

  update(dt) {
    for (const [type, chip] of Object.entries(this.chips)) {
      chip.remaining -= dt;
      const pct  = Math.max(0, (chip.remaining / chip.total) * 100);
      const fill = document.getElementById('chip-fill-' + type);
      if (fill) fill.style.width = pct + '%';
      if (chip.remaining <= 0) {
        chip.el.remove();
        delete this.chips[type];
      }
    }
  },

  remove(type) {
    if (this.chips[type]) {
      this.chips[type].el.remove();
      delete this.chips[type];
    }
  },

  clear() {
    Object.values(this.chips).forEach(c => c.el.remove());
    this.chips = {};
  }
};

// ─── OVERLAY MANAGER ─────────────────────────────────────────────────────────
const OverlayManager = {
  show(id) {
    document.querySelectorAll('.overlay').forEach(el =>
      el.classList.toggle('active', el.id === id)
    );
  },
  hide(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  },
  hideAll() {
    document.querySelectorAll('.overlay').forEach(el => el.classList.remove('active'));
  }
};

// ─── DAMAGE FLASH ─────────────────────────────────────────────────────────────
function flashDamage() {
  const gc = document.getElementById('game-container');
  if (!gc) return;
  gc.classList.remove('damage-flash');
  void gc.offsetWidth;
  gc.classList.add('damage-flash');
  setTimeout(() => gc.classList.remove('damage-flash'), 400);
}

// ─── PLAYER NAME ─────────────────────────────────────────────────────────────
function getPlayerName() {
  const input = document.getElementById('player-name-input');
  const val = (input ? input.value.trim() : '') || localStorage.getItem('surf_last_name') || 'Khách';
  // Lưu tên để gợi ý lần sau
  if (input && input.value.trim()) {
    localStorage.setItem('surf_last_name', input.value.trim());
  }
  return val.slice(0, 20);
}

// ─── INIT UI ─────────────────────────────────────────────────────────────────
function initUI() {
  LivesHUD.init(3);
  ScoreHUD.init();
  PowerupBar.init();

  // Gợi ý tên lần trước
  const lastNameInput = document.getElementById('player-name-input');
  const lastName = localStorage.getItem('surf_last_name');
  if (lastNameInput && lastName) lastNameInput.value = lastName;

  // Render leaderboard
  Leaderboard.render('leaderboard-list');

  // Best score
  const best = Leaderboard.getBest();
  const bestEl = document.getElementById('best-score-val');
  if (bestEl) bestEl.textContent = best.toLocaleString();
}
