/* ═══════════════════════════════════════════════════
   entities.js – Player, Obstacle, Collectible, Particle
   Di chuyển tự do theo chuột (giống Edge Surf thật)
   ═══════════════════════════════════════════════════ */

// ─── PLAYER ───────────────────────────────────────────────────────────────────
class Player {
  constructor(canvas) {
    this.canvas = canvas;
    this.w = 80;
    this.h = 96;
    this.x = canvas.width / 2 - this.w / 2;
    this.y = canvas.height - this.h - 50;
    this.targetX = this.x;   // Theo chuột tự do
    this.frame = 0;
    this.tilt = 0;           // nghiêng khi di chuyển
    this.characters = ['surfer', 'shark', 'turtle'];
    this.characterIndex = 0;
    this.isShark = false;
    this.shieldActive = false;
    this.magnetActive = false;
    this.slowActive = false;
    this.invincible = false;
    this.invincibleTimer = 0;
    this.blinkOn = true;
    this.blinkTimer = 0;
    this.speed = 0;          // vận tốc ngang hiện tại
    this.isBoosting = false; // cờ tăng tốc
    this.isJumping = false;  // cờ nhảy trên không
    this.jumpTimer = 0;
    this.jumpDuration = 1.1;
    this.jumpScale = 1.0;
    this.jumpRotation = 0;
  }

  jump(duration = 1.1) {
    this.isJumping = true;
    this.jumpTimer = duration;
    this.jumpDuration = duration;
    this.invincible = true;
    this.invincibleTimer = Math.max(this.invincibleTimer, duration + 0.3);
  }

  switchCharacter() {
    this.characterIndex = (this.characterIndex + 1) % this.characters.length;
    this.isShark = (this.characters[this.characterIndex] === 'shark');
    return this.characters[this.characterIndex];
  }

  setTargetX(mouseX) {
    // Clamp trong canvas
    this.targetX = Math.max(0, Math.min(this.canvas.width - this.w, mouseX - this.w / 2));
  }

