/* ═══════════════════════════════════════════════════
   game.js – Main game engine
   Di chuyển theo chuột tự do (Edge Surf style)
   ═══════════════════════════════════════════════════ */

const MODES = {
  easy:   { lives: 3, baseSpeed: 340, speedInc: 14, spawnRate: 1.05, collectRate: 1.1, quizTarget: 5 },
  normal: { lives: 2, baseSpeed: 450, speedInc: 20, spawnRate: 0.72, collectRate: 0.9, quizTarget: 8 },
  hard:   { lives: 1, baseSpeed: 580, speedInc: 28, spawnRate: 0.48, collectRate: 0.75, quizTarget: 10 }
};

let G = {
  state: 'start',
  mode: 'easy',
  canvas: null,
  ctx: null,
  renderer: null,
  player: null,
  obstacles: [],
  collectibles: [],
  particles: [],
  floatingTexts: [],

  score: 0,
  bestScore: 0,
  lives: 3,
  combo: 0,
  itemsCollected: 0,
  distance: 0,

  scrollY: 0,
  speed: 0,
  baseSpeed: 0,
  frame: 0,
  t: 0,
  lastTime: 0,

  obstacleTimer: 0,
  collectibleTimer: 0,
  scoreTimer: 0,
  diffTimer: 0,
  diffLevel: 1,
  quizCooldown: 3.5, // Đếm ngược xuất hiện rác câu hỏi (giây)

  powerups: { shield: 0, magnet: 0, slow: 0 },

  animFrameId: null,

  // Mouse/touch state & Boost
  mouseX: -1,           // -1 = chưa di chuột
  keys: {},
  keyMoveX: 0,          // di chuyển bằng phím
  touchCurrentX: null,
  isMouseDown: false,   // Giữ chuột trái để tăng tốc
  isShiftDown: false,   // Giữ Shift để tăng tốc
  isBoosting: false,
};

// ─── INIT ─────────────────────────────────────────────────────────────────────
function initGame() {
  G.canvas = document.getElementById('game-canvas');
  G.ctx    = G.canvas.getContext('2d');
  G.renderer = new Renderer(G.canvas);
  G.bestScore = parseInt(localStorage.getItem('surf_best') || '0');

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Mouse tracking & Click-to-boost
  G.canvas.addEventListener('mousemove', onMouseMove);
  G.canvas.addEventListener('mousedown', onMouseDown);
  window.addEventListener('mouseup', onMouseUp);
  window.addEventListener('blur', () => {
    G.isMouseDown = false;
    G.isShiftDown = false;
  });
  G.canvas.addEventListener('mouseleave', () => { /* giữ nguyên vị trí */ });

  // Keyboard
  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('keyup',   onKeyUp);

  // Touch
  G.canvas.addEventListener('touchstart', onTouchStart, { passive: true });
  G.canvas.addEventListener('touchmove',  onTouchMove,  { passive: true });
  G.canvas.addEventListener('touchend',   onTouchEnd,   { passive: true });

  // Pause button
  document.addEventListener('keydown', e => {
    if ((e.code === 'Escape' || e.code === 'KeyP') &&
        (G.state === 'playing' || G.state === 'paused')) togglePause();
  });

  initUI();
  Quiz.init('easy'); // default
  OverlayManager.show('start-screen');
}

function resizeCanvas() {
  G.canvas.width  = window.innerWidth;
  G.canvas.height = window.innerHeight;
  if (G.renderer) G.renderer.init(G.canvas.width, G.canvas.height);
  if (G.player) {
    G.player.y = G.canvas.height - G.player.h - 50;
    if (G.mouseX < 0) G.mouseX = G.canvas.width / 2;
  }
}

// ─── MODE ─────────────────────────────────────────────────────────────────────
let selectedMode = 'easy';
function selectMode(mode) {
  selectedMode = mode;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('mode-' + mode).classList.add('active');
}

// ─── START ────────────────────────────────────────────────────────────────────
function startGame() {
  const cfg = MODES[selectedMode];
  G.mode = selectedMode;
  G.playerName = getPlayerName();   // ← Lưu tên người chơi
  G.lives = cfg.lives;
  G.score = G.combo = G.distance = G.itemsCollected = 0;
  G.obstacles = []; G.collectibles = [];
  G.particles = []; G.floatingTexts = [];
  G.scrollY = G.t = G.frame = 0;
  G.obstacleTimer = cfg.spawnRate * 0.6;
  G.collectibleTimer = cfg.collectRate * 0.8;
  G.scoreTimer = G.diffTimer = 0;
  G.diffLevel = 1;
  G.speed = cfg.baseSpeed;
  G.baseSpeed = cfg.baseSpeed;
  G.quizCooldown = 3.5; // Xuất hiện rác câu hỏi đầu tiên sau 3.5s
  G.powerups = { shield: 0, magnet: 0, slow: 0 };
  G.mouseX = G.canvas.width / 2;
  G.keyMoveX = 0;

  G.player = new Player(G.canvas);
  G.player.isShark = Math.random() < 0.35;
  G.player.targetX = G.canvas.width / 2 - G.player.w / 2;
  G.player.x = G.player.targetX;
  G.isMouseDown = false;
  G.isShiftDown = false;
  G.isBoosting = false;
  G.wakes = [];
  G.wakeTimer = 0;

  LivesHUD.init(cfg.lives);
  ScoreHUD.setScore(0);
  ScoreHUD.setSpeed(1);
  ScoreHUD.setCombo(0);
  PowerupBar.clear();

  const distEl = document.getElementById('hud-dist-val');
  if (distEl) distEl.textContent = '0m';
  const charBtn = document.getElementById('hud-char-btn');
  if (charBtn) charBtn.textContent = '🏄';

  // Hiển thị tên trong HUD
  const nameHud = document.getElementById('player-name-hud');
  if (nameHud) {
    nameHud.textContent = '👤 ' + G.playerName;
    nameHud.style.cssText = 'color:rgba(144,224,239,0.9);font-size:0.8rem;font-weight:700;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
  }

  // Init quiz cho mode này
  Quiz.init(selectedMode);

  document.getElementById('game-container').classList.add('visible');
  OverlayManager.hideAll();
  G.state = 'playing';
  resumeGameLoop();
}

