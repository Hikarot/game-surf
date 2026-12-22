/* ═══════════════════════════════════════════════════
   renderer.js – Đại dương nhìn từ trên, tối ưu hiệu suất
   ═══════════════════════════════════════════════════ */

class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.t = 0;
    this.bubbles = [];
    this.seaweeds = [];
    this.bgFish = [];
    this.foam = [];
    this.initialized = false;
    // Pre-computed caustic offscreen canvas
    this.causticCanvas = null;
    this.causticCtx = null;
    this.causticTimer = 0;
  }

  init(w, h) {
    this.w = w; this.h = h;
    this.initialized = true;

    this.bubbles = Array.from({length: 28}, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 4 + 1.5,
      speed: Math.random() * 22 + 10,
      op: Math.random() * 0.45 + 0.1,
      phase: Math.random() * Math.PI * 2
    }));

    this.seaweeds = Array.from({length: 18}, () => ({
      x: Math.random() * w,
      y: h + Math.random() * 30,
      segs: Math.floor(Math.random() * 3) + 3,
      ht: Math.random() * 50 + 25,
      hue: 120 + Math.floor(Math.random() * 40),
      phase: Math.random() * Math.PI * 2
    }));

    this.bgFish = Array.from({length: 8}, () => ({
      x: Math.random() * w,
      y: Math.random() * h * 0.7 + h * 0.1,
      vx: (Math.random() * 45 + 18) * (Math.random() < 0.5 ? 1 : -1),
      size: Math.random() * 11 + 6,
      hue: Math.floor(Math.random() * 360),
      frame: Math.random() * 100
    }));

    this.foam = Array.from({length: 16}, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      w: Math.random() * 55 + 18,
      speed: Math.random() * 35 + 15,
      op: Math.random() * 0.12 + 0.04
    }));

    // Offscreen canvas cho caustics (vẽ 1 lần / 3 frames)
    this.causticCanvas = document.createElement('canvas');
    this.causticCanvas.width  = Math.ceil(w / 2);
    this.causticCanvas.height = Math.ceil(h / 2);
    this.causticCtx = this.causticCanvas.getContext('2d');
    this._buildCausticCache();
  }

  _buildCausticCache() {
    const cw = this.causticCanvas.width;
    const ch = this.causticCanvas.height;
    const ctx = this.causticCtx;
    ctx.clearRect(0, 0, cw, ch);

    // 8 light blobs
    for (let i = 0; i < 8; i++) {
      const bx = (i * cw / 4 + Math.sin(this.t * 0.38 + i * 1.2) * 50) % (cw + 60) - 30;
      const by = (i * ch / 3 + Math.cos(this.t * 0.28 + i) * 35) % (ch + 60) - 30;
      const rx = 50 + Math.sin(this.t * 0.45 + i) * 18;
      const ry = 16 + Math.sin(this.t * 0.55 + i * 0.7) * 7;

      ctx.save();
      ctx.globalAlpha = 0.09;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(bx, by, rx, ry, this.t * 0.12 + i * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  update(dt, scrollSpeed) {
    this.t += dt;

    this.bubbles.forEach(b => {
      b.y -= (b.speed + scrollSpeed * 0.04) * dt;
      b.x += Math.sin(this.t * 0.65 + b.phase) * 0.5;
      if (b.y < -b.r * 2) { b.y = this.h + b.r; b.x = Math.random() * this.w; }
    });

    this.seaweeds.forEach(s => {
      s.y += scrollSpeed * dt;
      if (s.y > this.h + 80) { s.y = -80; s.x = Math.random() * this.w; }
    });

    this.bgFish.forEach(f => {
      f.x += f.vx * dt;
      f.frame += dt * 60;
      if (f.x > this.w + 20) f.x = -20;
      if (f.x < -20) f.x = this.w + 20;
    });

    this.foam.forEach(f => {
      f.y += (scrollSpeed + f.speed) * dt;
      if (f.y > this.h + 10) { f.y = -10; f.x = Math.random() * this.w; }
    });

    // Rebuild caustic cache every 3rd frame (~20fps)
    this.causticTimer += dt;
    if (this.causticTimer >= 0.05) {
      this.causticTimer = 0;
      if (this.causticCtx) {
        this.causticCtx.clearRect(0, 0, this.causticCanvas.width, this.causticCanvas.height);
        this._buildCausticCache();
      }
    }
  }

  drawBackground(scrollY) {
    const ctx = this.ctx;
    const { w, h } = this;

    // Ocean gradient cao cấp tươi mát & sâu thẳm
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#0077b6');
    bg.addColorStop(0.35,'#0096c7');
    bg.addColorStop(0.70,'#00b4d8');
    bg.addColorStop(1.0, '#48cae4');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Chùm tia sáng mặt trời chiếu xuyên làn nước (Sun Rays)
    this._drawSunRays(ctx, w, h);

    // Draw pre-rendered caustics (scaled up)
    if (this.causticCanvas) {
      ctx.save();
      ctx.globalAlpha = 0.85;
      ctx.drawImage(this.causticCanvas, 0, 0, w, h);
      ctx.restore();
    }

    // Foam streaks
    ctx.save();
    this.foam.forEach(f => {
      ctx.globalAlpha = f.op;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(f.x, f.y, f.w, 3, 0.1, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // Background fish
    this.bgFish.forEach(f => this._drawFish(f));

    // Bubbles
    ctx.save();
    this.bubbles.forEach(b => {
      ctx.globalAlpha = b.op;
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();

    // Seaweeds & Corals
    this.seaweeds.forEach(s => this._drawSeaweed(s));
  }

  // Tia sáng mặt trời xuyên biển huyền ảo
  _drawSunRays(ctx, w, h) {
    ctx.save();
    const rayCount = 5;
    for (let i = 0; i < rayCount; i++) {
      const rayX = (w * (i / (rayCount - 1))) + Math.sin(this.t * 0.4 + i * 1.5) * 45;
      const rayWidth = w * 0.18 + Math.sin(this.t * 0.5 + i) * 25;
      const rayGrd = ctx.createLinearGradient(rayX, 0, rayX - 60, h * 0.85);
      rayGrd.addColorStop(0.0, 'rgba(255, 255, 255, 0.16)');
      rayGrd.addColorStop(0.5, 'rgba(202, 240, 248, 0.08)');
      rayGrd.addColorStop(1.0, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = rayGrd;
      ctx.beginPath();
      ctx.moveTo(rayX - 20, 0);
      ctx.lineTo(rayX + rayWidth + 20, 0);
      ctx.lineTo(rayX + rayWidth * 1.6 - 50, h * 0.85);
      ctx.lineTo(rayX - rayWidth * 0.6 - 50, h * 0.85);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  drawScrollingWaves(scrollY) {
    const ctx = this.ctx;
    const { w, h } = this;

    // 3 wave layers
    const layers = [
      { speed: 0.75, amp: 7,  freq: 0.006, alpha: 0.24, color: '#ffffff' },
      { speed: 0.5,  amp: 10, freq: 0.0045,alpha: 0.15, color: '#caf0f8' },
      { speed: 1.1,  amp: 5,  freq: 0.009, alpha: 0.19, color: '#ffffff' },
    ];

    for (const L of layers) {
      const tOffset = this.t * 1.6 * L.speed;
      ctx.save();
      ctx.globalAlpha = L.alpha;
      ctx.strokeStyle = L.color;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';

      for (let row = 0; row < 3; row++) {
        const baseY = ((scrollY * L.speed * 0.85 + row * h / 3 + 30) % (h + 50)) - 25;
        ctx.beginPath();
        for (let x = -10; x <= w + 10; x += 8) {
          const y = baseY + Math.sin(x * L.freq * Math.PI * 2 + tOffset) * L.amp;
          x <= -10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Surface shimmer
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 6; i++) {
      const sx = ((i * 200 + this.t * 80) % (w + 80)) - 40;
      ctx.beginPath();
      ctx.ellipse(sx, 5, 32, 3, 0.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Vẽ vệt rẽ nước sau ván trượt của người chơi (Surf Wake)
  drawWake(wakes) {
    if (!wakes || wakes.length < 2) return;
    const ctx = this.ctx;
    ctx.save();
    wakes.forEach(wk => {
      if (wk.life <= 0) return;
      ctx.globalAlpha = wk.life * 0.38;
      // Dải bọt sóng bên trái
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 3.5 * wk.life;
      ctx.beginPath();
      ctx.ellipse(wk.x - wk.spread, wk.y, wk.size * 0.8, wk.size * 0.25, -0.2, 0, Math.PI * 2);
      ctx.stroke();

      // Dải bọt sóng bên phải
      ctx.beginPath();
      ctx.ellipse(wk.x + wk.spread, wk.y, wk.size * 0.8, wk.size * 0.25, 0.2, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();
  }

  // Hiệu ứng Speed Lines vụt qua hai bên mép khi tăng tốc (Boost)
  drawSpeedLines(isBoosting) {
    if (!isBoosting) return;
    const ctx = this.ctx;
    const { w, h } = this;
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 2;

    const streakCount = 8;
    for (let i = 0; i < streakCount; i++) {
      // Bên trái
      const lx = 10 + (i * 12);
      const ly = ((this.t * 850 + i * 110) % (h + 100)) - 50;
      const len = 40 + (i % 3) * 25;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx, ly + len);
      ctx.stroke();

      // Bên phải
      const rx = w - 10 - (i * 12);
      const ry = ((this.t * 850 + i * 135) % (h + 100)) - 50;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + len);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawFish(f) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = 0.38;
    ctx.translate(f.x, f.y);
    if (f.vx < 0) ctx.scale(-1, 1);
    const tail = Math.sin(f.frame * 0.17) * 0.26;

    ctx.fillStyle = `hsl(${f.hue}, 68%, 63%)`;
    ctx.beginPath();
    ctx.moveTo(-f.size * 0.42, 0);
    ctx.lineTo(-f.size, -f.size * 0.33 + tail * f.size * 0.28);
    ctx.lineTo(-f.size, f.size * 0.33 + tail * f.size * 0.28);
    ctx.closePath(); ctx.fill();

    ctx.beginPath();
    ctx.ellipse(0, 0, f.size * 0.46, f.size * 0.21, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    ctx.arc(f.size * 0.2, -f.size * 0.05, f.size * 0.065, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawSeaweed(s) {
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = `hsl(${s.hue}, 52%, 30%)`;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    for (let i = 1; i <= s.segs; i++) {
      const wave = Math.sin(this.t * 1.3 + s.phase + i * 0.8) * 9;
      const sy = s.y - (i / s.segs) * s.ht;
      ctx.quadraticCurveTo(
        s.x + wave, sy + s.ht / s.segs / 2,
        s.x + wave * 0.5, sy
      );
    }
    ctx.stroke();
    ctx.restore();
  }

  drawWaterBottom() {
    const ctx = this.ctx;
    const { w, h } = this;
    const grad = ctx.createLinearGradient(0, h - 50, 0, h);
    grad.addColorStop(0, 'transparent');
    grad.addColorStop(1, 'rgba(0,65,100,0.3)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, h - 50, w, 50);
  }

  resize(w, h) { this.init(w, h); }
}
