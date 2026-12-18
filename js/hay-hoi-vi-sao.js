/*
 * © 2026 Nguyễn Thành Long (ga.edu.vn). Bảo lưu mọi quyền.
 * Vui lòng không sao chép, đăng lại hoặc bán khi chưa có đồng ý của tác giả.
 * Liên hệ: https://ga.edu.vn/lien-he.html
 */

(() => {
'use strict';

// =====================================================================
// 1. DỮ LIỆU 4 MÀN CHƠI (MÀN 0 HƯỚNG DẪN + 3 HỒ SƠ CHÍNH)
// =====================================================================
const CASES = [
    {
        id: 0,
        isTutorial: true,
        tabLabel: '🎓 Hướng dẫn',
        badge: '🎓 Màn tập chơi (Không tính điểm)',
        title: 'Vì sao cục đá lại nổi trên mặt nước?',
        phenomenon: 'Bỏ cục đá vào ly trà đá thấy nó nổi phềnh lên — ai cũng bảo "tại cục đá nhẹ chứ sao!"',
        illus: `<svg viewBox="0 0 64 64" width="52" height="52">
            <path d="M16 14 L20 56 L44 56 L48 14 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
            <path d="M18 28 L20 54 L44 54 L46 28 Z" fill="#38bdf8" opacity="0.65"/>
            <rect x="23" y="20" width="16" height="14" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="2" transform="rotate(-10 31 27)"/>
            <rect x="33" y="23" width="11" height="10" rx="2" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.8" transform="rotate(14 38 28)"/>
        </svg>`,
        stepLabels: [
            'Bước 1: Khi nước đóng băng',
            'Bước 2: Thể tích thay đổi',
            'Bước 3: Kết quả nổi lên'
        ],
        cards: [
            {
                id: 't_1', step: 0, isTrap: false,
                text: 'Khi nước đóng băng, các phân tử nước xếp thành khung rỗng có nhiều khoảng trống hơn lúc lỏng.'
            },
            {
                id: 't_2', step: 1, isTrap: false,
                text: 'Vì có nhiều khoảng trống nên cùng một lượng nước, cục đá phồng to ra và loãng (nhẹ) hơn nước lỏng.'
            },
            {
                id: 't_3', step: 2, isTrap: false,
                text: 'Vật nhẹ hơn (khối lượng riêng nhỏ hơn) nước thì sẽ bị lực đẩy của nước nâng nổi lên trên.'
            },
            {
                id: 't_x1', step: -1, isTrap: true,
                text: 'Vì trong tủ lạnh có quạt thổi nhiều không khí vào trong cục đá.',
                roast: 'Ngộ nhận! Cục đá nổi do cấu trúc phân tử nước tự giãn ra, không phải do tủ lạnh bơm hơi vào đâu.'
            },
            {
                id: 't_x2', step: -1, isTrap: true,
                text: 'Vì cục đá lạnh quá nên nước ấm ở dưới đẩy nó lên cho đỡ rét.',
                roast: 'Ngộ nhận! Nước không biết lạnh hay rét đâu, nó đẩy cục đá lên chỉ vì cục đá nhẹ hơn nước thôi.'
            }
        ],
        twist: 'Hầu hết các chất khi đông đặc đều co lại rồi chìm xuống. Nước lại khác, nó là ngoại lệ hiếm hoi nở ra và nổi lên. Nhờ vậy, nhiều hồ xứ lạnh không đóng băng từ đáy, nên cá vẫn sống sót qua mùa đông.',
        spirit: '<b class="cau-chot">Ngoại lệ thường là manh mối đáng dừng lại nhất.</b> Nhờ thắc mắc vì sao nước lại khác số đông, người ta mới hiểu ra cấu trúc đặc biệt của nó. Cả lớp điểm thấp trừ một bạn cũng vậy. Đừng vội bảo do may mắn, cứ xem cách bạn ấy học đã.'
    },
    {
        id: 1,
        isTutorial: false,
        tabLabel: '🍎 1. Táo Đỏ',
        badge: '📌 Hồ sơ #1',
        title: 'Vì sao ta thấy quả táo màu đỏ?',
        phenomenon: 'Ai cũng bảo "thì tại quả táo có sẵn màu đỏ chứ sao!" — khoan đã, có thật vậy không?',
        illus: `<svg viewBox="0 0 64 64" width="52" height="52">
            <path d="M32 16 C32 9 38 7 41 8" stroke="#78350f" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M33 13 C38 8 46 10 46 15 C41 18 35 16 33 13 Z" fill="#22c55e"/>
            <path d="M32 18 C20 15 11 26 14 40 C17 52 25 56 32 53 C39 56 47 52 50 40 C53 26 44 15 32 18 Z" fill="#ef4444"/>
            <ellipse cx="23" cy="29" rx="4" ry="7" fill="#fca5a5" opacity="0.6" transform="rotate(-18 23 29)"/>
        </svg>`,
        stepLabels: [
            'Bước 1: Ánh sáng chạm táo',
            'Bước 2: Cơ chế trong mắt',
            'Bước 3: Sự thật bất ngờ'
        ],
        cards: [
            {
                id: 'c1_1', step: 0, isTrap: false,
                text: 'Ánh sáng chiếu vào quả táo: vỏ táo hút phần lớn các màu khác, hắt lại chủ yếu ánh sáng đỏ vào mắt ta.'
            },
            {
                id: 'c1_2', step: 1, isTrap: false,
                text: 'Tế bào trong mắt nhận tia sáng đỏ đó rồi đổi thành tín hiệu điện chạy thẳng lên não.'
            },
            {
                id: 'c1_3', step: 2, isTrap: false,
                text: 'Bộ não nhận tín hiệu điện rồi tự "tô màu đỏ" trong đầu để ta phân biệt quả táo với vật khác.'
            },
            {
                id: 'c1_x1', step: -1, isTrap: true,
                text: 'Màu đỏ dính sẵn trên vỏ táo, tắt đèn tối om nó vẫn tự phát màu đỏ.',
                roast: 'Ngộ nhận! Tắt đèn tối om thì quả táo thành màu đen thui — không có ánh sáng thì không có màu!'
            },
            {
                id: 'c1_x2', step: -1, isTrap: true,
                text: 'Vì mắt người tự bắn tia laser đỏ chiếu thẳng vào quả táo.',
                roast: 'Ngộ nhận! Mắt người không phải Siêu nhân đâu, mắt chỉ nhận ánh sáng chứ không bắn tia ra ngoài.'
            }
        ],
        twist: 'Nghe thì hơi lạ, nhưng màu đỏ không nằm sẵn trên vỏ táo. Ánh sáng dội vào mắt, rồi não bạn mới tạo ra cảm nhận đó. Rọi quả táo ấy dưới đèn chỉ có tia xanh lá, nó sẽ trông gần như đen sẫm.',
        spirit: '<b class="cau-chot">"Sự thật" sẽ thay đổi khi góc nhìn của bạn thay đổi.</b> Cùng quả táo đó, nhà vật lý đo ánh sáng dội ra, còn người mù màu lại thấy khác bạn. Vậy nên cứ nói rõ mình đang nhìn từ góc nào. Một tiết học "hay" với giảng viên có thể khác hẳn sinh viên.'
    },
    {
        id: 2,
        isTutorial: false,
        tabLabel: '☀️ 2. Mặt Trời',
        badge: '📌 Hồ sơ #2',
        title: 'Vì sao mặt trời lại phát sáng?',
        phenomenon: 'Ai cũng tưởng "Mặt trời là một quả cầu lửa khổng lồ đang cháy!" — nhưng ngoài vũ trụ làm gì có Oxy?',
        illus: `<svg viewBox="0 0 64 64" width="52" height="52">
            <circle cx="32" cy="32" r="15" fill="#f59e0b"/>
            <circle cx="32" cy="32" r="10" fill="#fde047"/>
            <g stroke="#fbbf24" stroke-width="3" stroke-linecap="round">
                <line x1="32" y1="6" x2="32" y2="12"/><line x1="32" y1="52" x2="32" y2="58"/>
                <line x1="6" y1="32" x2="12" y2="32"/><line x1="52" y1="32" x2="58" y2="32"/>
                <line x1="14" y1="14" x2="18" y2="18"/><line x1="46" y1="46" x2="50" y2="50"/>
                <line x1="50" y1="14" x2="46" y2="18"/><line x1="18" y1="46" x2="14" y2="50"/>
            </g>
        </svg>`,
        stepLabels: [
            'Bước 1: Lực ép ở tâm',
            'Bước 2: Phản ứng xảy ra',
            'Bước 3: Ánh sáng tỏa ra'
        ],
        cards: [
            {
                id: 'c2_1', step: 0, isTrap: false,
                text: 'Mặt trời siêu nặng nên lực hút cực mạnh, ép chặt khí Hydro ở tâm nóng tới 15 triệu độ C.'
            },
            {
                id: 'c2_2', step: 1, isTrap: false,
                text: 'Bị ép quá mạnh, các hạt Hydro dính gộp vào nhau thành Heli (phản ứng nhiệt hạch), không cần Oxy.'
            },
            {
                id: 'c2_3', step: 2, isTrap: false,
                text: 'Mỗi lần gộp hạt như vậy sẽ giải phóng năng lượng khổng lồ, tỏa ra thành ánh sáng và sức nóng.'
            },
            {
                id: 'c2_x1', step: -1, isTrap: true,
                text: 'Mặt trời chứa hàng tỷ tấn than đá và khí gas đang cháy hừng hực.',
                roast: 'Ngộ nhận! Nếu đốt bằng than đá thì Mặt trời đã tắt ngóm từ hàng tỷ năm trước rồi.'
            },
            {
                id: 'c2_x2', step: -1, isTrap: true,
                text: 'Vì Mặt trời xoay quá nhanh nên cọ xát với không khí ngoài vũ trụ tạo ra lửa.',
                roast: 'Ngộ nhận! Ngoài vũ trụ là chân không, làm gì có không khí đâu mà cọ xát!'
            }
        ],
        twist: 'Mặt Trời KHÔNG cháy như ngọn lửa bếp gas. Nó là một khối khí cực nóng, hoạt động giống lò phản ứng nhiệt hạch tự nhiên. Không cần đến oxy, nó vẫn tỏa ra năng lượng lớn hơn kiểu đốt cháy thông thường rất nhiều.',
        spirit: '<b class="cau-chot">Kinh nghiệm đúng ở chỗ này không tự động đúng ở chỗ khác.</b> Quy tắc "cháy cần oxy" đúng với bếp gas, nhưng vào lõi Mặt Trời thì điều kiện đã đổi hẳn. Thử nghĩ xem, một mô hình kinh doanh thành công ở nước ngoài vẫn dễ thất bại nếu bê nguyên sang thị trường khác.'
    },
    {
        id: 3,
        isTutorial: false,
        tabLabel: '🌤️ 3. Trời Xanh',
        badge: '📌 Hồ sơ #3',
        title: 'Vì sao bầu trời lại có màu xanh?',
        phenomenon: 'Nhiều người hay bảo "chắc bầu trời phản chiếu màu xanh của nước biển" — nghe hợp lý đấy, nhưng có đúng không?',
        illus: `<svg viewBox="0 0 64 64" width="52" height="52">
            <rect x="6" y="10" width="52" height="44" rx="10" fill="#38bdf8"/>
            <circle cx="44" cy="22" r="7" fill="#fde047"/>
            <path d="M16 42 C12 42 10 38 13 35 C14 31 19 29 23 31 C26 27 33 28 35 33 C39 33 41 37 39 40 C38 42 36 42 34 42 Z" fill="#ffffff"/>
        </svg>`,
        stepLabels: [
            'Bước 1: Ánh nắng đi tới',
            'Bước 2: Va vào khí quyển',
            'Bước 3: Màu mắt ta thấy'
        ],
        cards: [
            {
                id: 'c3_1', step: 0, isTrap: false,
                text: 'Ánh nắng mặt trời trông màu trắng nhưng thật ra là trộn chung của 7 màu cầu vồng (đỏ, cam, vàng, lục, lam...).'
            },
            {
                id: 'c3_2', step: 1, isTrap: false,
                text: 'Khi chiếu qua bầu khí quyển, tia màu xanh dương có bước sóng ngắn nên dễ va vào phân tử khí và văng tung tóe khắp nơi.'
            },
            {
                id: 'c3_3', step: 2, isTrap: false,
                text: 'Tia xanh dương văng khắp bầu trời rồi chiếu vào mắt ta, nên ngước lên đâu ta cũng thấy nền trời xanh.'
            },
            {
                id: 'c3_x1', step: -1, isTrap: true,
                text: 'Vì mặt biển màu xanh nên hắt ngược lên làm bầu trời xanh theo.',
                roast: 'Ngộ nhận! Ngược lại mới đúng — biển xanh một phần là do phản chiếu bầu trời, chứ giữa sa mạc không có biển trời vẫn xanh!'
            },
            {
                id: 'c3_x2', step: -1, isTrap: true,
                text: 'Vì khí Oxy trong không khí vốn có màu xanh dương sẵn.',
                roast: 'Ngộ nhận! Nếu không khí có màu xanh sẵn thì căn phòng bạn đang ngồi cũng phải xanh lè rồi.'
            }
        ],
        twist: 'Không khí gần như trong suốt, chẳng hề có màu xanh. Trời xanh là vì ánh sáng xanh lam dễ bị khí quyển tản ra khắp nơi hơn nhiều màu khác. Trên Mặt Trăng gần như không có khí quyển, nên bầu trời đen kịt ngay cả giữa ban ngày!',
        spirit: '<b class="cau-chot">Hai thứ xuất hiện cùng nhau chưa chắc cái này gây ra cái kia.</b> Nhiều người tưởng biển làm trời xanh, thật ra biển xanh một phần là nhờ phản chiếu bầu trời. Sinh viên ngồi bàn đầu thường điểm cao hơn, hay là vì thường người chăm mới chọn ngồi bàn đầu?'
    }
];

const TONG_KET = `
    <p><b class="cau-chot">Làm nghiên cứu là biết không ngừng đặt câu hỏi tại sao.</b></p>
    <p>Mỗi màn bạn vừa đi qua đều bắt đầu bằng một câu trả lời nghe rất xuôi tai: đá nhẹ hơn nước, táo vốn màu đỏ, Mặt Trời đang cháy, bầu trời phản chiếu màu biển. Nghe qua tưởng vậy là xong.</p>
    <p>Nhưng chỉ cần hỏi tiếp một câu tại sao, mọi thứ lại hiện ra rất khác. Nước hóa ra là một ngoại lệ. Màu quả táo lại phụ thuộc vào góc nhìn. Vào đến lõi Mặt Trời, bối cảnh đổi hẳn nên kinh nghiệm quen thuộc không còn đúng nữa. Còn chuyện trời và biển, hai thứ luôn đi cùng nhau chưa chắc cái này đã gây ra cái kia.</p>
    <p>Lần tới, khi nghe một lời giải thích có vẻ đáng tin cậy, bạn cứ thử hỏi thêm một lần tại sao nữa xem nào.</p>
`;

// =====================================================================
// 2. ÂM THANH WEB AUDIO API (OFFLINE, KHÔNG CẦN FILE NGOÀI)
// =====================================================================
let audioCtx = null;
let soundOn = true;

function ensureAudio() {
    try {
        if (!audioCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    } catch (e) {}
}

function toggleSound() {
    soundOn = !soundOn;
    document.getElementById('btn-sound').textContent = soundOn ? '🔊' : '🔇';
}

function playTone(type, f1, f2, dur, vol = 0.08, delay = 0) {
    if (!soundOn) return;
    try {
        ensureAudio();
        if (!audioCtx) return;
        const t = audioCtx.currentTime + delay;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(f1, t);
        osc.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + dur);
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + dur);
    } catch (e) {}
}

function sfxPin() { playTone('triangle', 640, 340, 0.07, 0.09); }
function sfxUnpin() { playTone('sine', 360, 200, 0.07, 0.06); }
function sfxScan(i) { playTone('sine', 420 + i * 110, 520 + i * 110, 0.14, 0.06); }
function sfxOk() { playTone('triangle', 740, 987, 0.14, 0.09); }
function sfxWarn() { playTone('triangle', 330, 260, 0.16, 0.08); }
function sfxSnap() {
    playTone('sawtooth', 220, 75, 0.22, 0.1);
    playTone('square', 140, 60, 0.18, 0.07, 0.03);
}
function sfxWin() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playTone('triangle', f, f * 1.01, 0.24, 0.09, i * 0.08);
    });
}