  update(dt, cw, ch) {
    this.frame += dt * 60;
    this.y = ch - this.h - 50;

    // Theo chuột mượt mà
    const dx = this.targetX - this.x;
    const lerpSpeed = 12;
    this.x += dx * Math.min(1, dt * lerpSpeed);

    // Tilt khi quẹo
    this.tilt += (dx * 0.004 - this.tilt) * Math.min(1, dt * 8);
    this.tilt = Math.max(-0.35, Math.min(0.35, this.tilt));

    // Nhảy nhào lộn trên không (Air Jump)
    if (this.isJumping) {
      this.jumpTimer -= dt;
      const progress = 1 - Math.max(0, this.jumpTimer / this.jumpDuration);
      const heightFactor = Math.sin(progress * Math.PI);
      this.jumpScale = 1.0 + heightFactor * 0.48; // phóng to 3D tạo chiều cao
      this.jumpRotation = progress * Math.PI * 2; // nhào lộn 360 độ
      if (this.jumpTimer <= 0) {
        this.isJumping = false;
        this.jumpScale = 1.0;
        this.jumpRotation = 0;
      }
    }

    // Invincibility blink
    if (this.invincible) {
      this.invincibleTimer -= dt;
      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0) {
        this.blinkOn = !this.blinkOn;
        this.blinkTimer = 0.07;
      }
      if (this.invincibleTimer <= 0) {
        this.invincible = false;
        this.blinkOn = true;
      }
    }
  }

  getBounds() {
    return {
      x: this.x + this.w * 0.18,
      y: this.y + this.h * 0.12,
      w: this.w * 0.64,
      h: this.h * 0.72
    };
  }

  draw(ctx) {
    if (this.invincible && !this.blinkOn) return;

    // Bóng đổ dưới nước khi đang bay lên không trung
    if (this.isJumping && this.jumpScale > 1.05) {
      ctx.save();
      const shadowDist = (this.jumpScale - 1) * 70;
      ctx.translate(this.x + this.w / 2, this.y + this.h / 2 + shadowDist);
      ctx.globalAlpha = Math.max(0.12, 0.35 - (this.jumpScale - 1) * 0.3);
      ctx.fillStyle = '#002844';
      ctx.beginPath();
      ctx.ellipse(0, 0, this.w * 0.42 * (2 - this.jumpScale * 0.6), this.h * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(this.x + this.w / 2, this.y + this.h / 2 - (this.isJumping ? (this.jumpScale - 1) * 45 : 0));
    ctx.rotate(this.tilt + (this.isJumping ? this.jumpRotation : 0));
    if (this.isJumping) {
      ctx.scale(this.jumpScale, this.jumpScale);
    }

    // Nitro / Boost trail glow
    if (this.isBoosting) {
      ctx.save();
      const r = this.w * 0.52;
      const nitroGrd = ctx.createRadialGradient(0, this.h * 0.32, 0, 0, this.h * 0.32, r);
      nitroGrd.addColorStop(0, 'rgba(0, 245, 212, 0.55)');
      nitroGrd.addColorStop(0.5, 'rgba(255, 209, 102, 0.4)');
      nitroGrd.addColorStop(1, 'rgba(255, 107, 107, 0)');
      ctx.fillStyle = nitroGrd;
      ctx.beginPath();
      ctx.ellipse(0, this.h * 0.35, r, r * 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Shield glow
    if (this.shieldActive) {
      ctx.save();
      const t = Date.now() / 600;
      const r = this.w * 0.65 + Math.sin(t) * 4;
      const grd = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r);
      grd.addColorStop(0, 'rgba(66,165,245,0.25)');
      grd.addColorStop(1, 'rgba(66,165,245,0)');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.ellipse(0, 0, r, r * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(100,200,255,0.7)';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#42a5f5';
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.restore();
    }

    // Magnet aura
    if (this.magnetActive) {
      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.strokeStyle = '#ffa726';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 7]);
      ctx.beginPath();
      ctx.ellipse(0, 0, this.w * 1.6, this.h * 1.3, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    const charType = this.characters[this.characterIndex];
    if (charType === 'shark') {
      Assets.drawShark(ctx, -this.w/2, -this.h/2, this.w, this.h, this.frame);
    } else if (charType === 'turtle') {
      Assets.drawTurtle(ctx, -this.w/2, -this.h/2, this.w, this.h, this.frame);
    } else {
      Assets.drawSurfer(ctx, -this.w/2, -this.h/2, this.w, this.h, this.frame);
    }
    ctx.restore();
  }
}

// ─── OBSTACLE ─────────────────────────────────────────────────────────────────
const OBSTACLE_TYPES = ['rock', 'jellyfish', 'octopus', 'anchor'];

class Obstacle {
  constructor(x, speed, canvasW, canvasH) {
    this.type = OBSTACLE_TYPES[Math.floor(Math.random() * OBSTACLE_TYPES.length)];
    this.w = 68 + Math.random() * 20;
    this.h = this.w;
    this.x = Math.max(10, Math.min(canvasW - this.w - 10, x));
    this.y = -this.h - 20;
    this.speed = speed * (0.85 + Math.random() * 0.3);
    this.frame = Math.random() * 100;
    this.active = true;
    this.visible = false;
    this.warningTimer = 0.6;
    // Có thể lắc lư nhẹ ngang
    this.wobbleAmp = Math.random() * 18;
    this.wobbleFreq = Math.random() * 1.5 + 0.5;
    this.wobblePhase = Math.random() * Math.PI * 2;
    this.startX = this.x;
  }

  update(dt) {
    if (this.warningTimer > 0) {
      this.warningTimer -= dt;
      if (this.warningTimer <= 0) this.visible = true;
      return;
    }
    this.frame += dt * 60;
    this.y += this.speed * dt;
    // lắc lư ngang nhẹ cho jellyfish/octopus
    if (this.type === 'jellyfish' || this.type === 'octopus') {
      this.x = this.startX + Math.sin(this.frame * 0.02 * this.wobbleFreq + this.wobblePhase) * this.wobbleAmp;
    }
  }

  getBounds() {
    const m = 0.18;
    return {
      x: this.x + this.w * m,
      y: this.y + this.h * m,
      w: this.w * (1 - m * 2),
      h: this.h * (1 - m * 2)
    };
  }

  draw(ctx, canvasW) {
    if (this.warningTimer > 0) {
      // Warning arrow blinking
      const blink = Math.floor(Date.now() / 180) % 2 === 0;
      if (!blink) return;
      const cx = this.startX + this.w / 2;
      ctx.save();
      ctx.fillStyle = '#ff5252';
      ctx.shadowColor = '#ff5252';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.moveTo(cx, 28);
      ctx.lineTo(cx - 16, 4);
      ctx.lineTo(cx + 16, 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      return;
    }
    if (!this.visible) return;

    switch (this.type) {
      case 'rock':      Assets.drawRock(ctx, this.x, this.y, this.w, this.h); break;
      case 'jellyfish': Assets.drawJellyfish(ctx, this.x, this.y, this.w, this.h, this.frame); break;
      case 'octopus':   Assets.drawOctopus(ctx, this.x, this.y, this.w, this.h, this.frame); break;
      case 'anchor':    Assets.drawAnchor(ctx, this.x, this.y, this.w, this.h); break;
    }
  }
}

// ─── COLLECTIBLE ──────────────────────────────────────────────────────────────
const COLLECTIBLE_TYPES   = ['shell', 'starfish', 'bottle', 'trashbag', 'shield', 'magnet', 'slow'];
const COLLECTIBLE_WEIGHTS = [  45,       25,          9,        9,          6,       4,       2   ];

class Collectible {
  constructor(x, speed, canvasW, forcedType = null) {
    if (forcedType) {
      this.type = forcedType;
    } else {
      const types   = ['shell', 'starfish', 'shield', 'magnet', 'slow', 'ramp'];
      const weights = [ 40,      28,         7,        6,       5,      14   ];
      const totalW = weights.reduce((a, b) => a + b, 0);
      let rand = Math.random() * totalW;
      let idx = 0;
      for (let i = 0; i < weights.length; i++) {
        rand -= weights[i];
        if (rand <= 0) { idx = i; break; }
      }
      this.type = types[idx];
    }
    this.isPowerup  = ['shield', 'magnet', 'slow'].includes(this.type);
    this.isQuizItem = ['bottle', 'trashbag'].includes(this.type);
    this.w = this.type === 'ramp' ? 64 : (this.isPowerup ? 54 : (this.isQuizItem ? 54 : 46));
    this.h = this.w;
    this.x = Math.max(10, Math.min(canvasW - this.w - 10, x - this.w / 2));
    this.y = -this.h;
    this.speed = speed * 0.88;
    this.frame = Math.random() * 100;
    this.active = true;
    this.points =
      this.type === 'shell'    ? 50  :
      this.type === 'starfish' ? 100 :
      0; // bottle/trashbag points come from quiz
    this.bobPhase = Math.random() * Math.PI * 2;
  }

  update(dt) {
    this.frame += dt * 60;
    this.y += this.speed * dt;
    // Nhẹ nhàng lắc ngang
    this.x += Math.sin(this.frame * 0.025 + this.bobPhase) * 0.4;
  }

  getBounds() {
    const r = this.w * 0.42;
    return { x: this.x + this.w/2 - r, y: this.y + this.h/2 - r, w: r*2, h: r*2 };
  }

  draw(ctx) {
    // Hiệu ứng hào quang phát sáng nhẹ cho rác câu hỏi để người chơi chú ý từ xa
    if (this.isQuizItem) {
      ctx.save();
      const t = Date.now() / 320;
      const glowR = this.w * 0.62 + Math.sin(t) * 3;
      const grd = ctx.createRadialGradient(
        this.x + this.w/2, this.y + this.h/2, glowR * 0.2,
        this.x + this.w/2, this.y + this.h/2, glowR
      );
      grd.addColorStop(0, this.type === 'bottle' ? 'rgba(0, 180, 216, 0.45)' : 'rgba(102, 187, 106, 0.45)');
      grd.addColorStop(1, 'transparent');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(this.x + this.w/2, this.y + this.h/2, glowR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    switch (this.type) {
      case 'shell':    Assets.drawSeashell (ctx, this.x, this.y, this.w, this.h, this.frame); break;
      case 'starfish': Assets.drawStarfish (ctx, this.x, this.y, this.w, this.h, this.frame); break;
      case 'shield':   Assets.drawShield   (ctx, this.x, this.y, this.w, this.h, this.frame); break;
      case 'magnet':   Assets.drawMagnet   (ctx, this.x, this.y, this.w, this.h, this.frame); break;
      case 'slow':     Assets.drawSlow     (ctx, this.x, this.y, this.w, this.h, this.frame); break;
      case 'bottle':   Assets.drawBottle   (ctx, this.x, this.y, this.w, this.h, this.frame); break;
      case 'trashbag': Assets.drawTrashBag (ctx, this.x, this.y, this.w, this.h, this.frame); break;
      case 'ramp':     Assets.drawWaveRamp (ctx, this.x, this.y, this.w, this.h, this.frame); break;
    }
  }
}

// ─── PARTICLE ─────────────────────────────────────────────────────────────────
class Particle {
  constructor(x, y, color, type = 'burst') {
    this.x = x; this.y = y;
    this.type = type;
    if (type === 'boost') {
      this.vx = (Math.random() - 0.5) * 60;
      this.vy = Math.random() * 120 + 80; // Bọt sóng phụt mạnh về phía sau
      this.color = color;
      this.life = 0.5 + Math.random() * 0.3;
      this.decay = 2.8;
      this.r = Math.random() * 6 + 3;
      this.shape = 'circle';
    } else {
      const spd = type === 'collect' ? (Math.random() * 90 + 40) : (Math.random() * 160 + 70);
      const angle = Math.random() * Math.PI * 2;
      this.vx = Math.cos(angle) * spd;
      this.vy = Math.sin(angle) * spd - (type === 'collect' ? 50 : 0);
      this.color = color;
      this.life = 1.0;
      this.decay = type === 'collect' ? 1.6 : 2.2;
      this.r = type === 'collect' ? (Math.random() * 5 + 2) : (Math.random() * 7 + 3);
      this.shape = Math.random() < 0.4 ? 'square' : 'circle';
    }
  }
  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.vy += 140 * dt;
    this.life -= this.decay * dt;
  }
  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.life);
    ctx.fillStyle = this.color;
    const r = this.r * Math.max(0, this.life);
    if (this.shape === 'square') {
      ctx.fillRect(this.x - r, this.y - r, r * 2, r * 2);
    } else {
      ctx.beginPath();
      ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

// ─── FLOATING TEXT ─────────────────────────────────────────────────────────────
class FloatingText {
  constructor(x, y, text, color = '#ffd54f') {
    this.x = x; this.y = y;
    this.text = text; this.color = color;
    this.life = 1.0;
    this.vy = -100;
    this.scale = 1.4;
  }
  update(dt) {
    this.y += this.vy * dt;
    this.vy *= 0.92;
    this.scale += (1 - this.scale) * dt * 6;
    this.life -= 1.0 * dt;
  }
  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.life);
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 12;
    ctx.font = `bold ${Math.round(20 * this.scale)}px Nunito, sans-serif`;
    ctx.textAlign = 'center';
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 3;
    ctx.strokeText(this.text, this.x, this.y);
    ctx.fillText(this.text, this.x, this.y);
    ctx.restore();
  }
}