// ─── PAUSE / MENU ─────────────────────────────────────────────────────────────
function togglePause() {
  if (G.state === 'playing') {
    G.state = 'paused';
    stopGameLoop();
    OverlayManager.show('pause-screen');
    document.getElementById('pause-score-text').innerHTML =
      `Điểm hiện tại: <strong>${Math.floor(G.score).toLocaleString()}</strong>`;
  } else if (G.state === 'paused') {
    G.state = 'playing';
    OverlayManager.hide('pause-screen');
    resumeGameLoop();
  }
}

function goToMenu() {
  G.state = 'start';
  stopGameLoop();
  document.getElementById('game-container').classList.remove('visible');
  // Refresh leaderboard + best score
  Leaderboard.render('leaderboard-list');
  const bestEl = document.getElementById('best-score-val');
  if (bestEl) bestEl.textContent = Leaderboard.getBest().toLocaleString();
  OverlayManager.show('start-screen');
  PowerupBar.clear();
}

function resumeGameLoop() {
  if (G.animFrameId) {
    cancelAnimationFrame(G.animFrameId);
    G.animFrameId = null;
  }
  G.lastTime = 0; // Đặt về 0 để frame đầu tiên luôn ổn định 1/60s không giật
  G.animFrameId = requestAnimationFrame(gameLoop);
}

function stopGameLoop() {
  if (G.animFrameId) {
    cancelAnimationFrame(G.animFrameId);
    G.animFrameId = null;
  }
}

// ─── GAME LOOP ────────────────────────────────────────────────────────────────
function gameLoop(now) {
  if (G.state !== 'playing') {
    G.animFrameId = null;
    return;
  }
  let dt;
  if (!G.lastTime) {
    dt = 1 / 60; // 0.016667s chuẩn xác 60 FPS cho frame đầu tiên sau unpause/quiz
  } else {
    const rawDt = (now - G.lastTime) / 1000;
    dt = (rawDt < 0.001 || rawDt > 0.07) ? 1 / 60 : rawDt;
  }
  G.lastTime = now;

  try {
    G.t += dt;
    G.frame++;
    update(dt);
    render();
  } catch (err) {
    console.error('[Surf] Game loop error:', err);
  }
  G.animFrameId = requestAnimationFrame(gameLoop);
}

