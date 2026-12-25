/* English version of js/hay-hoi-vi-sao.js. The code is identical; only the text differs. */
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
        tabLabel: '🎓 Tutorial',
        badge: '🎓 Practice round (Unscored)',
        title: 'Why does an ice cube float on water?',
        phenomenon: 'Drop an ice cube into a glass of water and it floats to the top. Many people say ice is lighter than water, but if ice is made of water, why is it lighter?',
        illus: `<svg viewBox="0 0 64 64" width="52" height="52">
            <path d="M16 14 L20 56 L44 56 L48 14 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
            <path d="M18 28 L20 54 L44 54 L46 28 Z" fill="#38bdf8" opacity="0.65"/>
            <rect x="23" y="20" width="16" height="14" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="2" transform="rotate(-10 31 27)"/>
            <rect x="33" y="23" width="11" height="10" rx="2" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.8" transform="rotate(14 38 28)"/>
        </svg>`,
        stepLabels: [
            'Step 1: How water changes when it freezes',
            'Step 2: Comparing ice with liquid water',
            'Step 3: Why the ice floats'
        ],
        cards: [
            {
                id: 't_1', step: 0, isTrap: false,
                text: 'When water freezes, its molecules arrange into an open framework with more empty space than in liquid water.'
            },
            {
                id: 't_2', step: 1, isTrap: false,
                text: 'Because of all that empty space, water expands as it becomes ice, giving it a lower density than liquid water.'
            },
            {
                id: 't_3', step: 2, isTrap: false,
                text: 'When an object has a lower density than liquid water, the water’s upward force lifts it so it floats on the surface.'
            },
            {
                id: 't_x1', step: -1, isTrap: true,
                text: 'During freezing, the freezer fan blows lots of air bubbles into the ice, trapping them inside so the ice cube becomes light and floats.',
                roast: 'An ice cube does not need a freezer fan to blow air into it to float. Even crystal-clear ice with no air bubbles floats because water’s molecular structure expands on its own.'
            },
            {
                id: 't_x2', step: -1, isTrap: true,
                text: 'Because the water in the glass is warmer than the ice cube, the warm water underneath rises and carries the ice cube to the surface.',
                roast: 'Ice does not float because warm water rises. Even in water just as cold as the ice cube, ice still floats because of its lower density.'
            }
        ],
        twist: 'Water is a rare exception because ice floats instead of sinking. Most substances contract when they solidify and then sink; water expands instead, so it has a lower density than liquid water. Thanks to this, many lakes in cold climates do not freeze from the bottom up, helping fish survive the winter.',
        spirit: '<b class="cau-chot">Exceptions are often the clues most worth stopping for.</b> It was by asking why water behaves differently from most substances that people uncovered its unusual structure. In a classroom, if almost everyone gets low marks and just one student scores high, that is a notable exception. Instead of brushing it off as luck, look into how that student studies.'
    },
    {
        id: 1,
        isTutorial: false,
        tabLabel: '🍎 1. Red Apple',
        badge: '📌 Case #1',
        title: 'Why do we see an apple as red?',
        phenomenon: 'When we look at a ripe apple, we see red. Many people think the redness sits right on the skin, but does colour really belong to the apple’s skin?',
        illus: `<svg viewBox="0 0 64 64" width="52" height="52">
            <path d="M32 16 C32 9 38 7 41 8" stroke="#78350f" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M33 13 C38 8 46 10 46 15 C41 18 35 16 33 13 Z" fill="#22c55e"/>
            <path d="M32 18 C20 15 11 26 14 40 C17 52 25 56 32 53 C39 56 47 52 50 40 C53 26 44 15 32 18 Z" fill="#ef4444"/>
            <ellipse cx="23" cy="29" rx="4" ry="7" fill="#fca5a5" opacity="0.6" transform="rotate(-18 23 29)"/>
        </svg>`,
        stepLabels: [
            'Step 1: When light hits the apple',
            'Step 2: What the eye does',
            'Step 3: How we perceive red'
        ],
        cards: [
            {
                id: 'c1_1', step: 0, isTrap: false,
                text: 'When light shines on the apple, its skin absorbs most other colours and reflects mainly red light towards our eyes.'
            },
            {
                id: 'c1_2', step: 1, isTrap: false,
                text: 'Cells in the eye receive that red light and turn it into electrical signals sent straight to the brain.'
            },
            {
                id: 'c1_3', step: 2, isTrap: false,
                text: 'The brain processes those electrical signals and produces the sensation of red, helping us tell the apple apart from what is around it.'
            },
            {
                id: 'c1_x1', step: -1, isTrap: true,
                text: 'Red is built into the apple’s skin, so even in a dark room with no light at all, the apple still gives off red on its own.',
                roast: 'An apple does not produce its own light. With all the lights off, there is no light hitting it to reflect into your eyes, so the apple simply looks pitch black.'
            },
            {
                id: 'c1_x2', step: -1, isTrap: true,
                text: 'Human eyes send out invisible visual rays straight to the apple to scan its surface and read its red colour.',
                roast: 'Human eyes only receive light from outside; they do not emit rays to scan objects. If our eyes could send out rays, we would see everything clearly in the dark.'
            }
        ],
        twist: 'Red does not sit ready-made on the apple’s skin. You see red because light bounces off the skin into your eyes, and your brain then creates that perception. That is why an apple lit only by green light looks almost black.',
        spirit: '<b class="cau-chot">“Truth” changes when your perspective changes.</b> Looking at the same apple, a physicist measures reflected light, while a colour-blind person sees a different colour from you. That is why you need to state clearly which angle you are looking from. For instance, a lecture that a lecturer considers “good” may feel quite different to students because the two sides stand in different positions.'
    },
    {
        id: 2,
        isTutorial: false,
        tabLabel: '☀️ 2. The Sun',
        badge: '📌 Case #2',
        title: 'Why does the Sun shine?',
        phenomenon: 'The Sun shines brightly and feels scorching hot every day. Many people imagine it as a ball of fire burning away, yet there is no oxygen in space, so how could it burn?',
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
            'Step 1: Conditions in the Sun’s core',
            'Step 2: How energy is produced',
            'Step 3: Light and heat released'
        ],
        cards: [
            {
                id: 'c2_1', step: 0, isTrap: false,
                text: 'The Sun has enormous mass, so gravity crushes hydrogen gas tightly at its core, driving the temperature up to 15 million °C.'
            },
            {
                id: 'c2_2', step: 1, isTrap: false,
                text: 'Under that extreme pressure and heat, hydrogen nuclei fuse into helium through nuclear fusion, without needing any oxygen.'
            },
            {
                id: 'c2_3', step: 2, isTrap: false,
                text: 'That nuclear fusion reaction releases an immense amount of energy, radiating out into space as light and heat.'
            },
            {
                id: 'c2_x1', step: -1, isTrap: true,
                text: 'Inside the Sun, billions of tonnes of coal and gas burn non-stop, producing intense light and heat.',
                roast: 'Ordinary burning requires oxygen, and space has none. If the Sun were only burning coal and gas, it would have gone out long ago.'
            },
            {
                id: 'c2_x2', step: -1, isTrap: true,
                text: 'The Sun spins very fast, so its surface rubs hard against the air in space, generating high heat and light.',
                roast: 'Outer space is a vacuum, so there is no air for the Sun to rub against. Its light is generated deep inside its core.'
            }
        ],
        twist: 'The Sun does not burn like a flame on a gas hob. This star shines because it is a super-hot ball of gas acting like a natural nuclear fusion reactor. Through that reaction, the Sun needs no oxygen yet gives off far more energy than ordinary burning.',
        spirit: '<b class="cau-chot">What works in one setting does not automatically work in another.</b> The rule “fire needs oxygen” holds for a gas hob, but in the Sun’s core the conditions are completely different. Likewise, a business model that succeeds abroad can still fail easily if a company copies it wholesale into a new market, because customers and circumstances differ from place to place.'
    },
    {
        id: 3,
        isTutorial: false,
        tabLabel: '🌤️ 3. Blue Sky',
        badge: '📌 Case #3',
        title: 'Why is the sky blue?',
        phenomenon: 'On a clear day, the sky is blue. Many people believe the sky reflects the colour of the sea, but does the sea really make the sky blue?',
        illus: `<svg viewBox="0 0 64 64" width="52" height="52">
            <rect x="6" y="10" width="52" height="44" rx="10" fill="#38bdf8"/>
            <circle cx="44" cy="22" r="7" fill="#fde047"/>
            <path d="M16 42 C12 42 10 38 13 35 C14 31 19 29 23 31 C26 27 33 28 35 33 C39 33 41 37 39 40 C38 42 36 42 34 42 Z" fill="#ffffff"/>
        </svg>`,
        stepLabels: [
            'Step 1: Light from the Sun',
            'Step 2: Light through the atmosphere',
            'Step 3: Why we see a blue sky'
        ],
        cards: [
            {
                id: 'c3_1', step: 0, isTrap: false,
                text: 'Sunlight looks white, yet it is actually a mix of many colours, just like a rainbow.'
            },
            {
                id: 'c3_2', step: 1, isTrap: false,
                text: 'As that light travels through the atmosphere, blue light has a short wavelength, so it readily hits air molecules and scatters in every direction.'
            },
            {
                id: 'c3_3', step: 2, isTrap: false,
                text: 'That blue light scatters across the whole sky and reaches our eyes, so whichever way we look up, we see a blue sky.'
            },
            {
                id: 'c3_x1', step: -1, isTrap: true,
                text: 'The sea covers most of Earth’s surface, so its blue colour reflects back up into the atmosphere and turns the sky blue.',
                roast: 'It is partly the sky that makes the sea look blue, not the sea making the sky blue. In the middle of a desert far from any sea, the sky is still blue.'
            },
            {
                id: 'c3_x2', step: -1, isTrap: true,
                text: 'Oxygen gas in the atmosphere is naturally blue, so looking up through the layer of air above us makes the sky appear blue.',
                roast: 'Under normal conditions, oxygen gas is completely colourless. If air were naturally blue, the room around you right now would look blue too.'
            }
        ],
        twist: 'Air is nearly transparent and has no blue colour of its own. The sky looks blue because blue light is scattered across the atmosphere much more easily than many other colours. By contrast, the Moon has almost no atmosphere, so its sky is pitch black even in the middle of the day.',
        spirit: '<b class="cau-chot">Just because two things appear together does not mean one causes the other.</b> Many people assume the sea makes the sky blue, yet the sea looks blue partly because it reflects the sky. In a lecture hall, noticing that students in the front row tend to get higher marks does not prove that sitting at the front raises marks. Could it be that diligent students are the ones who choose to sit at the front?'
    }
];