// =====================================================================
// 3. TRẠNG THÁI GAME, ĐIỂM & ĐỒNG HỒ (OPTION B)
// =====================================================================
let currentCaseIdx = 0; // Mặc định mở Màn 0: Hướng dẫn
let solvedCases = [false, false, false, false];
let caseScores = [0, null, null, null];
let casePotential = [0, 100, 100, 100];
let caseAttempts = [0, 0, 0, 0];
let totalElapsedSec = 0;
let timerInterval = null;
let isGuideOpen = false;

let shuffledCards = [];
let selectedIds = [null, null, null];
let cardStatus = {}; // { [cardId]: 'correct' | 'misplaced' | 'trap' }
let isScanning = false;
let isWon = false;
let lastAddedIdx = -1;
let mousePos = null;

const isDesktopHover = () => window.innerWidth > 680 && window.matchMedia('(hover: hover)').matches;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function getCard(id) {
    if (id === null || id === undefined) return null;
    return shuffledCards.find(c => c.id === id) || null;
}

function getSelectedCount() {
    return selectedIds.filter(id => id !== null).length;
}

function getFirstEmptySlot() {
    return selectedIds.indexOf(null);
}

function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getTotalScore() {
    return (caseScores[1] || 0) + (caseScores[2] || 0) + (caseScores[3] || 0);
}