// ─── UPDATE ───────────────────────────────────────────────────────────────────
function update(dt) {
  const cfg = MODES[G.mode];
  const isBoosting = !!(G.isMouseDown || G.isShiftDown || G.keys['ShiftLeft'] || G.keys['ShiftRight']);
  G.isBoosting = isBoosting;
  if (G.player) G.player.isBoosting = isBoosting;

  const boostMul = isBoosting ? 1.6 : 1.0;
  const eff = (G.powerups.slow > 0 ? G.speed * 0.5 : G.speed) * boostMul;

  G.scrollY += eff * dt;
  G.distance += eff * dt * 0.05;

  // Difficulty
  G.diffTimer += dt;
  if (G.diffTimer >= 8) {
    G.diffTimer = 0;
    G.diffLevel++;
    G.speed = Math.min(cfg.baseSpeed + cfg.speedInc * G.diffLevel, cfg.baseSpeed * 2.5);
  }
  ScoreHUD.setSpeed((eff / cfg.baseSpeed).toFixed(1), isBoosting);

  // Cập nhật khoảng cách & thanh Nitro trên HUD
  const distEl = document.getElementById('hud-dist-val');
  if (distEl) distEl.textContent = Math.floor(G.distance) + 'm';
  const nitroTrack = document.getElementById('hud-nitro-track');
  if (nitroTrack) nitroTrack.classList.toggle('active', isBoosting);

  // Score (tăng tốc sẽ nhận điểm nhanh hơn)
  G.scoreTimer += dt;
  if (G.scoreTimer >= 0.1) {
    G.scoreTimer = 0;
    G.score += (eff / cfg.baseSpeed) * 2;
    ScoreHUD.setScore(G.score);
  }

  // Powerup timers
  for (const k of Object.keys(G.powerups)) {
    if (G.powerups[k] > 0) {
      G.powerups[k] -= dt;
      if (G.powerups[k] <= 0) {
        G.powerups[k] = 0;
        G.player[k + 'Active'] = false;
        PowerupBar.remove(k);
      }
    }
  }
  PowerupBar.update(dt);

  // ── Player movement: chuột hoặc phím ──
  // Phím: thêm vận tốc ngang (nhanh và nhạy hơn khi đang tăng tốc)
  const keySpeed = G.canvas.width * (isBoosting ? 2.1 : 1.5); // pixels/s
  if (G.keys['ArrowLeft']  || G.keys['KeyA']) G.mouseX -= keySpeed * dt;
  if (G.keys['ArrowRight'] || G.keys['KeyD']) G.mouseX += keySpeed * dt;
  G.mouseX = Math.max(G.player.w/2, Math.min(G.canvas.width - G.player.w/2, G.mouseX));
  G.player.setTargetX(G.mouseX);

  // Sync powerups
  G.player.shieldActive = G.powerups.shield > 0;
  G.player.magnetActive = G.powerups.magnet > 0;
  G.player.slowActive   = G.powerups.slow > 0;
  G.player.update(dt, G.canvas.width, G.canvas.height);

  // Hiệu ứng bọt sóng rẽ nước xé gió khi tăng tốc (Boost trails)
  if (isBoosting && G.player) {
    for (let i = 0; i < 2; i++) {
      const tailX = G.player.x + G.player.w * (0.35 + Math.random() * 0.3);
      const tailY = G.player.y + G.player.h - 8;
      const col = Math.random() < 0.6 ? '#ffffff' : (Math.random() < 0.5 ? '#00f5d4' : '#ffd166');
      G.particles.push(new Particle(tailX, tailY, col, 'boost'));
    }
  }

  // Tạo và cập nhật vệt rẽ sóng hai bên của người chơi (Surf Wake Waves)
  if (G.player && G.state === 'playing' && !G.player.isJumping) {
    G.wakeTimer = (G.wakeTimer || 0) + dt;
    if (G.wakeTimer > 0.04) {
      G.wakeTimer = 0;
      if (!G.wakes) G.wakes = [];
      G.wakes.push({
        x: G.player.x + G.player.w / 2,
        y: G.player.y + G.player.h - 6,
        life: 1.0,
        size: G.player.w * 0.26,
        spread: 14 + Math.abs(G.player.tilt) * 14
      });
    }
  }
  if (G.wakes && G.wakes.length > 0) {
    G.wakes.forEach(wk => {
      wk.y += eff * dt;
      wk.spread += 22 * dt;
      wk.size += 14 * dt;
      wk.life -= dt * 1.5;
    });
    G.wakes = G.wakes.filter(wk => wk.life > 0 && wk.y < G.canvas.height + 40);
  }

  // Spawn obstacles (tần suất dày hơn)
  G.obstacleTimer -= dt;
  if (G.obstacleTimer <= 0) {
    spawnObstacle(eff);
    G.obstacleTimer = cfg.spawnRate * (0.7 + Math.random() * 0.45) / (1 + G.diffLevel * 0.06);
  }

  // Spawn collectibles thông thường (sò, sao biển, powerup)
  G.collectibleTimer -= dt;
  if (G.collectibleTimer <= 0) {
    spawnCollectible(eff);
    G.collectibleTimer = cfg.collectRate * (0.6 + Math.random() * 0.6);
  }

  // ── Quản lý rác câu hỏi (Quiz Items) ──
  // Sau khi trả lời thì khoảng từ 5-10s sau mới xuất hiện rác câu hỏi tiếp theo
  if (Quiz.hasQuestions()) {
    const hasQuizItemOnScreen = G.collectibles.some(c => c.isQuizItem && c.active && c.y < G.canvas.height + 50);
    if (!hasQuizItemOnScreen) {
      G.quizCooldown -= dt;
      if (G.quizCooldown <= 0) {
        spawnQuizItem(eff);
        G.quizCooldown = 9999; // Chờ cho đến khi nhặt hoặc trôi mất
      }
    }
  }

  // Nếu lỡ không nhặt được (bị trôi qua đáy màn hình):
  // "nếu lỡ k nhặt đc thì sẽ xuất hiện liền sau đó ạ" -> xuất hiện lại sau 0.6s
  G.collectibles.forEach(c => {
    if (c.isQuizItem && c.active && c.y >= G.canvas.height) {
      c.active = false;
      G.quizCooldown = 0.6;
    }
  });

  // Update obstacles (limit 28 max)
  G.obstacles.forEach(o => o.update(dt));
  G.obstacles = G.obstacles.filter(o => o.y < G.canvas.height + 120 && o.active);
  if (G.obstacles.length > 28) G.obstacles.splice(0, G.obstacles.length - 28);

  // Update collectibles (limit 14 max)
  G.collectibles.forEach(c => c.update(dt));
  G.collectibles = G.collectibles.filter(c => c.y < G.canvas.height + 80 && c.active);
  if (G.collectibles.length > 14) G.collectibles.splice(0, G.collectibles.length - 14);

  // Magnet
  if (G.powerups.magnet > 0 && G.player) {
    const pb2 = G.player.getBounds();
    const px2 = pb2.x + pb2.w/2, py2 = pb2.y + pb2.h/2;
    G.collectibles.forEach(c => {
      if (!c.active) return;
      const cb = c.getBounds();
      const cx = cb.x + cb.w/2, cy = cb.y + cb.h/2;
      const dx = px2 - cx, dy = py2 - cy;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 400 && dist > 2) {
        const f = Math.min(280 * dt / Math.max(dist, 25), 60);
        c.x += dx * f * 0.06;
        c.y += dy * f * 0.06;
      }
    });
  }

  // Collision: obstacles
  if (G.player) {
    const pb = G.player.getBounds();
    G.obstacles.forEach(o => {
      if (!o.visible || !o.active) return;
      if (rectsOverlap(pb, o.getBounds())) {
        if (G.player.isJumping) {
          // Băng qua an toàn trên đầu chướng ngại vật khi đang nhào lộn!
          return;
        }
        o.active = false;
        if (G.powerups.shield > 0) {
          G.powerups.shield = 0;
          G.player.shieldActive = false;
          PowerupBar.remove('shield');
          spawnParticles(o.x + o.w/2, o.y + o.h/2, '#42a5f5', 14);
          addFT(o.x + o.w/2, o.y, '🛡️ Chặn được!', '#42a5f5');
        } else if (!G.player.invincible) {
          hitPlayer(o.x + o.w/2, o.y + o.h/2);
        }
        G.combo = 0; ScoreHUD.setCombo(0);
      }
    });

    // Collision: collectibles
    G.collectibles.forEach(c => {
      if (!c.active) return;
      if (rectsOverlap(pb, c.getBounds())) collectItem(c);
    });
  }

  // Particles (limit 80 max)
  G.particles.forEach(p => p.update(dt));
  G.particles = G.particles.filter(p => p.life > 0);
  if (G.particles.length > 80) G.particles.splice(0, G.particles.length - 80);

  G.floatingTexts.forEach(f => f.update(dt));
  G.floatingTexts = G.floatingTexts.filter(f => f.life > 0);
  if (G.floatingTexts.length > 15) G.floatingTexts.splice(0, G.floatingTexts.length - 15);

  G.renderer.update(dt, eff);
}

