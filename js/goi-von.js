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

  const SHARE_URL = 'https://ga.edu.vn/cong-cu/goi-von-60-giay.html';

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
      role: 'Khách hàng VIP',
      tag: 'ĐỐI TÁC LỚN',
      text: '“Anh trả gấp đôi nếu bên em làm thêm tính năng xuất báo cáo theo phong thủy trong tuần này.”',
      left: { label: 'Từ chối thẳng', effects: { cash: -10, morale: 10 } },
      right: { label: 'Nhận luôn', effects: { cash: 18, product: -12, morale: -15 } }
    },
    {
      id: 'intern_meme',
      avatar: '🧢',
      role: 'Intern Gen Z',
      tag: 'MARKETING',
      text: '“Em vừa lỡ đăng nhầm ảnh meme chê sếp lên fanpage công ty, đang viral 50k like rồi sếp ơi!”',
      left: { label: 'Xóa ngay & xin lỗi', effects: { users: -10, morale: -10 } },
      right: { label: 'Đẩy trend luôn', effects: { users: 18, product: -10, morale: 8 } }
    },
    {
      id: 'cto_debt',
      avatar: '👨‍💻',
      role: 'CTO',
      tag: 'KỸ THUẬT',
      text: '“Code đang như mớ bòng bong, cho team 2 tuần dừng ra tính năng mới để viết lại không là toang.”',
      left: { label: 'Ép chạy tiếp', effects: { product: -14, morale: -10, users: 10 }, triggers: 'chain_server_crash' },
      right: { label: 'Duyệt viết lại', effects: { product: 18, cash: -10, users: -10 } }
    },
    {
      id: 'vc_layoff',
      avatar: '🦈',
      role: 'Nhà đầu tư VC',
      tag: 'QUỸ ĐẦU TƯ',
      text: '“Cắt giảm 20% nhân sự đi thì quỹ mới giải ngân đợt tiếp theo trong tháng này.”',
      left: { label: 'Giữ người', effects: { cash: -16, morale: 16 } },
      right: { label: 'Sa thải', effects: { cash: 18, morale: -18, product: -8 } }
    },
    {
      id: 'cofounder_pricewar',
      avatar: '🔥',
      role: 'Co-founder',
      tag: 'KINH DOANH',
      text: '“Đối thủ vừa giảm giá 50% đốt tiền giành khách, mình có chơi khô máu giảm theo không?”',
      left: { label: 'Giữ nguyên giá', effects: { users: -15, cash: 10 } },
      right: { label: 'Chơi tới bến', effects: { users: 18, cash: -18 } }
    },
    {
      id: 'vc_aiblockchain',
      avatar: '🦈',
      role: 'Nhà đầu tư VC',
      tag: 'PITCHING',
      text: '“Trend đang là AI. Mai pitching em cứ gắn thêm chữ ‘AI Blockchain’ vào slide đi, code tính sau!”',
      left: { label: 'Nói thật sản phẩm', effects: { cash: -8, product: 12, morale: 8 } },
      right: { label: 'Chém gió tới nóc', effects: { cash: 16, product: -12, users: 8 }, triggers: 'chain_ai_audit' }
    },
    {
      id: 'intern_db',
      avatar: '🧢',
      role: 'Intern Gen Z',
      tag: 'SỰ CỐ',
      text: '“Em vừa lỡ tay xóa nhầm database khách hàng thật thay vì bản test... nhưng có bản backup từ tuần trước.”',
      left: { label: 'Tự xử lý âm thầm', effects: { product: -12, users: -14, morale: -8 } },
      right: { label: 'Công khai xin lỗi & đền bù', effects: { cash: -14, users: 10, morale: 10 } }
    },
    {
      id: 'cofounder_kol',
      avatar: '🔥',
      role: 'Co-founder',
      tag: 'TRUYỀN THÔNG',
      text: '“Có một KOL triệu view đòi 100 triệu để review app, nhưng gần đây bạn này hay dính phốt.”',
      left: { label: 'Bỏ qua', effects: { cash: 8, users: -8 } },
      right: { label: 'Chốt deal ngay', effects: { cash: -15, users: 18, morale: -8 } }
    },
    {
      id: 'hr_remote',
      avatar: '📋',
      role: 'Kế toán / HR',
      tag: 'VẬN HÀNH',
      text: '“Tiền thuê văn phòng tăng 30%, hay mình chuyển sang làm Remote 100% để tiết kiệm?”',
      left: { label: 'Giữ văn phòng', effects: { cash: -14, product: 10 } },
      right: { label: 'Remote toàn tập', effects: { cash: 14, morale: 12, product: -10 } }
    },
    {
      id: 'vip_debt',
      avatar: '💎',
      role: 'Khách hàng VIP',
      tag: 'CÔNG NỢ',
      text: '“Bên anh kẹt dòng tiền, cho anh nợ thanh toán hợp đồng sang quý sau nhé, anh hứa!”',
      left: { label: 'Cắt dịch vụ ngay', effects: { users: -14, cash: 8 } },
      right: { label: 'Cho nợ để giữ mối', effects: { cash: -15, users: 14 } }
    },
    {
      id: 'cto_poach',
      avatar: '👨‍💻',
      role: 'CTO',
      tag: 'NHÂN SỰ',
      text: '“Công ty lớn vừa mời em về làm lương gấp đôi. Sếp tăng lương hoặc chia thêm cổ phần không?”',
      left: { label: 'Chúc em may mắn', effects: { product: -18, morale: -12, cash: 10 } },
      right: { label: 'Gồng mình tăng lương', effects: { cash: -16, product: 14, morale: 12 } }
    },
    {
      id: 'cofounder_pr',
      avatar: '🔥',
      role: 'Co-founder',
      tag: 'BÁO CHÍ',
      text: '“Báo chí muốn phỏng vấn mình với tiêu đề ‘Startup Việt chuẩn bị đánh bại ông lớn ngoại’.”',
      left: { label: 'Từ chối khéo', effects: { product: 8, users: -8 } },
      right: { label: 'Lên báo gáy luôn', effects: { users: 16, product: -8, morale: 10 } }
    },
    {
      id: 'hr_dalat',
      avatar: '📋',
      role: 'Kế toán / HR',
      tag: 'VĂN HÓA',
      text: '“Team OT 3 tuần liên tục rồi, mọi người đang rủ nhau đi Đà Lạt xả stress 3 ngày.”',
      left: { label: 'Hứa thưởng sau', effects: { morale: -16, product: 10 } },
      right: { label: 'Bao trọn gói đi luôn', effects: { cash: -14, morale: 18, product: -8 } }
    },
    {
      id: 'vc_advisor',
      avatar: '🦈',
      role: 'Nhà đầu tư VC',
      tag: 'QUẢN TRỊ',
      text: '“Quỹ muốn cử một cố vấn sang ngồi họp chung mỗi sáng thứ Hai để ‘hỗ trợ’ điều hành.”',
      left: { label: 'Từ chối khéo', effects: { cash: -10, morale: 12 } },
      right: { label: 'Chào đón nhiệt tình', effects: { cash: 14, morale: -14, product: 8 } }
    }
  ];

  const FINAL_CARD = {
    id: 'final_series_a',
    avatar: '🏆',
    role: 'Nhà đầu tư VC',
    tag: 'THẺ CUỐI • SERIES A',
    text: '“Chốt deal Series A! Nhưng quỹ đòi định giá thấp hơn 30% so với mức bạn mong muốn.”',
    left: { label: 'Cứng rắn giữ giá', effects: { cash: -12, morale: 12, product: 8 } },
    right: { label: 'Ký luôn lấy tiền', effects: { cash: 16, morale: -10, users: 10 } }
  };

  const CHAIN_CARDS = {
    chain_server_crash: {
      id: 'chain_server_crash',
      isChain: true,
      avatar: '🚨',
      role: 'SỰ CỐ KHẨN CẤP',
      tag: 'HẬU QUẢ NỢ KỸ THUẬT',
      text: '“SẬP SERVER BLACK FRIDAY! Hệ thống đứng hình đúng lúc khách đổ vào mua hàng.”',
      left: { label: 'Tắt app bảo trì', effects: { users: -18, product: 10, morale: -8 } },
      right: { label: 'Đốt tiền thuê gấp server', effects: { cash: -18, users: 10, product: -8 } }
    },
    chain_ai_audit: {
      id: 'chain_ai_audit',
      isChain: true,
      avatar: '🕵️',
      role: 'Nhà đầu tư VC',
      tag: 'HẬU QUẢ CHÉM GIÓ',
      text: '“Bên quỹ vừa cử chuyên gia AI sang kiểm tra mã nguồn ‘AI Blockchain’ của em chiều nay!”',
      left: { label: 'Thú nhận thật', effects: { cash: -16, product: 10, morale: 8 } },
      right: { label: 'Code gấp bản demo giả', effects: { product: -16, morale: -14, cash: 10 } }
    }
  };

  const ENDINGS = {
    cash_low: {
      emoji: '💸',
      win: false,
      title: 'Kẻ Đốt Tiền Vĩ Đại',
      desc: 'Tài khoản công ty còn đúng 12.000đ, không đủ mua ly trà đá cho cả team.',
      lesson: {
        concept: 'Quản trị dòng tiền',
        text: 'Doanh nghiệp vẫn hết tiền dù có doanh thu hay lãi nếu tiền về chậm hơn tốc độ chi. Bạn cần theo dõi tiền mặt thực có để luôn biết công ty còn đủ tiền dùng mấy tháng.',
        question: 'Khi khách lớn xin nợ sang quý sau, bạn cân nhắc điều gì trước khi đồng ý?'
      }
    },
    cash_high: {
      emoji: '🪑',
      win: false,
      title: 'CEO Bù Nhìn',
      desc: 'Gọi vốn quá đà, cổ phần bị pha loãng, Hội đồng quản trị biểu quyết đá bạn khỏi ghế CEO.',
      lesson: {
        concept: 'Pha loãng cổ phần',
        text: 'Gọi vốn bằng cổ phần thường làm giảm tỷ lệ sở hữu của người sáng lập, gọi quá nhiều thì dễ mất quyền quyết định. Bạn chỉ nên gọi vừa đủ cho mục tiêu từng chặng để giữ quyền kiểm soát.',
        question: 'Bạn sẵn sàng nhượng quyền quyết định nào khi quỹ đề nghị cử cố vấn ngồi họp chung?'
      }
    },
    product_low: {
      emoji: '🐛',
      win: false,
      title: 'Chúa Tể Bug',
      desc: 'App lag như mạng cá mập cắn cáp, người dùng xóa app chỉ sau 3 giây trải nghiệm.',
      lesson: {
        concept: 'Nợ kỹ thuật',
        text: 'Ép tiến độ và bỏ qua chất lượng giúp xong việc nhanh, nhưng lỗi âm thầm tích tụ thành nợ. Dành thời gian dọn lỗi sớm giúp bạn tránh cái giá đắt khi hệ thống sập giữa lúc cao điểm.',
        question: 'Ở dự án hiện tại, phần làm tạm nào bạn cần sửa trước khi nó gây sự cố?'
      }
    },
    product_high: {
      emoji: '🎨',
      win: false,
      title: 'Nghệ Sĩ Code Dạo',
      desc: 'Mải mê tối ưu hoàn hảo từng dòng code, quên bán hàng, thị trường lặng lẽ bỏ qua bạn.',
      lesson: {
        concept: 'Sản phẩm khả dụng tối thiểu (MVP)',
        text: 'Nhiều nhóm mải hoàn thiện từng chi tiết theo ý mình trước khi cho khách hàng chạm vào sản phẩm. Đưa ra sớm một bản đơn giản đủ dùng sẽ cho bạn phản hồi thật trước khi dồn thêm công sức.',
        question: 'Ý tưởng bạn đang làm cần bỏ bớt tính năng nào để khách thử được sớm hơn?'
      }
    },
    morale_low: {
      emoji: '🚪',
      win: false,
      title: 'Sếp Độc Tài',
      desc: 'Nhân sự đồng loạt nộp đơn nghỉ việc sáng thứ Hai, còn mình bạn ngồi trực fanpage.',
      lesson: {
        concept: 'Giữ chân nhân sự',
        text: 'Làm quá sức kéo dài khiến người giỏi cũng rời đi, và tìm người thay thường tốn cả tiền lẫn thời gian. Bạn cần sắp xếp khối lượng hợp lý để giữ nhịp làm việc đủ bền cho cả nhóm.',
        question: 'Sau đợt chạy nước rút kéo dài, bạn làm gì để nhóm hồi sức và gắn bó?'
      }
    },
    morale_high: {
      emoji: '🧋',
      win: false,
      title: 'Chủ Tịch Công Đoàn',
      desc: 'Công ty biến thành câu lạc bộ trà chiều, ai cũng vui vẻ nhưng không ai chịu làm việc.',
      lesson: {
        concept: 'Văn hóa trách nhiệm',
        text: 'Không khí vui vẻ là điểm cộng lớn, nhưng thiếu mục tiêu chung sẽ khiến cả nhóm dễ làm cầm chừng. Đội ngũ vừa vui vừa hiệu quả khi bạn thống nhất kết quả cần đạt và trách nhiệm từng người.',
        question: 'Chuyển sang làm từ xa hoàn toàn, bạn đo trách nhiệm mỗi người bằng tiêu chí nào?'
      }
    },
    users_low: {
      emoji: '👻',
      win: false,
      title: 'Startup Vô Hình',
      desc: 'Doanh thu bằng 0, chỉ có mẹ bạn và 2 người bạn thân tải app ủng hộ.',
      lesson: {
        concept: 'Kiểm chứng nhu cầu',
        text: 'Lời khen từ người thân dễ khiến bạn tưởng có nhu cầu, dù ngoài thị trường chưa ai chịu mua. Trò chuyện trực tiếp với khách lạ và thử bán sớm sẽ cho biết nhu cầu có thật hay không.',
        question: 'Ngoài người quen, bạn đã nói chuyện với bao nhiêu khách hàng tiềm năng trong tháng vừa qua?'
      }
    },
    users_high: {
      emoji: '⭐',
      win: false,
      title: 'Nạn Nhân Của Sự Nổi Tiếng',
      desc: 'Khách tăng sốc làm sập hệ thống thanh toán, cộng đồng mạng đồng loạt đánh giá 1 sao.',
      lesson: {
        concept: 'Năng lực mở rộng',
        text: 'Khách tăng đột biến nhờ truyền thông dễ làm hỏng trải nghiệm khi năng lực phục vụ chưa theo kịp. Muốn tăng trưởng bền, bạn cần chuẩn bị hạ tầng và nhân sự trước mỗi đợt kéo khách lớn.',
        question: 'Giả sử khách tăng vọt sau một bài truyền thông, khâu nào bên bạn quá tải trước?'
      }
    },
    timeout: {
      emoji: '😴',
      win: false,
      title: 'Chậm Chân Mất Deal',
      desc: 'Hết 60 giây! Nhà đầu tư đã ngủ gật vì bạn cân nhắc quá lâu.',
      lesson: {
        concept: 'Tốc độ ra quyết định',
        text: 'Kinh doanh hiếm khi đủ dữ liệu, nên chờ mọi thứ thật chắc chắn thường làm cơ hội vuột mất. Việc sửa lại được thì bạn nên chốt nhanh, chỉ quyết định khó đảo ngược mới cần chậm lại cân nhắc.',
        question: 'Có quyết định nhỏ nào trong tuần này bạn đang chần chừ dù hoàn toàn sửa lại được?'
      }
    },
    win: {
      emoji: '🦄',
      win: true,
      title: 'Kỳ Lân Bất Tử',
      desc: 'Chốt thành công vòng gọi vốn Series A, startup của bạn chính thức cất cánh!',
      lesson: {
        concept: 'Cân bằng nguồn lực',
        text: 'Cân bằng tiền, sản phẩm, nhân sự và khách hàng giúp công ty đứng vững và gọi được vốn. Có vốn rồi, phần khó là dùng tiền cho đúng và đáp ứng kỳ vọng của nhà đầu tư.',
        question: 'Trước lựa chọn ký ngay hay giữ giá ở thẻ cuối, bạn ưu tiên yếu tố nào?'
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
      els.timerText.textContent = 'Thư giãn';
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

    els.progressText.textContent = `Thẻ ${state.cardIndex + 1}/${state.totalCards}`;
    els.cardAvatar.textContent = card.avatar;
    els.cardRole.textContent = card.role;

    els.cardTag.textContent = card.tag;
    if (card.isChain) {
      els.cardTag.appendChild(document.createTextNode(' '));
      const badge = document.createElement('span');
      badge.className = 'gv-chain-badge';
      badge.textContent = 'CHUỖI';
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

    announce(`Thẻ ${state.cardIndex + 1}/${state.totalCards}. ${card.role}: ${card.text}`);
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
    const timeStr = state.mode === 'timed' ? `${state.timeLeft.toFixed(1)}s` : 'Thư giãn';

    els.endEmoji.textContent = ending.emoji;
    els.endEmoji.classList.toggle('gv-lose', !ending.win);
    els.endStatus.textContent = ending.win ? 'CHỐT DEAL THÀNH CÔNG' : 'KHỞI NGHIỆP THẤT BẠI';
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
      ['💵 Tiền', `${state.stats.cash}%`],
      ['🚀 Sản phẩm', `${state.stats.product}%`],
      ['❤️ Tinh thần', `${state.stats.morale}%`],
      ['👥 Khách', `${state.stats.users}%`]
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
    const timeStr = state.mode === 'timed' ? `${state.timeLeft.toFixed(1)}s` : 'Chế độ Thư Giãn';
    const text = [
      '🚀 GỌI VỐN 60 GIÂY',
      `${state.lastEnding.emoji} Danh hiệu: ${state.lastEnding.title}`,
      `🃏 Vượt qua: ${cardsSurvived}/${state.totalCards} thẻ (${timeStr})`,
      `💵 ${state.stats.cash}% | 🚀 ${state.stats.product}% | ❤️ ${state.stats.morale}% | 👥 ${state.stats.users}%`,
      'Bạn có trụ nổi qua 15 tình huống khởi nghiệp không?',
      SHARE_URL
    ].join('\n');

    const copied = await copyText(text);
    if (copied) {
      showToast('✅ Đã sao chép kết quả vào bộ nhớ tạm!');
    } else {
      showToast('⚠️ Không thể tự động sao chép.');
    }
  });
})();
