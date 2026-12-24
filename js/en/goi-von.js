/* English version of js/goi-von.js. The code is identical; only the text differs. */
/*
 * © 2026 Nguyễn Thành Long (ga.edu.vn). Bảo lưu mọi quyền.
 * Chỉ dùng cho việc cá nhân và chia sẻ đường link.
 * Khi chưa có đồng ý của tác giả, không sao chép mã hay câu chữ để đăng lại, đổi tên nhận là của mình, bán hoặc dùng thương mại.
 * Muốn dùng lại hoặc hợp tác, vui lòng liên hệ: https://ga.edu.vn/lien-he.html
 */

(() => {
  'use strict';

  const shellEl = document.getElementById('gv-shell');
  if (!shellEl) return;

  const SHARE_URL = 'https://ga.edu.vn/en/tools/fundraise-in-60-seconds.html';

  /* =====================================================================
     1. WEB AUDIO API SOUND SYNTHESIZER
     ===================================================================== */
  const SoundFX = (() => {
    let ctx = null;
    let enabled = true;

    function ensureContext() {
      if (!enabled) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, duration, type = 'sine', volume = 0.08, delay = 0) {
      try {
        const c = ensureContext();
        if (!c) return;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, c.currentTime + delay);
        gain.gain.setValueAtTime(0.001, c.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(volume, c.currentTime + delay + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + duration);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(c.currentTime + delay);
        osc.stop(c.currentTime + delay + duration + 0.02);
      } catch (e) {
        // Ignore audio errors silently
      }
    }

    return {
      toggle() {
        enabled = !enabled;
        return enabled;
      },
      isEnabled() {
        return enabled;
      },
      swipe() {
        playTone(320, 0.08, 'triangle', 0.06);
        playTone(460, 0.07, 'sine', 0.05, 0.03);
      },
      click() {
        playTone(520, 0.06, 'sine', 0.06);
      },
      win() {
        playTone(523.25, 0.14, 'triangle', 0.09, 0);
        playTone(659.25, 0.14, 'triangle', 0.09, 0.1);
        playTone(783.99, 0.18, 'triangle', 0.09, 0.2);
        playTone(1046.5, 0.32, 'triangle', 0.1, 0.32);
      },
      lose() {
        playTone(300, 0.18, 'sawtooth', 0.06, 0);
        playTone(240, 0.22, 'sawtooth', 0.06, 0.14);
        playTone(170, 0.35, 'sawtooth', 0.06, 0.3);
      }
    };
  })();

  /* =====================================================================
     2. GAME DATA: 15 SCENARIOS + 2 CHAIN EVENTS + 10 ENDINGS
     ===================================================================== */
  const REGULAR_CARDS = [
    {
      id: 'vip_fengshui',
      avatar: '💎',
      role: 'VIP Client',
      tag: 'KEY CLIENT',
      text: '“I’ll pay double if you add a feng shui report export feature by the end of this week.”',
      left: { label: 'Flatly refuse', effects: { cash: -10, morale: 10 } },
      right: { label: 'Take it on', effects: { cash: 18, product: -12, morale: -15 } }
    },
    {
      id: 'intern_meme',
      avatar: '🧢',
      role: 'Gen Z Intern',
      tag: 'MARKETING',
      text: '“Boss, I accidentally posted a meme roasting you on the company page, and it’s gone viral with 50k likes!”',
      left: { label: 'Delete & apologise', effects: { users: -10, morale: -10 } },
      right: { label: 'Ride the trend', effects: { users: 18, product: -10, morale: 8 } }
    },
    {
      id: 'cto_debt',
      avatar: '👨‍💻',
      role: 'CTO',
      tag: 'TECH',
      text: '“The codebase is a total mess. Give us 2 weeks to freeze new features and refactor before it blows up.”',
      left: { label: 'Keep shipping', effects: { product: -14, morale: -10, users: 10 }, triggers: 'chain_server_crash' },
      right: { label: 'Approve rewrite', effects: { product: 18, cash: -10, users: -10 } }
    },
    {
      id: 'vc_layoff',
      avatar: '🦈',
      role: 'VC Investor',
      tag: 'VC FUND',
      text: '“Cut 20% of your staff, or the fund won’t release the next tranche this month.”',
      left: { label: 'Keep staff', effects: { cash: -16, morale: 16 } },
      right: { label: 'Lay off', effects: { cash: 18, morale: -18, product: -8 } }
    },
    {
      id: 'cofounder_pricewar',
      avatar: '🔥',
      role: 'Co-founder',
      tag: 'BUSINESS',
      text: '“Our rival just slashed prices by 50% to grab users. Do we go all out and match them?”',
      left: { label: 'Hold prices', effects: { users: -15, cash: 10 } },
      right: { label: 'Go all in', effects: { users: 18, cash: -18 } }
    },
    {
      id: 'vc_aiblockchain',
      avatar: '🦈',
      role: 'VC Investor',
      tag: 'PITCHING',
      text: '“AI is all the rage. Just slap ‘AI Blockchain’ onto tomorrow’s pitch deck and worry about the code later!”',
      left: { label: 'Tell the truth', effects: { cash: -8, product: 12, morale: 8 } },
      right: { label: 'Hype it to the max', effects: { cash: 16, product: -12, users: 8 }, triggers: 'chain_ai_audit' }
    },
    {
      id: 'intern_db',
      avatar: '🧢',
      role: 'Gen Z Intern',
      tag: 'CRISIS',
      text: '“I accidentally wiped the live customer database instead of the test one... though we do have a backup from last week.”',
      left: { label: 'Fix it quietly', effects: { product: -12, users: -14, morale: -8 } },
      right: { label: 'Apologise & compensate', effects: { cash: -14, users: 10, morale: 10 } }
    },
    {
      id: 'cofounder_kol',
      avatar: '🔥',
      role: 'Co-founder',
      tag: 'PR & MEDIA',
      text: '“A million-view influencer wants 100 million VND to review our app, though they’ve been caught in a few scandals lately.”',
      left: { label: 'Skip it', effects: { cash: 8, users: -8 } },
      right: { label: 'Sign the deal', effects: { cash: -15, users: 18, morale: -8 } }
    },
    {
      id: 'hr_remote',
      avatar: '📋',
      role: 'Finance / HR',
      tag: 'OPS',
      text: '“Office rent just went up 30%. Should we go 100% remote to save money?”',
      left: { label: 'Keep the office', effects: { cash: -14, product: 10 } },
      right: { label: 'Go fully remote', effects: { cash: 14, morale: 12, product: -10 } }
    },
    {
      id: 'vip_debt',
      avatar: '💎',
      role: 'VIP Client',
      tag: 'BILLING',
      text: '“Cash flow’s tight on our end. Let me push the invoice to next quarter, I promise!”',
      left: { label: 'Cut service now', effects: { users: -14, cash: 8 } },
      right: { label: 'Defer to keep them', effects: { cash: -15, users: 14 } }
    },
    {
      id: 'cto_poach',
      avatar: '👨‍💻',
      role: 'CTO',
      tag: 'TALENT',
      text: '“A big firm just offered me double my salary. Can you offer a pay rise or more equity?”',
      left: { label: 'Best of luck', effects: { product: -18, morale: -12, cash: 10 } },
      right: { label: 'Stretch to pay more', effects: { cash: -16, product: 14, morale: 12 } }
    },
    {
      id: 'cofounder_pr',
      avatar: '🔥',
      role: 'Co-founder',
      tag: 'PRESS',
      text: '“The press wants to interview us under the headline ‘Vietnamese startup set to topple foreign giant’.”',
      left: { label: 'Decline nicely', effects: { product: 8, users: -8 } },
      right: { label: 'Brag to the press', effects: { users: 16, product: -8, morale: 10 } }
    },
    {
      id: 'hr_dalat',
      avatar: '📋',
      role: 'Finance / HR',
      tag: 'CULTURE',
      text: '“The team has done overtime for 3 weeks straight. Everyone wants a 3-day Da Lat retreat to unwind.”',
      left: { label: 'Promise a bonus', effects: { morale: -16, product: 10 } },
      right: { label: 'Fund the whole trip', effects: { cash: -14, morale: 18, product: -8 } }
    },
    {
      id: 'vc_advisor',
      avatar: '🦈',
      role: 'VC Investor',
      tag: 'OVERSIGHT',
      text: '“The fund wants to send an adviser to join your Monday morning meetings to ‘help’ run things.”',
      left: { label: 'Decline nicely', effects: { cash: -10, morale: 12 } },
      right: { label: 'Welcome them warmly', effects: { cash: 14, morale: -14, product: 8 } }
    }
  ];

  const FINAL_CARD = {
    id: 'final_series_a',
    avatar: '🏆',
    role: 'VC Investor',
    tag: 'FINAL CARD • SERIES A',
    text: '“Series A offer is on the table! But the fund wants a valuation 30% lower than you hoped.”',
    left: { label: 'Hold your price', effects: { cash: -12, morale: 12, product: 8 } },
    right: { label: 'Sign & take cash', effects: { cash: 16, morale: -10, users: 10 } }
  };

  const CHAIN_CARDS = {
    chain_server_crash: {
      id: 'chain_server_crash',
      isChain: true,
      avatar: '🚨',
      role: 'EMERGENCY',
      tag: 'TECH DEBT FALLOUT',
      text: '“BLACK FRIDAY SERVER CRASH! The system froze just as shoppers flooded in to buy.”',
      left: { label: 'Take app offline', effects: { users: -18, product: 10, morale: -8 } },
      right: { label: 'Burn cash on servers', effects: { cash: -18, users: 10, product: -8 } }
    },
    chain_ai_audit: {
      id: 'chain_ai_audit',
      isChain: true,
      avatar: '🕵️',
      role: 'VC Investor',
      tag: 'BLUFF FALLOUT',
      text: '“The fund just sent an AI specialist over this afternoon to audit your ‘AI Blockchain’ source code!”',
      left: { label: 'Come clean', effects: { cash: -16, product: 10, morale: 8 } },
      right: { label: 'Hack a fake demo', effects: { product: -16, morale: -14, cash: 10 } }
    }
  };

  const ENDINGS = {
    cash_low: {
      emoji: '💸',
      win: false,
      title: 'The Great Cash Burner',
      desc: 'The company account has exactly 12,000 VND left, not even enough for iced tea for the team.',
      lesson: {
        concept: 'Cash flow management',
        text: 'A business can still run out of cash despite revenue or profit if money comes in slower than it goes out. Track your actual cash on hand so you always know how many months of runway remain.',
        question: 'When a major client asks to defer payment until next quarter, what do you weigh up before saying yes?'
      }
    },
    cash_high: {
      emoji: '🪑',
      win: false,
      title: 'Figurehead CEO',
      desc: 'You raised too much, diluted your shares, and the board voted you out of the CEO chair.',
      lesson: {
        concept: 'Equity dilution',
        text: 'Raising equity funding lowers a founder’s ownership stake, and raising too much can cost you decision-making power. Raise only what each milestone requires so you keep control.',
        question: 'Which decisions are you willing to share when a fund asks to place an adviser in your meetings?'
      }
    },
    product_low: {
      emoji: '🐛',
      win: false,
      title: 'Lord of the Bugs',
      desc: 'The app lags as if sharks chewed through the undersea cable, and users uninstall it after 3 seconds.',
      lesson: {
        concept: 'Technical debt',
        text: 'Rushing deadlines and cutting corners gets things done faster, but flaws quietly pile up as debt. Taking time to clean them up early saves you from a costly outage at peak traffic.',
        question: 'In your current project, which quick fix needs proper work before it causes a breakdown?'
      }
    },
    product_high: {
      emoji: '🎨',
      win: false,
      title: 'Starving Code Artist',
      desc: 'Too busy polishing every line of code to sell, you watched the market quietly pass you by.',
      lesson: {
        concept: 'Minimum Viable Product (MVP)',
        text: 'Many teams obsess over perfecting every detail before letting users touch the product. Shipping a simple, workable version early gives you real feedback before you invest more effort.',
        question: 'Which features could you strip from your current idea so users can try it sooner?'
      }
    },
    morale_low: {
      emoji: '🚪',
      win: false,
      title: 'Tyrant Boss',
      desc: 'The whole team handed in their notice on Monday morning, leaving you alone to run the company page.',
      lesson: {
        concept: 'Staff retention',
        text: 'Prolonged overwork drives even your best people away, and replacing them costs both money and time. Pace the workload sensibly so the team can sustain it.',
        question: 'After a long sprint, how do you help your team recover and stay committed?'
      }
    },
    morale_high: {
      emoji: '🧋',
      win: false,
      title: 'Social Club Chair',
      desc: 'The company turned into an afternoon tea club. Everyone is cheerful, yet nobody does any work.',
      lesson: {
        concept: 'Culture of accountability',
        text: 'A happy workplace is a big plus, but without shared goals people easily coast. A team stays both happy and effective when you agree on clear outcomes and who owns what.',
        question: 'If you move fully remote, what criteria will you use to measure each person’s accountability?'
      }
    },
    users_low: {
      emoji: '👻',
      win: false,
      title: 'Invisible Startup',
      desc: 'Revenue is 0, and the only downloads are your mum and 2 close friends showing support.',
      lesson: {
        concept: 'Demand validation',
        text: 'Praise from friends and family can fool you into thinking demand exists when no one in the market will pay. Speaking directly to strangers and trying to sell early reveals whether demand is real.',
        question: 'Aside from people you know, how many potential customers have you spoken to in the past month?'
      }
    },
    users_high: {
      emoji: '⭐',
      win: false,
      title: 'Victim of Fame',
      desc: 'A sudden surge of users crashed the payment system, and the internet flooded you with 1-star reviews.',
      lesson: {
        concept: 'Scalability',
        text: 'A media-driven user spike can ruin the experience if your capacity cannot keep up. For sustainable growth, prepare your infrastructure and staff before every major push.',
        question: 'If users suddenly surged after a press feature, which part of your operation would buckle first?'
      }
    },
    timeout: {
      emoji: '😴',
      win: false,
      title: 'Too Slow, No Deal',
      desc: '60 seconds are up! The investor nodded off while you were still mulling it over.',
      lesson: {
        concept: 'Decision speed',
        text: 'Business rarely comes with complete data, so waiting for certainty often costs you the opportunity. Decide quickly on reversible calls, and save careful deliberation for hard-to-reverse ones.',
        question: 'Is there a small, easily reversible decision you have been putting off this week?'
      }
    },
    win: {
      emoji: '🦄',
      win: true,
      title: 'Immortal Unicorn',
      desc: 'You closed your Series A round, and your startup is officially taking off!',
      lesson: {
        concept: 'Balancing resources',
        text: 'Balancing cash, product, people and users keeps a company steady and fundable. Once the money lands, the harder part is spending it wisely and meeting investor expectations.',
        question: 'Between signing immediately and holding your valuation on the final card, what did you prioritise?'
      }
    }
  };

  /* =====================================================================
     3. GAME STATE & DOM ELEMENTS
     ===================================================================== */
  const STAT_KEYS = ['cash', 'product', 'morale', 'users'];

  const state = {
    mode: 'timed', // 'timed' | 'relaxed'
    phase: 'start', // 'start' | 'playing' | 'ended'
    runId: 0,
    stats: { cash: 50, product: 50, morale: 50, users: 50 },
    deck: [],
    cardIndex: 0,
    totalCards: 15,
    timeLeft: 60.0,
    timerId: null,
    choiceTimerId: null,
    renderRafId: null,
    announceRafId: null,
    toastTimerId: null,
    barTimers: {},
    isTransitioning: false,
    lastEnding: null
  };

  const $ = (id) => document.getElementById(id);

  const els = {
    shell: shellEl,
    startScreen: $('gv-start-screen'),
    gameScreen: $('gv-game-screen'),
    endScreen: $('gv-end-screen'),
    btnSound: $('gv-btn-sound'),
    btnHome: $('gv-btn-home'),
    btnStart: $('gv-btn-start'),
    btnLeft: $('gv-btn-left'),
    btnRight: $('gv-btn-right'),
    btnLeftText: $('gv-btn-left-text'),
    btnRightText: $('gv-btn-right-text'),
    btnRestart: $('gv-btn-restart'),
    btnShare: $('gv-btn-share'),
    progressText: $('gv-progress-text'),
    timerPill: $('gv-timer-pill'),
    timerText: $('gv-timer-text'),
    storyCard: $('gv-story-card'),
    cardAvatar: $('gv-card-avatar'),
    cardTag: $('gv-card-tag'),
    cardRole: $('gv-card-role'),
    cardDialogue: $('gv-card-dialogue'),
    bannerLeft: $('gv-banner-left'),
    bannerRight: $('gv-banner-right'),
    toast: $('gv-toast'),
    live: $('gv-live'),
    endEmoji: $('gv-end-emoji'),
    endStatus: $('gv-end-status'),
    endTitle: $('gv-end-title'),
    endDesc: $('gv-end-desc'),
    lessonCard: $('gv-lesson-card'),
    lessonConcept: $('gv-lesson-concept'),
    lessonText: $('gv-lesson-text'),
    lessonQuestion: $('gv-lesson-question'),
    endCards: $('gv-end-cards'),
    endTime: $('gv-end-time'),
    endStatsList: $('gv-end-stats-list'),
    modeButtons: Array.from(shellEl.querySelectorAll('.gv-mode-card')),
    bars: {
      cash: $('gv-bar-cash'),
      product: $('gv-bar-product'),
      morale: $('gv-bar-morale'),
      users: $('gv-bar-users')
    },
    dots: {
      cash: $('gv-dot-cash'),
      product: $('gv-dot-product'),
      morale: $('gv-dot-morale'),
      users: $('gv-dot-users')
    }
  };

  /* =====================================================================
     4. HELPER FUNCTIONS
     ===================================================================== */
  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function announce(message) {
    if (!els.live) return;
    if (state.announceRafId) {
      cancelAnimationFrame(state.announceRafId);
      state.announceRafId = null;
    }
    const thisRunId = state.runId;
    els.live.textContent = '';
    state.announceRafId = requestAnimationFrame(() => {
      state.announceRafId = null;
      if (thisRunId !== state.runId || state.phase !== 'playing') return;
      els.live.textContent = message;
    });
  }

  function showScreen(screenEl) {
    [els.startScreen, els.gameScreen, els.endScreen].forEach((s) => {
      s.hidden = s !== screenEl;
    });
    els.btnHome.hidden = screenEl === els.startScreen;
  }

  function showToast(msg) {
    if (state.toastTimerId) {
      clearTimeout(state.toastTimerId);
      state.toastTimerId = null;
    }
    els.toast.textContent = msg;
    els.toast.classList.add('gv-show');
    state.toastTimerId = setTimeout(() => {
      els.toast.classList.remove('gv-show');
      state.toastTimerId = null;
    }, 2200);
  }

  function clearBarFlashes() {
    STAT_KEYS.forEach((key) => {
      if (state.barTimers[key]) {
        clearTimeout(state.barTimers[key]);
        state.barTimers[key] = null;
      }
      els.bars[key].classList.remove('gv-flash-up', 'gv-flash-down');
    });
  }

  function cancelPendingTransition() {
    if (state.choiceTimerId) {
      clearTimeout(state.choiceTimerId);
      state.choiceTimerId = null;
    }
    if (state.renderRafId) {
      cancelAnimationFrame(state.renderRafId);
      state.renderRafId = null;
    }
    if (state.announceRafId) {
      cancelAnimationFrame(state.announceRafId);
      state.announceRafId = null;
    }
  }

  function updateStatBars(deltas = null) {
    STAT_KEYS.forEach((key) => {
      const val = Math.max(0, Math.min(100, state.stats[key]));
      const bar = els.bars[key];
      bar.style.width = `${val}%`;
      bar.classList.toggle('gv-danger-zone', val <= 20 || val >= 80);

      if (deltas && deltas[key]) {
        const cls = deltas[key] > 0 ? 'gv-flash-up' : 'gv-flash-down';
        if (state.barTimers[key]) {
          clearTimeout(state.barTimers[key]);
          state.barTimers[key] = null;
        }
        bar.classList.remove('gv-flash-up', 'gv-flash-down');
        void bar.offsetWidth;
        bar.classList.add(cls);
        state.barTimers[key] = setTimeout(() => {
          bar.classList.remove(cls);
          state.barTimers[key] = null;
        }, 420);
      }
    });
  }

  function showTelegraph(effects) {
    STAT_KEYS.forEach((key) => {
      const dot = els.dots[key];
      dot.classList.remove('gv-dot-small', 'gv-dot-big');
      if (effects && effects[key]) {
        const mag = Math.abs(effects[key]);
        dot.classList.add(mag > 12 ? 'gv-dot-big' : 'gv-dot-small');
      }
    });
  }

  function clearTelegraph() {
    showTelegraph(null);
  }

  function scrollToGame() {
    try {
      els.shell.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start'
      });
    } catch (e) {
      els.shell.scrollIntoView(true);
    }
  }

  function ensureGameTopVisible() {
    let topObstacle = 0;
    const header = document.querySelector('.site-header');
    if (header) {
      const headerStyle = window.getComputedStyle(header);
      if (headerStyle.position === 'sticky' || headerStyle.position === 'fixed') {
        const headerRect = header.getBoundingClientRect();
        if (headerRect.top <= 1 && headerRect.bottom > 0) {
          topObstacle = headerRect.bottom;
        }
      }
    }
    const shellRect = els.shell.getBoundingClientRect();
    if (shellRect.top < topObstacle) {
      scrollToGame();
    }
  }

  /* =====================================================================
     5. DRAG / SWIPE INTERACTION (Mouse + Touch with pan-y)
     ===================================================================== */
  const SWIPE_THRESHOLD = 75;
  const AXIS_LOCK_THRESHOLD = 8;

  const drag = {
    active: false,
    pointerType: null, // 'mouse' | 'touch'
    lockedAxis: null, // null | 'x' | 'y'
    startX: 0,
    startY: 0,
    currentX: 0
  };

  function resetDragState() {
    drag.active = false;
    drag.pointerType = null;
    drag.lockedAxis = null;
    drag.startX = 0;
    drag.startY = 0;
    drag.currentX = 0;
    els.storyCard.classList.remove('gv-dragging');
    els.storyCard.style.transform = '';
    els.bannerLeft.classList.remove('gv-visible');
    els.bannerRight.classList.remove('gv-visible');
    clearTelegraph();
  }

  function applyDragVisual(dx) {
    drag.currentX = dx;
    const rot = prefersReducedMotion() ? 0 : dx * 0.06;
    els.storyCard.style.transform = `translateX(${dx}px) rotate(${rot}deg)`;

    const card = state.deck[state.cardIndex];
    if (!card) return;

    if (dx < -24) {
      els.bannerLeft.classList.add('gv-visible');
      els.bannerRight.classList.remove('gv-visible');
      showTelegraph(card.left.effects);
    } else if (dx > 24) {
      els.bannerRight.classList.add('gv-visible');
      els.bannerLeft.classList.remove('gv-visible');
      showTelegraph(card.right.effects);
    } else {
      els.bannerLeft.classList.remove('gv-visible');
      els.bannerRight.classList.remove('gv-visible');
      clearTelegraph();
    }
  }

  function finishDrag(allowCommit) {
    if (!drag.active) return;
    const wasHorizontal = drag.lockedAxis === 'x';
    const finalX = drag.currentX;

    drag.active = false;
    drag.pointerType = null;
    drag.lockedAxis = null;
    els.storyCard.classList.remove('gv-dragging');

    if (!wasHorizontal) return;

    if (allowCommit && state.phase === 'playing' && !state.isTransitioning) {
      if (finalX <= -SWIPE_THRESHOLD) {
        makeChoice('left');
        return;
      }
      if (finalX >= SWIPE_THRESHOLD) {
        makeChoice('right');
        return;
      }
    }

    // Snap back
    els.storyCard.style.transition = prefersReducedMotion()
      ? 'opacity 0.18s ease'
      : 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease';
    els.storyCard.style.transform = 'translate(0, 0) rotate(0deg)';
    els.bannerLeft.classList.remove('gv-visible');
    els.bannerRight.classList.remove('gv-visible');
    clearTelegraph();
  }

  // Mouse drag events
  els.storyCard.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    if (state.phase !== 'playing' || state.isTransitioning) return;
    drag.active = true;
    drag.pointerType = 'mouse';
    drag.lockedAxis = 'x';
    drag.startX = e.clientX;
    drag.startY = e.clientY;
    drag.currentX = 0;
    els.storyCard.classList.add('gv-dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if (!drag.active || drag.pointerType !== 'mouse') return;
    if (state.phase !== 'playing' || state.isTransitioning) {
      resetDragState();
      return;
    }
    applyDragVisual(e.clientX - drag.startX);
  });

  window.addEventListener('mouseup', () => {
    if (drag.active && drag.pointerType === 'mouse') {
      finishDrag(true);
    }
  });

  window.addEventListener('blur', () => {
    if (drag.active) {
      finishDrag(false);
    }
  });

  // Touch drag events (only lock horizontal drag when clearly wider than vertical scroll)
  els.storyCard.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    if (state.phase !== 'playing' || state.isTransitioning) return;
    drag.active = true;
    drag.pointerType = 'touch';
    drag.lockedAxis = null;
    drag.startX = e.touches[0].clientX;
    drag.startY = e.touches[0].clientY;
    drag.currentX = 0;
  }, { passive: true });

  els.storyCard.addEventListener('touchmove', (e) => {
    if (!drag.active || drag.pointerType !== 'touch') return;
    if (e.touches.length !== 1 || state.phase !== 'playing' || state.isTransitioning) {
      resetDragState();
      return;
    }

    const dx = e.touches[0].clientX - drag.startX;
    const dy = e.touches[0].clientY - drag.startY;

    if (drag.lockedAxis === null) {
      if (Math.abs(dx) < AXIS_LOCK_THRESHOLD && Math.abs(dy) < AXIS_LOCK_THRESHOLD) {
        return;
      }
      if (Math.abs(dx) > Math.abs(dy) * 1.2) {
        drag.lockedAxis = 'x';
        els.storyCard.classList.add('gv-dragging');
      } else {
        drag.lockedAxis = 'y';
        drag.active = false;
        drag.pointerType = null;
        return;
      }
    }

    if (drag.lockedAxis === 'x') {
      if (e.cancelable) e.preventDefault();
      applyDragVisual(dx);
    }
  }, { passive: false });

  els.storyCard.addEventListener('touchend', () => {
    if (drag.active && drag.pointerType === 'touch') {
      finishDrag(true);
    } else {
      drag.lockedAxis = null;
    }
  });

  els.storyCard.addEventListener('touchcancel', () => {
    if (drag.active && drag.pointerType === 'touch') {
      finishDrag(false);
    } else {
      drag.lockedAxis = null;
    }
  });

  /* =====================================================================
     6. CORE GAME LOOP
     ===================================================================== */
  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    const thisRunId = state.runId;
    const startTime = performance.now();
    const initial = state.timeLeft;

    state.timerId = setInterval(() => {
      if (thisRunId !== state.runId || state.phase !== 'playing') {
        stopTimer();
        return;
      }
      const elapsed = (performance.now() - startTime) / 1000;
      state.timeLeft = Math.max(0, initial - elapsed);
      els.timerText.textContent = `${state.timeLeft.toFixed(1)}s`;

      if (state.timeLeft <= 10 && state.timeLeft > 0) {
        els.timerPill.classList.add('gv-urgent');
      }

      if (state.timeLeft <= 0) {
        stopTimer();
        endGame('timeout');
      }
    }, 50);
  }

  function startGame() {
    SoundFX.click();
    state.runId += 1;
    stopTimer();
    cancelPendingTransition();
    resetDragState();
    clearBarFlashes();

    state.phase = 'playing';
    state.stats = { cash: 50, product: 50, morale: 50, users: 50 };
    state.cardIndex = 0;
    state.timeLeft = 60.0;
    state.isTransitioning = false;
    state.lastEnding = null;

    const shuffled = shuffle(REGULAR_CARDS);
    state.deck = [...shuffled, FINAL_CARD];

    updateStatBars();
    clearTelegraph();
    showScreen(els.gameScreen);
    renderCard();
    scrollToGame();

    if (state.mode === 'timed') {
      els.timerPill.classList.remove('gv-relaxed', 'gv-urgent');
      els.timerText.textContent = '60.0s';
      startTimer();
    } else {
      els.timerPill.classList.add('gv-relaxed');
      els.timerPill.classList.remove('gv-urgent');
      els.timerText.textContent = 'Relaxed';
    }
  }

  function goHome() {
    SoundFX.click();
    state.runId += 1;
    state.phase = 'start';
    state.isTransitioning = false;
    stopTimer();
    cancelPendingTransition();
    resetDragState();
    clearBarFlashes();
    els.timerPill.classList.remove('gv-urgent');
    els.storyCard.style.transition = '';
    els.storyCard.style.opacity = '';
    showScreen(els.startScreen);
  }

  function renderCard() {
    const card = state.deck[state.cardIndex];
    if (!card || state.phase !== 'playing') return;

    clearTelegraph();

    els.progressText.textContent = `Card ${state.cardIndex + 1}/${state.totalCards}`;
    els.cardAvatar.textContent = card.avatar;
    els.cardRole.textContent = card.role;

    els.cardTag.textContent = card.tag;
    if (card.isChain) {
      els.cardTag.appendChild(document.createTextNode(' '));
      const badge = document.createElement('span');
      badge.className = 'gv-chain-badge';
      badge.textContent = 'CHAIN';
      els.cardTag.appendChild(badge);
    }

    els.cardDialogue.textContent = card.text;

    els.btnLeftText.textContent = card.left.label;
    els.btnRightText.textContent = card.right.label;
    els.bannerLeft.textContent = `← ${card.left.label}`;
    els.bannerRight.textContent = `${card.right.label} →`;

    els.storyCard.classList.toggle('gv-chain-card', Boolean(card.isChain));
    els.bannerLeft.classList.remove('gv-visible');
    els.bannerRight.classList.remove('gv-visible');

    const reduced = prefersReducedMotion();
    els.storyCard.style.transition = 'none';
    els.storyCard.style.transform = reduced ? 'none' : 'scale(0.94) translateY(10px)';
    els.storyCard.style.opacity = '0';

    const thisRunId = state.runId;
    state.renderRafId = requestAnimationFrame(() => {
      state.renderRafId = null;
      if (thisRunId !== state.runId || state.phase !== 'playing') return;
      if (reduced) {
        els.storyCard.style.transition = 'opacity 0.18s ease';
        els.storyCard.style.transform = 'none';
      } else {
        els.storyCard.style.transition = 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease';
        els.storyCard.style.transform = 'translate(0, 0) rotate(0deg) scale(1)';
      }
      els.storyCard.style.opacity = '1';
    });

    announce(`Card ${state.cardIndex + 1}/${state.totalCards}. ${card.role}: ${card.text}`);
  }

  function checkLoss() {
    if (state.stats.cash <= 0) return 'cash_low';
    if (state.stats.cash >= 100) return 'cash_high';
    if (state.stats.product <= 0) return 'product_low';
    if (state.stats.product >= 100) return 'product_high';
    if (state.stats.morale <= 0) return 'morale_low';
    if (state.stats.morale >= 100) return 'morale_high';
    if (state.stats.users <= 0) return 'users_low';
    if (state.stats.users >= 100) return 'users_high';
    return null;
  }

  function makeChoice(direction) {
    if (state.phase !== 'playing' || state.isTransitioning) return;

    const card = state.deck[state.cardIndex];
    if (!card) return;

    const thisRunId = state.runId;
    state.isTransitioning = true;
    drag.active = false;
    drag.pointerType = null;
    drag.lockedAxis = null;
    els.storyCard.classList.remove('gv-dragging');
    els.bannerLeft.classList.remove('gv-visible');
    els.bannerRight.classList.remove('gv-visible');
    clearTelegraph();
    SoundFX.swipe();

    const choice = direction === 'left' ? card.left : card.right;
    const reduced = prefersReducedMotion();

    if (reduced) {
      els.storyCard.style.transition = 'opacity 0.18s ease';
      els.storyCard.style.transform = 'none';
      els.storyCard.style.opacity = '0';
    } else {
      const flyX = direction === 'left' ? -360 : 360;
      const flyRot = direction === 'left' ? -22 : 22;
      els.storyCard.style.transition = 'transform 0.28s ease-in, opacity 0.25s ease';
      els.storyCard.style.transform = `translate(${flyX}px, 24px) rotate(${flyRot}deg)`;
      els.storyCard.style.opacity = '0';
    }

    Object.keys(choice.effects).forEach((key) => {
      state.stats[key] = Math.max(0, Math.min(100, state.stats[key] + choice.effects[key]));
    });
    updateStatBars(choice.effects);

    if (choice.triggers && CHAIN_CARDS[choice.triggers]) {
      const chainCard = CHAIN_CARDS[choice.triggers];
      const remainingBeforeFinal = state.totalCards - 2 - state.cardIndex;
      if (remainingBeforeFinal >= 1) {
        const insertPos = Math.min(state.cardIndex + 2, state.totalCards - 2);
        state.deck[insertPos] = chainCard;
      }
    }

    const delay = reduced ? 200 : 280;
    state.choiceTimerId = setTimeout(() => {
      state.choiceTimerId = null;
      if (thisRunId !== state.runId || state.phase !== 'playing') return;

      const loseKey = checkLoss();
      if (loseKey) {
        endGame(loseKey);
        return;
      }

      state.cardIndex += 1;
      if (state.cardIndex >= state.totalCards) {
        endGame('win');
        return;
      }

      state.isTransitioning = false;
      renderCard();
    }, delay);
  }

  function endGame(endingKey) {
    if (state.phase !== 'playing') return;

    const ending = ENDINGS[endingKey];
    if (!ending) return;

    state.phase = 'ended';
    state.isTransitioning = false;
    stopTimer();
    cancelPendingTransition();
    resetDragState();
    els.timerPill.classList.remove('gv-urgent');

    state.lastEnding = { key: endingKey, ...ending };

    if (ending.win) {
      SoundFX.win();
    } else {
      SoundFX.lose();
    }

    const cardsSurvived = ending.win ? state.totalCards : state.cardIndex;
    const timeStr = state.mode === 'timed' ? `${state.timeLeft.toFixed(1)}s` : 'Relaxed';

    els.endEmoji.textContent = ending.emoji;
    els.endEmoji.classList.toggle('gv-lose', !ending.win);
    els.endStatus.textContent = ending.win ? 'DEAL CLOSED' : 'STARTUP FAILED';
    els.endTitle.textContent = ending.title;
    els.endDesc.textContent = ending.desc;
    if (els.lessonCard) {
      if (ending.lesson) {
        els.lessonCard.hidden = false;
        els.lessonConcept.textContent = ending.lesson.concept;
        els.lessonText.textContent = ending.lesson.text;
        els.lessonQuestion.textContent = ending.lesson.question;
      } else {
        els.lessonCard.hidden = true;
      }
    }
    els.endCards.textContent = `${cardsSurvived} / ${state.totalCards}`;
    els.endTime.textContent = timeStr;

    const statRows = [
      ['💵 Cash', `${state.stats.cash}%`],
      ['🚀 Product', `${state.stats.product}%`],
      ['❤️ Morale', `${state.stats.morale}%`],
      ['👥 Users', `${state.stats.users}%`]
    ];
    els.endStatsList.textContent = '';
    statRows.forEach(([label, value]) => {
      const item = document.createElement('div');
      item.className = 'gv-final-stat-item';
      const labelSpan = document.createElement('span');
      labelSpan.textContent = label;
      const valSpan = document.createElement('span');
      valSpan.textContent = value;
      item.appendChild(labelSpan);
      item.appendChild(valSpan);
      els.endStatsList.appendChild(item);
    });

    showScreen(els.endScreen);
    if (els.live) els.live.textContent = '';
    try {
      els.endTitle.focus({ preventScroll: true });
    } catch (e) {
      els.endTitle.focus();
    }
    ensureGameTopVisible();
  }

  /* =====================================================================
     7. BUTTONS, HOVER / FOCUS TELEGRAPHING, KEYBOARD & SHARE
     ===================================================================== */
  let lastTouchTime = 0;
  let lastInputMethod = 'mouse';

  document.addEventListener('touchstart', () => {
    lastTouchTime = performance.now();
    lastInputMethod = 'touch';
  }, { passive: true, capture: true });

  if (window.PointerEvent) {
    document.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') {
        lastTouchTime = performance.now();
        lastInputMethod = 'touch';
      } else if (e.pointerType === 'mouse' && performance.now() - lastTouchTime >= 700) {
        lastInputMethod = 'mouse';
      }
    }, { passive: true, capture: true });
  }

  document.addEventListener('keydown', () => {
    lastInputMethod = 'keyboard';
  }, { capture: true });

  document.addEventListener('mousedown', () => {
    if (performance.now() - lastTouchTime >= 700) {
      lastInputMethod = 'mouse';
    }
  }, { capture: true });

  function isTouchRecent() {
    return performance.now() - lastTouchTime < 700;
  }

  function showChoiceTelegraph(direction) {
    if (state.phase !== 'playing' || state.isTransitioning) return;
    const card = state.deck[state.cardIndex];
    if (!card) return;
    const choice = direction === 'left' ? card.left : card.right;
    showTelegraph(choice.effects);
  }

  function bindChoiceTelegraph(btn, direction) {
    if (window.PointerEvent) {
      btn.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || isTouchRecent()) return;
        showChoiceTelegraph(direction);
      });
      btn.addEventListener('pointerleave', (e) => {
        if (e.pointerType !== 'mouse') return;
        clearTelegraph();
      });
    } else {
      btn.addEventListener('mouseenter', () => {
        if (isTouchRecent() || lastInputMethod === 'touch') return;
        showChoiceTelegraph(direction);
      });
      btn.addEventListener('mouseleave', clearTelegraph);
    }

    btn.addEventListener('focus', () => {
      if (isTouchRecent()) return;
      let focusVisible = false;
      try {
        focusVisible = btn.matches(':focus-visible');
      } catch (e) {
        focusVisible = false;
      }
      if (focusVisible || lastInputMethod === 'keyboard') {
        showChoiceTelegraph(direction);
      }
    });

    btn.addEventListener('blur', clearTelegraph);
  }

  bindChoiceTelegraph(els.btnLeft, 'left');
  bindChoiceTelegraph(els.btnRight, 'right');

  // Mode selector
  els.modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundFX.click();
      const selectedMode = btn.dataset.gvMode;
      els.modeButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('gv-selected', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });
      state.mode = selectedMode;
    });
  });

  els.btnStart.addEventListener('click', startGame);
  els.btnRestart.addEventListener('click', startGame);
  els.btnHome.addEventListener('click', goHome);

  els.btnSound.addEventListener('click', () => {
    const on = SoundFX.toggle();
    els.btnSound.textContent = on ? '🔊' : '🔇';
    els.btnSound.classList.toggle('gv-muted', !on);
    els.btnSound.setAttribute('aria-pressed', String(on));
    if (on) SoundFX.click();
  });

  els.btnLeft.addEventListener('click', () => makeChoice('left'));
  els.btnRight.addEventListener('click', () => makeChoice('right'));

  // Keyboard controls
  window.addEventListener('keydown', (e) => {
    if (state.phase !== 'playing') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const targetTag = e.target && e.target.tagName;
    if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT') return;

    const isArrow =
      e.key === 'ArrowLeft' ||
      e.key === 'ArrowRight' ||
      e.key === 'ArrowUp' ||
      e.key === 'ArrowDown';

    if (isArrow) {
      e.preventDefault();
    }

    if (e.repeat || state.isTransitioning) return;

    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      makeChoice('left');
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      makeChoice('right');
    }
  });

  // Copy result (navigator.clipboard first, execCommand fallback)
  function copyWithExecCommand(text) {
    let ok = false;
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.left = '-9999px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    try {
      ta.focus({ preventScroll: true });
      ta.select();
      ta.setSelectionRange(0, text.length);
      ok = document.execCommand('copy') === true;
    } catch (e) {
      ok = false;
    } finally {
      document.body.removeChild(ta);
    }
    return ok;
  }

  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {
        // Fallback below
      }
    }
    return copyWithExecCommand(text);
  }

  els.btnShare.addEventListener('click', async () => {
    SoundFX.click();
    if (!state.lastEnding) return;
    const cardsSurvived = state.lastEnding.win ? state.totalCards : state.cardIndex;
    const timeStr = state.mode === 'timed' ? `${state.timeLeft.toFixed(1)}s` : 'Relaxed mode';
    const text = [
      '🚀 FUNDRAISE IN 60 SECONDS',
      `${state.lastEnding.emoji} Title: ${state.lastEnding.title}`,
      `🃏 Survived: ${cardsSurvived}/${state.totalCards} cards (${timeStr})`,
      `💵 ${state.stats.cash}% | 🚀 ${state.stats.product}% | ❤️ ${state.stats.morale}% | 👥 ${state.stats.users}%`,
      'Can you survive 15 startup scenarios?',
      SHARE_URL
    ].join('\n');

    const copied = await copyText(text);
    if (copied) {
      showToast('✅ Result copied to clipboard!');
    } else {
      showToast('⚠️ Could not copy automatically.');
    }
  });
})();