// ─── SPAWN ────────────────────────────────────────────────────────────────
function spawnObstacle(speed) {
  if (G.obstacles.length >= 28) return;
  const spawnOne = (excludedX = -999) => {
    const recentObs = G.obstacles.filter(o => o.y < 220);
    let x = 40 + Math.random() * (G.canvas.width - 100);
    for (let tries = 0; tries < 12; tries++) {
      const candidate = 40 + Math.random() * (G.canvas.width - 100);
      const tooClose = recentObs.some(o => Math.abs((o.x + o.w/2) - candidate) < 80);
      const tooCloseExcluded = Math.abs(candidate - excludedX) < 110;
      if (!tooClose && !tooCloseExcluded) { x = candidate; break; }
    }
    const obs = new Obstacle(x, speed, G.canvas.width, G.canvas.height);
    G.obstacles.push(obs);
    return x;
  };

  const firstX = spawnOne();

  // Thêm chướng ngại vật cùng lúc ở vị trí khác (dày đặc và thử thách hơn)
  const doubleChance = G.mode === 'hard' ? 0.65 : G.mode === 'normal' ? 0.45 : 0.3;
  if (Math.random() < doubleChance && G.obstacles.length < 28) {
    spawnOne(firstX);
  }
}

function spawnQuizItem(speed) {
  if (!Quiz.hasQuestions()) return;
  const recentObs = G.obstacles.filter(o => o.y < 260 && o.y > -60);
  let x = 50 + Math.random() * (G.canvas.width - 110);
  for (let tries = 0; tries < 12; tries++) {
    const candidate = 50 + Math.random() * (G.canvas.width - 110);
    const blocked = recentObs.some(o => Math.abs((o.x + o.w/2) - candidate) < 75);
    if (!blocked) { x = candidate; break; }
  }
  const forcedType = Math.random() < 0.5 ? 'bottle' : 'trashbag';
  G.collectibles.push(new Collectible(x, speed, G.canvas.width, forcedType));
}

function spawnCollectible(speed) {
  if (G.collectibles.length >= 14) return; // Hard cap
  const recentObs = G.obstacles.filter(o => o.y < 300 && o.y > -60);
  let x = 40 + Math.random() * (G.canvas.width - 90);
  for (let tries = 0; tries < 10; tries++) {
    const candidate = 40 + Math.random() * (G.canvas.width - 90);
    const blocked = recentObs.some(o => Math.abs((o.x + o.w/2) - candidate) < 70);
    if (!blocked) { x = candidate; break; }
  }
  G.collectibles.push(new Collectible(x, speed, G.canvas.width));
}