function isTimerActive() {
    const resModal = document.getElementById('modal-result');
    const resOpen = resModal ? resModal.classList.contains('show') : false;
    return currentCaseIdx >= 1 && !solvedCases[currentCaseIdx] && !isWon && !isGuideOpen && !resOpen;
}

function updateHUD() {
    const scoreEl = document.getElementById('hud-score');
    const timerEl = document.getElementById('hud-timer');
    if (scoreEl) scoreEl.textContent = `🏆 ${getTotalScore()}/360`;
    if (timerEl) {
        timerEl.textContent = `⏱️ ${formatTime(totalElapsedSec)}`;
        timerEl.classList.toggle('paused', !isTimerActive());
    }
}

function ensureTimerLoop() {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
        if (isTimerActive()) {
            totalElapsedSec++;
            updateHUD();
        }
    }, 1000);
}

function showScoreToast(text, isPlus) {
    const layer = document.getElementById('score-toast-layer');
    if (!layer) return;
    const el = document.createElement('div');
    el.className = `score-toast ${isPlus ? 'plus' : 'minus'}`;
    el.textContent = text;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1200);
}

function getResearcherRank(score) {
    if (score >= 330) {
        return {
            title: '🏆 Giáo Sư "Khoan Đã!"',
            desc: 'Không gì qua mắt được, sẵn sàng đi phản biện tạp chí.'
        };
    }
    if (score >= 250) {
        return {
            title: '🔎 Thám Tử Khoa Học',
            desc: 'Tư duy sắc bén, chỉ hơi xước nhẹ vài cú lừa.'
        };
    }
    if (score >= 150) {
        return {
            title: '🧪 Thực Tập Sinh Phản Biện',
            desc: 'Đã biết nghi ngờ, nhưng thỉnh thoảng vẫn tin lời đồn.'
        };
    }
    return {
        title: '🤡 Chuyên Gia "Nghe Đồn"',
        desc: 'Rất nhiệt tình bấm thử, đề nghị đọc kỹ đề trước khi ký tên!'
    };
}

