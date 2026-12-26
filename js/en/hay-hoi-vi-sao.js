/* English version of js/hay-hoi-vi-sao.js. The code is identical; only the text differs. */
/*
 * © 2026 Nguyễn Thành Long (ga.edu.vn). Bảo lưu mọi quyền.
 * Vui lòng không sao chép, đăng lại hoặc bán khi chưa có đồng ý của tác giả.
 * Liên hệ: https://ga.edu.vn/lien-he.html
 */

(function () {
    'use strict';

    // =====================================================================
    // 1. DỮ LIỆU 4 MÀN CHƠI
    // =====================================================================
    const STEP_LABELS = ['1. Start', '2. Mechanism', '3. Result'];

    const LEVELS = [
        {
            id: 0,
            isTutorial: true,
            hudName: 'Round 0 (Tutorial) • 🧊 Floating ice',
            eyebrow: 'Tutorial • The comeback question',
            tungClaim: '“Ice is lighter than water, so it floats. End of story.”',
            question: 'Ice is made of water too, so why does freezing make it lighter and let it float?',
            tungWin: '“Hmm... water really does expand when it freezes. But in the end it’s still lighter than water, so how was I wrong?”',
            winMood: 'humbled',
            explainReal: 'Tùng is right that ice is lighter than water, but that is only half the story. Most liquids shrink and sink as they get cold and solidify. Water instead forms an open hexagonal lattice at 0°C, so it swells up and becomes lighter than its own liquid form.',
            explainResearch: 'Water turns out to be an exception, so don’t rush to apply what is true of the majority to every case.',
            iconSvg: `<svg viewBox="0 0 64 64" width="38" height="38">
                <path d="M16 14 L20 56 L44 56 L48 14 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
                <path d="M18 28 L20 54 L44 54 L46 28 Z" fill="#38bdf8" opacity="0.65"/>
                <rect x="23" y="20" width="15" height="13" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="2" transform="rotate(-10 30 26)"/>
                <rect x="33" y="23" width="11" height="10" rx="2" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.8" transform="rotate(14 38 28)"/>
            </svg>`,
            cards: [
                { id: 'l0_1', step: 0, isTrap: false, text: 'Water cools to 0°C and starts to freeze.' },
                { id: 'l0_t1', step: -1, isTrap: true, text: 'Lots of air bubbles inside the ice cube push it up.', explain: 'Clear ice with no air bubbles still floats just fine.' },
                { id: 'l0_2', step: 1, isTrap: false, text: 'Water molecules form an open hexagonal lattice, so the volume swells.' },
                { id: 'l0_t2', step: -1, isTrap: true, text: 'Every liquid expands when it solidifies and floats on its own liquid.', explain: 'Most liquids shrink and sink when they solidify; water is a rare exception.' },
                { id: 'l0_3', step: 2, isTrap: false, text: 'With the same mass but a larger volume, ice is lighter than water and floats.' }
            ]
        },
        {
            id: 1,
            isTutorial: false,
            hudName: 'Round 1/3 • 🍎 Red apple',
            eyebrow: 'Round 1 • The comeback question',
            tungClaim: '“Apples are red because their skin is red. Ask me something harder.”',
            question: 'Apple skin doesn’t give off light, so why do our eyes see it as red?',
            tungWin: '“Hang on... so if you turn off the light, it’s not red any more?”',
            winMood: 'shocked',
            explainReal: 'Redness isn’t stuck to the apple’s skin the way we imagine. The apple absorbs the other colours and reflects red light into our eyes. Turn off the light, or shine a blue one, and there is no red light to reflect, so the apple looks black.',
            explainResearch: 'The colour of the apple depends on viewpoint and lighting. What we see is not necessarily a fixed property of the object.',
            iconSvg: `<svg viewBox="0 0 64 64" width="38" height="38">
                <path d="M32 16 C32 9 38 7 41 8" stroke="#78350f" stroke-width="3" fill="none" stroke-linecap="round"/>
                <path d="M33 13 C38 8 46 10 46 15 C41 18 35 16 33 13 Z" fill="#22c55e"/>
                <path d="M32 18 C20 15 11 26 14 40 C17 52 25 56 32 53 C39 56 47 52 50 40 C53 26 44 15 32 18 Z" fill="#ef4444"/>
                <ellipse cx="23" cy="29" rx="4" ry="7" fill="#fca5a5" opacity="0.6" transform="rotate(-18 23 29)"/>
            </svg>`,
            cards: [
                { id: 'l1_1', step: 0, isTrap: false, text: 'White light (containing every colour) shines on the apple.' },
                { id: 'l1_2', step: 1, isTrap: false, text: 'The skin absorbs the other colours and reflects only the red light.' },
                { id: 'l1_3', step: 2, isTrap: false, text: 'Red light enters the eye, and the brain turns that signal into the sensation of "red".' },
                { id: 'l1_t1', step: -1, isTrap: true, text: 'The red pigment in the skin gives off its own red light, even in the dark.', explain: 'With all the lights off the apple is pitch black; it does not glow.' },
                { id: 'l1_t2', step: -1, isTrap: true, text: 'Red is a fixed property of the skin, so it stays red under any colour of light.', explain: 'Shine a pure blue light on the apple and it turns black.' }
            ]
        },
        {
            id: 2,
            isTutorial: false,
            hudName: 'Round 2/3 • ☀️ The Sun',
            eyebrow: 'Round 2 • The comeback question',
            tungClaim: '“With sunshine this fierce, there must be a huge fire burning up there on the Sun.”',
            question: 'There is no oxygen in space to burn, so what makes the Sun shine?',
            tungWin: '“So there’s no fire after all. Then why did everyone draw the Sun in flames when we were kids?”',
            winMood: 'humbled',
            explainReal: 'There is no oxygen in space, so no flame can burn there. The light we see comes from the Sun’s core, where enormous pressure and heat force hydrogen nuclei to fuse into helium, releasing a vast amount of energy.',
            explainResearch: 'Inside the Sun’s core the context changes completely, so our familiar experience on Earth no longer holds.',
            iconSvg: `<svg viewBox="0 0 64 64" width="38" height="38">
                <circle cx="32" cy="32" r="14" fill="#f59e0b"/>
                <circle cx="32" cy="32" r="9" fill="#fde047"/>
                <g stroke="#d97706" stroke-width="3" stroke-linecap="round">
                    <line x1="32" y1="7" x2="32" y2="13"/><line x1="32" y1="51" x2="32" y2="57"/>
                    <line x1="7" y1="32" x2="13" y2="32"/><line x1="51" y1="32" x2="57" y2="32"/>
                    <line x1="14" y1="14" x2="18" y2="18"/><line x1="46" y1="46" x2="50" y2="50"/>
                    <line x1="50" y1="14" x2="46" y2="18"/><line x1="18" y1="46" x2="14" y2="50"/>
                </g>
            </svg>`,
            cards: [
                { id: 'l2_1', step: 0, isTrap: false, text: 'Enormous heat and pressure in the Sun’s core squeeze hydrogen gas tightly.' },
                { id: 'l2_2', step: 1, isTrap: false, text: 'Hydrogen nuclei are forced together to form helium (nuclear fusion).' },
                { id: 'l2_3', step: 2, isTrap: false, text: 'This fusion releases a huge amount of energy as light and heat.' },
                { id: 'l2_t1', step: -1, isTrap: true, text: 'The Sun holds a giant store of oxygen that keeps its fire going for billions of years.', explain: 'Space is a vacuum and the Sun is mostly hydrogen and helium; it does not burn with oxygen.' },
                { id: 'l2_t2', step: -1, isTrap: true, text: 'The Sun’s surface is a mass of lava burning like charcoal on Earth.', explain: 'Burning like charcoal would last only a few thousand years, not billions.' }
            ]
        },
        {
            id: 3,
            isTutorial: false,
            hudName: 'Round 3/3 • 🌤️ Blue sky',
            eyebrow: 'Round 3 • The comeback question',
            tungClaim: '“The sky is blue because it reflects the sea. Everyone knows that.”',
            question: 'The sky doesn’t reflect the sea, so why do we look up and see blue?',
            tungWin: '“Wait, so I’ve had it backwards all this time...”',
            winMood: 'humbled',
            explainReal: 'Sky and sea always appear together, so many people think the sky borrows its colour from the sea. It is the other way round: gas particles scatter the Sun’s blue light all over the sky, and the sea’s surface just reflects that blue back.',
            explainResearch: 'Two things that always go together don’t necessarily cause one another. Watch out for getting cause and effect the wrong way round.',
            iconSvg: `<svg viewBox="0 0 64 64" width="38" height="38">
                <rect x="6" y="10" width="52" height="44" rx="10" fill="#38bdf8"/>
                <circle cx="44" cy="22" r="7" fill="#fde047"/>
                <path d="M16 42 C12 42 10 38 13 35 C14 31 19 29 23 31 C26 27 33 28 35 33 C39 33 41 37 39 40 C38 42 36 42 34 42 Z" fill="#ffffff"/>
            </svg>`,
            cards: [
                { id: 'l3_1', step: 0, isTrap: false, text: 'White light from the Sun (made of many coloured wavelengths) enters Earth’s atmosphere.' },
                { id: 'l3_2', step: 1, isTrap: false, text: 'Blue light has a short wavelength, so it hits gas particles and scatters in every direction.' },
                { id: 'l3_3', step: 2, isTrap: false, text: 'Scattered blue light fills the sky and reaches our eyes from all sides.' },
                { id: 'l3_t1', step: -1, isTrap: true, text: 'Blue seawater throws light back up to the clouds and turns the sky blue.', explain: 'Clouds are white, not blue, and the sky is still blue in the middle of a desert with no sea.' },
                { id: 'l3_t2', step: -1, isTrap: true, text: 'Oxygen in the air is naturally deep blue, which gives the sky its colour.', explain: 'Air is transparent; the blue appears because light is scattered.' }
            ]
        }
    ];

    // Câu chữ còn lại hiện trên màn hình
    const CHU = {
        huongDan: '💡 Tutorial: tap each card as it glows yellow to run the red string from 1 → 2 → 3.',
        dauBay: 'MYTH!',
        goiYBuoc: 'HINT: STEP',
        nutKiemTra: 'Check my answer',
        diemBay: ' pts (Fell for a myth!)',
        diemThuTu: ' pts (Wrong order)',
        diemLanDau: ' pts (Right first time!)',
        diem: ' pts',
        hieuLuat: '✓ You’ve got the rules!',
        baoBay: '⚠️ You fell for a myth: ',
        baoThuTu: '🔀 These are the right 3 cards, but in the wrong order (1. Start → 2. Mechanism → 3. Result). Tap a yellow card to unhook it and try again!',
        tung: 'Tùng: ',
        dong: 'Close ✓',
        xemTongKet: 'See the summary →',
        manTiep: 'Next round →',
        hang: ['🏆 Professor "Hold On!"', '🔎 Science Detective', '🧪 Critical Thinking Intern', '🤡 "So I Heard" Expert'],
        // Nhãn trong clip 6 giây
        clip: {
            chatLongThuong: 'Ordinary liquid',
            nuoc0: 'Water (0°C)',
            coDac: 'Shrinks → Sinks',
            rong: 'OPEN',
            khungRong: 'Open → Swells → Floats',
            sangTrang: 'White light',
            hapThu: 'Absorbs other colours',
            phanXa: 'Reflects red light',
            mat: 'Eye',
            doRoi: 'RED!',
            nao: 'Brain',
            dotChay: 'Burning (needs oxygen)',
            loi: 'Sun’s core (high pressure)',
            vuTru: 'Space: 0% oxygen',
            tatNgum: 'Goes out!',
            epHat: 'Squeezing H+ together',
            nhietHach: 'Fusion (H + H → He)',
            tiaDo: 'Red light: straight through',
            tiaXanh: 'Blue light: scattered everywhere',
            bien: 'The sea just reflects the sky'
        }
    };

    // ==== PHẦN MÁY CHẠY (giống hệt nhau ở bản tiếng Việt và tiếng Anh) ====

    // =====================================================================
    // 2. AVATAR SVG CỦA TÙNG (4 BIỂU CẢM)
    // =====================================================================
    function getTungSVG(mood) {
        let eyes = '';
        let mouth = '';
        let extra = '';

        if (mood === 'thinking') {
            eyes = `
                <circle cx="24" cy="31" r="2.6" fill="#1f2937"/>
                <circle cx="40" cy="31" r="2.6" fill="#1f2937"/>
                <path d="M19 25 L28 25" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/>
                <path d="M36 26 L45 23" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/>
            `;
            mouth = `<path d="M27 42 Q32 41 37 43" fill="none" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round"/>`;
            extra = `<text x="50" y="18" font-size="13" font-weight="900" fill="#d97706">?</text>`;
        } else if (mood === 'shocked') {
            eyes = `
                <circle cx="24" cy="31" r="4" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>
                <circle cx="24" cy="31" r="1.4" fill="#1f2937"/>
                <circle cx="40" cy="31" r="4" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>
                <circle cx="40" cy="31" r="1.4" fill="#1f2937"/>
            `;
            mouth = `<circle cx="32" cy="43" r="4.2" fill="#dc2626" stroke="#1f2937" stroke-width="2"/>`;
            extra = `<path d="M51 21 Q54 26 51 29 Q48 26 51 21 Z" fill="#38bdf8" stroke="#1f2937" stroke-width="1.2"/>`;
        } else if (mood === 'humbled') {
            eyes = `
                <path d="M20 31 Q24 28 28 31" fill="none" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M36 31 Q40 28 44 31" fill="none" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round"/>
            `;
            mouth = `<path d="M28 42 Q32 44 36 42" fill="none" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round"/>`;
            extra = `
                <ellipse cx="19" cy="37" rx="4" ry="2.2" fill="#fca5a5" opacity="0.85"/>
                <ellipse cx="45" cy="37" rx="4" ry="2.2" fill="#fca5a5" opacity="0.85"/>
            `;
        } else {
            eyes = `
                <circle cx="24" cy="31" r="2.6" fill="#1f2937"/>
                <circle cx="40" cy="31" r="2.6" fill="#1f2937"/>
                <path d="M19 25 Q24 23 28 25" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/>
                <path d="M36 25 Q40 23 45 25" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/>
            `;
            mouth = `<path d="M27 42 Q33 45 39 40" fill="none" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round"/>`;
        }

        return `
            <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                <rect width="64" height="64" fill="#fef3c7"/>
                <path d="M12 64 C14 51 22 48 32 48 C42 48 50 51 52 64 Z" fill="#0f766e" stroke="#1f2937" stroke-width="2.2"/>
                <circle cx="32" cy="33" r="17" fill="#fde68a" stroke="#1f2937" stroke-width="2.2"/>
                <path d="M15 30 C14 17 23 11 33 11 C43 11 50 18 49 30 C45 22 39 20 32 20 C24 20 19 23 15 30 Z" fill="#1f2937"/>
                ${eyes}
                ${mouth}
                ${extra}
            </svg>
        `;
    }

    // =====================================================================
    // 3. ÂM THANH WEB AUDIO API (BỌC TRY/CATCH TOÀN BỘ)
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
        } catch (e) {
            // Bỏ qua an toàn nếu trình duyệt chặn audio
        }
    }

    function toggleSound() {
        soundOn = !soundOn;
        const btn = document.getElementById('btn-sound');
        if (btn) btn.textContent = soundOn ? '🔊' : '🔇';
    }

    function playTone(type, f1, f2, dur, vol, delay) {
        if (!soundOn) return;
        try {
            ensureAudio();
            if (!audioCtx) return;
            const t = audioCtx.currentTime + (delay || 0);
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(f1, t);
            osc.frequency.exponentialRampToValueAtTime(Math.max(40, f2), t + dur);
            gain.gain.setValueAtTime(vol || 0.08, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(t);
            osc.stop(t + dur);
        } catch (e) {
            // Bỏ qua an toàn
        }
    }

    function sfxPin() { playTone('triangle', 600, 320, 0.07, 0.08, 0); }
    function sfxUnpin() { playTone('sine', 340, 200, 0.06, 0.05, 0); }
    function sfxWarn() { playTone('triangle', 320, 240, 0.16, 0.08, 0); }
    function sfxTrap() {
        playTone('sawtooth', 210, 80, 0.22, 0.09, 0);
        playTone('square', 130, 60, 0.16, 0.06, 0.04);
    }
    function sfxWin() {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
            playTone('triangle', f, f * 1.01, 0.22, 0.08, i * 0.08);
        });
    }

    // =====================================================================
    // 4. TRẠNG THÁI GAME, CHẤM ĐIỂM OPTION B & ĐỒNG HỒ
    // =====================================================================
    let currentIdx = 0;
    let solved = [false, false, false, false];
    let levelScores = [0, 0, 0, 0];
    let levelPotential = [0, 100, 100, 100];
    let levelAttempts = [0, 0, 0, 0];
    let elapsedSec = 0;
    let timerId = null;

    let shuffledCards = [];
    let selectedIds = [];
    let cardState = {};
    let isLevelWon = false;
    let dangGoBay = false; // khoá thao tác trong lúc chờ gỡ thẻ bẫy
    let henGoBay = null;

    function shuffle(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
        }
        return copy;
    }

    function formatTime(sec) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }

    function getTotalScore() {
        return levelScores[1] + levelScores[2] + levelScores[3];
    }

    function getRankTitle(score) {
        if (score >= 330) return CHU.hang[0];
        if (score >= 250) return CHU.hang[1];
        if (score >= 150) return CHU.hang[2];
        return CHU.hang[3];
    }

    function isStoryOpen() {
        const modal = document.getElementById('story-modal');
        return modal ? modal.classList.contains('show') : false;
    }

    function isTimerRunning() {
        const gameEl = document.getElementById('screen-game');
        const gameActive = gameEl ? gameEl.classList.contains('active') : false;
        return !document.hidden && gameActive && currentIdx >= 1 && !solved[currentIdx] && !isLevelWon && !isStoryOpen();
    }

    function updateHUD() {
        const lv = LEVELS[currentIdx];
        document.getElementById('hud-stage-name').textContent = lv.hudName;
        document.getElementById('hud-score').textContent = '🏆 ' + getTotalScore() + '/360';

        const timerEl = document.getElementById('hud-timer');
        timerEl.textContent = '⏱️ ' + formatTime(elapsedSec);
        timerEl.classList.toggle('paused', !isTimerRunning());

        const dotsWrap = document.getElementById('hud-dots');
        dotsWrap.innerHTML = '';
        for (let i = 0; i < 4; i++) {
            const dot = document.createElement('span');
            dot.className = 'hud-dot';
            if (solved[i]) dot.classList.add('done');
            else if (i === currentIdx) dot.classList.add('active');
            dotsWrap.appendChild(dot);
        }
    }

    function startTimerLoop() {
        if (timerId) return;
        timerId = setInterval(() => {
            if (isTimerRunning()) {
                elapsedSec += 1;
                updateHUD();
            }
        }, 1000);
    }

    function showToast(text, isPlus) {
        const layer = document.getElementById('toast-layer');
        const el = document.createElement('div');
        el.className = 'score-toast ' + (isPlus ? 'plus' : 'minus');
        el.textContent = text;
        layer.appendChild(el);
        setTimeout(() => el.remove(), 1250);
    }

    function showScreen(id) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(id);
        if (target) target.classList.add('active');
        updateHUD();
        veDauGame();
    }

    // Đổi màn thì đưa đầu khung game về lại trong tầm nhìn
    function veDauGame() {
        const game = document.querySelector('.hv-game');
        if (!game) return;
        // Điện thoại màn hình thấp nên luôn đưa khung game lên đầu, máy tính thì chỉ khi đã cuộn quá
        if (window.innerWidth < 860 || game.getBoundingClientRect().top < 0) game.scrollIntoView({ block: 'start' });
    }

    function startGame() {
        ensureAudio();
        showScreen('screen-game');
        loadLevel(0);
    }

    function restartGame() {
        ensureAudio();
        solved = [false, false, false, false];
        levelScores = [0, 0, 0, 0];
        levelPotential = [0, 100, 100, 100];
        levelAttempts = [0, 0, 0, 0];
        elapsedSec = 0;
        showScreen('screen-game');
        loadLevel(0);
    }

    // =====================================================================
    // 5. RENDER MÀN CHƠI, STEPPER, 5 THẺ & ÁNH SÁNG VÀNG MÀN 0
    // =====================================================================
    function setFeedback(type, msg) {
        const el = document.getElementById('feedback-banner');
        if (!msg) {
            el.className = 'feedback-banner';
            el.textContent = '';
        } else {
            el.className = 'feedback-banner show ' + type;
            el.textContent = msg;
        }
        requestAnimationFrame(drawWires);
    }

    function loadLevel(idx) {
        currentIdx = idx;
        const lv = LEVELS[idx];
        shuffledCards = lv.isTutorial ? lv.cards.slice() : shuffle(lv.cards);
        selectedIds = [];
        cardState = {};
        isLevelWon = false;
        dangGoBay = false;
        clearTimeout(henGoBay);

        document.getElementById('tung-avatar').innerHTML = getTungSVG('smug');
        document.getElementById('tung-quote').textContent = lv.tungClaim;
        document.getElementById('question-icon').innerHTML = lv.iconSvg;
        document.getElementById('question-eyebrow').textContent = lv.eyebrow;
        document.getElementById('question-text').textContent = lv.question;

        if (lv.isTutorial) {
            setFeedback('info', CHU.huongDan);
        } else {
            setFeedback('', '');
        }

        renderCards();
        syncUI();
        updateHUD();
        requestAnimationFrame(drawWires);
    }

    function renderCards() {
        const list = document.getElementById('cards-list');
        list.innerHTML = '';

        shuffledCards.forEach(card => {
            const el = document.createElement('article');
            el.className = 'clue-card';
            el.dataset.id = card.id;
            el.setAttribute('role', 'button');
            el.tabIndex = 0;
            el.addEventListener('click', () => toggleCard(card.id));
            el.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCard(card.id);
                }
            });

            el.innerHTML = `
                <div class="pin-node" id="pin-${card.id}"></div>
                <div class="card-top-row">
                    <span class="step-badge" id="badge-${card.id}"></span>
                    <span class="tutorial-hint-badge" id="tut-badge-${card.id}"></span>
                </div>
                <p class="card-text">${card.text}</p>
                <div class="trap-stamp">${CHU.dauBay}</div>
            `;
            list.appendChild(el);
        });
    }

    function syncUI() {
        // Tính bước gợi ý tiếp theo (CHỈ bật ở Màn 0 khi chưa thắng)
        let nextTutStep = -1;
        if (currentIdx === 0 && !isLevelWon) {
            nextTutStep = 0;
            for (let s = 0; s < 3; s++) {
                const cid = selectedIds[s];
                const c = cid ? shuffledCards.find(item => item.id === cid) : null;
                if (c && !c.isTrap && c.step === s) {
                    nextTutStep = s + 1;
                } else {
                    break;
                }
            }
        }

        // 1. Cập nhật 5 thẻ
        shuffledCards.forEach(card => {
            const el = document.querySelector(`.clue-card[data-id="${card.id}"]`);
            if (!el) return;
            const badge = document.getElementById('badge-' + card.id);
            const tutBadge = document.getElementById('tut-badge-' + card.id);
            const pos = selectedIds.indexOf(card.id);
            const st = cardState[card.id];
            el.setAttribute('aria-pressed', pos !== -1 ? 'true' : 'false');

            el.classList.remove('selected', 'status-correct', 'status-misplaced', 'status-trap', 'locked', 'tutorial-glow');

            if (pos !== -1) {
                el.classList.add('selected');
                badge.textContent = STEP_LABELS[pos];
            } else {
                badge.textContent = '';
            }

            if (st === 'correct') el.classList.add('status-correct', 'locked');
            else if (st === 'misplaced') el.classList.add('status-misplaced');
            else if (st === 'trap') el.classList.add('status-trap');

            if (nextTutStep >= 0 && nextTutStep < 3 && !card.isTrap && card.step === nextTutStep) {
                el.classList.add('tutorial-glow');
                tutBadge.innerHTML = `✨ ${CHU.goiYBuoc} ${nextTutStep + 1} <span class="tutorial-finger">👆</span>`;
            } else {
                tutBadge.innerHTML = '';
            }
        });

        // 2. Cập nhật thanh 3 ô đích
        const bar = document.getElementById('stepper-bar');
        bar.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            const slot = document.createElement('div');
            slot.className = 'step-slot';
            const cid = selectedIds[i];
            const st = cid ? cardState[cid] : null;

            if (st === 'correct') {
                slot.classList.add('correct');
                slot.textContent = '✓ ' + STEP_LABELS[i];
            } else if (st === 'misplaced') {
                slot.classList.add('misplaced');
                slot.textContent = '! ' + STEP_LABELS[i];
            } else if (cid) {
                slot.classList.add('filled');
                slot.textContent = '✓ ' + STEP_LABELS[i];
            } else if (i === selectedIds.length && !isLevelWon) {
                slot.classList.add('waiting');
                slot.textContent = STEP_LABELS[i];
            } else {
                slot.textContent = STEP_LABELS[i];
            }

            bar.appendChild(slot);
            if (i < 2) {
                const arr = document.createElement('span');
                arr.className = 'stepper-arrow';
                arr.textContent = '→';
                bar.appendChild(arr);
            }
        }

        // 3. Cập nhật nút Kiểm tra kết quả
        const btnCheck = document.getElementById('btn-check');
        const count = selectedIds.length;
        btnCheck.textContent = `${CHU.nutKiemTra} (${count}/3)`;
        btnCheck.disabled = isLevelWon || dangGoBay || count !== 3;
        btnCheck.classList.toggle('tutorial-glow-btn', nextTutStep === 3 && count === 3 && !isLevelWon);
    }

    function toggleCard(cardId) {
        if (isLevelWon || dangGoBay) return;
        ensureAudio();

        const pos = selectedIds.indexOf(cardId);
        if (pos !== -1) {
            const removed = selectedIds.splice(pos);
            removed.forEach(id => { delete cardState[id]; });
            sfxUnpin();
        } else if (selectedIds.length < 3) {
            Object.keys(cardState).forEach(id => {
                if (cardState[id] !== 'correct') delete cardState[id];
            });
            selectedIds.push(cardId);
            sfxPin();
        }

        syncUI();
        requestAnimationFrame(drawWires);
    }

    function clearWires() {
        if (isLevelWon || dangGoBay) return;
        ensureAudio();
        selectedIds = [];
        cardState = {};
        sfxUnpin();
        if (!LEVELS[currentIdx].isTutorial) setFeedback('', '');
        syncUI();
        requestAnimationFrame(drawWires);
    }

    // =====================================================================
    // 6. VẼ DÂY ĐỎ BEZIER TRONG RÃNH LỀ TRÁI 52px
    // =====================================================================
    function getPinCenter(el, boardRect) {
        const r = el.getBoundingClientRect();
        return {
            x: r.left - boardRect.left + r.width / 2,
            y: r.top - boardRect.top + r.height / 2
        };
    }

    function drawWires() {
        const svg = document.getElementById('string-svg');
        const board = document.getElementById('board-wrap');
        const originPin = document.getElementById('pin-origin');
        if (!svg || !board || !originPin) return;

        const boardRect = board.getBoundingClientRect();
        if (boardRect.width === 0) return;

        svg.setAttribute('viewBox', `0 0 ${boardRect.width} ${boardRect.height}`);
        svg.innerHTML = '';

        if (selectedIds.length === 0) return;

        const points = [getPinCenter(originPin, boardRect)];
        selectedIds.forEach(id => {
            const pin = document.getElementById('pin-' + id);
            if (pin) points.push(getPinCenter(pin, boardRect));
        });

        for (let i = 0; i < points.length - 1; i++) {
            const p1 = points[i];
            const p2 = points[i + 1];
            const targetId = selectedIds[i];
            const st = cardState[targetId];

            let strokeColor = '#dc2626';
            if (st === 'correct') strokeColor = '#059669';
            else if (st === 'misplaced') strokeColor = '#d97706';

            const curveOffset = Math.max(10, Math.min(26, Math.abs(p2.y - p1.y) * 0.12)) * (i % 2 === 0 ? -1 : 1);
            const cx = Math.min(p1.x, p2.x) + curveOffset;
            const cy = (p1.y + p2.y) / 2;

            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.setAttribute('d', `M ${p1.x} ${p1.y} Q ${cx} ${cy} ${p2.x} ${p2.y}`);
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke', strokeColor);
            path.setAttribute('stroke-width', '3.5');
            path.setAttribute('stroke-linecap', 'round');
            if (st === 'misplaced') path.setAttribute('stroke-dasharray', '6 5');
            svg.appendChild(path);
        }
    }

    // =====================================================================
    // 7. KIỂM TRA KẾT QUẢ & CHẤM ĐIỂM OPTION B
    // =====================================================================
    function checkConnections() {
        if (isLevelWon || dangGoBay || selectedIds.length !== 3) return;
        ensureAudio();

        const lv = LEVELS[currentIdx];
        levelAttempts[currentIdx] += 1;

        const chosen = selectedIds.map(id => shuffledCards.find(c => c.id === id));
        const traps = chosen.filter(c => c.isTrap);

        // Trường hợp 1: Dính bẫy ngộ nhận (-20đ)
        if (traps.length > 0) {
            sfxTrap();
            dangGoBay = true;
            document.getElementById('tung-avatar').innerHTML = getTungSVG('smug');
            cardState = {};
            traps.forEach(t => { cardState[t.id] = 'trap'; });

            if (!lv.isTutorial) {
                const before = levelPotential[currentIdx];
                levelPotential[currentIdx] = Math.max(20, before - 20);
                const lost = before - levelPotential[currentIdx];
                if (lost > 0) showToast('-' + lost + CHU.diemBay, false);
            }

            setFeedback('error', CHU.baoBay + traps[0].explain);
            syncUI();
            requestAnimationFrame(drawWires);

            henGoBay = setTimeout(() => {
                // Gỡ từ thẻ bẫy đầu tiên trở đi, để thẻ đúng phía sau không bị dồn sang sai bước
                selectedIds = selectedIds.slice(0, selectedIds.findIndex(id => cardState[id] === 'trap'));
                dangGoBay = false;
                traps.forEach(t => { delete cardState[t.id]; });
                syncUI();
                requestAnimationFrame(drawWires);
            }, 950);
            return;
        }

        // Trường hợp 2: Đủ 3 thẻ đúng nhưng sai thứ tự (-10đ)
        const isOrderRight = chosen.every((c, idx) => c.step === idx);
        if (!isOrderRight) {
            sfxWarn();
            document.getElementById('tung-avatar').innerHTML = getTungSVG('thinking');
            cardState = {};
            chosen.forEach((c, idx) => {
                cardState[c.id] = c.step === idx ? 'correct' : 'misplaced';
            });

            if (!lv.isTutorial) {
                const before = levelPotential[currentIdx];
                levelPotential[currentIdx] = Math.max(20, before - 10);
                const lost = before - levelPotential[currentIdx];
                if (lost > 0) showToast('-' + lost + CHU.diemThuTu, false);
            }

            setFeedback('warn', CHU.baoThuTu);
            syncUI();
            requestAnimationFrame(drawWires);
            return;
        }

        // Trường hợp 3: Chính xác hoàn toàn!
        isLevelWon = true;
        solved[currentIdx] = true;
        cardState = {};
        chosen.forEach(c => { cardState[c.id] = 'correct'; });
        sfxWin();
        document.getElementById('tung-avatar').innerHTML = getTungSVG(lv.winMood);

        if (!lv.isTutorial) {
            const bonus = levelAttempts[currentIdx] === 1 ? 20 : 0;
            const earned = levelPotential[currentIdx] + bonus;
            levelScores[currentIdx] = earned;
            showToast(bonus > 0 ? '+' + earned + CHU.diemLanDau : '+' + earned + CHU.diem, true);
        } else {
            showToast(CHU.hieuLuat, true);
        }

        setFeedback('', '');
        syncUI();
        updateHUD();
        requestAnimationFrame(drawWires);

        setTimeout(() => openStory(currentIdx, false), 550);
    }

    // =====================================================================
    // 8. MODAL STORY 6 GIÂY (CANVAS 60FPS TRỰC QUAN CHO CẢ 4 MÀN)
    // =====================================================================
    const STORY_MS = 6000;
    let storyIdx = 0;
    let storyFromOutro = false;
    let storyStart = 0;
    let storyRAF = null;

    function resizeStoryCanvas(canvas) {
        const rect = canvas.parentElement.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(240, Math.floor(rect.width));
        const h = Math.max(200, Math.floor(rect.height));
        if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
        }
        const ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return { ctx, w, h };
    }

    function openStory(idx, fromOutro) {
        storyIdx = idx;
        storyFromOutro = Boolean(fromOutro);
        const lv = LEVELS[idx];

        document.getElementById('story-title').textContent = lv.hudName;
        document.getElementById('story-tung-av').innerHTML = getTungSVG(lv.winMood);
        document.getElementById('story-tung-text').textContent = CHU.tung + lv.tungWin;
        document.getElementById('story-explain-real').textContent = lv.explainReal;
        document.getElementById('story-explain-research').textContent = lv.explainResearch;

        const nextBtn = document.getElementById('btn-story-next');
        if (storyFromOutro) {
            nextBtn.textContent = CHU.dong;
        } else if (idx === 3) {
            nextBtn.textContent = CHU.xemTongKet;
        } else {
            nextBtn.textContent = CHU.manTiep;
        }

        document.getElementById('story-modal').classList.add('show');
        nextBtn.focus({ preventScroll: true });
        updateHUD();
        replayStory();
    }

    function replayStory() {
        if (storyRAF) cancelAnimationFrame(storyRAF);
        storyStart = performance.now();
        storyRAF = requestAnimationFrame(storyLoop);
    }

    function closeStory() {
        if (storyRAF) {
            cancelAnimationFrame(storyRAF);
            storyRAF = null;
        }
        document.getElementById('story-modal').classList.remove('show');
        updateHUD();
    }

    // Bấm ✕ sau khi thắng thì sang màn tiếp, vì màn vừa thắng không còn gì để bấm
    function dongClip() {
        if (storyFromOutro) closeStory();
        else storyNextAction();
    }

    function storyNextAction() {
        ensureAudio();
        closeStory();
        if (storyFromOutro) return;
        if (storyIdx < 3) {
            loadLevel(storyIdx + 1);
            veDauGame();
        } else {
            openOutro();
        }
    }

    function storyLoop(now) {
        const p = Math.min(1, (now - storyStart) / STORY_MS);
        document.getElementById('story-progress-fill').style.width = (p * 100) + '%';

        const canvas = document.getElementById('story-canvas');
        const { ctx, w, h } = resizeStoryCanvas(canvas);
        ctx.clearRect(0, 0, w, h);
        rongClip = w;

        if (storyIdx === 0) drawStory0(ctx, w, h, p);
        else if (storyIdx === 1) drawStory1(ctx, w, h, p);
        else if (storyIdx === 2) drawStory2(ctx, w, h, p);
        else drawStory3(ctx, w, h, p);

        if (p < 1) {
            storyRAF = requestAnimationFrame(storyLoop);
        } else {
            storyRAF = null;
        }
    }

    // Cỡ chữ lớn dần theo bề rộng clip
    let rongClip = 300;

    function phong(dam, co) {
        return dam + ' ' + (co * Math.max(1, Math.min(1.35, rongClip / 340))) + 'px system-ui, sans-serif';
    }

    // Thu nhỏ chữ cho vừa bề rộng tối đa, trả về cỡ chữ đã dùng
    function vuaChu(ctx, text, dam, co, maxW) {
        ctx.font = phong(dam, co);
        let px = parseFloat(ctx.font.match(/([\d.]+)px/)[1]);
        const tw = ctx.measureText(text).width;
        if (tw > maxW) {
            px = Math.max(7.5, px * maxW / tw);
            ctx.font = dam + ' ' + px + 'px system-ui, sans-serif';
        }
        return px;
    }

    function drawPillLabel(ctx, text, x, y, bg, color, maxW) {
        ctx.save();
        const co = vuaChu(ctx, text, 800, 10.5, (maxW || rongClip - 8) - 12);
        const pw = ctx.measureText(text).width + 12;
        const ph = co + 7.5;
        x = Math.max(pw / 2 + 4, Math.min(rongClip - pw / 2 - 4, x));
        ctx.fillStyle = bg;
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(x - pw / 2, y - ph / 2, pw, ph, 6);
        } else {
            ctx.rect(x - pw / 2, y - ph / 2, pw, ph);
        }
        ctx.fill();
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, x, y + 0.5);
        ctx.restore();
    }

    // Canvas Màn 0: 2 cốc nước + nhiệt kế 25°C -> 0°C
    function drawStory0(ctx, w, h, p) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(w / 2, 12); ctx.lineTo(w / 2, h - 12); ctx.stroke();
        ctx.setLineDash([]);

        ctx.font = phong(800, 11.5);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#cbd5e1';
        vuaChu(ctx, CHU.clip.chatLongThuong, 800, 11.5, w / 2 - 12);
        ctx.fillText(CHU.clip.chatLongThuong, w * 0.25, 20);
        ctx.fillStyle = '#38bdf8';
        vuaChu(ctx, CHU.clip.nuoc0, 800, 11.5, w / 2 - 12);
        ctx.fillText(CHU.clip.nuoc0, w * 0.75, 20);

        const temp = Math.round(25 * (1 - Math.min(1, p * 1.25)));
        drawPillLabel(ctx, `🌡️ ${temp}°C`, w * 0.5, 38, '#1e293b', temp === 0 ? '#38bdf8' : '#fbbf24');

        function drawGlass(cx, topY, botY, gw, waterColor) {
            const waterY = topY + (botY - topY) * 0.24;
            ctx.fillStyle = waterColor;
            ctx.beginPath();
            ctx.moveTo(cx - gw * 0.46, waterY);
            ctx.lineTo(cx + gw * 0.46, waterY);
            ctx.lineTo(cx + gw * 0.40, botY);
            ctx.lineTo(cx - gw * 0.40, botY);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(cx - gw * 0.5, topY);
            ctx.lineTo(cx - gw * 0.41, botY);
            ctx.lineTo(cx + gw * 0.41, botY);
            ctx.lineTo(cx + gw * 0.5, topY);
            ctx.stroke();
            return waterY;
        }

        const cupTop = 58, cupBot = h - 38, cupW = Math.min(118, w * 0.38);
        const t = Math.min(1, p * 1.15);

        // Trái: Co đặc -> Chìm
        const lx = w * 0.25;
        const lwY = drawGlass(lx, cupTop, cupBot, cupW, 'rgba(148, 163, 184, 0.22)');
        const sinkY = lwY + 26 + t * (cupBot - lwY - 46);
        const lr = 18 - t * 8;
        ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.beginPath(); ctx.arc(lx, sinkY, lr + 8, 0, Math.PI * 2); ctx.fill();
        for (let i = 0; i < 6; i++) {
            const a = (Math.PI * 2 * i) / 6;
            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath(); ctx.arc(lx + Math.cos(a) * lr, sinkY + Math.sin(a) * lr, 4.2, 0, Math.PI * 2); ctx.fill();
        }
        drawPillLabel(ctx, CHU.clip.coDac, lx, h - 18, 'rgba(148,163,184,0.2)', '#e2e8f0', w / 2 - 8);

        // Phải: Khung lục giác rỗng -> Phồng lên -> Nổi
        const rx = w * 0.75;
        const rwY = drawGlass(rx, cupTop, cupBot, cupW, 'rgba(56, 189, 248, 0.28)');
        const floatY = (cupBot - 36) - t * (cupBot - rwY - 44);
        const rr = 13 + t * 13;

        ctx.fillStyle = `rgba(224, 242, 254, ${0.15 + t * 0.25})`;
        ctx.strokeStyle = `rgba(125, 211, 252, ${0.4 + t * 0.6})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (Math.PI * 2 * i) / 6 - Math.PI / 6;
            const px = rx + Math.cos(a) * rr, py = floatY + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        for (let i = 0; i < 6; i++) {
            const a = (Math.PI * 2 * i) / 6 - Math.PI / 6;
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath(); ctx.arc(rx + Math.cos(a) * rr, floatY + Math.sin(a) * rr, 4.5, 0, Math.PI * 2); ctx.fill();
        }
        if (t > 0.55) {
            ctx.fillStyle = '#e0f2fe';
            ctx.font = phong(800, 9);
            ctx.textAlign = 'center';
            ctx.fillText(CHU.clip.rong, rx, floatY + 3);
        }
        drawPillLabel(ctx, CHU.clip.khungRong, rx, h - 18, 'rgba(56,189,248,0.22)', '#7dd3fc', w / 2 - 8);
    }

    // Canvas Màn 1: Đèn chiếu cầu vồng -> Táo -> Tia đỏ vào mắt -> Não bật "ĐỎ!"
    function drawStory1(ctx, w, h, p) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);

        const lx = w * 0.13, ly = h * 0.24;
        const ax = w * 0.34, ay = h * 0.64;
        const ex = w * 0.63, ey = h * 0.42;
        const bx = w * 0.86, by = h * 0.42;

        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(lx, ly, 15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(lx - 6, ly + 13, 12, 7);
        drawPillLabel(ctx, CHU.clip.sangTrang, lx + 18, ly - 24, 'rgba(254,240,138,0.18)', '#fef08a');

        const p1 = Math.min(1, p / 0.34);
        ['#ef4444', '#facc15', '#22c55e', '#3b82f6'].forEach((col, i) => {
            ctx.strokeStyle = col;
            ctx.lineWidth = 3;
            ctx.globalAlpha = i === 0 ? 1 : (p > 0.34 ? 0.35 : 0.9);
            ctx.beginPath();
            ctx.moveTo(lx + 10, ly + 6 + i * 3);
            ctx.lineTo(lx + 10 + (ax - lx - 16) * p1, ly + 6 + i * 3 + (ay - ly - 16) * p1);
            ctx.stroke();
        });
        ctx.globalAlpha = 1;

        ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ax, ay - 20); ctx.lineTo(ax + 4, ay - 30); ctx.stroke();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.ellipse(ax + 11, ay - 26, 8, 4, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#dc2626';
        ctx.beginPath(); ctx.arc(ax, ay, 22, 0, Math.PI * 2); ctx.fill();
        if (p > 0.28) {
            drawPillLabel(ctx, CHU.clip.hapThu, ax, ay + 34, 'rgba(148,163,184,0.2)', '#cbd5e1');
        }

        if (p > 0.32) {
            const p2 = Math.min(1, (p - 0.32) / 0.32);
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(ax + 16, ay - 12);
            ctx.lineTo(ax + 16 + (ex - ax - 30) * p2, ay - 12 + (ey - ay + 12) * p2);
            ctx.stroke();
            drawPillLabel(ctx, CHU.clip.phanXa, (ax + ex) / 2, ey - 28, 'rgba(239,68,68,0.25)', '#fca5a5');
        }

        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(ex, ey, 20, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(ex - 4, ey, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(ex - 6, ey - 2, 2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#94a3b8'; ctx.font = phong(700, 10.5); ctx.textAlign = 'center';
        ctx.fillText(CHU.clip.mat, ex, ey + 24);

        if (p > 0.62) {
            const p3 = Math.min(1, (p - 0.62) / 0.34);
            ctx.strokeStyle = '#facc15';
            ctx.lineWidth = 2.5;
            ctx.setLineDash([4, 4]);
            ctx.beginPath(); ctx.moveTo(ex + 20, ey); ctx.lineTo(bx - 24, by); ctx.stroke();
            ctx.setLineDash([]);

            const pulseX = ex + 20 + (bx - ex - 44) * p3;
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.arc(pulseX, ey, 4.5, 0, Math.PI * 2); ctx.fill();

            ctx.fillStyle = p3 > 0.55 ? '#ef4444' : '#334155';
            ctx.beginPath(); ctx.arc(bx, by, 24, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = p3 > 0.55 ? '#fca5a5' : '#64748b';
            ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.font = phong(900, 13);
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(p3 > 0.55 ? CHU.clip.doRoi : CHU.clip.nao, bx, by);
        } else {
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.arc(bx, by, 24, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#94a3b8';
            ctx.font = phong(700, 11);
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(CHU.clip.nao, bx, by);
        }
    }

    // Canvas Màn 2: Đốt cháy (cần Oxy) tắt ngoài vũ trụ | Lõi Mặt Trời ép H+ -> He
    function drawStory2(ctx, w, h, p) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(w / 2, 12); ctx.lineTo(w / 2, h - 12); ctx.stroke();
        ctx.setLineDash([]);

        ctx.font = phong(800, 11);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#cbd5e1';
        vuaChu(ctx, CHU.clip.dotChay, 800, 11, w / 2 - 12);
        ctx.fillText(CHU.clip.dotChay, w * 0.25, 20);
        ctx.fillStyle = '#fbbf24';
        vuaChu(ctx, CHU.clip.loi, 800, 11, w / 2 - 12);
        ctx.fillText(CHU.clip.loi, w * 0.75, 20);

        const lx = w * 0.25, ly = h * 0.56;
        ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(14, 34, w * 0.5 - 28, h - 78, 12);
        else ctx.rect(14, 34, w * 0.5 - 28, h - 78);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#94a3b8'; ctx.font = phong(700, 10);
        vuaChu(ctx, CHU.clip.vuTru, 700, 10, w / 2 - 40);
        ctx.fillText(CHU.clip.vuTru, lx, 50);

        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(lx - 20, ly + 26); ctx.lineTo(lx + 4, ly + 2); ctx.stroke();
        ctx.fillStyle = '#dc2626';
        ctx.beginPath(); ctx.arc(lx + 5, ly + 1, 5.5, 0, Math.PI * 2); ctx.fill();

        const flame = Math.max(0, 1 - p * 2.1);
        if (flame > 0) {
            ctx.fillStyle = '#f97316';
            ctx.beginPath(); ctx.ellipse(lx + 6, ly - 10 * flame, 9 * flame, 15 * flame, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.ellipse(lx + 6, ly - 7 * flame, 4.5 * flame, 8 * flame, 0, 0, Math.PI * 2); ctx.fill();
        } else {
            const sp = Math.min(1, (p - 0.48) * 2);
            ctx.strokeStyle = `rgba(148, 163, 184, ${0.7 - sp * 0.4})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(lx + 6, ly - 6);
            ctx.quadraticCurveTo(lx + 14, ly - 18, lx + 4, ly - 30 - sp * 8);
            ctx.stroke();
            drawPillLabel(ctx, CHU.clip.tatNgum, lx, h - 22, 'rgba(239,68,68,0.22)', '#fca5a5', w / 2 - 8);
        }

        const rx = w * 0.75, ry = h * 0.54;
        if (p < 0.52) {
            const dist = 42 * (1 - p / 0.52);
            ctx.fillStyle = '#facc15'; ctx.font = phong(900, 14);
            ctx.fillText('→', rx - dist - 26, ry + 5);
            ctx.fillText('←', rx + dist + 26, ry + 5);

            [rx - dist, rx + dist].forEach(px => {
                ctx.fillStyle = '#f97316';
                ctx.beginPath(); ctx.arc(px, ry, 16, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#ffffff'; ctx.font = phong(900, 12);
                ctx.fillText('H+', px, ry + 4);
            });
            drawPillLabel(ctx, CHU.clip.epHat, rx, h - 22, 'rgba(249,115,22,0.2)', '#fdba74', w / 2 - 8);
        } else {
            const wp = (p - 0.52) / 0.48;
            [0, 0.25].forEach(off => {
                const rWave = Math.max(0, wp - off);
                if (rWave > 0) {
                    ctx.strokeStyle = `rgba(253, 224, 71, ${Math.max(0, 1 - rWave * 1.2)})`;
                    ctx.lineWidth = 4;
                    ctx.beginPath(); ctx.arc(rx, ry, 20 + rWave * 68, 0, Math.PI * 2); ctx.stroke();
                }
            });
            ctx.fillStyle = '#facc15';
            ctx.beginPath(); ctx.arc(rx, ry, 23, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#1f2937'; ctx.font = phong(900, 14);
            ctx.fillText('He', rx, ry + 5);
            drawPillLabel(ctx, CHU.clip.nhietHach, rx, h - 22, 'rgba(250,204,21,0.22)', '#fef08a', w / 2 - 8);
        }
    }

    // Canvas Màn 3: Khí quyển tán xạ tia xanh + Biển chỉ phản chiếu lại màu trời
    function drawStory3(ctx, w, h, p) {
        const hor = h * 0.72;
        const skyAlpha = Math.min(1, p * 1.4);

        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, hor);
        ctx.fillStyle = `rgba(14, 165, 233, ${0.15 + skyAlpha * 0.42})`;
        ctx.fillRect(0, 0, w, hor);

        ctx.fillStyle = '#0369a1';
        ctx.fillRect(0, hor, w, h - hor);
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.45)';
        ctx.lineWidth = 1.5;
        for (let y = hor + 10; y < h; y += 14) {
            ctx.beginPath();
            for (let x = 0; x <= w; x += 20) {
                const wy = y + Math.sin(x * 0.08 + p * 8) * 2.5;
                if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
            }
            ctx.stroke();
        }

        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(28, 28, 16, 0, Math.PI * 2); ctx.fill();

        const p1 = Math.min(1, p / 0.5);
        ctx.strokeStyle = '#f87171';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(42, 34);
        ctx.lineTo(42 + (w - 64) * p1, 34 + (hor - 42) * p1);
        ctx.stroke();
        drawPillLabel(ctx, CHU.clip.tiaDo, w * 0.72, 26, 'rgba(248,113,113,0.22)', '#fecaca');

        const pts = [
            [0.26, 0.34], [0.42, 0.28], [0.56, 0.42], [0.34, 0.56],
            [0.68, 0.48], [0.82, 0.36], [0.48, 0.58], [0.22, 0.58]
        ];
        if (p > 0.2) {
            const p2 = Math.min(1, (p - 0.2) / 0.45);
            pts.forEach(pt => {
                const x = w * pt[0], y = hor * pt[1];
                ctx.fillStyle = '#e0f2fe';
                ctx.beginPath(); ctx.arc(x, y, 3.5, 0, Math.PI * 2); ctx.fill();

                ctx.strokeStyle = `rgba(125, 211, 252, ${p2 * 0.9})`;
                ctx.lineWidth = 1.6;
                for (let k = 0; k < 6; k++) {
                    const a = (Math.PI * 2 * k) / 6 + p * 2;
                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.lineTo(x + Math.cos(a) * 14 * p2, y + Math.sin(a) * 14 * p2);
                    ctx.stroke();
                }
            });
            drawPillLabel(ctx, CHU.clip.tiaXanh, w * 0.44, hor - 18, 'rgba(56,189,248,0.28)', '#e0f2fe');
        }

        if (p > 0.58) {
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(w * 0.16, hor - 16);
            ctx.quadraticCurveTo(w * 0.10, hor + 8, w * 0.19, hor + 22);
            ctx.stroke();
            drawPillLabel(ctx, CHU.clip.bien, w * 0.54, hor + (h - hor) * 0.54, 'rgba(15,23,42,0.68)', '#fef08a');
        }
    }

    // =====================================================================
    // 9. MÀN HÌNH KẾT THÚC (#screen-end)
    // =====================================================================
    function openOutro() {
        const total = getTotalScore();
        document.getElementById('end-score').textContent = total + ' / 360';
        document.getElementById('end-time').textContent = formatTime(elapsedSec);
        document.getElementById('end-rank').textContent = getRankTitle(total);
        showScreen('screen-end');
    }

    // =====================================================================
    // 10. KHỞI TẠO & GẮN SỰ KIỆN AN TOÀN TRONG DOMContentLoaded
    // =====================================================================
    document.addEventListener('DOMContentLoaded', () => {
        document.getElementById('intro-avatar').innerHTML = getTungSVG('smug');

        document.getElementById('btn-start').addEventListener('click', startGame);
        document.getElementById('btn-sound').addEventListener('click', toggleSound);
        document.getElementById('btn-clear').addEventListener('click', clearWires);
        document.getElementById('btn-check').addEventListener('click', checkConnections);
        document.getElementById('btn-restart').addEventListener('click', restartGame);

        document.getElementById('btn-story-close').addEventListener('click', dongClip);
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && isStoryOpen()) dongClip();
        });
        document.getElementById('btn-story-replay').addEventListener('click', replayStory);
        document.getElementById('btn-story-next').addEventListener('click', storyNextAction);

        document.querySelectorAll('.replay-chip').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-replay'), 10);
                if (!isNaN(idx)) openStory(idx, true);
            });
        });

        const board = document.getElementById('board-wrap');
        if (board && window.ResizeObserver) {
            new ResizeObserver(() => requestAnimationFrame(drawWires)).observe(board);
        }
        window.addEventListener('resize', () => {
            requestAnimationFrame(drawWires);
            if (isStoryOpen() && !storyRAF) storyRAF = requestAnimationFrame(storyLoop);
        });
        startTimerLoop();
    });
})();