// ─── COLLECT ────────────────────────────────────────────────────────────────
function collectItem(c) {
  c.active = false;
  G.itemsCollected++;

  // ── Bệ phóng sóng siêu đẳng (Air Jump Ramp) ──
  if (c.type === 'ramp') {
    G.player.jump(1.2);
    G.score += 300;
    ScoreHUD.setScore(G.score);
    const px = G.player.x + G.player.w / 2;
    const py = G.player.y;
    addFT(px, py - 35, '🚀 AIR JUMP! +300', '#ffd166');
    spawnParticles(px, py + G.player.h / 2, '#00f5d4', 24, 'burst');
    spawnParticles(px, py + G.player.h / 2, '#ffffff', 14, 'boost');
    return;
  }

  // Vỏ chai / bao rác → mở quiz
  if (c.isQuizItem) {
    const cx = c.x + c.w / 2, cy = c.y + c.h / 2;
    const icon = c.type === 'bottle' ? '🌠 Vỏ Chai!' : '🛀 Bao Rác!';
    spawnParticles(cx, cy, c.type === 'bottle' ? '#81d4fa' : '#a5d6a7', 10, 'collect');
    addFT(cx, cy, icon, c.type === 'bottle' ? '#29b6f6' : '#66bb6a');

    if (Quiz.hasQuestions()) {
      G.state = 'quiz';
      stopGameLoop();
      G.isMouseDown = false;
      G.isShiftDown = false;
      render();

      Quiz.show((points) => {
        if (points > 0) {
          G.score += points;
          ScoreHUD.setScore(G.score);
          const px = G.player ? G.player.x + G.player.w / 2 : G.canvas.width / 2;
          const py = G.player ? G.player.y : G.canvas.height / 2;
          spawnParticles(px, py, '#26a69a', 18, 'collect');
          addFT(px, py - 20, '+' + points + ' 🌊', '#26a69a');
        }

        // Sau khi trả lời thì khoảng từ 5-10s sau mới xuất hiện rác câu hỏi tiếp theo
        G.quizCooldown = 5 + Math.random() * 5;

        // Giữ nguyên vị trí nhân vật mượt mà, không bị giật sang tọa độ chuột của nút bấm
        if (G.player) {
          G.mouseX = G.player.x + G.player.w / 2;
          G.player.targetX = G.player.x;
          // Tạo 0.8s bất tử sau câu hỏi để người chơi an tâm định vị tay lái
          G.player.invincible = true;
          G.player.invincibleTimer = 0.8;
          G.player.blinkTimer = 0.07;
        }
        G.keys = {};
        G.isMouseDown = false;
        G.isShiftDown = false;

        // Kiểm tra nếu đã hoàn thành tất cả câu hỏi của độ khó hiện tại
        if (!Quiz.hasQuestions()) {
          setTimeout(() => {
            gameOver('completed');
          }, 450);
          return;
        }

        // Tiếp tục game mượt mà ngay sau khi đóng quiz
        G.state = 'playing';
        resumeGameLoop();
      });
    }
    return;
  }

  if (c.isPowerup) {
    const dur = 8;
    G.powerups[c.type] = dur;
    G.player[c.type + 'Active'] = true;
    PowerupBar.show(c.type, dur);
    const lbl = { shield:'🛡️ Shield!', magnet:'🧲 Magnet!', slow:'🐌 Slow!' };
    addFT(c.x + c.w/2, c.y, lbl[c.type], '#ffd54f');
    spawnParticles(c.x + c.w/2, c.y + c.h/2, '#ffd54f', 16);
  } else {
    G.combo++;
    const pts = c.points * (G.combo >= 3 ? G.combo : 1);
    G.score += pts;
    ScoreHUD.setScore(G.score);
    ScoreHUD.setCombo(G.combo);
    const col = c.type === 'starfish' ? '#ff6b6b' : '#ffd54f';
    addFT(c.x + c.w/2, c.y, (G.combo >= 3 ? '×' + G.combo + ' ' : '') + '+' + pts, col);
    spawnParticles(c.x + c.w/2, c.y + c.h/2, col, 12, 'collect');
  }
}

// ─── HIT PLAYER ───────────────────────────────────────────────────────────────
function hitPlayer(ox, oy) {
  G.lives--;
  LivesHUD.loseLife(G.lives);
  G.player.invincible = true;
  G.player.invincibleTimer = 2.8;
  G.player.blinkTimer = 0.07;
  G.combo = 0; ScoreHUD.setCombo(0);
  flashDamage();
  spawnParticles(G.player.x + G.player.w/2, G.player.y + G.player.h/2, '#ff5252', 24);
  addFT(G.player.x + G.player.w/2, G.player.y - 10, 'OUCH!', '#ff5252');

  if (G.lives <= 0) setTimeout(() => gameOver('wipeout'), 500);
}