function resetAllProgress() {
    solvedCases = [false, false, false, false];
    caseScores = [0, null, null, null];
    casePotential = [0, 100, 100, 100];
    caseAttempts = [0, 0, 0, 0];
    totalElapsedSec = 0;
    loadCase(1);
    updateHUD();
}

// =====================================================================
// 4. HƯỚNG DẪN & CHUYỂN MÀN
// =====================================================================
function openGuide() {
    ensureAudio();
    isGuideOpen = true;
    document.getElementById('modal-guide').classList.add('show');
    const guideCard = document.querySelector('#modal-guide .modal-card');
    if (guideCard) guideCard.scrollTop = 0;
    updateHUD();
}

function closeGuide() {
    ensureAudio();
    isGuideOpen = false;
    document.getElementById('modal-guide').classList.remove('show');
    updateHUD();
    requestAnimationFrame(() => drawStrings(false));
}

function loadCase(idx) {
    if (isScanning) return;
    currentCaseIdx = idx;
    const c = CASES[idx];

    shuffledCards = shuffle(c.cards);
    selectedIds = [null, null, null];
    cardStatus = {};
    isWon = false;
    lastAddedIdx = -1;

    document.getElementById('phenom-illus').innerHTML = c.illus;
    document.getElementById('phenom-badge').textContent = c.badge;
    document.getElementById('phenom-title').textContent = c.title;
    document.getElementById('phenom-desc').textContent = c.phenomenon;
    document.getElementById('modal-result').classList.remove('show');

    updateTabs();
    renderCards();
    syncCards();
    renderSteps();
    updateTutorialGuidance();
    updateButtons();
    updateHUD();
    requestAnimationFrame(() => drawStrings(false));
}

function resetCurrentSelection() {
    if (isScanning) return;
    ensureAudio();
    selectedIds = [null, null, null];
    cardStatus = {};
    isWon = false;
    lastAddedIdx = -1;
    sfxUnpin();
    syncCards();
    renderSteps();
    updateTutorialGuidance();
    updateButtons();
    requestAnimationFrame(() => drawStrings(false));
}

function keepCorrectCards() {
    if (isScanning || isWon) return;
    ensureAudio();
    selectedIds = selectedIds.map(id => (id !== null && cardStatus[id] === 'correct') ? id : null);
    Object.keys(cardStatus).forEach(id => {
        if (cardStatus[id] !== 'correct') delete cardStatus[id];
    });
    lastAddedIdx = -1;
    sfxUnpin();
    syncCards();
    renderSteps();
    updateTutorialGuidance();
    updateButtons();
    requestAnimationFrame(() => drawStrings(false));
}

function updateTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        const i = parseInt(btn.dataset.case, 10);
        btn.classList.toggle('active', i === currentCaseIdx);
        btn.innerHTML = `${CASES[i].tabLabel}${solvedCases[i] ? '<span class="done-tick">✓</span>' : ''}`;
    });
}

// =====================================================================
// 5. DẪN ĐƯỜNG TƯƠNG TÁC CHO MÀN 0
// =====================================================================
function getTutorialTargetCardId() {
    if (currentCaseIdx !== 0 || isWon || isScanning) return null;
    for (let i = 0; i < 3; i++) {
        const cid = selectedIds[i];
        if (cid === null) continue;
        const card = getCard(cid);
        if (!card || card.isTrap || card.step !== i) {
            return 'DEVIATED';
        }
    }
    const nextSlot = getFirstEmptySlot();
    if (nextSlot === -1) return 'READY';
    const nextCard = shuffledCards.find(c => !c.isTrap && c.step === nextSlot);
    return nextCard ? nextCard.id : null;
}

function updateTutorialGuidance() {
    const banner = document.getElementById('tutorial-banner');
    const btnCheck = document.getElementById('btn-check');
    btnCheck.classList.remove('tutorial-ready');

    document.querySelectorAll('.clue-card').forEach(el => el.classList.remove('tutorial-hint'));

    if (currentCaseIdx !== 0) {
        banner.classList.remove('show');
        return;
    }

    banner.classList.add('show');
    if (isWon) {
        banner.textContent = '🎉 Tuyệt vời! Bạn đã nắm vững cách chơi. Hãy chuyển sang Hồ sơ 1: Táo Đỏ nhé!';
        return;
    }

    const target = getTutorialTargetCardId();
    const nextSlot = getFirstEmptySlot();
    if (target === 'DEVIATED') {
        banner.textContent = "💡 Bạn vừa thử nối 1 thẻ khác! Cứ bấm thử 'Kiểm tra dây nối' để xem chuyện gì xảy ra, hoặc bấm lại thẻ đó để tháo dây nhé.";
        if (getSelectedCount() === 3) btnCheck.classList.add('tutorial-ready');
    } else if (target === 'READY') {
        banner.textContent = "✅ Đủ 3 dây rồi! Giờ bấm nút '🔍 Kiểm tra dây nối' đang sáng ở dưới để phá án nào!";
        btnCheck.classList.add('tutorial-ready');
    } else if (nextSlot === 0) {
        banner.textContent = '👋 Màn tập chơi: Hãy bấm vào thẻ đang nhấp nháy viền vàng bên dưới để kéo sợi dây đỏ đầu tiên (Bước 1)!';
        if (target) {
            const el = document.querySelector(`.clue-card[data-id="${target}"]`);
            if (el) el.classList.add('tutorial-hint');
        }
    } else if (nextSlot === 1) {
        banner.textContent = '👏 Chuẩn rồi! Sợi dây đỏ đã nối xong Bước 1. Giờ bấm tiếp thẻ đang nhấp nháy để nối Bước 2 nhé!';
        if (target) {
            const el = document.querySelector(`.clue-card[data-id="${target}"]`);
            if (el) el.classList.add('tutorial-hint');
        }
    } else if (nextSlot === 2) {
        banner.textContent = '🔥 Quá mượt! Còn 1 thẻ cuối cùng đang sáng — bấm vào để hoàn thành Bước 3!';
        if (target) {
            const el = document.querySelector(`.clue-card[data-id="${target}"]`);
            if (el) el.classList.add('tutorial-hint');
        }
    }
}

