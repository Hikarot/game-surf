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
