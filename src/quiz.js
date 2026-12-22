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