// =====================================================================
// 6. RENDER 3 BƯỚC & 5 THẺ
// =====================================================================
function renderSteps() {
    const c = CASES[currentCaseIdx];
    const track = document.getElementById('steps-track');
    track.innerHTML = '';

    const nextEmptyIdx = getFirstEmptySlot();

    for (let i = 0; i < 3; i++) {
        const slot = document.createElement('div');
        slot.className = 'step-slot';

        const cid = selectedIds[i];
        const st = cid !== null ? cardStatus[cid] : null;
        let preview = 'Chạm 1 thẻ...';
        let pClass = 'step-preview empty';
        let tag = 'Chờ';

        if (cid !== null) {
            const card = getCard(cid);
            preview = card ? card.text : '';
            pClass = 'step-preview';
            if (st === 'correct') { slot.classList.add('correct'); tag = '✓ Chuẩn'; }
            else if (st === 'misplaced') { slot.classList.add('misplaced'); tag = '⚠ Đổi chỗ'; }
            else if (st === 'trap') { slot.classList.add('filled'); tag = '✗ Bẫy'; }
            else { slot.classList.add('filled'); tag = `Thẻ #${i + 1}`; }
        } else if (i === nextEmptyIdx && !isWon) {
            slot.classList.add('next-target');
            tag = 'Đang chọn';
        }

        slot.innerHTML = `
            <div class="step-slot-top">
                <span class="step-role">${c.stepLabels[i]}</span>
                <span class="step-tag">${tag}</span>
            </div>
            <div class="${pClass}">${preview}</div>
        `;
        track.appendChild(slot);

        if (i < 2) {
            const arrow = document.createElement('div');
            arrow.className = 'step-arrow';
            arrow.textContent = '→';
            track.appendChild(arrow);
        }
    }
}

function renderCards() {
    const grid = document.getElementById('cards-grid');
    grid.innerHTML = '';

    shuffledCards.forEach(card => {
        const el = document.createElement('article');
        el.className = 'clue-card';
        el.dataset.id = card.id;
        el.onclick = () => onCardClick(card.id);

        el.innerHTML = `
            <div class="pushpin" id="pin-${card.id}"></div>
            <span class="hint-pill">👆 Bấm vào đây</span>
            <span class="order-badge" id="badge-${card.id}"></span>
            <p class="card-text">${card.text}</p>
            <div class="card-status-pill" id="pill-${card.id}"></div>
            <div class="trap-stamp">NGỘ NHẬN!</div>
        `;
        grid.appendChild(el);
    });
}

function syncCards() {
    shuffledCards.forEach(card => {
        const el = document.querySelector(`.clue-card[data-id="${card.id}"]`);
        if (!el) return;
        const badge = document.getElementById(`badge-${card.id}`);
        const pill = document.getElementById(`pill-${card.id}`);

        const pos = selectedIds.indexOf(card.id);
        const st = cardStatus[card.id];

        el.classList.remove('selected', 'status-correct', 'status-misplaced', 'status-trap', 'locked');
        pill.textContent = '';

        if (pos !== -1) {
            el.classList.add('selected');
            badge.textContent = `${pos + 1}`;
        } else {
            badge.textContent = '';
        }

        if (st === 'correct') {
            el.classList.add('status-correct', 'locked');
            pill.textContent = '✓ Chuẩn mạch!';
        } else if (st === 'misplaced') {
            el.classList.add('status-misplaced');
            pill.textContent = '⚠ Đúng thẻ, sai thứ tự';
        } else if (st === 'trap') {
            el.classList.add('status-trap');
        }
    });
}

function updateButtons() {
    const btnCheck = document.getElementById('btn-check');
    const btnKeep = document.getElementById('btn-keep');
    const cnt = getSelectedCount();
    btnCheck.textContent = `🔍 Kiểm tra dây nối (${cnt}/3)`;
    btnCheck.disabled = isScanning || isWon || cnt !== 3;

    const hasCorrect = selectedIds.some(id => id !== null && cardStatus[id] === 'correct');
    const hasBad = selectedIds.some(id => id !== null && (cardStatus[id] === 'trap' || cardStatus[id] === 'misplaced'));
    btnKeep.classList.toggle('show', !isWon && !isScanning && hasCorrect && hasBad);
}

function onCardClick(cardId) {
    if (isScanning || isWon || !cardId) return;
    ensureAudio();

    const pos = selectedIds.indexOf(cardId);
    if (pos !== -1) {
        if (cardStatus[cardId] !== 'correct') {
            selectedIds[pos] = null;
            delete cardStatus[cardId];
            lastAddedIdx = -1;
            sfxUnpin();
            syncCards();
            renderSteps();
            updateTutorialGuidance();
            updateButtons();
            requestAnimationFrame(() => drawStrings(false));
        }
        return;
    }

    const emptyIdx = getFirstEmptySlot();
    if (emptyIdx !== -1) {
        delete cardStatus[cardId];
        selectedIds[emptyIdx] = cardId;
        lastAddedIdx = emptyIdx;
        sfxPin();
        syncCards();
        renderSteps();
        updateTutorialGuidance();
        updateButtons();
        requestAnimationFrame(() => drawStrings(true));
    }
}

// =====================================================================
// 7. VẼ DÂY ĐỎ SVG (RÃNH TRÁI 52px TRÊN MOBILE & LƯỚI TRÊN DESKTOP)
// =====================================================================
function getPinCenter(pinEl, boardRect) {
    const r = pinEl.getBoundingClientRect();
    return {
        x: r.left - boardRect.left + r.width / 2,
        y: r.top - boardRect.top + r.height / 2
    };
}