// ─── GAME OVER ────────────────────────────────────────────────────────────────
function gameOver(reason = 'wipeout') {
  G.state = 'gameover';
  stopGameLoop();
  const playerName = G.playerName || 'Khách';

  // Thống kê câu hỏi
  const totalQ    = Quiz.pool.length;
  const answeredQ = Quiz.answered.size;
  const correctQ  = Quiz.correctCount;
  // Số câu sai chỉ tính trong số các câu ĐÃ TRẢ LỜI
  const wrongQ    = Math.max(0, answeredQ - correctQ);
  // Tỉ lệ chính xác: nếu hoàn thành thì tính trên totalQ, nếu chết giữa chừng thì tính trên số câu đã làm
  const percent   = answeredQ > 0 ? Math.round((correctQ / (reason === 'completed' ? totalQ : answeredQ)) * 100) : 0;

  // Thưởng điểm hoàn hảo 100% nếu sống sót hoàn thành tất cả câu hỏi
  if (reason === 'completed' && correctQ === totalQ) {
    G.score += 2000;
  }
  const final = Math.floor(G.score);

  // Lưu vào leaderboard và lấy hạng
  const { rank, isNew } = Leaderboard.save(
    playerName, final, G.mode, G.distance, G.itemsCollected
  );

  // Best của riêng người này
  const allScores = Leaderboard.load();
  const myBest = allScores
    .filter(e => e.name === playerName)
    .reduce((max, e) => Math.max(max, e.score), final);

  if (final > G.bestScore) G.bestScore = final;

  // DOM Elements
  const iconEl     = document.getElementById('go-icon');
  const titleEl    = document.getElementById('go-title');
  const subEl      = document.getElementById('go-subtitle');
  const nameEl     = document.getElementById('go-player-name');
  const modeNames  = { easy: 'Dễ', normal: 'Trung Bình', hard: 'Khó' };
  const currentModeText = modeNames[G.mode] || G.mode;

  if (nameEl) nameEl.textContent = '👤 ' + playerName;

  // Header Game Over / Hoàn thành
  if (reason === 'completed') {
    if (correctQ === totalQ) {
      if (iconEl)  iconEl.textContent  = '🏆';
      if (titleEl) titleEl.textContent = 'CHIẾN THẮNG TUYỆT ĐỐI!';
    } else if (correctQ >= totalQ * 0.5) {
      if (iconEl)  iconEl.textContent  = '🌊';
      if (titleEl) titleEl.textContent = 'HOÀN THÀNH THỬ THÁCH!';
    } else {
      if (iconEl)  iconEl.textContent  = '🏁';
      if (titleEl) titleEl.textContent = 'KẾT THÚC VÁN CHƠI!';
    }
    if (subEl) subEl.textContent = `Bạn đã trả lời đủ ${totalQ} câu hỏi ở mức độ ${currentModeText}!`;
  } else {
    if (iconEl)  iconEl.textContent  = '💥';
    if (titleEl) titleEl.textContent = 'WIPEOUT!';
    if (subEl)   subEl.textContent   = `Bạn đã va phải chướng ngại vật và hết mạng (mới làm ${answeredQ}/${totalQ} câu)!`;
  }

  // ── Xử lý hộp thông báo kết quả Quiz ──────────────────────
  const reportBox   = document.getElementById('go-quiz-report');
  const reportIcon  = document.getElementById('quiz-report-icon');
  const reportTag   = document.getElementById('quiz-report-tag');
  const reportTitle = document.getElementById('quiz-report-title');
  const statCorrect = document.getElementById('quiz-stat-correct');
  const statWrong   = document.getElementById('quiz-stat-wrong');
  const statPercent = document.getElementById('quiz-stat-percent');
  const reportMsg   = document.getElementById('quiz-report-message');
  const badgeVal    = document.getElementById('go-badge-val');
  const badgeRow    = document.getElementById('go-badge-row');

  if (reportBox) {
    reportBox.className = 'go-quiz-box'; // reset class
    if (statCorrect) statCorrect.textContent = `${correctQ}/${totalQ}`;
    if (statWrong)   statWrong.textContent   = `${wrongQ}`;
    if (statPercent) statPercent.textContent = `${percent}%`;

    // TRƯỜNG HỢP 1: BỊ CHẾT DO HẾT MẠNG (WIPEOUT)
    // -> Chê kỹ năng còn kém, phản xạ né vật cản cần luyện tập nhiều
    if (reason === 'wipeout') {
      reportBox.classList.add('quiz-box-bad');
      if (reportIcon)  reportIcon.textContent  = '💥';
      if (reportTag)   reportTag.textContent   = '🏄 KỸ NĂNG CẦN LUYỆN TẬP THÊM';
      if (reportTitle) reportTitle.textContent = 'Kỹ Năng Lướt Sóng Còn Non!';

      if (reportMsg) {
        if (answeredQ > 0) {
          reportMsg.innerHTML = `💥 <strong>Kỹ năng lướt sóng của bạn còn khá kém đấy nha!</strong> Bạn mới giải đố được <strong>${answeredQ}/${totalQ} câu</strong> (đoán đúng <strong>${correctQ}</strong> câu, sai <strong>${wrongQ}</strong> câu) thì đã bị sóng biển và chướng ngại vật hạ gục rồi! Kiến thức có thể tốt nhưng phản xạ né vật cản còn yếu lắm, hãy luyện tập né chướng ngại vật nhiều hơn để sống sót về đích nhé! 🌊🏄‍♂️💪`;
        } else {
          reportMsg.innerHTML = `💥 <strong>Kỹ năng né chướng ngại vật còn rất kém!</strong> Bạn thậm chí còn chưa kịp nhặt được vỏ chai rác nào để giải câu đố thì đã đâm vào vật cản hết mạng rồi! Hãy tập trung quan sát và rèn luyện kỹ năng lướt sóng nhiều hơn nhé! 🏄‍♂️⚡`;
        }
      }
      if (badgeVal) badgeVal.textContent = 'Tập Sự Lướt Sóng 🏄';

    // TRƯỜNG HỢP 2: HOÀN THÀNH SỐNG SÓT ĐỦ CÂU HỎI (COMPLETED)
    // -> Đánh giá theo tỉ lệ câu trả lời đúng / sai
    } else {
      if (correctQ === totalQ) {
        // 2.1 Đúng hết 100%
        reportBox.classList.add('quiz-box-perfect');
        if (reportIcon)  reportIcon.textContent  = '🏆';
        if (reportTag)   reportTag.textContent   = '🌟 XUẤT SẮC TUYỆT ĐỐI (100%)';
        if (reportTitle) reportTitle.textContent = 'Thiên Tài Bảo Vệ Đại Dương!';
        if (reportMsg) {
          reportMsg.innerHTML = `🎉 <strong>Chúc mừng bạn đã trả lời ĐÚNG TUYỆT ĐỐI 100%!</strong> (${correctQ}/${totalQ} câu, 0 câu sai). Kiến thức về môi trường biển của bạn thực sự tuyệt vời và phi thường! Cảm ơn bạn vì đã luôn chung tay gìn giữ đại dương xanh! 🌊🐬✨`;
        }
        if (badgeVal) badgeVal.textContent = 'Hiệp Sĩ Đại Dương Vàng 🏅';
      } else if (correctQ > totalQ * 0.5) {
        // 2.2 Số câu đúng hơn 50%
        reportBox.classList.add('quiz-box-good');
        if (reportIcon)  reportIcon.textContent  = '👏';
        if (reportTag)   reportTag.textContent   = '🌊 KẾT QUẢ RẤT TỐT (> 50%)';
        if (reportTitle) reportTitle.textContent = `Đoán Trúng ${correctQ}/${totalQ} Câu`;
        if (reportMsg) {
          reportMsg.innerHTML = `👏 <strong>Chúc mừng bạn đã đoán trúng ${correctQ}/${totalQ} câu</strong> (chỉ sai ${wrongQ} câu)! Bạn có hiểu biết rất tốt về bảo vệ đại dương, hãy tiếp tục phát huy và khích lệ cố gắng hơn nữa ở đợt sau để đạt trọn vẹn 100% nhé! 💪🌊`;
        }
        if (badgeVal) badgeVal.textContent = 'Người Bảo Vệ Biển Xanh 🌊';
      } else if (correctQ === totalQ * 0.5) {
        // 2.3 Đúng bằng 50%
        reportBox.classList.add('quiz-box-pass');
        if (reportIcon)  reportIcon.textContent  = '👍';
        if (reportTag)   reportTag.textContent   = '👍 ĐẠT 50% THỬ THÁCH';
        if (reportTitle) reportTitle.textContent = `Đoán Trúng ${correctQ}/${totalQ} Câu`;
        if (reportMsg) {
          reportMsg.innerHTML = `👍 <strong>Chúc mừng bạn đã đoán trúng ${correctQ}/${totalQ} câu</strong> (sai ${wrongQ} câu)! Kết quả đạt mức trung bình, hãy trau dồi thêm kiến thức để bứt phá ở những đợt chơi sau nhé! 🌊`;
        }
        if (badgeVal) badgeVal.textContent = 'Hộ Vệ Biển Cả 🏄';
      } else {
        // 2.4 Dưới 50% đúng (trả lời sai nhiều)
        reportBox.classList.add('quiz-box-bad');
        if (reportIcon)  reportIcon.textContent  = '😅';
        if (reportTag)   reportTag.textContent   = '😅 CẦN CỐ GẮNG HƠN (< 50%)';
        if (reportTitle) reportTitle.textContent = 'Bạn Cần Cải Thiện Thêm Kiến Thức';
        if (reportMsg) {
          reportMsg.innerHTML = `😅 <strong>Bạn trả lời khá tệ đấy!</strong> Bạn đã làm hết cả ${totalQ} câu nhưng chỉ đoán trúng <strong>${correctQ}/${totalQ} câu</strong> và làm sai tận <strong>${wrongQ} câu</strong> rồi! Đại dương đang rất buồn đó nha, hãy trang bị thêm kiến thức bảo vệ môi trường và cố gắng nhiều hơn ở lần sau nhé! 🐠🐢🌊`;
        }
        if (badgeVal) badgeVal.textContent = 'Tập Sự Lướt Sóng 🏄';
      }
    }

    if (badgeRow) badgeRow.classList.remove('hidden');
  }

  // Cập nhật thông số ván chơi
  document.getElementById('final-score').textContent = final.toLocaleString();
  document.getElementById('final-best').textContent  = myBest.toLocaleString();
  document.getElementById('final-dist').textContent  = Math.floor(G.distance) + ' m';
  document.getElementById('final-items').textContent = G.itemsCollected;

  const rankEl = document.getElementById('final-rank');
  if (rankEl) {
    const medals = ['🥇', '🥈', '🥉'];
    rankEl.textContent = medals[rank - 1] || '#' + rank;
    rankEl.style.fontSize = rank <= 3 ? '1.3rem' : '1rem';
  }

  const badgeEl = document.getElementById('new-record-badge');
  if (badgeEl) {
    const isPersonalBest = allScores.filter(e => e.name === playerName).length <= 1
      || final >= myBest;
    badgeEl.classList.toggle('hidden', !isPersonalBest);
    badgeEl.textContent = rank === 1 ? '🎉 #1 BẢNG XẾP HẠNG!' : '🎉 KỶ LỤC CÁ NHÂN!';
  }

  // Mini leaderboard
  Leaderboard.render('go-leaderboard-list', final);

  OverlayManager.show('gameover-screen');
}

