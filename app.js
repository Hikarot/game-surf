/* ═══════════════════════════════════════════════════
   assets.js – Canvas-drawn sprites for all game entities
   ═══════════════════════════════════════════════════ */

const Assets = (() => {
  // Pre-render sprites to offscreen canvases for performance
  const cache = {};

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }

  // ── SURFER / SHARK ──
  function drawSurfer(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);

    // Board
    ctx.save();
    ctx.rotate(Math.sin(frame * 0.08) * 0.08);
    const brd = ctx.createLinearGradient(-w/2, 0, w/2, 0);
    brd.addColorStop(0, '#ef5350');
    brd.addColorStop(0.5, '#ff8a65');
    brd.addColorStop(1, '#ef5350');
    ctx.fillStyle = brd;
    ctx.beginPath();
    ctx.ellipse(0, h * 0.3, w * 0.5, h * 0.12, 0, 0, Math.PI * 2);
    ctx.fill();
    // Board shine
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.beginPath();
    ctx.ellipse(-w*0.1, h*0.27, w*0.15, h*0.04, -0.3, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();

    // Body (wetsuit – dark blue)
    ctx.save();
    ctx.rotate(Math.sin(frame * 0.08) * 0.05);
    ctx.fillStyle = '#1a237e';
    ctx.beginPath();
    ctx.roundRect(-w*0.18, -h*0.1, w*0.36, h*0.35, 6);
    ctx.fill();

    // Wetsuit stripe
    ctx.fillStyle = '#42a5f5';
    ctx.beginPath();
    ctx.roundRect(-w*0.05, -h*0.08, w*0.1, h*0.3, 3);
    ctx.fill();
    ctx.restore();

    // Head
    ctx.fillStyle = '#ffcc80';
    ctx.beginPath();
    ctx.arc(0, -h * 0.22, w * 0.18, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = '#5d4037';
    ctx.beginPath();
    ctx.arc(0, -h*0.3, w*0.18, Math.PI, 0);
    ctx.fill();

    // Eyes
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(-w*0.07, -h*0.23, w*0.05, 0, Math.PI*2);
    ctx.arc( w*0.07, -h*0.23, w*0.05, 0, Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#212121';
    ctx.beginPath();
    ctx.arc(-w*0.06, -h*0.23, w*0.03, 0, Math.PI*2);
    ctx.arc( w*0.06, -h*0.23, w*0.03, 0, Math.PI*2);
    ctx.fill();

    // Smile
    ctx.strokeStyle = '#8d6e63';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, -h*0.19, w*0.07, 0.2, Math.PI - 0.2);
    ctx.stroke();

    // Arms
    ctx.strokeStyle = '#ffcc80';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    const armAng = Math.sin(frame * 0.1) * 0.3;
    // Left arm
    ctx.beginPath();
    ctx.moveTo(-w*0.18, -h*0.05);
    ctx.lineTo(-w*0.38 + Math.cos(armAng)*w*0.1, h*0.05 + Math.sin(armAng)*w*0.1);
    ctx.stroke();
    // Right arm (opposite phase)
    ctx.beginPath();
    ctx.moveTo( w*0.18, -h*0.05);
    ctx.lineTo( w*0.38 + Math.cos(-armAng)*w*0.1, h*0.05 + Math.sin(-armAng)*w*0.1);
    ctx.stroke();

    // Wave spray behind board
    ctx.fillStyle = 'rgba(144,202,249,0.5)';
    for (let i = 0; i < 5; i++) {
      const sx = -w*0.5 + i*w*0.2 + Math.sin(frame*0.2 + i)*5;
      const sy = h*0.3 + Math.cos(frame*0.15 + i)*4;
      ctx.beginPath();
      ctx.arc(sx, sy, 2 + Math.random()*2, 0, Math.PI*2);
      ctx.fill();
    }

    ctx.restore();
  }

  // ── SHARK ──
  function drawShark(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w/2, y + h/2);

    const bob = Math.sin(frame * 0.06) * 4;

    // Tail fin
    ctx.fillStyle = '#546e7a';
    ctx.beginPath();
    ctx.moveTo(-w*0.5, bob);
    ctx.lineTo(-w*0.7, -h*0.2 + bob);
    ctx.lineTo(-w*0.6, bob);
    ctx.lineTo(-w*0.7,  h*0.2 + bob);
    ctx.closePath();
    ctx.fill();

    // Body
    const grad = ctx.createLinearGradient(0, -h/3, 0, h/3);
    grad.addColorStop(0, '#546e7a');
    grad.addColorStop(0.5, '#78909c');
    grad.addColorStop(1, '#90a4ae');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, bob, w*0.5, h*0.28, 0, 0, Math.PI*2);
    ctx.fill();

    // Belly
    ctx.fillStyle = '#eceff1';
    ctx.beginPath();
    ctx.ellipse(w*0.1, bob + h*0.05, w*0.3, h*0.14, 0, 0, Math.PI*2);
    ctx.fill();

    // Dorsal fin
    ctx.fillStyle = '#455a64';
    ctx.beginPath();
    ctx.moveTo(w*0.05, -h*0.28 + bob);
    ctx.lineTo(w*0.2, bob - h*0.28);
    ctx.lineTo(w*0.25, -h*0.05 + bob);
    ctx.lineTo(-w*0.05, -h*0.05 + bob);
    ctx.closePath();
    ctx.fill();

    // Snout
    ctx.fillStyle = '#546e7a';
    ctx.beginPath();
    ctx.ellipse(w*0.52, bob, w*0.12, h*0.14, 0, 0, Math.PI*2);
    ctx.fill();

    // Eye
    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.arc(w*0.35, -h*0.06 + bob, w*0.05, 0, Math.PI*2);
    ctx.fill();
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(w*0.36, -h*0.07 + bob, w*0.02, 0, Math.PI*2);
    ctx.fill();

    // Mouth / teeth
    ctx.fillStyle = '#37474f';
    ctx.beginPath();
    ctx.arc(w*0.5, h*0.06 + bob, w*0.1, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = 'white';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(w*0.41 + i*w*0.05, h*0.06 + bob);
      ctx.lineTo(w*0.43 + i*w*0.05, h*0.1 + bob);
      ctx.lineTo(w*0.45 + i*w*0.05, h*0.06 + bob);
      ctx.closePath();
      ctx.fill();
    }

    // Pectoral fins
    ctx.fillStyle = '#546e7a';
    ctx.beginPath();
    ctx.moveTo(w*0.1, h*0.1 + bob);
    ctx.lineTo(-w*0.15, h*0.32 + bob);
    ctx.lineTo(w*0.2, h*0.18 + bob);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // ── ROCK obstacle ──
  function drawRock(ctx, x, y, w, h) {
    ctx.save();
    ctx.translate(x, y);
    const grad = ctx.createRadialGradient(w*0.4, h*0.3, 0, w*0.5, h*0.5, w*0.6);
    grad.addColorStop(0, '#9e9e9e');
    grad.addColorStop(1, '#424242');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(w*0.5, 0);
    ctx.lineTo(w, h*0.4);
    ctx.lineTo(w*0.9, h);
    ctx.lineTo(w*0.1, h);
    ctx.lineTo(0, h*0.5);
    ctx.lineTo(w*0.2, h*0.1);
    ctx.closePath();
    ctx.fill();
    // Highlight
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.beginPath();
    ctx.ellipse(w*0.35, h*0.3, w*0.15, h*0.1, -0.5, 0, Math.PI*2);
    ctx.fill();
    // Moss
    ctx.fillStyle = 'rgba(76,175,80,0.4)';
    ctx.beginPath();
    ctx.ellipse(w*0.5, h*0.9, w*0.35, h*0.08, 0, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  // ── JELLYFISH obstacle ──
  function drawJellyfish(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w/2, y + h/2);

    const pulse = Math.sin(frame * 0.1) * 0.12 + 0.88;
    ctx.scale(1, pulse);

    // Bell
    const grad = ctx.createRadialGradient(0, -h*0.2, 0, 0, 0, h*0.4);
    grad.addColorStop(0, 'rgba(206,147,216,0.9)');
    grad.addColorStop(1, 'rgba(156,39,176,0.6)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -h*0.1, w*0.42, Math.PI, 0);
    ctx.fill();

    // Rim
    ctx.fillStyle = 'rgba(206,147,216,0.5)';
    ctx.beginPath();
    ctx.arc(0, -h*0.1, w*0.42, 0, Math.PI);
    ctx.arc(0, -h*0.05, w*0.38, Math.PI, 0, true);
    ctx.closePath();
    ctx.fill();

    // Tentacles
    ctx.strokeStyle = 'rgba(186,104,200,0.7)';
    ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
      const tx = i * w * 0.14;
      ctx.beginPath();
      ctx.moveTo(tx, h*0.05);
      for (let j = 0; j < 4; j++) {
        ctx.quadraticCurveTo(
          tx + (j%2===0?w*0.08:-w*0.08), h*0.1 + j*h*0.12,
          tx, h*0.1 + (j+1)*h*0.12
        );
      }
      ctx.stroke();
    }

    // Eyes (cute)
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath();
    ctx.arc(-w*0.12, -h*0.18, w*0.06, 0, Math.PI*2);
    ctx.arc( w*0.12, -h*0.18, w*0.06, 0, Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#4a148c';
    ctx.beginPath();
    ctx.arc(-w*0.11, -h*0.18, w*0.03, 0, Math.PI*2);
    ctx.arc( w*0.11, -h*0.18, w*0.03, 0, Math.PI*2);
    ctx.fill();

    ctx.restore();
  }

  // ── OCTOPUS obstacle ──
  function drawOctopus(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w/2, y + h/2);

    // Body
    const grad = ctx.createRadialGradient(0,-h*0.15,0,0,0,w*0.4);
    grad.addColorStop(0,'#ef9a9a');
    grad.addColorStop(1,'#c62828');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, -h*0.1, w*0.38, h*0.32, 0, 0, Math.PI*2);
    ctx.fill();

    // Tentacles
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI + Math.PI * 0.05;
      const wave = Math.sin(frame * 0.08 + i) * 0.2;
      ctx.strokeStyle = '#e53935';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang)*w*0.3, Math.sin(ang)*h*0.2 + h*0.05);
      ctx.quadraticCurveTo(
        Math.cos(ang+wave)*w*0.5, Math.sin(ang+wave)*h*0.4 + h*0.15,
        Math.cos(ang+wave*1.5)*w*0.38, Math.sin(ang+wave*1.5)*h*0.55 + h*0.2
      );
      ctx.stroke();
      // Sucker
      ctx.fillStyle = 'rgba(255,205,210,0.6)';
      ctx.beginPath();
      ctx.arc(Math.cos(ang+wave*1.5)*w*0.38, Math.sin(ang+wave*1.5)*h*0.55 + h*0.2, 3, 0, Math.PI*2);
      ctx.fill();
    }

    // Eyes
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(-w*0.14, -h*0.18, w*0.09, 0, Math.PI*2);
    ctx.arc( w*0.14, -h*0.18, w*0.09, 0, Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#b71c1c';
    ctx.beginPath();
    ctx.arc(-w*0.13, -h*0.18, w*0.055, 0, Math.PI*2);
    ctx.arc( w*0.13, -h*0.18, w*0.055, 0, Math.PI*2);
    ctx.fill();
    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.arc(-w*0.12, -h*0.19, w*0.025, 0, Math.PI*2);
    ctx.arc( w*0.12, -h*0.19, w*0.025, 0, Math.PI*2);
    ctx.fill();

    ctx.restore();
  }

  // ── ANCHOR obstacle ──
  function drawAnchor(ctx, x, y, w, h) {
    ctx.save();
    ctx.translate(x + w/2, y + h/2);
    ctx.strokeStyle = '#78909c';
    ctx.fillStyle = '#546e7a';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';

    // Ring
    ctx.beginPath();
    ctx.arc(0, -h*0.38, w*0.15, 0, Math.PI*2);
    ctx.stroke();

    // Shaft
    ctx.beginPath();
    ctx.moveTo(0, -h*0.22);
    ctx.lineTo(0, h*0.25);
    ctx.stroke();

    // Cross bar
    ctx.beginPath();
    ctx.moveTo(-w*0.3, -h*0.1);
    ctx.lineTo( w*0.3, -h*0.1);
    ctx.stroke();

    // Arms
    ctx.beginPath();
    ctx.moveTo(0, h*0.25);
    ctx.lineTo(-w*0.35, h*0.4);
    ctx.moveTo(0, h*0.25);
    ctx.lineTo( w*0.35, h*0.4);
    ctx.stroke();

    // Hooks
    ctx.beginPath();
    ctx.arc(-w*0.35, h*0.32, w*0.08, Math.PI*0.5, Math.PI*1.5, true);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc( w*0.35, h*0.32, w*0.08, Math.PI*1.5, Math.PI*0.5, false);
    ctx.stroke();

    ctx.restore();
  }

  // ── SEASHELL collectible ──
  function drawSeashell(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w/2, y + h/2);
    const glow = Math.sin(frame * 0.1) * 0.5 + 0.5;
    ctx.shadowColor = `rgba(249,168,37,${glow})`;
    ctx.shadowBlur = 15 * glow;

    const grad = ctx.createLinearGradient(-w/2,-h/2,w/2,h/2);
    grad.addColorStop(0,'#ffe082');
    grad.addColorStop(0.5,'#f9a825');
    grad.addColorStop(1,'#ff8f00');
    ctx.fillStyle = grad;

    // Shell shape
    ctx.beginPath();
    ctx.moveTo(0, -h*0.4);
    ctx.bezierCurveTo(w*0.4,-h*0.3, w*0.45,h*0.1, 0, h*0.45);
    ctx.bezierCurveTo(-w*0.45,h*0.1, -w*0.4,-h*0.3, 0,-h*0.4);
    ctx.fill();

    // Ridges
    ctx.strokeStyle = 'rgba(255,143,0,0.5)';
    ctx.lineWidth = 1.5;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(0, -h*0.38);
      ctx.quadraticCurveTo(i*w*0.18, 0, i*w*0.12, h*0.43);
      ctx.stroke();
    }

    // Shine
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.ellipse(-w*0.1, -h*0.15, w*0.12, h*0.08, -0.5, 0, Math.PI*2);
    ctx.fill();

    ctx.restore();
  }

  // ── STARFISH collectible ──
  function drawStarfish(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w/2, y + h/2);
    ctx.rotate(frame * 0.03);
    const glow = Math.sin(frame * 0.1) * 0.5 + 0.5;
    ctx.shadowColor = `rgba(239,83,80,${glow})`;
    ctx.shadowBlur = 12 * glow;

    const grad = ctx.createRadialGradient(0,0,0,0,0,w*0.4);
    grad.addColorStop(0,'#ff8a80');
    grad.addColorStop(1,'#d32f2f');
    ctx.fillStyle = grad;

    // 5-point star
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const angle = (i * Math.PI / 5) - Math.PI/2;
      const r = i % 2 === 0 ? w*0.42 : w*0.18;
      if (i === 0) ctx.moveTo(Math.cos(angle)*r, Math.sin(angle)*r);
      else ctx.lineTo(Math.cos(angle)*r, Math.sin(angle)*r);
    }
    ctx.closePath();
    ctx.fill();

    // Dots texture
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    [[0,-h*0.2],[w*0.18,h*0.05],[-w*0.18,h*0.05]].forEach(([dx,dy])=>{
      ctx.beginPath();
      ctx.arc(dx, dy, 4, 0, Math.PI*2);
      ctx.fill();
    });
    ctx.restore();
  }

  // ── SHIELD power-up ──
  function drawShield(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w/2, y + h/2);
    const glow = Math.sin(frame * 0.12) * 0.5 + 0.5;
    ctx.shadowColor = `rgba(33,150,243,${glow})`;
    ctx.shadowBlur = 20 * glow;

    const grad = ctx.createLinearGradient(0,-h/2,0,h/2);
    grad.addColorStop(0,'#64b5f6');
    grad.addColorStop(1,'#1565c0');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, -h*0.45);
    ctx.lineTo(w*0.42, -h*0.2);
    ctx.lineTo(w*0.42, h*0.1);
    ctx.quadraticCurveTo(w*0.42, h*0.45, 0, h*0.48);
    ctx.quadraticCurveTo(-w*0.42, h*0.45,-w*0.42, h*0.1);
    ctx.lineTo(-w*0.42,-h*0.2);
    ctx.closePath();
    ctx.fill();

    // Cross icon
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -h*0.15); ctx.lineTo(0, h*0.15);
    ctx.moveTo(-w*0.15, 0); ctx.lineTo(w*0.15, 0);
    ctx.stroke();
    ctx.restore();
  }

  // ── MAGNET power-up ──
  function drawMagnet(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w/2, y + h/2);
    const glow = Math.sin(frame * 0.12) * 0.5 + 0.5;
    ctx.shadowColor = `rgba(255,167,38,${glow})`;
    ctx.shadowBlur = 18 * glow;

    ctx.strokeStyle = '#f57c00';
    ctx.lineWidth = w*0.18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, h*0.05, w*0.28, Math.PI, 0, false);
    ctx.stroke();

    // Poles
    ctx.fillStyle = '#f44336';
    ctx.fillRect(-w*0.35, h*0.05, w*0.16, h*0.28);
    ctx.fillStyle = '#2196f3';
    ctx.fillRect( w*0.19, h*0.05, w*0.16, h*0.28);

    // Labels
    ctx.fillStyle = 'white';
    ctx.font = `bold ${w*0.18}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('N', -w*0.27, h*0.32);
    ctx.fillText('S',  w*0.27, h*0.32);

    ctx.restore();
  }

  // ── SLOW power-up ──
  function drawSlow(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w/2, y + h/2);
    const glow = Math.sin(frame * 0.12) * 0.5 + 0.5;
    ctx.shadowColor = `rgba(76,175,80,${glow})`;
    ctx.shadowBlur = 18 * glow;

    // Clock
    ctx.fillStyle = '#388e3c';
    ctx.beginPath();
    ctx.arc(0, 0, w*0.42, 0, Math.PI*2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    // Hour hand
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(Math.cos(-Math.PI/2 + frame*0.02)*w*0.2, Math.sin(-Math.PI/2 + frame*0.02)*h*0.2);
    ctx.stroke();
    // Minute hand
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(Math.cos(-Math.PI/2 + frame*0.08)*w*0.3, Math.sin(-Math.PI/2 + frame*0.08)*h*0.3);
    ctx.stroke();

    // Snail emoji overlay
    ctx.font = `${w*0.32}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('🐌', 0, h*0.1);

    ctx.restore();
  }

  // ── VỎ CHAI NHỰA ──────────────────────────────────────────
  function drawBottle(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    const bob = Math.sin(frame * 0.06) * 3;
    ctx.translate(0, bob);

    // Glow quiz indicator
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.75);
    glow.addColorStop(0, 'rgba(38,166,154,0.35)');
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, w * 0.75, 0, Math.PI * 2);
    ctx.fill();

    // Bottle body
    const bh = h * 0.68, bw = w * 0.38;
    ctx.save();
    ctx.rotate(Math.sin(frame * 0.05) * 0.15);

    // Body gradient (semi-transparent blue plastic)
    const bodyGrad = ctx.createLinearGradient(-bw, -bh*0.5, bw, -bh*0.5);
    bodyGrad.addColorStop(0,   'rgba(129,212,250,0.55)');
    bodyGrad.addColorStop(0.3, 'rgba(225,245,254,0.7)');
    bodyGrad.addColorStop(0.7, 'rgba(129,212,250,0.6)');
    bodyGrad.addColorStop(1,   'rgba(2,136,209,0.5)');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = 'rgba(2,119,189,0.7)';
    ctx.lineWidth = 1.5;

    // Main body shape
    ctx.beginPath();
    ctx.moveTo(-bw * 0.55, -bh * 0.42);
    ctx.bezierCurveTo(-bw * 0.85, -bh * 0.2, -bw * 0.85, bh * 0.3, -bw * 0.55, bh * 0.48);
    ctx.quadraticCurveTo(0, bh * 0.55, bw * 0.55, bh * 0.48);
    ctx.bezierCurveTo(bw * 0.85, bh * 0.3, bw * 0.85, -bh * 0.2, bw * 0.55, -bh * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Label
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.roundRect(-bw * 0.65, -bh * 0.08, bw * 1.3, bh * 0.28, 3);
    ctx.fill();
    ctx.fillStyle = '#1565c0';
    ctx.font = `bold ${w * 0.16}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('NHỰA', 0, bh * 0.08);

    // Neck
    ctx.fillStyle = 'rgba(100,181,246,0.7)';
    ctx.strokeStyle = 'rgba(2,119,189,0.6)';
    ctx.beginPath();
    ctx.roundRect(-bw * 0.25, -bh * 0.62, bw * 0.5, bh * 0.22, 3);
    ctx.fill();
    ctx.stroke();

    // Cap
    ctx.fillStyle = '#f44336';
    ctx.beginPath();
    ctx.roundRect(-bw * 0.22, -bh * 0.72, bw * 0.44, bh * 0.13, 3);
    ctx.fill();

    // Shine
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.ellipse(-bw * 0.32, -bh * 0.15, bw * 0.1, bh * 0.18, -0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Quiz badge
    ctx.font = `${w * 0.28}px Arial`;
    ctx.textAlign = 'center';
    const pulse = 0.85 + Math.sin(frame * 0.12) * 0.12;
    ctx.globalAlpha = pulse;
    ctx.fillText('❓', w * 0.3, -h * 0.28);
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // ── BAO RÁC NHỰA ─────────────────────────────────────────
  function drawTrashBag(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    const bob = Math.sin(frame * 0.055 + 1) * 3;
    ctx.translate(0, bob);

    // Glow
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.7);
    glow.addColorStop(0, 'rgba(255,152,0,0.3)');
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, w * 0.7, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.rotate(Math.sin(frame * 0.045) * 0.1);

    const bw = w * 0.42, bh = h * 0.65;

    // Bag body - dark plastic
    const bagGrad = ctx.createRadialGradient(-bw*0.2, -bh*0.1, 0, 0, 0, bw * 1.2);
    bagGrad.addColorStop(0,   '#616161');
    bagGrad.addColorStop(0.5, '#424242');
    bagGrad.addColorStop(1,   '#212121');
    ctx.fillStyle = bagGrad;
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1.5;

    // Bulging bag shape
    ctx.beginPath();
    ctx.moveTo(-bw * 0.3, -bh * 0.35);
    ctx.bezierCurveTo(-bw * 1.05, -bh * 0.15, -bw * 1.1, bh * 0.45, -bw * 0.4, bh * 0.5);
    ctx.quadraticCurveTo(0, bh * 0.58, bw * 0.4, bh * 0.5);
    ctx.bezierCurveTo(bw * 1.1, bh * 0.45, bw * 1.05, -bh * 0.15, bw * 0.3, -bh * 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Wrinkle lines
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      const ox = (i - 1) * bw * 0.5;
      ctx.beginPath();
      ctx.moveTo(ox, -bh * 0.2);
      ctx.quadraticCurveTo(ox + bw * 0.1, bh * 0.15, ox, bh * 0.42);
      ctx.stroke();
    }

    // Knot / tie at top
    ctx.fillStyle = '#757575';
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-bw * 0.3, -bh * 0.35);
    ctx.bezierCurveTo(-bw * 0.15, -bh * 0.55, bw * 0.15, -bh * 0.55, bw * 0.3, -bh * 0.35);
    ctx.bezierCurveTo(bw * 0.2, -bh * 0.42, -bw * 0.2, -bh * 0.42, -bw * 0.3, -bh * 0.35);
    ctx.fill();
    ctx.stroke();

    // Tie loops (rabbit ears)
    ctx.fillStyle = '#616161';
    ctx.beginPath();
    ctx.ellipse(-bw * 0.28, -bh * 0.58, bw * 0.14, bh * 0.1, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(bw * 0.28, -bh * 0.58, bw * 0.14, bh * 0.1, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Shine on bag
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.ellipse(-bw * 0.45, bh * 0.05, bw * 0.12, bh * 0.2, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Recycle icon hint
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.font = `${w * 0.28}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('♻', 0, bh * 0.12);

    ctx.restore();

    // Quiz badge
    const pulse = 0.85 + Math.sin(frame * 0.11 + 2) * 0.12;
    ctx.globalAlpha = pulse;
    ctx.font = `${w * 0.28}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('❓', w * 0.35, -h * 0.3);
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // ── TURTLE ──
  function drawTurtle(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    const bob = Math.sin(frame * 0.08) * 3;
    ctx.translate(0, bob);

    // Shell (main body)
    const grad = ctx.createRadialGradient(0, -h * 0.05, 0, 0, 0, w * 0.45);
    grad.addColorStop(0, '#66bb6a');
    grad.addColorStop(0.7, '#388e3c');
    grad.addColorStop(1, '#1b5e20');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#1b5e20';
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.ellipse(0, 0, w * 0.42, h * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Shell pattern
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, w * 0.25, h * 0.2, 0, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * w * 0.25, Math.sin(ang) * h * 0.2);
      ctx.lineTo(Math.cos(ang) * w * 0.42, Math.sin(ang) * h * 0.35);
      ctx.stroke();
    }

    // Head
    ctx.fillStyle = '#81c784';
    ctx.strokeStyle = '#2e7d32';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -h * 0.38, w * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cute eyes
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(-w * 0.07, -h * 0.4, w * 0.05, 0, Math.PI * 2);
    ctx.arc( w * 0.07, -h * 0.4, w * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1b5e20';
    ctx.beginPath();
    ctx.arc(-w * 0.06, -h * 0.4, w * 0.03, 0, Math.PI * 2);
    ctx.arc( w * 0.06, -h * 0.4, w * 0.03, 0, Math.PI * 2);
    ctx.fill();

    // Flippers
    const flipAng = Math.sin(frame * 0.12) * 0.25;
    ctx.fillStyle = '#66bb6a';
    ctx.strokeStyle = '#2e7d32';

    // Front Left Flipper
    ctx.save();
    ctx.translate(-w * 0.35, -h * 0.15);
    ctx.rotate(-0.5 + flipAng);
    ctx.beginPath();
    ctx.ellipse(-w * 0.15, 0, w * 0.2, h * 0.09, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // Front Right Flipper
    ctx.save();
    ctx.translate(w * 0.35, -h * 0.15);
    ctx.rotate(0.5 - flipAng);
    ctx.beginPath();
    ctx.ellipse(w * 0.15, 0, w * 0.2, h * 0.09, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // Back Flippers
    ctx.beginPath();
    ctx.ellipse(-w * 0.25, h * 0.3, w * 0.12, h * 0.08, 0.4, 0, Math.PI * 2);
    ctx.ellipse( w * 0.25, h * 0.3, w * 0.12, h * 0.08, -0.4, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Wave bubbles
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.arc(-w * 0.4, h * 0.3, 3, 0, Math.PI * 2);
    ctx.arc( w * 0.4, h * 0.3, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // ── BỆ NHẢY SÓNG SIÊU ĐẲNG (WAVE RAMP / JUMP PAD) ──
  function drawWaveRamp(ctx, x, y, w, h, frame = 0) {
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);

    const pulse = Math.sin(frame * 0.1) * 0.15 + 0.85;
    ctx.shadowColor = '#00f5d4';
    ctx.shadowBlur = 16 * pulse;

    // Mặt dốc sóng nước cong 3D
    const grd = ctx.createLinearGradient(0, -h/2, 0, h/2);
    grd.addColorStop(0.0, '#ffffff');
    grd.addColorStop(0.25, '#00f5d4');
    grd.addColorStop(0.7, '#0096c7');
    grd.addColorStop(1.0, '#023e8a');
    ctx.fillStyle = grd;

    ctx.beginPath();
    ctx.roundRect(-w * 0.46, -h * 0.46, w * 0.92, h * 0.92, 14);
    ctx.fill();

    // Viền bọt sóng phát sáng
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Hai gợn bọt sóng trang trí ở 2 bên mép
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-w * 0.28, 0, w * 0.14, 0, Math.PI * 2);
    ctx.arc( w * 0.28, 0, w * 0.14, 0, Math.PI * 2);
    ctx.stroke();

    // Mũi tên năng lượng bay lên ▲ ▲
    const arrowOffset = Math.sin(frame * 0.16) * 4;
    ctx.fillStyle = '#ffd166';
    ctx.font = '900 ' + Math.round(w * 0.3) + 'px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = '#ffd166';
    ctx.shadowBlur = 10;
    ctx.fillText('▲', 0, -h * 0.12 + arrowOffset);
    ctx.fillText('▲', 0, h * 0.16 + arrowOffset);

    ctx.restore();
  }

  // Public API
  return { drawSurfer, drawShark, drawTurtle, drawRock, drawJellyfish, drawOctopus, drawAnchor,
           drawSeashell, drawStarfish, drawShield, drawMagnet, drawSlow,
           drawBottle, drawTrashBag, drawWaveRamp };
})();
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
/* ═══════════════════════════════════════════════════
   questions.js – 30 câu hỏi bảo vệ môi trường biển
   ═══════════════════════════════════════════════════ */

const QUIZ_QUESTIONS = [
  // ── 10 câu đầu (dễ dùng) ──────────────────────────────
  {
    q: "Vỏ chai nhựa mất bao lâu để phân hủy trong môi trường biển?",
    options: ["10–20 năm", "50–100 năm", "450–1.000 năm", "5–10 năm"],
    correct: 2,
    fact: "Nhựa PET tồn tại cực lâu, tích tụ thành vi nhựa nguy hiểm."
  },
  {
    q: "Mỗi năm, khoảng bao nhiêu tấn rác nhựa bị thải ra đại dương?",
    options: ["1 triệu tấn", "8 triệu tấn", "50 triệu tấn", "200 triệu tấn"],
    correct: 1,
    fact: "8 triệu tấn nhựa mỗi năm — tương đương đổ 1 xe tải rác xuống biển mỗi phút!"
  },
  {
    q: "Loài động vật nào thường nhầm túi nhựa với sứa để ăn?",
    options: ["Cá heo", "Cá mập", "Rùa biển", "Cá ngừ"],
    correct: 2,
    fact: "Rùa biển nhầm túi nhựa trong suốt với sứa — thức ăn ưa thích của chúng."
  },
  {
    q: "\"Đảo rác\" lớn nhất ở Thái Bình Dương có diện tích gần bằng?",
    options: ["Việt Nam", "Đảo Phú Quốc", "Gấp đôi bang Texas (~1,6 triệu km²)", "Toàn bộ châu Âu"],
    correct: 2,
    fact: "Great Pacific Garbage Patch rộng hơn 1,6 triệu km² và vẫn đang lớn dần."
  },
  {
    q: "Hành động nào KHÔNG giúp bảo vệ đại dương?",
    options: ["Dùng túi vải đi chợ", "Xả rác xuống cống ven biển", "Tham gia dọn rác bãi biển", "Dùng bình nước tái sử dụng"],
    correct: 1,
    fact: "Rác qua cống đổ thẳng ra sông, biển — ảnh hưởng rất lớn đến sinh vật biển."
  },
  {
    q: "Vi nhựa (microplastic) là gì?",
    options: ["Nhựa y tế đặc biệt", "Mảnh nhựa nhỏ hơn 5mm", "Nhựa tái chế cao cấp", "Nhựa sinh học thân thiện môi trường"],
    correct: 1,
    fact: "Vi nhựa xâm nhập vào chuỗi thức ăn — từ cá nhỏ đến bàn ăn của chúng ta."
  },
  {
    q: "San hô bị tẩy trắng hàng loạt chủ yếu do nguyên nhân gì?",
    options: ["Thiếu ánh sáng mặt trời", "Biến đổi khí hậu làm nhiệt độ nước biển tăng", "Cá ăn quá nhiều tảo", "Thiếu muối khoáng"],
    correct: 1,
    fact: "Khi nước ấm hơn 1–2°C, san hô xua đuổi tảo cộng sinh và chết dần."
  },
  {
    q: "Dầu tràn ra biển gây tác hại chính nào cho chim biển?",
    options: ["Làm chim bơi nhanh hơn", "Phủ lên lông, phá hủy khả năng cách nhiệt và bay, gây chết", "Cung cấp thêm dưỡng chất", "Không ảnh hưởng nếu lượng nhỏ"],
    correct: 1,
    fact: "Chỉ vài ml dầu bám lông cũng đủ khiến chim biển bị chết rét hoặc chìm xuống nước."
  },
  {
    q: "Rác thải nào chiếm nhiều nhất tại các bãi biển trên toàn thế giới?",
    options: ["Đầu lọc thuốc lá", "Vỏ chai nhựa và nắp chai", "Bao bì giấy", "Thủy tinh vỡ"],
    correct: 1,
    fact: "Vỏ chai nhựa và nắp chai là loại rác phổ biến nhất tại bãi biển toàn cầu."
  },
  {
    q: "Để bảo vệ biển khi đi tắm biển, bạn nên làm gì?",
    options: ["Đốt lửa trại ngay bãi biển", "Mang rác về bờ bỏ đúng nơi quy định", "Bẻ san hô làm kỷ niệm", "Cho cá ăn bánh mì và thức ăn người"],
    correct: 1,
    fact: "Mỗi hành động nhỏ — nhặt một mảnh rác — có thể cứu hàng nghìn sinh vật biển."
  },

  // ── 10 câu tiếp theo (trung bình dùng thêm) ──────────────
  {
    q: "Rừng ngập mặn ven biển có vai trò quan trọng nào với đại dương?",
    options: ["Cản trở tàu thuyền di chuyển", "Là nơi ươm giống cá, bảo vệ bờ biển và hấp thụ carbon", "Gây ô nhiễm nguồn nước", "Không có vai trò sinh thái đáng kể"],
    correct: 1,
    fact: "Rừng ngập mặn hấp thụ carbon gấp 4 lần rừng nhiệt đới thông thường."
  },
  {
    q: "\"Vùng chết\" (dead zone) trong đại dương hình thành do nguyên nhân nào?",
    options: ["Nước quá lạnh khiến cá di cư hết", "Phú dưỡng do phân bón/nước thải làm cạn kiệt oxy", "Hoạt động núi lửa dưới đáy biển", "Ánh sáng mặt trời chiếu quá mạnh"],
    correct: 1,
    fact: "Toàn cầu hiện có hơn 400 vùng chết, nhiều vùng rộng hàng nghìn km²."
  },
  {
    q: "Cá mập đóng vai trò gì trong hệ sinh thái đại dương?",
    options: ["Không có vai trò quan trọng", "Là kẻ săn mồi đầu chuỗi, giúp cân bằng quần thể cá", "Chỉ ăn rác hữu cơ dưới đáy biển", "Phá hủy rạn san hô"],
    correct: 1,
    fact: "Thiếu cá mập, quần thể cá trung gian bùng phát, phá hủy hệ sinh thái san hô."
  },
  {
    q: "Biến đổi khí hậu khiến đại dương bị axit hóa vì lý do gì?",
    options: ["Muối trong nước biển tăng lên", "Đại dương hấp thụ CO₂ dư thừa tạo thành axit carbonic", "Nhiệt độ giảm làm nước co lại", "Tảo biển thải ra quá nhiều chất thải"],
    correct: 1,
    fact: "Độ pH đại dương đã giảm 0,1 đơn vị — gây khó khăn cho sinh vật có vỏ canxi."
  },
  {
    q: "Thực vật phù du (phytoplankton) sản xuất khoảng bao nhiêu % lượng oxy trên Trái Đất?",
    options: ["10%", "30%", "50%", "70%"],
    correct: 2,
    fact: "Một nửa lượng oxy bạn hít thở đến từ đại dương, không phải rừng cây!"
  },
  {
    q: "Nước thải sinh hoạt chưa qua xử lý thải ra biển gây hậu quả gì nghiêm trọng nhất?",
    options: ["Làm nước biển ấm hơn đôi chút", "Gây phú dưỡng, tảo nở hoa độc hại, sinh vật chết ngạt", "Cung cấp thêm dinh dưỡng cho cá", "Làm nước trong và sạch hơn"],
    correct: 1,
    fact: "Tảo nở hoa (algal bloom) có thể giết chết toàn bộ sinh vật trong một vùng rộng lớn."
  },
  {
    q: "Ống hút nhựa một lần mất bao lâu để phân hủy hoàn toàn?",
    options: ["2–5 năm", "20–50 năm", "150–200 năm", "500–1.000 năm"],
    correct: 2,
    fact: "Mỗi ngày người Mỹ dùng và bỏ 500 triệu ống hút nhựa!"
  },
  {
    q: "Khu bảo tồn biển (Marine Protected Area) mang lại lợi ích gì?",
    options: ["Tăng sản lượng đánh bắt cá trong khu vực đó", "Cho phép sinh vật biển phục hồi, tăng đa dạng sinh học", "Không có tác dụng thực tế", "Chỉ bảo vệ loài cá hiếm, không ảnh hưởng chuỗi thức ăn"],
    correct: 1,
    fact: "Khu bảo tồn biển có thể tăng mật độ cá lên gấp 3 lần trong vòng 10 năm."
  },
  {
    q: "Ô nhiễm ánh sáng ven biển ảnh hưởng đến loài sinh vật nào nhiều nhất?",
    options: ["San hô sâu dưới biển", "Rùa biển con tìm đường ra biển theo ánh sáng tự nhiên", "Cá mập trắng lớn", "Cá heo vùng nhiệt đới"],
    correct: 1,
    fact: "Rùa con bị ánh đèn đô thị dẫn lên bờ thay vì ra biển, chết khô hàng loạt."
  },
  {
    q: "Rùa biển trưởng thành sống được bao lâu?",
    options: ["5–10 năm", "20–30 năm", "80–100 năm hoặc hơn", "200 năm"],
    correct: 2,
    fact: "Rùa biển có thể sống đến 100 năm nhưng 1/1.000 trứng mới sống sót đến trưởng thành."
  },

  // ── 10 câu cuối (khó dùng thêm) ──────────────────────────
  {
    q: "Hiệp ước quốc tế nào cấm đánh bắt cá voi thương mại (trừ một số ngoại lệ)?",
    options: ["Nghị định thư Kyoto", "Công ước CITES", "Lệnh cấm của IWC năm 1986", "Hiệp định Paris về khí hậu"],
    correct: 2,
    fact: "Ủy ban Săn bắt Cá voi Quốc tế (IWC) ban lệnh cấm từ 1986, nhưng vẫn còn tranh cãi."
  },
  {
    q: "Mực nước biển dâng chủ yếu do nguyên nhân nào?",
    options: ["Lượng mưa tăng đổ vào biển", "Băng ở Bắc Cực và Nam Cực tan chảy + nước giãn nở do nóng lên", "Núi lửa dưới đáy biển phun trào", "Trồng thêm rừng ngập mặn"],
    correct: 1,
    fact: "Nước biển đã dâng trung bình 20cm trong 100 năm qua, tốc độ ngày càng nhanh hơn."
  },
  {
    q: "Loài san hô bị đe dọa nào KHÔNG thuộc nguyên nhân con người?",
    options: ["Đánh bắt cá bằng thuốc nổ", "Ô nhiễm phân bón nông nghiệp", "Sóng thần tự nhiên", "Lặn biển thương mại không kiểm soát"],
    correct: 2,
    fact: "Hầu hết mối đe dọa với san hô hiện nay đều đến từ hoạt động của con người."
  },
  {
    q: "\"Đường đời\" của một chiếc túi nilon sử dụng 1 lần là bao lâu so với thời gian tồn tại của nó?",
    options: ["Dùng 1 giờ, tồn tại 10 năm", "Dùng 15 phút, tồn tại 500–1.000 năm", "Dùng 1 ngày, tồn tại 10 năm", "Dùng 1 tuần, tồn tại 50 năm"],
    correct: 1,
    fact: "15 phút sử dụng, 500 năm gây hại — lý do chính để từ bỏ túi nilon."
  },
  {
    q: "Tại sao cá voi chết thường có hàng trăm kg nhựa trong dạ dày?",
    options: ["Cá voi thích ăn nhựa vì có mùi tanh", "Nhựa lơ lửng trong nước trông giống mực và cá nhỏ — thức ăn của cá voi", "Nhựa cung cấp dinh dưỡng cho cá voi", "Cá voi lọc nước biển nên hút vào nhựa"],
    correct: 1,
    fact: "Năm 2019, một cá voi chết ở Philippines có tới 40 kg túi nhựa trong bụng."
  },
  {
    q: "Đánh bắt cá bằng lưới đáy (bottom trawling) gây hại gì cho đại dương?",
    options: ["Không ảnh hưởng đến san hô", "Phá hủy toàn bộ sinh vật đáy biển, san hô, và môi trường sống", "Giúp làm sạch đáy biển", "Chỉ bắt cá lớn, không ảnh hưởng cá nhỏ"],
    correct: 1,
    fact: "Lưới đáy phá hủy 70% san hô nước lạnh mà nó quét qua — tồn tại hàng trăm năm."
  },
  {
    q: "Vì sao tiếng ồn từ tàu thuyền và sonar quân sự gây hại cho cá voi?",
    options: ["Làm cá voi bị điếc hoàn toàn ngay lập tức", "Gây mất phương hướng, cá voi không thể giao tiếp và săn mồi bằng siêu âm", "Kích thích cá voi sinh sản nhiều hơn", "Tiếng ồn đẩy cá voi ra xa khu đánh bắt — có lợi"],
    correct: 1,
    fact: "Cá voi lưng gù đang thay đổi bài hát của chúng do tiếng ồn đại dương ngày càng tăng."
  },
  {
    q: "Khái niệm \"Kinh tế tuần hoàn\" (Circular Economy) áp dụng vào nhựa có nghĩa là gì?",
    options: ["Sản xuất nhựa theo vòng tròn liên tục không cần tái chế", "Thiết kế sản phẩm nhựa để tái dùng, tái chế, không thành rác thải", "Xuất khẩu rác nhựa sang nước khác để xử lý", "Đốt nhựa để lấy năng lượng"],
    correct: 1,
    fact: "Hiện chỉ 9% nhựa từng sản xuất được tái chế — 91% thành rác thải hoặc đốt."
  },
  {
    q: "Loài sinh vật nào được gọi là \"kỹ sư của đại dương\" vì khả năng tạo môi trường sống cho hàng ngàn loài khác?",
    options: ["Cá heo", "San hô", "Cá mập trắng lớn", "Bạch tuộc khổng lồ"],
    correct: 1,
    fact: "Rạn san hô che phủ <1% đại dương nhưng hỗ trợ 25% tất cả sinh vật biển."
  },
  {
    q: "Bạn có thể làm gì MỖI NGÀY để giúp bảo vệ đại dương?",
    options: ["Không cần làm gì — cá nhân không có tác động lớn", "Tiết kiệm nước, từ chối đồ nhựa 1 lần, chọn hải sản bền vững, lan toả ý thức", "Chỉ cần chia sẻ bài đăng môi trường trên mạng xã hội", "Chỉ cần không đi biển để không làm ô nhiễm"],
    correct: 1,
    fact: "7,9 tỷ người mỗi người thay đổi một thói quen nhỏ = tác động khổng lồ cho đại dương!"
  }
];
/* ═══════════════════════════════════════════════════
   quiz.js – Hệ thống câu hỏi môi trường biển
   Hiện ra khi nhặt vỏ chai / bao rác
   ═══════════════════════════════════════════════════ */

const Quiz = {
  POOL_SIZE: { easy: 5, normal: 8, hard: 10 },
  QUIZ_TIME: 15,
  QUIZ_POINTS: 300,

  pool: [],          // mảng câu hỏi cho mode hiện tại
  answered: new Set(), // idx đã trả lời → không hỏi lại
  timer: null,
  timeLeft: 0,
  currentQ: null,    // { q, options, correct, fact }
  currentIdx: null,
  onComplete: null,  // callback(points)
  locked: false,     // khoá sau khi chọn đáp án

  correctCount: 0,
  badgeEarned: false,
  badgeShown: false,

  // ── Khởi tạo khi bắt đầu game ──────────────────────────
  init(mode) {
    const size = this.POOL_SIZE[mode] || 5;
    // Xáo trộn ngẫu nhiên ngân hàng 30 câu hỏi để mỗi lần chơi là bộ câu hỏi phong phú
    const shuffled = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
    this.pool = shuffled.slice(0, size);
    this.answered.clear();
    this.correctCount = 0;
    this.badgeEarned  = false;
    this.badgeShown   = false;
    this.locked = false;
    this.updateHUD();
  },

  updateHUD() {
    const hudText = document.getElementById('hud-quiz-text');
    if (hudText) {
      hudText.textContent = `Câu: ${this.answered.size}/${this.pool.length}`;
    }
  },

  // ── Còn câu chưa trả lời không? ──────────────────────────
  hasQuestions() {
    return this.pool.some((_, i) => !this.answered.has(i));
  },

  // ── Lấy câu ngẫu nhiên chưa trả lời ─────────────────────
  _getNext() {
    const avail = this.pool
      .map((_, i) => i)
      .filter(i => !this.answered.has(i));
    if (!avail.length) return null;
    const idx = avail[Math.floor(Math.random() * avail.length)];
    return { idx, q: this.pool[idx] };
  },

  // ── Hiện quiz modal ──────────────────────────────────────
  show(callback) {
    if (this.locked) return;
    this.onComplete = callback;

    const next = this._getNext();
    if (!next) {
      // Hết câu → thưởng nhỏ và tiếp tục
      callback(0);
      return;
    }

    this.currentIdx = next.idx;
    this.currentQ   = next.q;
    this.locked     = false;

    // Cập nhật DOM
    document.getElementById('quiz-counter').textContent =
      `Câu ${this.answered.size + 1} / ${this.pool.length}`;
    document.getElementById('quiz-question').textContent = this.currentQ.q;

    const opts = document.querySelectorAll('.quiz-option');
    opts.forEach((btn, i) => {
      btn.textContent = this.currentQ.options[i];
      btn.className   = 'quiz-option';
      btn.disabled    = false;
      btn.onclick     = () => this._answer(i);
    });

    const fb = document.getElementById('quiz-feedback');
    fb.className = 'quiz-feedback hidden';
    fb.textContent = '';

    document.getElementById('quiz-fact').classList.add('hidden');

    const contBtn = document.getElementById('quiz-continue-btn');
    if (contBtn) contBtn.classList.add('hidden');

    // Hiện modal
    document.getElementById('quiz-modal').classList.add('active');

    // Bắt đầu đếm ngược
    this._startTimer();
  },

  // ── Đếm ngược ────────────────────────────────────────────
  _startTimer() {
    clearInterval(this.timer);
    this.timeLeft = this.QUIZ_TIME;
    this._updateTimer();

    this.timer = setInterval(() => {
      this.timeLeft--;
      this._updateTimer();
      if (this.timeLeft <= 0) this._timeout();
    }, 1000);
  },

  _updateTimer() {
    const valEl = document.getElementById('quiz-timer-val');
    const barEl = document.getElementById('quiz-timer-bar');
    if (valEl) valEl.textContent = this.timeLeft;

    if (barEl) {
      const pct = (this.timeLeft / this.QUIZ_TIME) * 100;
      barEl.style.width = pct + '%';
      if (this.timeLeft > 7)      barEl.style.background = '#26a69a';
      else if (this.timeLeft > 4) barEl.style.background = '#ff9800';
      else                        barEl.style.background = '#f44336';
    }

    // Rung lắc khi sắp hết giờ (còn <= 4 giây)
    const box = document.getElementById('quiz-timer-box');
    if (box) box.classList.toggle('shake', this.timeLeft <= 4);
  },

  closeTimer: null,
  dismissListener: null,

  // ── Trả lời ──────────────────────────────────────────────
  _answer(optIdx) {
    if (this.locked) return;
    this.locked = true;
    clearInterval(this.timer);

    const correct = optIdx === this.currentQ.correct;
    this.answered.add(this.currentIdx);
    if (correct) this.correctCount++;
    this.updateHUD();

    // Kích hoạt huy hiệu khi trả lời hết số câu trong pool
    if (this.answered.size >= this.pool.length) {
      this.badgeEarned = true;
    }

    // Highlight đáp án
    const opts = document.querySelectorAll('.quiz-option');
    opts.forEach((btn, i) => {
      btn.disabled = true;
      if (i === this.currentQ.correct)        btn.classList.add('correct');
      else if (i === optIdx && !correct)      btn.classList.add('wrong');
    });

    // Feedback
    const fb = document.getElementById('quiz-feedback');
    if (correct) {
      fb.innerHTML = `✅ Chính xác! +${this.QUIZ_POINTS} điểm 🎉`;
      fb.className   = 'quiz-feedback success';
    } else {
      fb.innerHTML = `❌ Sai rồi!`;
      fb.className   = 'quiz-feedback error';
    }

    // Hiện fact
    const factEl = document.getElementById('quiz-fact');
    factEl.textContent = '💡 ' + (this.currentQ.fact || '');
    factEl.classList.remove('hidden');

    // Tự động đóng sau 1.5s (thoải mái xem thông tin) hoặc bấm "Tiếp tục" để chơi ngay
    this._scheduleClose(correct ? this.QUIZ_POINTS : 0, 1500);
  },

  // ── Hết giờ ──────────────────────────────────────────────
  _timeout() {
    if (this.locked) return;
    this.locked = true;
    clearInterval(this.timer);
    this.answered.add(this.currentIdx);
    this.updateHUD();

    if (this.answered.size >= this.pool.length) {
      this.badgeEarned = true;
    }

    const opts = document.querySelectorAll('.quiz-option');
    opts.forEach((btn, i) => {
      btn.disabled = true;
      if (i === this.currentQ.correct) btn.classList.add('correct');
    });

    const fb = document.getElementById('quiz-feedback');
    fb.innerHTML = '⏰ Hết 15s! Tính là trả lời SAI ❌';
    fb.className   = 'quiz-feedback error';

    const factEl = document.getElementById('quiz-fact');
    factEl.textContent = '💡 ' + (this.currentQ.fact || '');
    factEl.classList.remove('hidden');

    this._scheduleClose(0, 1500);
  },

  _scheduleClose(points, delayMs = 1500) {
    this._clearScheduledClose();

    const doClose = () => {
      this._clearScheduledClose();
      this._close(points);
    };

    // Hiển thị nút Tiếp tục lướt sóng
    const contBtn = document.getElementById('quiz-continue-btn');
    if (contBtn) {
      contBtn.classList.remove('hidden');
      contBtn.textContent = 'Tiếp tục lướt sóng ▶';
      contBtn.onclick = (e) => {
        e.stopPropagation();
        doClose();
      };
    }

    this.closeTimer = setTimeout(doClose, delayMs);

    // Sau 80ms, cho phép nhấn phím bất kỳ hoặc click ngoài để tiếp tục ngay
    setTimeout(() => {
      if (!this.locked) return;
      this.dismissListener = () => doClose();
      window.addEventListener('click', this.dismissListener, { once: true, capture: true });
      window.addEventListener('keydown', this.dismissListener, { once: true, capture: true });
    }, 80);
  },

  _clearScheduledClose() {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    if (this.dismissListener) {
      window.removeEventListener('click', this.dismissListener, { capture: true });
      window.removeEventListener('keydown', this.dismissListener, { capture: true });
      this.dismissListener = null;
    }
    const contBtn = document.getElementById('quiz-continue-btn');
    if (contBtn) contBtn.classList.add('hidden');
  },

  // ── Đóng modal ────────────────────────────────────────────
  _close(points) {
    this._clearScheduledClose();
    clearInterval(this.timer);
    document.getElementById('quiz-modal').classList.remove('active');
    this.locked = false;

    if (this.onComplete) {
      const cb = this.onComplete;
      this.onComplete = null;
      cb(points);
    }
  },

  // ── Hiện Huy Hiệu Chúc Mừng ────────────────────────────────
  showBadgeModal(onClose) {
    const modal = document.getElementById('badge-modal');
    if (!modal) {
      if (onClose) onClose();
      return;
    }

    const subEl = document.getElementById('badge-modal-sub');
    if (subEl) {
      subEl.textContent = `Bạn đã hoàn thành xuất sắc ${this.correctCount}/${this.pool.length} câu hỏi bảo vệ đại dương! 🌊`;
    }

    const bonusEl = document.getElementById('badge-modal-bonus');
    if (bonusEl) {
      const bonus = this.correctCount * 500;
      bonusEl.textContent = `+${bonus.toLocaleString()} điểm danh dự!`;
      if (typeof G !== 'undefined' && G.score !== undefined) {
        G.score += bonus;
        if (typeof ScoreHUD !== 'undefined') ScoreHUD.setScore(G.score);
      }
    }

    const hudBadge = document.getElementById('hud-badge');
    if (hudBadge) hudBadge.classList.remove('hidden');

    modal.classList.add('active');

    const btn = document.getElementById('badge-close-btn');
    if (btn) {
      btn.onclick = () => {
        modal.classList.remove('active');
        if (onClose) onClose();
      };
    }
  }
};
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