const TONG_KET = `
    <p><b class="cau-chot">Doing research means knowing how to keep asking why.</b></p>
    <p>Every case you just played began with an answer that sounded completely plausible: ice is lighter than water, apples are simply red, the Sun is on fire, the sky reflects the sea. At first glance, that seems to settle it.</p>
    <p>Yet ask why just one more time, and everything looks very different. Water turns out to be an exception. An apple’s colour depends on perspective. Inside the Sun’s core, the context shifts completely, so familiar experience no longer holds. As for the sky and the sea, two things that always appear together do not necessarily cause one another.</p>
    <p>Next time you hear an explanation that sounds convincing, try asking why one more time.</p>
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
    return !document.hidden && currentCaseIdx >= 1 && !solvedCases[currentCaseIdx] && !isWon && !isGuideOpen && !resOpen;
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
            title: '🏆 Professor “Hold On!”',
            desc: 'Nothing gets past you, and you are ready to peer-review for a journal.'
        };
    }
    if (score >= 250) {
        return {
            title: '🔎 Science Detective',
            desc: 'You have a sharp mind, with only a tiny scratch from a couple of traps.'
        };
    }
    if (score >= 150) {
        return {
            title: '🧪 Critical-Thinking Intern',
            desc: 'You know how to question things, though you still fall for hearsay now and then.'
        };
    }
    return {
        title: '🤡 “Hearsay” Expert',
        desc: 'You are very keen to tap and see, though next time read the brief carefully before signing off.'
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
        banner.textContent = '🎉 You have got the hang of it. In the next cases, cards will no longer flash, so use the hints in the three Step boxes to choose the right cards. Move on to Case 1: Red Apple.';
        return;
    }

    const target = getTutorialTargetCardId();
    const nextSlot = getFirstEmptySlot();
    const stepHint = nextSlot >= 0 && CASES[0].stepLabels[nextSlot]
        ? CASES[0].stepLabels[nextSlot].replace(/^Step\s*\d+:\s*/, '')
        : '';
    if (target === 'DEVIATED') {
        banner.textContent = "💡 You linked a different card. Compare it with the hint in the Step box right below. Then tap the card again to unlink it, or tap “Check links” to see the result.";
        if (getSelectedCount() === 3) btnCheck.classList.add('tutorial-ready');
    } else if (target === 'READY') {
        banner.textContent = "✅ All 3 links are in place. Tap the glowing “🔍 Check links” button below to see the result.";
        btnCheck.classList.add('tutorial-ready');
    } else if (nextSlot === 0) {
        banner.textContent = `👋 The three Step boxes below give hints for picking cards. Read the Step 1 hint: “${stepHint}”. Then tap the flashing card that explains it.`;
        if (target) {
            const el = document.querySelector(`.clue-card[data-id="${target}"]`);
            if (el) el.classList.add('tutorial-hint');
        }
    } else if (nextSlot === 1) {
        banner.textContent = `👏 Step 1 is done. Now read the hint in the Step 2 box: “${stepHint}”. Then tap the flashing card that explains it.`;
        if (target) {
            const el = document.querySelector(`.clue-card[data-id="${target}"]`);
            if (el) el.classList.add('tutorial-hint');
        }
    } else if (nextSlot === 2) {
        banner.textContent = `🔥 Step 2 is done, with only Step 3 left. Read the hint: “${stepHint}”. Then tap the flashing card that explains it.`;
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
        let preview = 'Tap a card...';
        let pClass = 'step-preview empty';
        let tag = 'Wait';

        if (cid !== null) {
            const card = getCard(cid);
            preview = card ? card.text : '';
            pClass = 'step-preview';
            if (st === 'correct') { slot.classList.add('correct'); tag = '✓ Right'; }
            else if (st === 'misplaced') { slot.classList.add('misplaced'); tag = '⚠ Reorder'; }
            else if (st === 'trap') { slot.classList.add('filled'); tag = '✗ Myth'; }
            else { slot.classList.add('filled'); tag = `Card #${i + 1}`; }
        } else if (i === nextEmptyIdx && !isWon) {
            slot.classList.add('next-target');
            tag = 'Select';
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
            <span class="hint-pill">👆 Tap here</span>
            <span class="order-badge" id="badge-${card.id}"></span>
            <p class="card-text">${card.text}</p>
            <div class="card-status-pill" id="pill-${card.id}"></div>
            <div class="trap-stamp">MYTH!</div>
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
            pill.textContent = '✓ Spot on!';
        } else if (st === 'misplaced') {
            el.classList.add('status-misplaced');
            pill.textContent = '⚠ Right card, wrong order';
        } else if (st === 'trap') {
            el.classList.add('status-trap');
        }
    });
}