function buildCurve(p1, p2, isMobile) {
    if (isMobile) {
        const dy = Math.abs(p2.y - p1.y);
        const bend = Math.min(44, Math.max(16, 14 + dy * 0.14));
        const ctrlX = Math.max(5, Math.min(p1.x, p2.x) - bend);
        const cp1y = p1.y + (p2.y - p1.y) * 0.25;
        const cp2y = p1.y + (p2.y - p1.y) * 0.75;
        return {
            d: `M ${p1.x} ${p1.y} C ${ctrlX} ${cp1y}, ${ctrlX} ${cp2y}, ${p2.x} ${p2.y}`
        };
    } else {
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const dist = Math.hypot(dx, dy);
        const sag = Math.min(42, Math.max(14, dist * 0.15));
        const cp1x = p1.x + dx * 0.28;
        const cp1y = p1.y + dy * 0.22 + sag;
        const cp2x = p1.x + dx * 0.72;
        const cp2y = p1.y + dy * 0.78 + sag;
        return {
            d: `M ${p1.x} ${p1.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`
        };
    }
}

function drawStrings(animateLatest = false) {
    const svg = document.getElementById('string-svg');
    const board = document.getElementById('board-area');
    if (!svg || !board) return;

    const w = board.scrollWidth;
    const h = board.scrollHeight;
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

    svg.innerHTML = `
        <defs>
            <filter id="red-glow" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#ef4444" flood-opacity="0.55"/>
            </filter>
            <filter id="green-glow" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#10b981" flood-opacity="0.6"/>
            </filter>
            <filter id="amber-glow" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#f59e0b" flood-opacity="0.55"/>
            </filter>
        </defs>
    `;

    const boardRect = board.getBoundingClientRect();
    const originPin = document.getElementById('pin-origin');
    if (!originPin) return;

    const isMobile = window.innerWidth <= 680;
    let prevPt = getPinCenter(originPin, boardRect);

    selectedIds.forEach((cid, idx) => {
        if (cid === null) {
            prevPt = null;
            return;
        }
        const targetPin = document.getElementById(`pin-${cid}`);
        if (!targetPin) {
            prevPt = null;
            return;
        }
        const currPt = getPinCenter(targetPin, boardRect);
        if (prevPt) {
            const st = cardStatus[cid];
            const curve = buildCurve(prevPt, currPt, isMobile);

            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.setAttribute('id', `wire-${idx}`);
            path.setAttribute('d', curve.d);
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke-width', '3.5');
            path.setAttribute('stroke-linecap', 'round');

            if (st === 'correct') {
                path.setAttribute('stroke', '#10b981');
                path.setAttribute('filter', 'url(#green-glow)');
            } else if (st === 'misplaced') {
                path.setAttribute('stroke', '#f59e0b');
                path.setAttribute('filter', 'url(#amber-glow)');
            } else if (st === 'trap') {
                path.setAttribute('stroke', '#ef4444');
                path.setAttribute('stroke-dasharray', '10 12');
                path.setAttribute('opacity', '0.65');
            } else {
                path.setAttribute('stroke', '#ef4444');
                path.setAttribute('filter', 'url(#red-glow)');
            }

            svg.appendChild(path);

            if (animateLatest && idx === lastAddedIdx && st !== 'trap' && typeof path.getTotalLength === 'function') {
                const len = path.getTotalLength();
                path.style.strokeDasharray = len;
                path.style.strokeDashoffset = len;
                path.getBoundingClientRect();
                path.style.transition = 'stroke-dashoffset 0.28s cubic-bezier(0.22, 1, 0.36, 1)';
                path.style.strokeDashoffset = '0';
            }

            const knot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            knot.setAttribute('cx', currPt.x);
            knot.setAttribute('cy', currPt.y);
            knot.setAttribute('r', '4');
            knot.setAttribute('fill', st === 'correct' ? '#34d399' : st === 'misplaced' ? '#fbbf24' : '#fca5a5');
            svg.appendChild(knot);
        }

        prevPt = currPt;
    });

    const nextEmptyIdx = getFirstEmptySlot();
    if (isDesktopHover() && mousePos && !isScanning && !isWon && nextEmptyIdx !== -1) {
        const prevCid = nextEmptyIdx === 0 ? null : selectedIds[nextEmptyIdx - 1];
        const previewStartPin = nextEmptyIdx === 0
            ? originPin
            : (prevCid !== null ? document.getElementById(`pin-${prevCid}`) : null);
        if (previewStartPin) {
            const previewCurve = buildCurve(getPinCenter(previewStartPin, boardRect), mousePos, false);
            const preview = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            preview.setAttribute('id', 'wire-preview');
            preview.setAttribute('d', previewCurve.d);
            preview.setAttribute('fill', 'none');
            preview.setAttribute('stroke', 'rgba(239, 68, 68, 0.55)');
            preview.setAttribute('stroke-width', '2.5');
            preview.setAttribute('stroke-dasharray', '7 6');
            preview.setAttribute('stroke-linecap', 'round');
            svg.appendChild(preview);
        }
    }
}

function animatePulse(wireIdx, duration = 340) {
    return new Promise(resolve => {
        if (selectedIds[wireIdx] == null) {
            resolve();
            return;
        }
        const svg = document.getElementById('string-svg');
        const path = document.getElementById(`wire-${wireIdx}`);
        if (!svg || !path || typeof path.getTotalLength !== 'function') {
            resolve();
            return;
        }
        const totalLen = path.getTotalLength();
        const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('r', '7');
        dot.setAttribute('fill', '#fef08a');
        dot.setAttribute('stroke', '#ffffff');
        dot.setAttribute('stroke-width', '2.5');
        svg.appendChild(dot);

        const start = performance.now();
        function step(now) {
            const p = Math.min(1, (now - start) / duration);
            const pt = path.getPointAtLength(totalLen * p);
            dot.setAttribute('cx', pt.x);
            dot.setAttribute('cy', pt.y);
            if (p < 1) requestAnimationFrame(step);
            else { dot.remove(); resolve(); }
        }
        requestAnimationFrame(step);
    });
}

function spawnSnapSparks(wireIdx) {
    if (selectedIds[wireIdx] == null) return;
    const svg = document.getElementById('string-svg');
    const path = document.getElementById(`wire-${wireIdx}`);
    if (!svg || !path || typeof path.getTotalLength !== 'function') return;

    const mid = path.getPointAtLength(path.getTotalLength() * 0.5);
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    svg.appendChild(g);

    const sparks = [];
    for (let i = 0; i < 14; i++) {
        const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
        const speed = 2.2 + Math.random() * 3.5;
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', mid.x);
        c.setAttribute('cy', mid.y);
        c.setAttribute('r', 2.5 + Math.random() * 2.5);
        c.setAttribute('fill', i % 2 === 0 ? '#fde047' : '#ef4444');
        g.appendChild(c);
        sparks.push({ el: c, x: mid.x, y: mid.y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1 });
    }

    function anim() {
        let alive = false;
        sparks.forEach(s => {
            s.x += s.vx;
            s.y += s.vy;
            s.vy += 0.15;
            s.life -= 0.045;
            if (s.life > 0) {
                alive = true;
                s.el.setAttribute('cx', s.x);
                s.el.setAttribute('cy', s.y);
                s.el.setAttribute('opacity', s.life);
            }
        });
        if (alive) requestAnimationFrame(anim);
        else g.remove();
    }
    requestAnimationFrame(anim);
}

