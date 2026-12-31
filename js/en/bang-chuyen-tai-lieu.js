/*
 * © 2026 Nguyễn Thành Long (ga.edu.vn). All rights reserved.
 * Please do not copy, republish, or sell without the author’s permission.
 * Contact: https://ga.edu.vn/en/contact.html
 */

(() => {
  'use strict';

  /* =========================================================================
     1. ALL GAME TEXT & DATA
     ========================================================================= */
  const CHU = {
    dinhDangSo: 'en-GB',
    donViDiem: 'points',
    bieuTuongDongHo: '⏰',
    bieuTuongLoaBat: '🔊',
    bieuTuongLoaTat: '🔇',
    traiTimCon: '❤️',
    traiTimMat: '🖤',
    muiTenDapAn: '→',
    bieuTuongTheVang: '⭐',
    nhanTheVang: 'Gold',
    bieuTuongTheThuong: '📄',
    duoiMacDinh: 'FILE',
    bieuTuongDangChon: '🎯',
    dangChon: 'Selected',
    bieuTuongComboX2: '⚡',
    comboX2: 'x2 Eagle Eye',
    bieuTuongComboX15: '🔥',
    comboX15: 'x1.5 Combo',
    bieuTuongDung: '✅',
    bieuTuongSai: '❌',
    bieuTuongTroiMat: '⚠️',
    bieuTuongHoanHao: '🌟',
    bieuTuongKhongSai: '🎉',
    manHud: 'Level {man}/{tong}',
    boDemFile: 'Files: {daXuLy} / {tong}',
    chuyenManTieuDe: 'Level {man} — {gio}',
    ketQuaDung: '{dung}/{tong}',
    nhanMang: '{con} of {tong} lives left',
    nhanTatAm: 'Mute sound',
    nhanBatAm: 'Unmute sound',
    nhanTamDung: 'Pause',
    nhanTiepTuc: 'Resume',
    dungLienTiepAria: '{so} correct in a row',
    thongBaoDung: 'Spot on! +{diem} {donVi}',
    thongBaoDungNhanh: 'Spot on! +{diem} {donVi} (Speed bonus +{thuong})',
    thongBaoSai: 'Wrong! Answer: {dapAn} (-{tru} {donVi})',
    thongBaoTroiMat: 'File missed! (-1 life, -{tru} {donVi})',
    thongBaoManHoanHao: 'Perfect level! +{thuong} {donVi} bonus',
    khongSaiFileNao: 'Not a single mistake! You have mastered Primary, Secondary, and Tertiary sources.',
    tieuDeCanXemLai: 'Files to review ({so})',
    gio: {
      primary: { icon: '', text: 'Primary', cls: 'ans-primary' },
      secondary: { icon: '', text: 'Secondary', cls: 'ans-secondary' },
      tertiary: { icon: '', text: 'Tertiary', cls: 'ans-tertiary' },
      trash: { icon: '🗑️', text: 'Bin', cls: 'ans-trash' }
    },
    xepHang: {
      S: {
        hang: 'S',
        tieuDe: 'Ultimate Team Carrier',
        phuDe: 'Saved the group before 00:00 — with time left to make noodles!'
      },
      A: {
        hang: 'A',
        tieuDe: 'Source-Sorting Pro',
        phuDe: 'Submitted smoothly, and the lecturer is impressed!'
      },
      B: {
        hang: 'B',
        tieuDe: 'Last-Minute Survivor',
        phuDe: 'Made the deadline, though that was a close call!'
      },
      C_conMang: {
        hang: 'C',
        tieuDe: 'Sunk with Minh "the Ghost"',
        phuDe: 'You submitted on time, but quite a few files were in the wrong folder. Review them below and try again!'
      },
      C_hetMang: {
        hang: 'C',
        tieuDe: 'Sunk with Minh "the Ghost"',
        phuDe: 'The submission portal has closed — hit Start again for a comeback!'
      }
    }
  };

  const LEVELS = [
    {
      level: 1,
      clock: '23:55',
      speedMult: 1.0,
      hasTrash: false,
      shortStatus: 'Still awake',
      title: 'Level 1: While Minh is still awake',
      introMsg: 'Easy warm-up! Sort 5 basic sources into Primary, Secondary, or Tertiary.',
      files: [
        {
          name: 'Internal_report_Q3.pdf',
          desc: 'Original company revenue figures',
          answer: 'primary',
          explain: 'Original internal data that has not been widely published is a Primary source.'
        },
        {
          name: 'Masters_thesis_2025.pdf',
          desc: 'Student’s original research work',
          answer: 'primary',
          explain: 'A thesis presenting research findings for the first time is a Primary source.'
        },
        {
          name: 'Journal_of_Business_article.pdf',
          desc: 'Peer-reviewed & published journal article',
          answer: 'secondary',
          explain: 'Because the article has been peer-reviewed and published in a journal, this classification places it under Secondary.'
        },
        {
          name: 'Business_Management_textbook.pdf',
          desc: 'Textbook summarising core knowledge',
          answer: 'secondary',
          explain: 'A textbook that summarises earlier research is a Secondary source.'
        },
        {
          name: 'Encyclopaedia_overview.link',
          desc: 'Quick reference for general definitions',
          answer: 'tertiary',
          explain: 'An encyclopaedia used to look up initial definitions is a Tertiary source.'
        }
      ]
    },
    {
      level: 2,
      clock: '23:56',
      speedMult: 1.3,
      hasTrash: false,
      shortStatus: 'Getting sleepy',
      title: 'Level 2: Minh starts yawning',
      introMsg: 'Belt speed up to x1.3! Stay sharp and sort these wider academic sources.',
      files: [
        {
          name: 'Trade_Ministry_White_Paper.pdf',
          desc: 'Government White Paper & raw statistics',
          answer: 'primary',
          explain: 'Government White Papers and official primary statistics are Primary sources.'
        },
        {
          name: 'Conference_proceedings_2026.pdf',
          desc: 'Research first presented at a conference',
          answer: 'primary',
          explain: 'Conference proceedings presenting research for the first time are Primary sources.'
        },
        {
          name: 'The_Economist_article.link',
          desc: 'Journalism analysing original data',
          answer: 'secondary',
          explain: 'News articles that analyse and interpret original data are Secondary sources.'
        },
        {
          name: 'Marketing_monograph.pdf',
          desc: 'Published book synthesising field theory',
          answer: 'secondary',
          explain: 'A specialist monograph synthesising existing theory is a Secondary source.'
        },
        {
          name: 'Scopus_Index.xlsx',
          desc: 'Indexing database for papers & citations',
          answer: 'tertiary',
          explain: 'An indexing system used to locate other articles is a Tertiary source.'
        }
      ]
    },
    {
      level: 3,
      clock: '23:57',
      speedMult: 1.5,
      hasTrash: true,
      shortStatus: 'Sending junk!',
      title: 'Level 3: Minh hits Send All by mistake',
      introMsg: 'Alert! 4th bin unlocked: 🗑️ Bin. Toss social media links and anonymous posts that are not suitable to cite in there!',
      files: [
        {
          name: 'Expert_email_correspondence.msg',
          desc: 'Personal email & unpublished raw data',
          answer: 'primary',
          explain: 'Unpublished personal email correspondence is an original Primary source.'
        },
        {
          name: 'Economics_dictionary.pdf',
          desc: 'Reference tool for economics terms',
          answer: 'tertiary',
          explain: 'A subject dictionary is a lookup tool, making it a Tertiary source.'
        },
        {
          name: 'Facebook_post_Sales_rants.link',
          desc: 'Personal opinion post on social media',
          answer: 'trash',
          explain: 'Unverified personal opinion posts on social media do not meet the standard for citing in a literature review.'
        },
        {
          name: 'Harvard_Business_Review_analysis.link',
          desc: 'Business magazine interpreting research',
          answer: 'secondary',
          explain: 'A specialist magazine interpreting existing research is a Secondary source.'
        },
        {
          name: 'TikTok_video_Sales_tips.mp4',
          desc: 'Entertainment clip & personal tips',
          answer: 'trash',
          explain: 'Personal tips shared on TikTok do not meet the standard for citing in a literature review.'
        }
      ]
    },
    {
      level: 4,
      clock: '23:58',
      speedMult: 1.8,
      hasTrash: true,
      shortStatus: 'Dizzy with traps',
      title: 'Level 4: Classic student traps',
      introMsg: 'Watch out, speed x1.8! This wave is full of sources students mix up most (Google Scholar, Wikipedia...).',
      files: [
        {
          name: 'Google_Scholar_Search.link',
          desc: 'Search engine & index for academic papers',
          answer: 'tertiary',
          explain: 'Google Scholar is a search engine and index (Tertiary), not a Secondary source.'
        },
        {
          name: 'Unpublished_manuscript.docx',
          desc: 'Original research draft, not yet published',
          answer: 'primary',
          explain: 'An unpublished manuscript is still an original Primary source.'
        },
        {
          name: 'Wikipedia_Service_Dominant_Logic.link',
          desc: 'Open encyclopaedia for looking up concepts',
          answer: 'tertiary',
          explain: 'Wikipedia is an encyclopaedia (Tertiary), useful only for getting an initial overview of a concept.'
        },
        {
          name: 'Journal_of_Marketing_2025.pdf',
          desc: 'Published article in a top journal',
          answer: 'secondary',
          explain: 'Under the classification used in this lesson, published journal articles count as Secondary, even in a top journal.'
        },
        {
          name: 'Anonymous_blog_Business_tips.link',
          desc: 'Anonymous post, not peer-reviewed',
          answer: 'trash',
          explain: 'An anonymous blog post with no peer review does not meet the standard for citing in a literature review.'
        }
      ]
    },
    {
      level: 5,
      clock: '23:59',
      speedMult: 2.1,
      hasTrash: true,
      shortStatus: 'Out on keyboard',
      title: 'Level 5: Minh passes out on the keyboard',
      introMsg: '60 seconds left! Max speed x2.1 — Grab both ⭐ Gold files (+300 points) to lock in Rank S!',
      files: [
        {
          name: 'Raw_survey_data_Excel.xlsx',
          desc: 'Gold file — Unprocessed raw survey data',
          answer: 'primary',
          isGold: true,
          explain: 'Unprocessed raw survey data is a pure Primary source.'
        },
        {
          name: 'Library_catalogue.link',
          desc: 'Catalogue for locating library holdings',
          answer: 'tertiary',
          explain: 'A library catalogue used only to locate materials is a Tertiary source.'
        },
        {
          name: 'Literature_review_paper_2024.pdf',
          desc: 'Gold file — Review synthesising past studies',
          answer: 'secondary',
          isGold: true,
          explain: 'A review paper that synthesises and analyses earlier studies is a Secondary source.'
        },
        {
          name: 'Reddit_comment_Startup_QA.link',
          desc: 'Anonymous forum comment',
          answer: 'trash',
          explain: 'Unverified anonymous forum comments do not meet the standard for citing in a literature review.'
        },
        {
          name: 'Customer_interview_transcript.docx',
          desc: 'Original transcript of customer interviews',
          answer: 'primary',
          explain: 'An original interview transcript is a Primary source.'
        }
      ]
    }
  ];

  /* =========================================================================
     2. CẤU HÌNH CƠ CHẾ & TRẠNG THÁI
     ========================================================================= */
  const TOTAL_FILES = LEVELS.reduce((sum, lvl) => sum + lvl.files.length, 0);
  const MAX_LIVES = 3;
  const TRANSITION_AUTO_MS = 5000;
  const FLY_DURATION_MS = 230;
  const BASE_POINTS = 100;
  const GOLD_POINTS = 300;
  const SPEED_BONUS = 50;
  const PENALTY_POINTS = 50;
  const PERFECT_LEVEL_BONUS = 200;

  const state = {
    runId: 0,
    running: false,
    paused: false,
    inTransition: false,
    levelIndex: 0,
    queue: [],
    activeCards: [],
    draggingCard: null,
    flyTimers: new Set(),
    nextCardId: 1,
    score: 0,
    lives: MAX_LIVES,
    combo: 0,
    maxCombo: 0,
    correctCount: 0,
    processedCount: 0,
    levelLostLife: false,
    wrongList: [],
    spawnTimer: 0,
    lastFrameTime: 0,
    lastBeltWidth: 0,
    rafId: null,
    toastTimer: null,
    transitionTimer: null,
    lastStartTs: 0
  };

  /* =========================================================================
     3. ÂM THANH (WEB AUDIO API AN TOÀN)
     ========================================================================= */
  const Sound = {
    ctx: null,
    muted: false,
    init() {
      try {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
      } catch (e) {}
    },
    beep(freq, duration, type, volume) {
      if (this.muted) return;
      try {
        this.init();
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(volume || 0.12, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
      } catch (e) {}
    },
    correct(isGold) {
      this.beep(isGold ? 880 : 620, 0.12, 'triangle', 0.14);
      setTimeout(() => this.beep(isGold ? 1174 : 840, 0.16, 'triangle', 0.14), 70);
    },
    wrong() {
      this.beep(220, 0.18, 'sawtooth', 0.12);
      setTimeout(() => this.beep(155, 0.22, 'sawtooth', 0.12), 90);
    },
    levelUp() {
      this.beep(523, 0.1, 'triangle', 0.13);
      setTimeout(() => this.beep(659, 0.1, 'triangle', 0.13), 85);
      setTimeout(() => this.beep(784, 0.18, 'triangle', 0.14), 170);
    }
  };

  /* =========================================================================
     4. BIỂU CẢM SVG NHÂN VẬT
     ========================================================================= */
  function getMinhSVG(level) {
    let eyes = '<circle cx="24" cy="28" r="3" fill="#0f172a"/><circle cx="40" cy="28" r="3" fill="#0f172a"/>';
    let mouth = '<path d="M25 40 Q32 46 39 40" stroke="#0f172a" stroke-width="3" fill="none" stroke-linecap="round"/>';
    let extra = '';

    if (level === 2) {
      eyes = '<path d="M20 28 H28 M36 28 H44" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>';
      mouth = '<ellipse cx="32" cy="42" rx="5" ry="6" fill="#0f172a"/>';
    } else if (level === 3) {
      eyes = '<circle cx="24" cy="27" r="4" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="24" cy="27" r="1.6" fill="#0f172a"/><circle cx="40" cy="27" r="4" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="40" cy="27" r="1.6" fill="#0f172a"/>';
      mouth = '<path d="M24 43 Q32 37 40 43" stroke="#0f172a" stroke-width="3" fill="none" stroke-linecap="round"/>';
      extra = '<path d="M50 18 Q54 24 50 28 Q46 24 50 18Z" fill="#38bdf8"/>';
    } else if (level === 4) {
      eyes = '<text x="20" y="32" font-size="11" font-weight="900" fill="#0f172a">@</text><text x="36" y="32" font-size="11" font-weight="900" fill="#0f172a">@</text>';
      mouth = '<path d="M24 42 Q28 39 32 42 T40 42" stroke="#0f172a" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    } else if (level >= 5) {
      eyes = '<path d="M20 29 Q24 33 28 29 M36 29 Q40 33 44 29" stroke="#0f172a" stroke-width="2.8" fill="none" stroke-linecap="round"/>';
      mouth = '<circle cx="32" cy="42" r="3.5" fill="#0f172a"/>';
      extra = '<text x="44" y="18" font-size="13" font-weight="900" fill="#fbbf24">Zzz</text>';
    }

    return (
      '<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true" focusable="false">' +
      '<circle cx="32" cy="32" r="30" fill="#334155"/>' +
      '<circle cx="32" cy="34" r="21" fill="#fde68a"/>' +
      '<path d="M12 28 Q16 10 32 11 Q48 10 52 28 Q42 18 32 19 Q22 18 12 28Z" fill="#1e293b"/>' +
      eyes + mouth + extra +
      '</svg>'
    );
  }

  /* =========================================================================
     5. THAM CHIẾU DOM & TIỆN ÍCH
     ========================================================================= */
  const elGame = document.getElementById('bc-game');
  if (!elGame) return;

  const elScreenIntro = document.getElementById('screen-intro');
  const elScreenGame = document.getElementById('screen-game');
  const elScreenResult = document.getElementById('screen-result');
  const elIntroAvatar = document.getElementById('intro-avatar');
  const elBtnStart = document.getElementById('btn-start');
  const elBtnReplay = document.getElementById('btn-replay');
  const elBtnPause = document.getElementById('btn-pause');
  const elBtnMute = document.getElementById('btn-mute');
  const elBtnResume = document.getElementById('btn-resume');
  const elBtnRestartPause = document.getElementById('btn-restart-pause');
  const elBtnTransContinue = document.getElementById('btn-trans-continue');
  const elHudClock = document.getElementById('hud-clock');
  const elHudLevel = document.getElementById('hud-level');
  const elHudScore = document.getElementById('hud-score');
  const elHudCombo = document.getElementById('hud-combo');
  const elHudHearts = document.getElementById('hud-hearts');
  const elHudMinhAvatar = document.getElementById('hud-minh-avatar');
  const elHudMinhStatus = document.getElementById('hud-minh-status');
  const elStageSubtitle = document.getElementById('stage-subtitle');
  const elStageCounter = document.getElementById('stage-counter');
  const elBeltWrapper = document.getElementById('belt-wrapper');
  const elBeltTrack = document.getElementById('belt-track');
  const elCardLayer = document.getElementById('card-layer');
  const elDragLayer = document.getElementById('bc-drag-layer');
  const elBinsContainer = document.getElementById('bins-container');
  const elToast = document.getElementById('toast-feedback');
  const elModalTransition = document.getElementById('modal-transition');
  const elTransTitle = document.getElementById('trans-title');
  const elTransDesc = document.getElementById('trans-desc');
  const elModalPause = document.getElementById('modal-pause');
  const elResBadge = document.getElementById('res-rank-badge');
  const elResTitle = document.getElementById('res-title');
  const elResSub = document.getElementById('res-sub');
  const elResScore = document.getElementById('res-score');
  const elResCorrect = document.getElementById('res-correct');
  const elResCombo = document.getElementById('res-combo');
  const elResComboBox = document.getElementById('res-combo-box');
  const elResWrongSection = document.getElementById('res-wrong-section');

  function formatText(template, vars) {
    return template.replace(/\{(\w+)\}/g, (_, key) => (
      Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : ''
    ));
  }

  function formatNumber(n) {
    return n.toLocaleString(CHU.dinhDangSo);
  }

  function setIconText(el, icon, text) {
    el.textContent = '';
    if (icon) {
      const ico = document.createElement('span');
      ico.className = 'bc-ico';
      ico.setAttribute('aria-hidden', 'true');
      ico.textContent = icon;
      el.appendChild(ico);
    }
    const txt = document.createElement('span');
    txt.textContent = text;
    el.appendChild(txt);
  }

  function setInlineIconText(el, icon, text) {
    el.textContent = '';
    if (icon) {
      const ico = document.createElement('span');
      ico.className = 'bc-ico-inline';
      ico.setAttribute('aria-hidden', 'true');
      ico.textContent = icon;
      el.appendChild(ico);
      el.appendChild(document.createTextNode(' '));
    }
    el.appendChild(document.createTextNode(text));
  }

  function setTextWithInlineIcons(el, text) {
    el.textContent = '';
    const tokens = text.split(/(🗑️|⭐)/);
    for (let i = 0; i < tokens.length; i++) {
      const part = tokens[i];
      if (!part) continue;
      if (part === '🗑️' || part === '⭐') {
        const ico = document.createElement('span');
        ico.className = 'bc-ico-inline';
        ico.setAttribute('aria-hidden', 'true');
        ico.textContent = part;
        el.appendChild(ico);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    }
  }

  function setFileNameText(el, name) {
    el.textContent = '';
    const lastDot = name.lastIndexOf('.');
    let start = 0;

    for (let i = 0; i < name.length; i++) {
      if (i === lastDot && i > 0) {
        if (i > start) {
          el.appendChild(document.createTextNode(name.slice(start, i)));
          el.appendChild(document.createElement('wbr'));
          start = i;
        }
      } else if (name[i] === '_') {
        el.appendChild(document.createTextNode(name.slice(start, i + 1)));
        el.appendChild(document.createElement('wbr'));
        start = i + 1;
      }
    }

    if (start < name.length) {
      el.appendChild(document.createTextNode(name.slice(start)));
    }
  }

  function updateHeaderOffset() {
    const header = document.querySelector('.site-header');
    let height = 0;
    if (header) {
      const pos = window.getComputedStyle(header).position;
      if (pos === 'sticky' || pos === '-webkit-sticky' || pos === 'fixed') {
        height = Math.max(0, Math.ceil(header.getBoundingClientRect().height));
      }
    }
    elGame.style.setProperty('--bc-dau-trang', height + 'px');
  }

  function scrollToGame() {
    updateHeaderOffset();
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    elGame.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
  }

  function focusSafely(el) {
    if (!el) return;
    try {
      el.focus({ preventScroll: true });
    } catch (e) {
      el.focus();
    }
  }

  function showScreen(screenEl) {
    elScreenIntro.classList.remove('active');
    elScreenGame.classList.remove('active');
    elScreenResult.classList.remove('active');
    screenEl.classList.add('active');
  }

  function showToast(icon, msgOrFragment, isOk) {
    elToast.textContent = '';
    if (icon) {
      const ico = document.createElement('span');
      ico.className = 'bc-ico';
      ico.setAttribute('aria-hidden', 'true');
      ico.textContent = icon;
      elToast.appendChild(ico);
    }
    const txt = document.createElement('span');
    if (typeof msgOrFragment === 'string') {
      txt.textContent = msgOrFragment;
    } else {
      txt.appendChild(msgOrFragment);
    }
    elToast.appendChild(txt);
    elToast.className = 'toast-feedback show ' + (isOk ? 'ok' : 'err');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      elToast.classList.remove('show');
    }, 1850);
  }

  function triggerShake() {
    elScreenGame.classList.remove('shake');
    void elScreenGame.offsetWidth;
    elScreenGame.classList.add('shake');
  }

  function getFileExt(name) {
    const parts = name.split('.');
    return parts.length > 1 ? '.' + parts[parts.length - 1] : CHU.duoiMacDinh;
  }

  function getComboMultiplier() {
    if (state.combo >= 5) return 2;
    if (state.combo >= 3) return 1.5;
    return 1;
  }

  function clearFlyTimers() {
    state.flyTimers.forEach((id) => clearTimeout(id));
    state.flyTimers.clear();
  }

  function clearAllCards() {
    state.draggingCard = null;
    clearBinHovers();
    clearFlyTimers();
    state.activeCards.forEach((c) => {
      c.resolved = true;
      if (c.el && c.el.parentNode) {
        c.el.parentNode.removeChild(c.el);
      }
    });
    state.activeCards = [];
    elCardLayer.innerHTML = '';
    elDragLayer.innerHTML = '';
  }

  function updateHUD() {
    const lvl = LEVELS[state.levelIndex] || LEVELS[LEVELS.length - 1];
    setIconText(elHudClock, CHU.bieuTuongDongHo, lvl.clock);
    elHudClock.classList.toggle('urgent', lvl.level === LEVELS.length);

    elHudLevel.textContent = formatText(CHU.manHud, { man: lvl.level, tong: LEVELS.length });
    elHudScore.textContent = formatNumber(state.score) + ' ' + CHU.donViDiem;
    elStageSubtitle.textContent = lvl.title;
    elStageCounter.textContent = formatText(CHU.boDemFile, { daXuLy: state.processedCount, tong: TOTAL_FILES });

    const safeLives = Math.max(0, state.lives);
    elHudHearts.textContent = CHU.traiTimCon.repeat(safeLives) + CHU.traiTimMat.repeat(Math.max(0, MAX_LIVES - safeLives));
    elHudHearts.setAttribute('aria-label', formatText(CHU.nhanMang, { con: safeLives, tong: MAX_LIVES }));

    elHudMinhAvatar.innerHTML = getMinhSVG(lvl.level);
    elHudMinhStatus.textContent = lvl.shortStatus;

    const mult = getComboMultiplier();
    if (mult === 2) {
      setIconText(elHudCombo, CHU.bieuTuongComboX2, CHU.comboX2);
      elHudCombo.classList.add('show');
      elScreenGame.classList.add('combo-x2');
    } else if (mult === 1.5) {
      setIconText(elHudCombo, CHU.bieuTuongComboX15, CHU.comboX15);
      elHudCombo.classList.add('show');
      elScreenGame.classList.remove('combo-x2');
    } else {
      elHudCombo.classList.remove('show');
      elScreenGame.classList.remove('combo-x2');
    }

    const trashBtn = elBinsContainer.querySelector('.sort-bin[data-bin="trash"]');
    if (trashBtn) {
      if (lvl.hasTrash) {
        trashBtn.classList.remove('hidden');
        elBinsContainer.classList.add('four-bins');
      } else {
        trashBtn.classList.add('hidden');
        elBinsContainer.classList.remove('four-bins');
      }
    }

    if (elBeltTrack) {
      elBeltTrack.style.animationDuration = (1.35 / lvl.speedMult).toFixed(2) + 's';
    }
  }

  /* =========================================================================
     6. LUỒNG BẮT ĐẦU, CHUYỂN MÀN, TẠM DỪNG
     ========================================================================= */
  function startGame() {
    const now = performance.now();
    if (now - state.lastStartTs < 250) return;
    state.lastStartTs = now;

    Sound.init();
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    clearTimeout(state.transitionTimer);
    state.transitionTimer = null;
    clearTimeout(state.toastTimer);
    elToast.classList.remove('show');

    state.runId += 1;
    clearAllCards();

    state.running = true;
    state.paused = false;
    state.inTransition = false;
    state.levelIndex = 0;
    state.queue = [];
    state.nextCardId = 1;
    state.score = 0;
    state.lives = MAX_LIVES;
    state.combo = 0;
    state.maxCombo = 0;
    state.correctCount = 0;
    state.processedCount = 0;
    state.levelLostLife = false;
    state.wrongList = [];
    state.spawnTimer = 0;

    elModalPause.classList.remove('active');
    elModalTransition.classList.remove('active');
    elBeltWrapper.classList.remove('paused-anim');
    elScreenGame.classList.remove('combo-x2', 'shake');
    elBtnPause.setAttribute('aria-label', CHU.nhanTamDung);
    elBtnPause.title = CHU.nhanTamDung;

    updateHeaderOffset();
    showScreen(elScreenGame);
    state.lastBeltWidth = elBeltWrapper.clientWidth;
    loadLevel(0, true);
    scrollToGame();
    focusSafely(elBtnTransContinue);

    state.lastFrameTime = performance.now();
    state.rafId = requestAnimationFrame(gameLoop);
  }

  function loadLevel(idx, showBanner) {
    cancelActiveDrag();
    state.levelIndex = idx;
    state.levelLostLife = false;
    const lvl = LEVELS[idx];
    state.queue = lvl.files.map((f) => Object.assign({}, f));
    state.spawnTimer = 0.25;
    updateHUD();

    if (showBanner) {
      const currentRunId = state.runId;
      state.inTransition = true;
      elBeltWrapper.classList.add('paused-anim');
      elTransTitle.textContent = formatText(CHU.chuyenManTieuDe, { man: lvl.level, gio: lvl.clock });
      setTextWithInlineIcons(elTransDesc, lvl.introMsg);
      elModalTransition.classList.add('active');
      if (idx > 0) {
        Sound.levelUp();
      }
      focusSafely(elBtnTransContinue);

      clearTimeout(state.transitionTimer);
      state.transitionTimer = setTimeout(() => {
        if (currentRunId !== state.runId) return;
        closeTransition();
      }, TRANSITION_AUTO_MS);
    }
  }

  function closeTransition() {
    if (!state.inTransition) return;
    clearTimeout(state.transitionTimer);
    state.transitionTimer = null;
    state.inTransition = false;
    elModalTransition.classList.remove('active');
    if (!state.paused) {
      elBeltWrapper.classList.remove('paused-anim');
      state.lastFrameTime = performance.now();
    }
  }

  function pauseGame() {
    if (!state.running || state.inTransition || state.paused) return;
    cancelActiveDrag();
    state.paused = true;
    elModalPause.classList.add('active');
    elBeltWrapper.classList.add('paused-anim');
    elBtnPause.setAttribute('aria-label', CHU.nhanTiepTuc);
    elBtnPause.title = CHU.nhanTiepTuc;
    focusSafely(elBtnResume);
  }

  function resumeGame() {
    if (!state.running || state.inTransition || !state.paused) return;
    state.paused = false;
    elModalPause.classList.remove('active');
    elBeltWrapper.classList.remove('paused-anim');
    elBtnPause.setAttribute('aria-label', CHU.nhanTamDung);
    elBtnPause.title = CHU.nhanTamDung;
    state.lastFrameTime = performance.now();
    checkLevelOrGameEnd();
  }

  function togglePause() {
    if (!state.running || state.inTransition) return;
    if (state.paused) {
      resumeGame();
    } else {
      pauseGame();
    }
  }

  function toggleMute() {
    Sound.muted = !Sound.muted;
    const iconSpan = elBtnMute.querySelector('span');
    if (iconSpan) {
      iconSpan.textContent = Sound.muted ? CHU.bieuTuongLoaTat : CHU.bieuTuongLoaBat;
    }
    const label = Sound.muted ? CHU.nhanBatAm : CHU.nhanTatAm;
    elBtnMute.setAttribute('aria-label', label);
    elBtnMute.setAttribute('aria-pressed', Sound.muted ? 'true' : 'false');
    elBtnMute.title = label;
  }

  /* =========================================================================
     7. SINH THẺ & VÒNG LẶP BĂNG CHUYỀN
     ========================================================================= */
  function spawnCard() {
    if (state.queue.length === 0) return;

    const beltW = elBeltWrapper.clientWidth || 320;
    const isNarrow = beltW < 640;
    const movingCards = state.activeCards.filter((c) => !c.isDragging && !c.isFlying);
    const minGap = isNarrow ? 28 : 42;

    for (let i = 0; i < movingCards.length; i++) {
      if (movingCards[i].x < minGap) {
        return;
      }
    }

    const fileData = state.queue.shift();
    const cardId = state.nextCardId++;
    const el = document.createElement('div');
    el.className = 'file-card' + (fileData.isGold ? ' gold-card' : '');
    el.dataset.id = String(cardId);

    const topRow = document.createElement('div');
    topRow.className = 'card-top-row';

    const chip = document.createElement('span');
    chip.className = 'file-type-chip';
    setIconText(
      chip,
      fileData.isGold ? CHU.bieuTuongTheVang : CHU.bieuTuongTheThuong,
      (fileData.isGold ? CHU.nhanTheVang + ' ' : '') + getFileExt(fileData.name)
    );

    const badge = document.createElement('span');
    badge.className = 'target-badge';
    setIconText(badge, CHU.bieuTuongDangChon, CHU.dangChon);

    topRow.appendChild(chip);
    topRow.appendChild(badge);

    const nameEl = document.createElement('div');
    nameEl.className = 'file-name';
    setFileNameText(nameEl, fileData.name);

    const descEl = document.createElement('div');
    descEl.className = 'file-desc';
    if (fileData.isGold) {
      setInlineIconText(descEl, CHU.bieuTuongTheVang, fileData.desc);
    } else {
      descEl.textContent = fileData.desc;
    }

    el.appendChild(topRow);
    el.appendChild(nameEl);
    el.appendChild(descEl);

    el.style.left = '-400px';
    elCardLayer.appendChild(el);

    const actualWidth = el.offsetWidth || (isNarrow ? Math.min(244, beltW * 0.78) : 296);
    const startX = -actualWidth - 10;
    el.style.left = startX + 'px';

    const cardObj = {
      id: cardId,
      data: fileData,
      el: el,
      x: startX,
      width: actualWidth,
      isDragging: false,
      isFlying: false,
      resolved: false,
      dragOffsetX: 0,
      dragOffsetY: 0,
      pointerId: null
    };

    el.addEventListener('pointerdown', (e) => onCardPointerDown(e, cardObj));
    state.activeCards.push(cardObj);
    highlightTargetCard();
  }

  function getTargetCard() {
    const moving = state.activeCards.filter((c) => !c.isDragging && !c.isFlying && !c.resolved);
    if (moving.length === 0) return null;
    return moving.reduce((best, c) => (c.x > best.x ? c : best), moving[0]);
  }

  function highlightTargetCard() {
    const target = getTargetCard();
    for (let i = 0; i < state.activeCards.length; i++) {
      const c = state.activeCards[i];
      if (target && c.id === target.id && !c.isDragging && !c.isFlying) {
        c.el.classList.add('target-card');
      } else {
        c.el.classList.remove('target-card');
      }
    }
  }

  function getSafeDragX(beltW, cardWidth, x) {
    const maxSafeX = Math.max(8, beltW - cardWidth - 55);
    return Math.min(maxSafeX, x);
  }

  function gameLoop(now) {
    if (!state.running) return;
    const dt = Math.min(0.05, Math.max(0, (now - state.lastFrameTime) / 1000));
    state.lastFrameTime = now;

    if (!state.paused && !state.inTransition) {
      const lvl = LEVELS[state.levelIndex];
      const beltW = elBeltWrapper.clientWidth || 320;
      state.lastBeltWidth = beltW;
      const basePxPerSec = Math.max(58, Math.min(105, beltW * 0.125));
      const speed = basePxPerSec * lvl.speedMult;

      if (state.queue.length > 0) {
        state.spawnTimer -= dt;
        if (state.spawnTimer <= 0) {
          spawnCard();
          state.spawnTimer = Math.max(1.35, 2.7 / lvl.speedMult);
        }
      }

      const missedCards = [];
      for (let i = 0; i < state.activeCards.length; i++) {
        const c = state.activeCards[i];
        if (c.isFlying || c.resolved) continue;

        if (c.isDragging) {
          c.x = getSafeDragX(beltW, c.width, c.x + speed * dt);
          continue;
        }

        c.x += speed * dt;
        c.el.style.left = c.x + 'px';

        if (c.x > beltW - 24) {
          missedCards.push(c);
        }
      }

      for (let i = 0; i < missedCards.length; i++) {
        if (!state.running || state.lives <= 0) break;
        handleMissedCard(missedCards[i]);
      }

      if (state.running) {
        highlightTargetCard();
        checkLevelOrGameEnd();
      }
    }

    if (state.running) {
      state.rafId = requestAnimationFrame(gameLoop);
    }
  }

  /* =========================================================================
     8. KÉO THẢ (POINTER EVENTS TRÊN WINDOW, TỌA ĐỘ THEO .bc-game)
     ========================================================================= */
  function onCardPointerDown(e, cardObj) {
    if (!state.running || state.paused || state.inTransition) return;
    if (cardObj.isFlying || cardObj.isDragging || cardObj.resolved) return;
    if (state.draggingCard !== null) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    e.preventDefault();
    Sound.init();

    const cardRect = cardObj.el.getBoundingClientRect();
    const gameRect = elGame.getBoundingClientRect();

    state.draggingCard = cardObj;
    cardObj.isDragging = true;
    cardObj.pointerId = e.pointerId;
    cardObj.width = cardRect.width;
    cardObj.dragOffsetX = e.clientX - cardRect.left;
    cardObj.dragOffsetY = e.clientY - cardRect.top;

    cardObj.el.classList.add('dragging');
    cardObj.el.classList.remove('target-card');
    cardObj.el.style.width = cardRect.width + 'px';
    cardObj.el.style.left = (cardRect.left - gameRect.left) + 'px';
    cardObj.el.style.top = (cardRect.top - gameRect.top) + 'px';
    elDragLayer.appendChild(cardObj.el);

    highlightTargetCard();
  }

  function onWindowPointerMove(ev) {
    const cardObj = state.draggingCard;
    if (!cardObj || ev.pointerId !== cardObj.pointerId) return;

    const gameRect = elGame.getBoundingClientRect();
    cardObj.el.style.left = (ev.clientX - gameRect.left - cardObj.dragOffsetX) + 'px';
    cardObj.el.style.top = (ev.clientY - gameRect.top - cardObj.dragOffsetY) + 'px';
    updateBinHover(ev.clientX, ev.clientY);
  }

  function onWindowPointerUp(ev) {
    const cardObj = state.draggingCard;
    if (!cardObj || ev.pointerId !== cardObj.pointerId) return;

    state.draggingCard = null;
    clearBinHovers();

    if (!state.running || state.paused || state.inTransition || cardObj.resolved) {
      returnCardToBelt(cardObj);
      return;
    }

    const hitBin = getBinAtPoint(ev.clientX, ev.clientY);
    if (hitBin) {
      cardObj.isDragging = false;
      cardObj.pointerId = null;
      evaluateSort(cardObj, hitBin);
    } else {
      returnCardToBelt(cardObj);
    }
  }

  function onWindowPointerCancel(ev) {
    const cardObj = state.draggingCard;
    if (!cardObj || ev.pointerId !== cardObj.pointerId) return;

    state.draggingCard = null;
    clearBinHovers();
    returnCardToBelt(cardObj);
  }

  function cancelActiveDrag() {
    const cardObj = state.draggingCard;
    if (!cardObj) return;
    state.draggingCard = null;
    clearBinHovers();
    returnCardToBelt(cardObj);
  }

  function returnCardToBelt(cardObj) {
    if (!cardObj || cardObj.resolved) return;
    const beltW = elBeltWrapper.clientWidth || 320;
    const maxSafeX = Math.max(8, beltW - cardObj.width - 55);
    const safeX = Math.max(8, Math.min(maxSafeX, cardObj.x));

    cardObj.isDragging = false;
    cardObj.pointerId = null;
    cardObj.x = safeX;
    cardObj.el.classList.remove('dragging');
    cardObj.el.style.top = '';
    cardObj.el.style.width = '';
    cardObj.el.style.transform = '';
    cardObj.el.style.left = safeX + 'px';
    elCardLayer.appendChild(cardObj.el);
    highlightTargetCard();
  }

  function getBinAtPoint(x, y) {
    const bins = elBinsContainer.querySelectorAll('.sort-bin:not(.hidden)');
    for (let i = 0; i < bins.length; i++) {
      const r = bins[i].getBoundingClientRect();
      if (x >= r.left - 8 && x <= r.right + 8 && y >= r.top - 8 && y <= r.bottom + 8) {
        return bins[i].dataset.bin;
      }
    }
    return null;
  }

  function updateBinHover(x, y) {
    const bins = elBinsContainer.querySelectorAll('.sort-bin:not(.hidden)');
    for (let i = 0; i < bins.length; i++) {
      const r = bins[i].getBoundingClientRect();
      const over = x >= r.left - 8 && x <= r.right + 8 && y >= r.top - 8 && y <= r.bottom + 8;
      bins[i].classList.toggle('drag-over', over);
    }
  }

  function clearBinHovers() {
    const bins = elBinsContainer.querySelectorAll('.sort-bin');
    for (let i = 0; i < bins.length; i++) {
      bins[i].classList.remove('drag-over');
    }
  }

  /* =========================================================================
     9. BAY THẺ KHI BẤM GIỎ / PHÍM SỐ
     ========================================================================= */
  function flyCardToBin(cardObj, chosenBin, binEl) {
    if (!cardObj || cardObj.isFlying || cardObj.isDragging || cardObj.resolved) return;
    cardObj.isFlying = true;

    const currentRunId = state.runId;
    const gameRect = elGame.getBoundingClientRect();
    const cardRect = cardObj.el.getBoundingClientRect();
    const binRect = binEl.getBoundingClientRect();

    cardObj.el.classList.remove('target-card');
    cardObj.el.style.width = cardRect.width + 'px';
    cardObj.el.style.left = (cardRect.left - gameRect.left) + 'px';
    cardObj.el.style.top = (cardRect.top - gameRect.top) + 'px';
    cardObj.el.style.transform = 'none';
    elDragLayer.appendChild(cardObj.el);
    cardObj.el.classList.add('flying');

    void cardObj.el.offsetWidth;

    const destLeft = (binRect.left - gameRect.left) + binRect.width / 2 - cardRect.width / 2;
    const destTop = (binRect.top - gameRect.top) + binRect.height / 2 - cardRect.height / 2;
    cardObj.el.style.left = destLeft + 'px';
    cardObj.el.style.top = destTop + 'px';
    cardObj.el.style.transform = 'scale(0.35)';
    cardObj.el.style.opacity = '0.2';

    const timerId = setTimeout(() => {
      state.flyTimers.delete(timerId);
      if (currentRunId !== state.runId || !state.running || state.lives <= 0) {
        removeCard(cardObj);
        return;
      }
      evaluateSort(cardObj, chosenBin);
    }, FLY_DURATION_MS);

    state.flyTimers.add(timerId);
  }

  /* =========================================================================
     10. CHẤM ĐIỂM, HẾT MÀN & KẾT THÚC
     ========================================================================= */
  function removeCard(cardObj) {
    if (cardObj.el && cardObj.el.parentNode) {
      cardObj.el.parentNode.removeChild(cardObj.el);
    }
    state.activeCards = state.activeCards.filter((c) => c.id !== cardObj.id);
  }

  function evaluateSort(cardObj, chosenBin) {
    if (!state.running || state.lives <= 0 || cardObj.resolved) return;
    cardObj.resolved = true;

    const isCorrect = cardObj.data.answer === chosenBin;
    const beltW = elBeltWrapper.clientWidth || 1;
    const inSpeedZone = cardObj.x + cardObj.width * 0.5 < beltW * 0.5;

    removeCard(cardObj);
    state.processedCount += 1;

    if (isCorrect) {
      state.correctCount += 1;
      state.combo += 1;
      if (state.combo > state.maxCombo) {
        state.maxCombo = state.combo;
      }

      const base = cardObj.data.isGold ? GOLD_POINTS : BASE_POINTS;
      const speedBonus = inSpeedZone ? SPEED_BONUS : 0;
      const mult = getComboMultiplier();
      const gained = Math.round((base + speedBonus) * mult);
      state.score += gained;

      Sound.correct(Boolean(cardObj.data.isGold));
      const toastMsg = speedBonus > 0
        ? formatText(CHU.thongBaoDungNhanh, { diem: gained, donVi: CHU.donViDiem, thuong: speedBonus })
        : formatText(CHU.thongBaoDung, { diem: gained, donVi: CHU.donViDiem });
      showToast(CHU.bieuTuongDung, toastMsg, true);
    } else {
      state.lives = Math.max(0, state.lives - 1);
      state.levelLostLife = true;
      state.combo = 0;
      state.score = Math.max(0, state.score - PENALTY_POINTS);
      state.wrongList.push(cardObj.data);

      Sound.wrong();
      triggerShake();
      const rightInfo = CHU.gio[cardObj.data.answer];
      if (rightInfo.icon) {
        const frag = document.createDocumentFragment();
        const parts = CHU.thongBaoSai.split('{dapAn}');
        frag.appendChild(document.createTextNode(formatText(parts[0], { tru: PENALTY_POINTS, donVi: CHU.donViDiem })));
        const ico = document.createElement('span');
        ico.className = 'bc-ico-inline';
        ico.setAttribute('aria-hidden', 'true');
        ico.textContent = rightInfo.icon;
        frag.appendChild(ico);
        frag.appendChild(document.createTextNode(' ' + rightInfo.text));
        frag.appendChild(document.createTextNode(formatText(parts[1] || '', { tru: PENALTY_POINTS, donVi: CHU.donViDiem })));
        showToast(CHU.bieuTuongSai, frag, false);
      } else {
        showToast(
          CHU.bieuTuongSai,
          formatText(CHU.thongBaoSai, { dapAn: rightInfo.text, tru: PENALTY_POINTS, donVi: CHU.donViDiem }),
          false
        );
      }
    }

    updateHUD();
    if (state.lives <= 0) {
      endGame();
    } else {
      checkLevelOrGameEnd();
    }
  }

  function handleMissedCard(cardObj) {
    if (!state.running || state.lives <= 0 || cardObj.resolved) return;
    cardObj.resolved = true;

    removeCard(cardObj);
    state.processedCount += 1;
    state.lives = Math.max(0, state.lives - 1);
    state.levelLostLife = true;
    state.combo = 0;
    state.score = Math.max(0, state.score - PENALTY_POINTS);
    state.wrongList.push(cardObj.data);

    Sound.wrong();
    triggerShake();
    showToast(CHU.bieuTuongTroiMat, formatText(CHU.thongBaoTroiMat, { tru: PENALTY_POINTS, donVi: CHU.donViDiem }), false);
    updateHUD();

    if (state.lives <= 0) {
      endGame();
    }
  }

  function checkLevelOrGameEnd() {
    if (!state.running || state.lives <= 0 || state.paused || state.inTransition) return;
    if (state.queue.length === 0 && state.activeCards.length === 0) {
      if (!state.levelLostLife) {
        state.score += PERFECT_LEVEL_BONUS;
        showToast(CHU.bieuTuongHoanHao, formatText(CHU.thongBaoManHoanHao, { thuong: PERFECT_LEVEL_BONUS, donVi: CHU.donViDiem }), true);
        updateHUD();
      }

      if (state.levelIndex < LEVELS.length - 1) {
        loadLevel(state.levelIndex + 1, true);
      } else {
        endGame();
      }
    }
  }

  function renderWrongList() {
    elResWrongSection.innerHTML = '';

    if (state.wrongList.length === 0) {
      const perfect = document.createElement('div');
      perfect.className = 'perfect-box';
      setInlineIconText(perfect, CHU.bieuTuongKhongSai, CHU.khongSaiFileNao);
      elResWrongSection.appendChild(perfect);
      return;
    }

    const heading = document.createElement('h3');
    heading.className = 'wrong-heading';
    heading.textContent = formatText(CHU.tieuDeCanXemLai, { so: state.wrongList.length });
    elResWrongSection.appendChild(heading);

    const list = document.createElement('div');
    list.className = 'wrong-list';

    for (let i = 0; i < state.wrongList.length; i++) {
      const item = state.wrongList[i];
      const ansInfo = CHU.gio[item.answer];

      const card = document.createElement('div');
      card.className = 'wrong-item';

      const row1 = document.createElement('div');
      row1.className = 'wrong-row-1';

      const fname = document.createElement('span');
      fname.className = 'wrong-filename';
      setFileNameText(fname, item.name);

      const badge = document.createElement('span');
      badge.className = 'ans-badge ' + ansInfo.cls;
      const arrow = document.createElement('span');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = CHU.muiTenDapAn;
      badge.appendChild(arrow);
      if (ansInfo.icon) {
        const ico = document.createElement('span');
        ico.className = 'bc-ico';
        ico.setAttribute('aria-hidden', 'true');
        ico.textContent = ansInfo.icon;
        badge.appendChild(ico);
      }
      const ansTxt = document.createElement('span');
      ansTxt.textContent = ansInfo.text;
      badge.appendChild(ansTxt);

      row1.appendChild(fname);
      row1.appendChild(badge);

      const explain = document.createElement('div');
      explain.className = 'wrong-explain';
      explain.textContent = item.explain;

      card.appendChild(row1);
      card.appendChild(explain);
      list.appendChild(card);
    }

    elResWrongSection.appendChild(list);
  }

  function endGame() {
    if (!state.running) return;
    state.running = false;
    state.paused = false;
    state.inTransition = false;

    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    clearTimeout(state.transitionTimer);
    state.transitionTimer = null;
    clearTimeout(state.toastTimer);
    state.toastTimer = null;
    elToast.classList.remove('show');

    elModalTransition.classList.remove('active');
    elModalPause.classList.remove('active');
    elBeltWrapper.classList.remove('paused-anim');

    clearAllCards();

    let rankInfo;
    if (state.lives > 0 && state.score >= 4500) {
      rankInfo = CHU.xepHang.S;
      Sound.levelUp();
    } else if (state.lives > 0 && state.score >= 3200) {
      rankInfo = CHU.xepHang.A;
      Sound.levelUp();
    } else if (state.lives > 0 && state.score >= 2000) {
      rankInfo = CHU.xepHang.B;
    } else if (state.lives > 0) {
      rankInfo = CHU.xepHang.C_conMang;
    } else {
      rankInfo = CHU.xepHang.C_hetMang;
    }

    elResBadge.textContent = rankInfo.hang;
    elResBadge.className = 'rank-badge rank-' + rankInfo.hang;
    elResTitle.textContent = rankInfo.tieuDe;
    elResSub.textContent = rankInfo.phuDe;
    elResScore.textContent = formatNumber(state.score) + ' ' + CHU.donViDiem;
    elResCorrect.textContent = formatText(CHU.ketQuaDung, { dung: state.correctCount, tong: TOTAL_FILES });
    elResCombo.textContent = String(state.maxCombo);
    if (elResComboBox) {
      elResComboBox.setAttribute('aria-label', formatText(CHU.dungLienTiepAria, { so: state.maxCombo }));
    }

    renderWrongList();
    showScreen(elScreenResult);
    scrollToGame();
    focusSafely(elResTitle);
  }

  /* =========================================================================
     11. XỬ LÝ ĐỔI CỠ CỬA SỔ / XOAY MÀN HÌNH & ĐỔI TAB
     ========================================================================= */
  function handleResize() {
    updateHeaderOffset();
    if (!state.running) return;
    const newBeltW = elBeltWrapper.clientWidth;
    if (newBeltW <= 0) return;

    if (state.lastBeltWidth > 0 && newBeltW !== state.lastBeltWidth) {
      const ratio = newBeltW / state.lastBeltWidth;
      const maxSafeBeforeEdge = Math.max(8, newBeltW - 40);

      for (let i = 0; i < state.activeCards.length; i++) {
        const c = state.activeCards[i];
        if (c.isFlying || c.resolved) continue;

        if (!c.isDragging) {
          c.width = c.el.offsetWidth || c.width;
        }

        const wasOnBelt = c.x <= state.lastBeltWidth - 24;
        c.x = c.x * ratio;
        if (wasOnBelt && c.x > maxSafeBeforeEdge) {
          c.x = maxSafeBeforeEdge;
        }
        if (c.isDragging) {
          c.x = getSafeDragX(newBeltW, c.width, c.x);
        } else {
          c.el.style.left = c.x + 'px';
        }
      }
    }

    state.lastBeltWidth = newBeltW;
  }

  function handleVisibilityChange() {
    if (!document.hidden || !state.running) return;
    if (state.inTransition) {
      clearTimeout(state.transitionTimer);
      state.transitionTimer = null;
    } else if (!state.paused) {
      pauseGame();
    }
  }

  /* =========================================================================
     12. KHỞI TẠO & GẮN SỰ KIỆN
     ========================================================================= */
  function isEditableTarget(target) {
    if (!target) return false;
    const tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(target.isContentEditable);
  }

  function init() {
    updateHeaderOffset();
    if (elIntroAvatar) {
      elIntroAvatar.innerHTML = getMinhSVG(5) + '<span class="status-dot-off" aria-hidden="true"></span>';
    }

    elBtnStart.addEventListener('click', startGame);
    elBtnReplay.addEventListener('click', startGame);
    elBtnRestartPause.addEventListener('click', startGame);
    elBtnPause.addEventListener('click', togglePause);
    elBtnResume.addEventListener('click', resumeGame);
    elBtnMute.addEventListener('click', toggleMute);

    elBtnTransContinue.addEventListener('click', (e) => {
      e.stopPropagation();
      closeTransition();
    });

    elModalTransition.addEventListener('click', () => {
      closeTransition();
    });

    const bins = elBinsContainer.querySelectorAll('.sort-bin');
    for (let i = 0; i < bins.length; i++) {
      bins[i].addEventListener('click', function () {
        if (!state.running || state.paused || state.inTransition) return;
        Sound.init();
        const target = getTargetCard();
        if (target) {
          flyCardToBin(target, this.dataset.bin, this);
        }
      });
    }

    window.addEventListener('pointermove', onWindowPointerMove);
    window.addEventListener('pointerup', onWindowPointerUp);
    window.addEventListener('pointercancel', onWindowPointerCancel);
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    window.addEventListener('keydown', (e) => {
      if (!state.running) return;
      if (e.repeat) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isEditableTarget(e.target)) return;

      if (e.key === 'Escape') {
        if (!state.inTransition) {
          e.preventDefault();
          togglePause();
        }
        return;
      }

      if (state.paused || state.inTransition) return;

      const keyMap = { '1': 'primary', '2': 'secondary', '3': 'tertiary', '4': 'trash' };
      const binType = keyMap[e.key];
      if (!binType) return;

      const binEl = elBinsContainer.querySelector('.sort-bin[data-bin="' + binType + '"]:not(.hidden)');
      if (!binEl) return;

      e.preventDefault();
      Sound.init();
      const target = getTargetCard();
      if (target) {
        flyCardToBin(target, binType, binEl);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