function updateButtons() {
    const btnCheck = document.getElementById('btn-check');
    const btnKeep = document.getElementById('btn-keep');
    const cnt = getSelectedCount();
    btnCheck.textContent = `🔍 Check links (${cnt}/3)`;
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
                text: `<strong>Card ${i + 1} (Myth${isScoredCase ? ', -20 pts' : ''}):</strong> ${card.roast}`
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
                text: `<strong>Card ${i + 1} (Wrong order${isScoredCase ? ', -10 pts' : ''}):</strong> This point is right, but it is linked to the wrong step. Put it in the right order.`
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
            showScoreToast(firstTryBonus ? `+${earnedNow} pts (first try)` : `+${earnedNow} pts`, true);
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
        showScoreToast(`-${roundPenalty} pts`, false);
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
    document.getElementById('res-title').textContent = 'Links aren’t right';
    document.getElementById('res-subtitle').textContent = 'Check the gaps in logic below and relink:';

    let html = '<ul class="roast-list">';
    issues.forEach(it => {
        html += `<li class="roast-item ${it.type === 'warn' ? 'warn' : ''}">${it.text}</li>`;
    });
    html += '</ul>';
    document.getElementById('res-body').innerHTML = html;

    const btn = document.getElementById('res-btn');
    btn.className = 'modal-btn';
    btn.textContent = '✨ Keep correct, unlink wrong';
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
        document.getElementById('res-title').textContent = 'Tutorial complete';
        document.getElementById('res-subtitle').textContent = c.title;
        bodyHtml = `
            <div class="info-box">
                <strong>⚡ Surprising truth</strong>
                ${c.twist}
            </div>
            <div class="info-box spirit">
                <strong>🔬 Spirit of Scientific Research</strong>
                ${c.spirit}
            </div>
        `;
    } else {
        card.className = 'modal-card win';
        document.getElementById('res-emoji').textContent = '🎉';
        document.getElementById('res-title').textContent = 'Case solved';
        document.getElementById('res-subtitle').textContent = c.title;

        const scoreText = earnedNow !== null
            ? (firstTryBonus ? `🏆 +${earnedNow} pts (+20 first-try bonus)` : `🏆 +${earnedNow} pts`)
            : `🏆 Saved: ${caseScores[currentCaseIdx] || 0} pts`;

        bodyHtml = `
            <div style="text-align:center;">
                <span class="case-score-badge">${scoreText}</span>
            </div>
            <div class="info-box">
                <strong>⚡ Surprising truth</strong>
                ${c.twist}
            </div>
            <div class="info-box spirit">
                <strong>🔬 Spirit of Scientific Research</strong>
                ${c.spirit}
            </div>
        `;
    }

    document.getElementById('res-body').innerHTML = bodyHtml;

    const btn = document.getElementById('res-btn');
    btn.className = 'modal-btn green';

    if (c.isTutorial) {
        btn.textContent = '🚀 Go to Case 1: Red Apple →';
        btn.onclick = () => loadCase(1);
    } else if (mainAllDone) {
        btn.textContent = '🎓 Claim Researcher Card →';
        btn.onclick = () => showGrandModal();
    } else {
        let nextIdx = currentCaseIdx < 3 ? currentCaseIdx + 1 : 1;
        for (let k = 1; k <= 3; k++) {
            if (!solvedCases[k]) { nextIdx = k; break; }
        }
        btn.textContent = `Next case: ${CASES[nextIdx].tabLabel} →`;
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
    document.getElementById('res-title').textContent = 'RESEARCHER CARD';
    document.getElementById('res-subtitle').textContent = 'Take a screenshot of this card to share your score with the class.';

    document.getElementById('res-body').innerHTML = `
        <div class="researcher-card">
            <div class="rc-header">
                <span>ASK WHY</span>
                <span>COMPLETION CERTIFICATE</span>
            </div>
            <div class="rc-stats">
                <div class="rc-stat-box">
                    <div class="rc-stat-label">🏆 Total score</div>
                    <div class="rc-stat-val">${totalScore} / 360</div>
                </div>
                <div class="rc-stat-box">
                    <div class="rc-stat-label">⏱️ Total time</div>
                    <div class="rc-stat-val time">${formatTime(totalElapsedSec)}</div>
                </div>
            </div>
            <div class="rc-rank-box">
                <div class="rc-rank-title">${rank.title}</div>
                <div class="rc-rank-desc">${rank.desc}</div>
            </div>
            <div class="rc-breakdown">
                <div class="rc-mini">
                    <div class="rc-mini-name">🍎 Red Apple</div>
                    <div class="rc-mini-score">${caseScores[1] || 0} pts</div>
                </div>
                <div class="rc-mini">
                    <div class="rc-mini-name">☀️ The Sun</div>
                    <div class="rc-mini-score">${caseScores[2] || 0} pts</div>
                </div>
                <div class="rc-mini">
                    <div class="rc-mini-name">🌤️ Blue Sky</div>
                    <div class="rc-mini-score">${caseScores[3] || 0} pts</div>
                </div>
            </div>
        </div>
        <div class="info-box spirit">
            <strong>🔬 Summary</strong>
            ${TONG_KET}
        </div>
    `;

    const btn = document.getElementById('res-btn');
    btn.className = 'modal-btn green';
    btn.textContent = '🔄 Play again';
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