// =====================================================================
// 8. KIỂM TRA DÂY NỐI & TÍNH ĐIỂM
// =====================================================================
async function checkConnections() {
    if (isScanning || isWon || getSelectedCount() !== 3) return;
    ensureAudio();

    isScanning = true;
    lastAddedIdx = -1;
    updateTutorialGuidance();
    updateButtons();
    drawStrings(false);

    const isScoredCase = currentCaseIdx >= 1 && !solvedCases[currentCaseIdx];
    if (isScoredCase) {
        caseAttempts[currentCaseIdx]++;
    }

    const issues = [];
    let allCorrect = true;
    let hitTrap = false;
    let roundPenalty = 0;

    for (let i = 0; i < 3; i++) {
        const cid = selectedIds[i];
        const card = cid !== null ? getCard(cid) : null;
        if (!card) {
            allCorrect = false;
            continue;
        }
        sfxScan(i);
        await animatePulse(i, 340);

        if (card.isTrap) {
            allCorrect = false;
            hitTrap = true;
            roundPenalty += 20;
            cardStatus[cid] = 'trap';
            sfxSnap();
            spawnSnapSparks(i);
            issues.push({
                type: 'trap',
                text: `<strong>Thẻ #${i + 1} (NGỘ NHẬN! ${isScoredCase ? '-20đ' : ''}):</strong> ${card.roast}`
            });
        } else if (card.step === i) {
            cardStatus[cid] = 'correct';
            sfxOk();
        } else {
            allCorrect = false;
            roundPenalty += 10;
            cardStatus[cid] = 'misplaced';
            sfxWarn();
            issues.push({
                type: 'warn',
                text: `<strong>Thẻ #${i + 1} (Sai thứ tự ${isScoredCase ? '-10đ' : ''}):</strong> Ý này đúng nhưng đang nối nhầm bước. Hãy xếp lại cho đúng mạch nhé!`
            });
        }

        syncCards();
        renderSteps();
        drawStrings(false);
        await sleep(140);
    }

    isScanning = false;

    if (allCorrect) {
        isWon = true;
        let earnedNow = null;
        let firstTryBonus = false;

        if (isScoredCase) {
            firstTryBonus = caseAttempts[currentCaseIdx] === 1;
            earnedNow = casePotential[currentCaseIdx] + (firstTryBonus ? 20 : 0);
            caseScores[currentCaseIdx] = earnedNow;
            showScoreToast(firstTryBonus ? `+${earnedNow}đ (Phát đầu!)` : `+${earnedNow}đ`, true);
        }

        solvedCases[currentCaseIdx] = true;
        sfxWin();
        updateTabs();
        updateTutorialGuidance();
        updateButtons();
        updateHUD();
        launchConfetti();
        setTimeout(() => showWinModal(earnedNow, firstTryBonus), 420);
        return;
    }

    if (isScoredCase && roundPenalty > 0) {
        casePotential[currentCaseIdx] = Math.max(20, casePotential[currentCaseIdx] - roundPenalty);
        showScoreToast(`-${roundPenalty}đ`, false);
    }

    if (hitTrap) {
        const wrap = document.getElementById('app-wrap');
        wrap.classList.remove('screen-shake');
        void wrap.offsetWidth;
        wrap.classList.add('screen-shake');
    }

    updateTutorialGuidance();
    updateButtons();
    updateHUD();
    setTimeout(() => showRoastModal(issues), 220);
}

function resetResultScroll() {
    const scrollEl = document.getElementById('modal-result-scroll');
    if (scrollEl) scrollEl.scrollTop = 0;
    const cardEl = document.getElementById('modal-result-card');
    if (cardEl) cardEl.scrollTop = 0;
}

function showRoastModal(issues) {
    const card = document.getElementById('modal-result-card');
    card.className = 'modal-card roast';
    document.getElementById('res-emoji').textContent = '💥';
    document.getElementById('res-title').textContent = 'Đứt dây rồi!';
    document.getElementById('res-subtitle').textContent = 'Xem chỗ bị hở logic bên dưới để nối lại nhé:';

    let html = '<ul class="roast-list">';
    issues.forEach(it => {
        html += `<li class="roast-item ${it.type === 'warn' ? 'warn' : ''}">${it.text}</li>`;
    });
    html += '</ul>';
    document.getElementById('res-body').innerHTML = html;

    const btn = document.getElementById('res-btn');
    btn.className = 'modal-btn';
    btn.textContent = '✨ Giữ thẻ đúng, tháo thẻ sai';
    btn.onclick = () => {
        document.getElementById('modal-result').classList.remove('show');
        keepCorrectCards();
        updateHUD();
    };

    document.getElementById('modal-result').classList.add('show');
    resetResultScroll();
    updateHUD();
}