// ─── RENDER ───────────────────────────────────────────────────────────────────
function render() {
  const ctx = G.ctx;
  const { width: w, height: h } = G.canvas;
  ctx.clearRect(0, 0, w, h);

  G.renderer.drawBackground(G.scrollY);
  G.renderer.drawScrollingWaves(G.scrollY);
  G.renderer.drawSpeedLines(G.isBoosting);

  // Vệt rẽ sóng nước sau người chơi
  if (G.renderer.drawWake && G.wakes) {
    G.renderer.drawWake(G.wakes);
  }

  G.collectibles.forEach(c => c.draw(ctx));
  G.obstacles.forEach(o => o.draw(ctx, w));
  G.player.draw(ctx);
  G.particles.forEach(p => p.draw(ctx));
  G.floatingTexts.forEach(f => f.draw(ctx));

  G.renderer.drawWaterBottom();

  // Cảnh báo chướng ngại vật nguy hiểm sắp lao xuống từ trên mép màn hình
  if (G.state === 'playing') {
    G.obstacles.forEach(o => {
      if (o.active && o.y < 100 && o.y > -100) {
        ctx.save();
        const pulse = 0.6 + Math.sin(Date.now() / 90) * 0.4;
        ctx.globalAlpha = pulse;
        ctx.font = 'bold 18px Nunito, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ef5350';
        ctx.shadowColor = '#ef5350';
        ctx.shadowBlur = 10;
        ctx.fillText('⚠️', o.x + o.w / 2, 78);
        ctx.restore();
      }
    });
  }

  // Mouse cursor guide (mờ nhạt)
  if (G.mouseX > 0 && G.state === 'playing') {
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.strokeStyle = '#90caf9';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 8]);
    ctx.beginPath();
    ctx.moveTo(G.mouseX, 0);
    ctx.lineTo(G.mouseX, G.player.y);
    ctx.stroke();
    ctx.restore();
  }
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
function spawnParticles(x, y, color, count = 12, type = 'burst') {
  for (let i = 0; i < count; i++) G.particles.push(new Particle(x, y, color, type));
}
function addFT(x, y, text, color) {
  G.floatingTexts.push(new FloatingText(x, y, text, color));
}

