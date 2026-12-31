/*
 * © 2026 Nguyễn Thành Long (ga.edu.vn). Bảo lưu mọi quyền.
 * Vui lòng không sao chép, đăng lại hoặc bán khi chưa có đồng ý của tác giả.
 * Liên hệ: https://ga.edu.vn/lien-he.html
 */

(() => {
  'use strict';

  /* =========================================================================
     1. TOÀN BỘ CÂU CHỮ & DỮ LIỆU GAME (GOM TẠI ĐÂY ĐỂ DỄ DỊCH)
     ========================================================================= */
  const CHU = {
    dinhDangSo: 'vi-VN',
    donViDiem: 'điểm',
    bieuTuongDongHo: '⏰',
    bieuTuongLoaBat: '🔊',
    bieuTuongLoaTat: '🔇',
    traiTimCon: '❤️',
    traiTimMat: '🖤',
    muiTenDapAn: '→',
    bieuTuongTheVang: '⭐',
    nhanTheVang: 'Vàng',
    bieuTuongTheThuong: '📄',
    duoiMacDinh: 'FILE',
    bieuTuongDangChon: '🎯',
    dangChon: 'Đang chọn',
    bieuTuongComboX2: '⚡',
    comboX2: 'x2 Mắt thần',
    bieuTuongComboX15: '🔥',
    comboX15: 'x1.5 Combo',
    bieuTuongDung: '✅',
    bieuTuongSai: '❌',
    bieuTuongTroiMat: '⚠️',
    bieuTuongHoanHao: '🌟',
    bieuTuongKhongSai: '🎉',
    manHud: 'Màn {man}/{tong}',
    boDemFile: 'File: {daXuLy} / {tong}',
    chuyenManTieuDe: 'Màn {man} — {gio}',
    ketQuaDung: '{dung}/{tong}',
    nhanMang: 'Còn {con} trên {tong} mạng',
    nhanTatAm: 'Tắt âm thanh',
    nhanBatAm: 'Bật âm thanh',
    nhanTamDung: 'Tạm dừng',
    nhanTiepTuc: 'Tiếp tục',
    dungLienTiepAria: '{so} lần đúng liên tiếp',
    thongBaoDung: 'Chuẩn xác! +{diem} {donVi}',
    thongBaoDungNhanh: 'Chuẩn xác! +{diem} {donVi} (Thưởng nhanh +{thuong})',
    thongBaoSai: 'Sai rồi! Đáp án đúng: {dapAn} (-{tru} {donVi})',
    thongBaoTroiMat: 'Trôi mất file! (-1 mạng, -{tru} {donVi})',
    thongBaoManHoanHao: 'Màn hoàn hảo! +{thuong} {donVi} thưởng vượt ải',
    khongSaiFileNao: 'Không sai file nào! Bạn đã nắm vững cách phân loại Primary, Secondary và Tertiary.',
    tieuDeCanXemLai: 'Những file bạn cần xem lại ({so})',
    gio: {
      primary: { icon: '', text: 'Primary', cls: 'ans-primary' },
      secondary: { icon: '', text: 'Secondary', cls: 'ans-secondary' },
      tertiary: { icon: '', text: 'Tertiary', cls: 'ans-tertiary' },
      trash: { icon: '🗑️', text: 'Thùng Rác', cls: 'ans-trash' }
    },
    xepHang: {
      S: {
        hang: 'S',
        tieuDe: 'Trùm Gánh Team',
        phuDe: 'Cứu nhóm ngoạn mục trước 00:00, dư thời gian pha mì!'
      },
      A: {
        hang: 'A',
        tieuDe: 'Chuyên Gia Lọc Nguồn',
        phuDe: 'Nộp bài mượt mà, giảng viên gật gù khen ngợi!'
      },
      B: {
        hang: 'B',
        tieuDe: 'Sống Sót Phút 90',
        phuDe: 'Kịp giờ nộp bài nhưng hơi hú vía đấy nhé!'
      },
      C_conMang: {
        hang: 'C',
        tieuDe: 'Toang Cùng Minh "Lặn"',
        phuDe: 'Bạn đã nộp kịp giờ nhưng còn nhầm nhiều file. Bạn xem lại các file bên dưới rồi làm lại nhé!'
      },
      C_hetMang: {
        hang: 'C',
        tieuDe: 'Toang Cùng Minh "Lặn"',
        phuDe: 'Cổng nộp bài đã đóng mất rồi — bạn bấm Làm lại để lội ngược dòng nhé!'
      }
    }
  };

  const LEVELS = [
    {
      level: 1,
      clock: '23:55',
      speedMult: 1.0,
      hasTrash: false,
      shortStatus: 'Còn tỉnh táo',
      title: 'Màn 1: Lúc Minh còn tỉnh táo',
      introMsg: 'Khởi động nhẹ nhàng! Phân loại 5 nguồn cơ bản vào Primary / Secondary / Tertiary.',
      files: [
        {
          name: 'Bao_cao_noi_bo_Q3.pdf',
          desc: 'Số liệu doanh thu gốc của công ty',
          answer: 'primary',
          explain: 'Dữ liệu nội bộ gốc chưa công bố rộng rãi là Primary.'
        },
        {
          name: 'Luan_van_Thac_si_2025.pdf',
          desc: 'Công trình nghiên cứu gốc của học viên',
          answer: 'primary',
          explain: 'Luận văn công bố kết quả nghiên cứu lần đầu thuộc Primary.'
        },
        {
          name: 'Tap_chi_Journal_of_Business.pdf',
          desc: 'Bài báo học thuật đã bình duyệt & xuất bản',
          answer: 'secondary',
          explain: 'Bài báo đã qua bình duyệt và xuất bản trên tạp chí, nên cách phân loại này xếp vào Secondary.'
        },
        {
          name: 'Giao_trinh_Quan_tri_Kinh_doanh.pdf',
          desc: 'Sách tổng hợp kiến thức nền tảng',
          answer: 'secondary',
          explain: 'Sách giáo trình tổng hợp các nghiên cứu trước là Secondary.'
        },
        {
          name: 'Bach_khoa_toan_thu_Encyclopedia.link',
          desc: 'Tra cứu định nghĩa khái niệm tổng quan',
          answer: 'tertiary',
          explain: 'Bách khoa toàn thư giúp nắm khái niệm ban đầu là Tertiary.'
        }
      ]
    },
    {
      level: 2,
      clock: '23:56',
      speedMult: 1.3,
      hasTrash: false,
      shortStatus: 'Bắt đầu ngáp ngủ',
      title: 'Màn 2: Minh bắt đầu ngáp ngủ',
      introMsg: 'Băng chuyền tăng tốc x1.3! Tập trung phân biệt các nguồn học thuật mở rộng.',
      files: [
        {
          name: 'Sach_trang_Bo_Cong_Thuong.pdf',
          desc: 'White Paper & thống kê gốc từ Chính phủ',
          answer: 'primary',
          explain: 'Sách trắng và thống kê gốc từ cơ quan nhà nước là Primary.'
        },
        {
          name: 'Ky_yeu_Hoi_thao_Quoc_te_2026.pdf',
          desc: 'Công bố nghiên cứu lần đầu tại hội thảo',
          answer: 'primary',
          explain: 'Kỷ yếu hội thảo công bố nghiên cứu lần đầu thuộc Primary.'
        },
        {
          name: 'Bai_bao_The_Economist.link',
          desc: 'Báo chí phân tích, diễn giải lại dữ liệu gốc',
          answer: 'secondary',
          explain: 'Báo chí phân tích và diễn giải lại dữ liệu gốc là Secondary.'
        },
        {
          name: 'Sach_chuyen_khao_Marketing.pdf',
          desc: 'Sách xuất bản tổng hợp lý thuyết chuyên ngành',
          answer: 'secondary',
          explain: 'Sách chuyên khảo tổng hợp lý thuyết thuộc Secondary.'
        },
        {
          name: 'Chi_muc_Scopus_Index.xlsx',
          desc: 'Hệ thống chỉ mục tra cứu bài báo & trích dẫn',
          answer: 'tertiary',
          explain: 'Hệ thống chỉ mục dùng để tra cứu bài báo khác là Tertiary.'
        }
      ]
    },
    {
      level: 3,
      clock: '23:57',
      speedMult: 1.5,
      hasTrash: true,
      shortStatus: 'Bấm nhầm gửi rác!',
      title: 'Màn 3: Minh bấm nhầm nút gửi hàng loạt',
      introMsg: 'Báo động! Mở khóa giỏ thứ 4: 🗑️ Thùng Rác. Bạn bỏ link mạng xã hội và bài đăng ẩn danh không đủ chuẩn trích dẫn vào đó nhé!',
      files: [
        {
          name: 'Email_trao_doi_chuyen_gia.msg',
          desc: 'Trao đổi cá nhân & dữ liệu gốc chưa xuất bản',
          answer: 'primary',
          explain: 'Email trao đổi cá nhân chưa xuất bản là tài liệu gốc Primary.'
        },
        {
          name: 'Tu_dien_chuyen_nganh_Kinh_te.pdf',
          desc: 'Công cụ tra cứu thuật ngữ kinh tế học',
          answer: 'tertiary',
          explain: 'Từ điển chuyên ngành là công cụ tra cứu thuộc Tertiary.'
        },
        {
          name: 'Post_Facebook_Tam_su_nganh_Sale.link',
          desc: 'Bài đăng ý kiến cá nhân trên mạng xã hội',
          answer: 'trash',
          explain: 'Bài đăng ý kiến cá nhân trên mạng xã hội chưa qua kiểm chứng, không đủ chuẩn để trích dẫn trong phần tổng quan tài liệu.'
        },
        {
          name: 'Bai_phan_tich_Harvard_Business_Review.link',
          desc: 'Tạp chí chuyên ngành diễn giải lại nghiên cứu',
          answer: 'secondary',
          explain: 'Tạp chí chuyên ngành diễn giải lại nghiên cứu thuộc Secondary.'
        },
        {
          name: 'Video_TikTok_Meo_chot_don.mp4',
          desc: 'Video giải trí & kinh nghiệm cá nhân',
          answer: 'trash',
          explain: 'Video chia sẻ kinh nghiệm trên TikTok không đủ chuẩn để trích dẫn trong phần tổng quan tài liệu.'
        }
      ]
    },
    {
      level: 4,
      clock: '23:58',
      speedMult: 1.8,
      hasTrash: true,
      shortStatus: 'Hoa mắt toàn bẫy',
      title: 'Màn 4: Những cú lừa kinh điển',
      introMsg: 'Cẩn thận tốc độ x1.8! Đợt này toàn những nguồn sinh viên hay nhầm nhất (Google Scholar, Wikipedia...).',
      files: [
        {
          name: 'Google_Scholar_Search.link',
          desc: 'Công cụ tìm kiếm & chỉ mục bài báo học thuật',
          answer: 'tertiary',
          explain: 'Google Scholar là công cụ tìm kiếm/chỉ mục (Tertiary), không phải Secondary.'
        },
        {
          name: 'Ban_thao_chua_xuat_ban.docx',
          desc: 'Bản thảo nghiên cứu gốc chưa công bố',
          answer: 'primary',
          explain: 'Bản thảo chưa xuất bản (Unpublished manuscript) vẫn là nguồn gốc Primary.'
        },
        {
          name: 'Wikipedia_Service_Dominant_Logic.link',
          desc: 'Bách khoa toàn thư mở tra cứu khái niệm',
          answer: 'tertiary',
          explain: 'Wikipedia là bách khoa toàn thư (Tertiary), chỉ dùng xem khái niệm ban đầu.'
        },
        {
          name: 'Journal_of_Marketing_2025.pdf',
          desc: 'Bài báo đã xuất bản trên tạp chí uy tín',
          answer: 'secondary',
          explain: 'Theo cách phân loại dùng trong bài học, bài báo đã xuất bản trên tạp chí thuộc Secondary, dù tạp chí rất uy tín.'
        },
        {
          name: 'Blog_an_danh_Kinh_nghiem_kinh_doanh.link',
          desc: 'Bài viết ẩn danh, không bình duyệt',
          answer: 'trash',
          explain: 'Bài blog ẩn danh chưa qua bình duyệt, không đủ chuẩn để trích dẫn trong phần tổng quan tài liệu.'
        }
      ]
    },
    {
      level: 5,
      clock: '23:59',
      speedMult: 2.1,
      hasTrash: true,
      shortStatus: 'Gục trên bàn phím',
      title: 'Màn 5: Minh gục hẳn trên bàn phím',
      introMsg: 'Còn 60 giây! Tốc độ tối đa x2.1 — Săn ngay 2 ⭐ File vàng (+300 điểm) để chốt hạng S!',
      files: [
        {
          name: 'Du_lieu_khao_sat_tho_Excel.xlsx',
          desc: 'File vàng — Dữ liệu khảo sát thô chưa xử lý',
          answer: 'primary',
          isGold: true,
          explain: 'Dữ liệu khảo sát thô chưa qua xử lý là nguồn Primary thuần túy.'
        },
        {
          name: 'Muc_luc_thu_vien_Catalogue.link',
          desc: 'Danh mục tra cứu vị trí tài liệu thư viện',
          answer: 'tertiary',
          explain: 'Danh mục thư viện chỉ dùng để tìm vị trí tài liệu thuộc Tertiary.'
        },
        {
          name: 'Bai_review_tong_hop_Literature_2024.pdf',
          desc: 'File vàng — Bài tổng hợp phân tích nghiên cứu cũ',
          answer: 'secondary',
          isGold: true,
          explain: 'Bài báo tổng hợp (Review paper) phân tích lại nghiên cứu cũ là Secondary.'
        },
        {
          name: 'Comment_Reddit_Hoi_dap_Khoi_nghiep.link',
          desc: 'Bình luận diễn đàn ẩn danh',
          answer: 'trash',
          explain: 'Bình luận diễn đàn ẩn danh chưa được kiểm chứng, không đủ chuẩn để trích dẫn trong phần tổng quan tài liệu.'
        },
        {
          name: 'Bien_ban_phong_van_khach_hang.docx',
          desc: 'Bản ghi chép phỏng vấn gốc từ khách hàng',
          answer: 'primary',
          explain: 'Dữ liệu phỏng vấn gốc (Interview transcript) thuộc Primary.'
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