function showWinModal(earnedNow = null, firstTryBonus = false) {
    const c = CASES[currentCaseIdx];
    const mainAllDone = solvedCases[1] && solvedCases[2] && solvedCases[3];
    const card = document.getElementById('modal-result-card');

    let bodyHtml = '';

    if (c.isTutorial) {
        card.className = 'modal-card win';
        document.getElementById('res-emoji').textContent = '🧊🎉';
        document.getElementById('res-title').textContent = 'Hoàn thành Màn Hướng Dẫn!';
        document.getElementById('res-subtitle').textContent = c.title;
        bodyHtml = `
            <div class="info-box">
                <strong>⚡ Sự thật bất ngờ</strong>
                ${c.twist}
            </div>
            <div class="info-box spirit">
                <strong>🔬 Tinh thần Nghiên cứu khoa học</strong>
                ${c.spirit}
            </div>
        `;
    } else {
        card.className = 'modal-card win';
        document.getElementById('res-emoji').textContent = '🎉';
        document.getElementById('res-title').textContent = 'Phá án chuẩn xác!';
        document.getElementById('res-subtitle').textContent = c.title;

        const scoreText = earnedNow !== null
            ? (firstTryBonus ? `🏆 +${earnedNow} điểm (Thưởng +20đ phát đầu!)` : `🏆 +${earnedNow} điểm`)
            : `🏆 Đã lưu: ${caseScores[currentCaseIdx] || 0} điểm`;

        bodyHtml = `
            <div style="text-align:center;">
                <span class="case-score-badge">${scoreText}</span>
            </div>
            <div class="info-box">
                <strong>⚡ Sự thật bất ngờ</strong>
                ${c.twist}
            </div>
            <div class="info-box spirit">
                <strong>🔬 Tinh thần Nghiên cứu khoa học</strong>
                ${c.spirit}
            </div>
        `;
    }

    document.getElementById('res-body').innerHTML = bodyHtml;

    const btn = document.getElementById('res-btn');
    btn.className = 'modal-btn green';

    if (c.isTutorial) {
        btn.textContent = '🚀 Vào Vụ Án 1: Táo Đỏ →';
        btn.onclick = () => loadCase(1);
    } else if (mainAllDone) {
        btn.textContent = '🎓 Nhận Thẻ Nhà Nghiên Cứu →';
        btn.onclick = () => showGrandModal();
    } else {
        let nextIdx = currentCaseIdx < 3 ? currentCaseIdx + 1 : 1;
        for (let k = 1; k <= 3; k++) {
            if (!solvedCases[k]) { nextIdx = k; break; }
        }
        btn.textContent = `Sang hồ sơ tiếp theo → (${CASES[nextIdx].tabLabel})`;
        btn.onclick = () => loadCase(nextIdx);
    }

    document.getElementById('modal-result').classList.add('show');
    resetResultScroll();
    updateHUD();
}

function showGrandModal() {
    const totalScore = getTotalScore();
    const rank = getResearcherRank(totalScore);
    const card = document.getElementById('modal-result-card');

    card.className = 'modal-card grand';
    document.getElementById('res-emoji').textContent = '🎓🏆';
    document.getElementById('res-title').textContent = 'THẺ NHÀ NGHIÊN CỨU';
    document.getElementById('res-subtitle').textContent = 'Chụp màn hình thẻ này để khoe điểm đua top trên lớp nhé!';

    document.getElementById('res-body').innerHTML = `
        <div class="researcher-card">
            <div class="rc-header">
                <span>HÃY HỎI VÌ SAO?</span>
                <span>CHỨNG NHẬN HOÀN THÀNH</span>
            </div>
            <div class="rc-stats">
                <div class="rc-stat-box">
                    <div class="rc-stat-label">🏆 Tổng điểm</div>
                    <div class="rc-stat-val">${totalScore} / 360</div>
                </div>
                <div class="rc-stat-box">
                    <div class="rc-stat-label">⏱️ Tổng thời gian</div>
                    <div class="rc-stat-val time">${formatTime(totalElapsedSec)}</div>
                </div>
            </div>
            <div class="rc-rank-box">
                <div class="rc-rank-title">${rank.title}</div>
                <div class="rc-rank-desc">${rank.desc}</div>
            </div>
            <div class="rc-breakdown">
                <div class="rc-mini">
                    <div class="rc-mini-name">🍎 Táo Đỏ</div>
                    <div class="rc-mini-score">${caseScores[1] || 0}đ</div>
                </div>
                <div class="rc-mini">
                    <div class="rc-mini-name">☀️ Mặt Trời</div>
                    <div class="rc-mini-score">${caseScores[2] || 0}đ</div>
                </div>
                <div class="rc-mini">
                    <div class="rc-mini-name">🌤️ Trời Xanh</div>
                    <div class="rc-mini-score">${caseScores[3] || 0}đ</div>
                </div>
            </div>
        </div>
        <div class="info-box spirit">
            <strong>🔬 Tổng kết</strong>
            ${TONG_KET}
        </div>
    `;

    const btn = document.getElementById('res-btn');
    btn.className = 'modal-btn green';
    btn.textContent = '🔄 Chơi lại từ đầu (Reset điểm & giờ)';
    btn.onclick = () => resetAllProgress();

    document.getElementById('modal-result').classList.add('show');
    resetResultScroll();
    updateHUD();
}

// =====================================================================
// 9. PHÁO HOA CONFETTI
// =====================================================================
let confetti = [];
let confettiLooping = false;

function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#facc15', '#10b981', '#ef4444', '#38bdf8', '#f472b6', '#ffffff'];
    confetti = Array.from({ length: 95 }, () => ({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        w: 7 + Math.random() * 6,
        h: 5 + Math.random() * 5,
        vx: (Math.random() - 0.5) * 4,
        vy: 2.8 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.2,
        col: colors[Math.floor(Math.random() * colors.length)],
        life: 1
    }));

    if (confettiLooping) return;
    confettiLooping = true;

    function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;
        confetti.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.vr;
            if (p.y > canvas.height * 0.72) p.life -= 0.025;
            if (p.life > 0 && p.y < canvas.height + 24) {
                alive = true;
                ctx.save();
                ctx.globalAlpha = Math.max(0, p.life);
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.col;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            }
        });
        if (alive) requestAnimationFrame(tick);
        else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            confettiLooping = false;
        }
    }
    requestAnimationFrame(tick);
}

// =====================================================================
// 10. KHỞI TẠO AN TOÀN KHI DOM SẴN SÀNG
// =====================================================================
document.addEventListener('DOMContentLoaded', () => {
    const boardEl = document.getElementById('board-area');
    if (boardEl) {
        boardEl.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse' || !isDesktopHover()) {
                mousePos = null;
                return;
            }
            const rect = boardEl.getBoundingClientRect();
            mousePos = { x: e.clientX - rect.left, y: e.clientY - rect.top };
            if (!isScanning && !isWon && getSelectedCount() < 3) {
                drawStrings(false);
            }
        });

        boardEl.addEventListener('pointerleave', () => {
            if (mousePos) {
                mousePos = null;
                drawStrings(false);
            }
        });

        if (window.ResizeObserver) {
            new ResizeObserver(() => requestAnimationFrame(() => drawStrings(false)))
                .observe(boardEl);
        }
    }

    window.addEventListener('resize', () => requestAnimationFrame(() => drawStrings(false)));

    ensureTimerLoop();
    loadCase(0); // Render ngay Màn 0: Hướng dẫn
});

window.toggleSound = toggleSound;
window.openGuide = openGuide;
window.closeGuide = closeGuide;
window.loadCase = loadCase;
window.resetCurrentSelection = resetCurrentSelection;
window.keepCorrectCards = keepCorrectCards;
window.checkConnections = checkConnections;
})();