let lastBoostFtTime = 0;
function triggerBoostFeedback() {
  if (G.state === 'playing' && G.player) {
    const now = performance.now();
    if (now - lastBoostFtTime > 1200) {
      lastBoostFtTime = now;
      addFT(G.player.x + G.player.w / 2, G.player.y - 12, '⚡ TĂNG TỐC!', '#ffd166');
      spawnParticles(G.player.x + G.player.w / 2, G.player.y + G.player.h - 6, '#00f5d4', 8, 'boost');
    }
  }
}

function onMouseDown(e) {
  if (e.button === 0) { // Chuột trái
    G.isMouseDown = true;
    triggerBoostFeedback();
  }
}

function onMouseUp(e) {
  if (e.button === 0) {
    G.isMouseDown = false;
  }
}

function onMouseMove(e) {
  if (G.state !== 'playing') return;
  const rect = G.canvas.getBoundingClientRect();
  G.mouseX = e.clientX - rect.left;
}

function quickSwitchCharacter() {
  if (!G.player) return;
  const nextChar = G.player.switchCharacter();
  const icons = { surfer: '🏄', shark: '🦈', turtle: '🐢' };
  const charBtn = document.getElementById('hud-char-btn');
  if (charBtn) charBtn.textContent = icons[nextChar] || '🏄';
  const charColors = { surfer: '#42a5f5', shark: '#ef5350', turtle: '#66bb6a' };
  const charNames  = { surfer: 'VĐV Lướt Sóng', shark: 'Cá Mập Thân Thiện', turtle: 'Rùa Biển Dễ Thương' };
  const px = G.player.x + G.player.w / 2;
  const py = G.player.y;
  spawnParticles(px, py + G.player.h / 2, charColors[nextChar] || '#ffd54f', 16, 'burst');
  addFT(px, py - 20, '✨ ' + charNames[nextChar], charColors[nextChar] || '#ffd54f');
}

function onKeyDown(e) {
  G.keys[e.code] = true;

  // Giữ phím Shift để tăng tốc
  if (e.key === 'Shift' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
    if (!G.isShiftDown) triggerBoostFeedback();
    G.isShiftDown = true;
  }

  // Đổi nhân vật bằng phím Space
  if (e.code === 'Space') {
    e.preventDefault();
    quickSwitchCharacter();
  }
}
function onKeyUp(e) {
  G.keys[e.code] = false;
  if (e.key === 'Shift' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
    G.isShiftDown = false;
  }
}

function onTouchStart(e) {
  const rect = G.canvas.getBoundingClientRect();
  G.mouseX = e.touches[0].clientX - rect.left;
  G.touchCurrentX = G.mouseX;
}
function onTouchMove(e) {
  if (G.state !== 'playing') return;
  const rect = G.canvas.getBoundingClientRect();
  G.mouseX = e.touches[0].clientX - rect.left;
}
function onTouchEnd(e) {
  G.touchCurrentX = null;
}

// ─── BOOTSTRAP ────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', initGame);
