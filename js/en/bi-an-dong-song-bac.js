/* English version of js/bi-an-dong-song-bac.js. The code is identical; only the text differs. */
/*
 * © 2026 Nguyễn Thành Long (ga.edu.vn). Bảo lưu mọi quyền.
 * Vui lòng không sao chép, đăng lại hoặc bán khi chưa có đồng ý của tác giả.
 * Liên hệ: https://ga.edu.vn/lien-he.html
 */

(() => {
    'use strict';

    /* ============================================================================
       1. HỆ THỐNG ÂM THANH TỔNG HỢP AN TOÀN (WEB AUDIO API)
    ============================================================================ */
    let audioCtx = null;
    let soundEnabled = true;

    function ensureAudio() {
        try {
            if (!soundEnabled) return;
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioCtx) audioCtx = new AudioContextClass();
            if (audioCtx.state === 'suspended') audioCtx.resume();
        } catch (e) {
            // Bỏ qua lỗi âm thanh để không chặn luồng chơi
        }
    }

    function playTone(freq, duration = 0.12, type = 'sine', vol = 0.08, slideTo = null) {
        try {
            if (!soundEnabled) return;
            ensureAudio();
            if (!audioCtx) return;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            if (slideTo) {
                osc.frequency.exponentialRampToValueAtTime(slideTo, audioCtx.currentTime + duration);
            }
            gain.gain.setValueAtTime(vol, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {}
    }

    const SFX = {
        step: () => playTone(160, 0.05, 'triangle', 0.03, 120),
        clue: () => {
            playTone(520, 0.1, 'sine', 0.08);
            setTimeout(() => playTone(780, 0.16, 'sine', 0.08), 80);
        },
        success: () => {
            playTone(440, 0.1, 'triangle', 0.09);
            setTimeout(() => playTone(554, 0.1, 'triangle', 0.09), 90);
            setTimeout(() => playTone(659, 0.22, 'triangle', 0.1), 180);
        },
        wrong: () => {
            playTone(220, 0.14, 'sawtooth', 0.06, 150);
            setTimeout(() => playTone(150, 0.2, 'sawtooth', 0.06, 110), 130);
        },
        book: () => playTone(380, 0.07, 'sine', 0.05, 460),
        camp: () => {
            playTone(330, 0.14, 'sine', 0.07);
            setTimeout(() => playTone(495, 0.2, 'sine', 0.07), 110);
        }
    };

    function toggleSound() {
        soundEnabled = !soundEnabled;
        const icon = document.getElementById('sound-icon');
        if (icon) icon.textContent = soundEnabled ? '🔊' : '🔇';
        if (soundEnabled) SFX.book();
    }

    /* ============================================================================
       2. TIỆN ÍCH XÁO TRỘN (FISHER-YATES) VÀ CẤU HÌNH MỖI LƯỢT CHƠI
    ============================================================================ */
    function shuffle(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function generateRunConfig() {
        // Màn 1: 3 lối vào giữ nguyên tọa độ địa lý (Tây, Bắc, Đông), xáo trộn 3 vai trò
        const s1Roles = shuffle(['correct', 'closed_mine', 'other_valley']);
        const s1Dirs = [
            { key: 'west', name: 'West Path', role: s1Roles[0] },
            { key: 'north', name: 'North Path', role: s1Roles[1] },
            { key: 'east', name: 'East Path', role: s1Roles[2] }
        ];
        const s1ByRole = {};
        s1Dirs.forEach(d => { s1ByRole[d.role] = d; });

        // Màn 2: 3 nhánh sông (Trái, Giữa, Phải), xáo trộn 3 vai trò
        const s2Roles = shuffle(['acid', 'trap_fish', 'murky']);
        const s2Branches = [
            { key: 'left', name: 'Left Branch', role: s2Roles[0] },
            { key: 'mid', name: 'Middle Branch', role: s2Roles[1] },
            { key: 'right', name: 'Right Branch', role: s2Roles[2] }
        ];
        const s2ByRole = {};
        s2Branches.forEach(b => { s2ByRole[b.role] = b; });

        // Màn 3: Xáo trộn thứ tự lựa chọn ở Chặng 3A và Chặng 3B
        const s3aOrder = shuffle(['sensor', 'interview']);
        const s3bOrder = shuffle(['tea', 'survey']);

        // Màn 4: Xáo trộn bên trái/phải của nhánh có rêu và nhánh không có rêu, xáo trộn 3 lựa chọn kiểm tra lại
        const s4BranchPos = shuffle([
            { x: 270, y: 610 },
            { x: 930, y: 610 }
        ]);
        const s4CheckOrder = shuffle(['retest', 'drop', 'jump']);

        // Màn 5: Xáo trộn thứ tự đáp án ở Câu 1 và Câu 2
        const s5q1Order = shuffle(['evidence', 'blame_moss', 'guess']);
        const s5q2Order = shuffle(['scoped', 'overclaim', 'vague']);

        return {
            s1Dirs,
            s1ByRole,
            s2Branches,
            s2ByRole,
            s3aOrder,
            s3bOrder,
            s4BranchPos,
            s4CheckOrder,
            s5q1Order,
            s5q2Order
        };
    }

    /* ============================================================================
       3. DỮ LIỆU BÀI HỌC VÀ CHUỖI SUY LUẬN THEO CẤU HÌNH LƯỢT CHƠI
    ============================================================================ */
    const LESSONS = [
        {
            stage: 1,
            title: 'Old Camp at the Forest Edge',
            concept: 'Literature Review and Research Scope',
            text: 'Reading earlier records carefully helps you avoid repeating settled work and choose a direction that fits your resources.'
        },
        {
            stage: 2,
            title: 'White Rapids Fork',
            concept: 'Correlation Does Not Mean Causation',
            text: 'Seeing two things together, such as dead fish and Glowing Moss, is not enough to conclude that one causes the other. You need measurement data to explain why it is happening.'
        },
        {
            stage: 3,
            title: 'Marsh and Forest Village',
            concept: 'Matching the Method to the Question',
            text: 'Quantitative methods, such as grid-based sensor measurements, answer where and how much. Qualitative methods, such as open conversation, help explain why people act as they do.'
        },
        {
            stage: 4,
            title: 'Red Rock Cave',
            concept: 'Control Samples and Confirmation Bias',
            text: 'Control samples let you test causes more rigorously. When a result contradicts your expectations, recheck and compare instead of dismissing it or jumping to conclusions.'
        },
        {
            stage: 5,
            title: 'Village Council Meeting',
            concept: 'Honest Conclusions and Study Limitations',
            text: 'Scientific conclusions only claim what the collected evidence supports. State the limits of your survey clearly and suggest what to investigate next.'
        }
    ];

    function getStageReasoning(stageNum) {
        const cfg = gameState.runConfig;
        if (stageNum === 1) {
            return [
                {
                    loai: 'loai',
                    tag: 'Ruled out',
                    text: `${cfg.s1ByRole.closed_mine.name}: Team 1’s log notes that the water was clear last week and the quarry closed 20 years ago, so you avoid repeating settled work.`
                },
                {
                    loai: 'loai',
                    tag: 'Ruled out',
                    text: `${cfg.s1ByRole.other_valley.name}: The hydrological map shows the stream flows into another valley and the trek takes 10 days, which is off target and beyond your Food supply.`
                },
                {
                    loai: 'xac',
                    tag: 'Confirmed',
                    text: `${cfg.s1ByRole.correct.name}: This matches Dr Minh’s note saying the water began turning silver beyond White Rapids.`
                }
            ];
        }
        if (stageNum === 2) {
            return [
                {
                    loai: 'loai',
                    tag: 'Ruled out',
                    text: `${cfg.s2ByRole.trap_fish.name}: The hunter suspected this branch because dead fish and Glowing Moss appear together, but a pH of 7.0 shows neutral water, not acidic.`
                },
                {
                    loai: 'loai',
                    tag: 'Ruled out',
                    text: `${cfg.s2ByRole.murky.name}: At pH 6.5, the water is slightly cloudy with silt, and the acidity is too low to cause mass fish deaths.`
                },
                {
                    loai: 'xac',
                    tag: 'Confirmed',
                    text: `${cfg.s2ByRole.acid.name}: A pH of 4.2 shows strongly acidic water where fish struggle to survive; combined with the swirling current pushing dead fish across, this explains why they end up along the ${cfg.s2ByRole.trap_fish.name}.`
                }
            ];
        }
        if (stageNum === 3) {
            return [
                {
                    loai: 'giai',
                    tag: 'Explained',
                    text: 'Step 3A in the 50-hectare marsh: Grid-placed sensor buoys produce an objective concentration map, answering where and how much.'
                },
                {
                    loai: 'giai',
                    tag: 'Explained',
                    text: 'Step 3B in the forest village: An open conversation with the village elder eases suspicion, explains why villagers smashed the monitoring station, and points to the waste tunnel in Red Rock Cave.'
                },
                {
                    loai: 'xac',
                    tag: 'Confirmed',
                    text: 'Combining quantitative and qualitative methods lets you pinpoint the pollution and understand the reasons behind the villagers’ actions.'
                }
            ];
        }
        if (stageNum === 4) {
            return [
                {
                    loai: 'giai',
                    tag: 'Explained',
                    text: 'Comparing the upstream sample (pH 7.1, not acidic) with the cave mouth sample (pH 3.9, cloudy silver water) indicates that Red Rock Cave is the source of acidity entering the stream.'
                },
                {
                    loai: 'giai',
                    tag: 'Explained',
                    text: 'Faced with an unexpected reading in the mossy branch (pH 5.8), you did not discard the data; instead, you rinsed the probe, retested, and sampled the moss-free branch (pH 4.0) with the same water source, length, and flow.'
                },
                {
                    loai: 'xac',
                    tag: 'Confirmed',
                    text: 'Comparing the two branches provides good evidence that Glowing Moss helps reduce acidity, though more measurements across other sites are still needed.'
                }
            ];
        }
        return [
            {
                loai: 'giai',
                tag: 'Explained',
                text: 'You presented the upstream sample, the cave mouth sample, and the comparison between the mossy and moss-free branches to state that the available evidence suggests the moss helps reduce acidity.'
            },
            {
                loai: 'xac',
                tag: 'Confirmed',
                text: 'You made clear that you only surveyed the area around Red Rock Cave for a few days, so you only claim Red Rock Cave is the main acidity source in the surveyed area, while recommending dealing with the waste tunnel, keeping the moss, and surveying further in the rainy season.'
            }
        ];
    }

    /* ============================================================================
       4. TRẠNG THÁI GAME, ĐỒNG HỒ VÀ TẠM DỪNG
    ============================================================================ */
    let gameState = {
        mode: 'title', // 'title' | 'playing' | 'dialogue' | 'transition' | 'ending'
        stage: 1,
        stamina: 100,
        mistakes: 0,
        clues: [],
        flags: {},
        runConfig: null,
        totalElapsedMs: 0,
        stageTimesMs: [0, 0, 0, 0, 0],
        isPaused: false,
        isNotebookOpen: false,
        isTheoryOpen: false
    };

    let theoryReturnTo = null; // 'title' | 'pause' | null

    function formatTime(ms) {
        const totalSec = Math.max(0, Math.floor(ms / 1000));
        const mins = Math.floor(totalSec / 60);
        const secs = totalSec % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function updateTimerHUD() {
        const hudTimer = document.getElementById('hud-timer-text');
        if (hudTimer) hudTimer.textContent = formatTime(gameState.totalElapsedMs);
    }

    function clearKeys() {
        for (const k in keys) {
            keys[k] = false;
        }
    }

    function togglePause() {
        if (gameState.mode !== 'playing' && gameState.mode !== 'dialogue') return;
        if (gameState.isNotebookOpen) {
            closeNotebook();
        }
        gameState.isPaused = !gameState.isPaused;
        const overlay = document.getElementById('pause-overlay');
        const icon = document.getElementById('pause-icon');
        if (gameState.isPaused) {
            SFX.book();
            hideToast();
            clearKeys();
            player.target = null;
            player.pendingInteract = null;
            const pauseTimeEl = document.getElementById('pause-time-text');
            if (pauseTimeEl) pauseTimeEl.textContent = formatTime(gameState.totalElapsedMs);
            if (overlay) overlay.classList.remove('sb-an');
            if (icon) icon.textContent = '▶️';
        } else {
            SFX.book();
            if (overlay) overlay.classList.add('sb-an');
            if (icon) icon.textContent = '⏸️';
            lastPerfNow = performance.now();
        }
    }

    /* ============================================================================
       5. CANVAS DPR, CAMERA 2D ĐỒNG NHẤT VÀ SƯƠNG MÙ
    ============================================================================ */
    let canvas = null;
    let ctx = null;
    const fogCanvas = document.createElement('canvas');
    const fogCtx = fogCanvas.getContext('2d');

    const WORLD_W = 1200;
    const WORLD_H = 820;

    let viewW = 800;
    let viewH = 600;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let reducedMotion = false;
    let loopStarted = false;

    const camera = { x: 0, y: 0, scale: 1 };

    /* Cảnh 3D (three.js). Máy không chạy được 3D thì game tự dùng bản đồ 2D ở mục 11. */
    const NGUON_3D = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    const MA_3D = 'sha512-dLxUelApnYxpLt6K2iomGngnHO83iUvZytA3YjDUCjT0HDOHKXnVYdf3hU4JjM8uEhxf9nD1/ey98U3t2vZ0qQ==';
    const CHU_TAI_3D = 'Loading the 3D scene…';
    let may3D = null;         // máy vẽ 3D đang dùng
    let trangThai3D = 'chua'; // 'chua' | 'dang-tai' | 'san-sang' | 'khong-co'
    let choBatDau = null;     // hàm chờ cảnh 3D tải xong để bắt đầu chơi
    let canVeLai = true;
    let trongManHinh = true;

    function ketThucTai3D(trangThai) {
        trangThai3D = trangThai;
        if (choBatDau) choBatDau();
        else if (gameState.mode === 'title') dungNenMoDau();
    }

    function nap3D() {
        if (!window.SB3D || !window.SB3D_CANH) {
            trangThai3D = 'khong-co';
            return;
        }
        trangThai3D = 'dang-tai';
        const the = document.createElement('script');
        the.src = NGUON_3D;
        the.integrity = MA_3D;
        the.crossOrigin = 'anonymous';
        the.referrerPolicy = 'no-referrer';
        the.onload = () => ketThucTai3D('san-sang');
        the.onerror = () => ketThucTai3D('khong-co');
        document.head.appendChild(the);
    }

    function bat3D() {
        if (may3D || trangThai3D !== 'san-sang') return;
        may3D = window.SB3D.tao({ khung: document.getElementById('sb-game'), giamChuyenDong: reducedMotion });
        if (!may3D) {
            trangThai3D = 'khong-co';
            return;
        }
        may3D.khiMatNguCanh = tat3D;
        may3D.canvas.addEventListener('pointerdown', khiBamKhung);
        canvas.classList.add('sb-an');
        const nut = document.getElementById('btn-xoay');
        if (nut) nut.classList.remove('sb-an');
        resizeCanvas();
    }

    function tat3D() {
        if (!may3D) return;
        const cu = may3D;
        may3D = null;
        trangThai3D = 'khong-co';
        cu.huy();
        canvas.classList.remove('sb-an');
        const nut = document.getElementById('btn-xoay');
        if (nut) nut.classList.add('sb-an');
        resizeCanvas();
    }

    // Cảnh màn 1 làm nền cho màn hình mở đầu; startGame sẽ đặt lại toàn bộ trạng thái
    function dungNenMoDau() {
        bat3D();
        if (!may3D) return;
        gameState.runConfig = generateRunConfig();
        loadStage(1);
        gameState.mode = 'title';
    }

    function xoayGocNhin(chieu) {
        if (!may3D || gameState.isPaused || gameState.isNotebookOpen) return;
        may3D.xoay(chieu);
        canVeLai = true;
    }

    function khiBamKhung(e) {
        if (e.button !== undefined && e.button !== 0) return;
        handlePointer(e.clientX, e.clientY);
    }

    function openTheory(source) {
        if (gameState.isTheoryOpen) return;
        if (source === 'title' && gameState.mode !== 'title') return;
        if (source === 'pause' && !gameState.isPaused) return;

        gameState.isTheoryOpen = true;
        theoryReturnTo = source;
        SFX.book();
        clearKeys();

        const titleOverlay = document.getElementById('title-overlay');
        const pauseOverlay = document.getElementById('pause-overlay');
        const theoryOverlay = document.getElementById('theory-overlay');
        const startBtn = document.getElementById('btn-start-from-theory');
        const backBtn = document.getElementById('btn-theory-back');
        const closeBtn = document.getElementById('btn-theory-close');

        if (source === 'title') {
            if (titleOverlay) titleOverlay.classList.add('sb-an');
            if (startBtn) startBtn.classList.remove('sb-an');
            if (backBtn) backBtn.classList.remove('sb-an');
            if (closeBtn) closeBtn.classList.add('sb-an');
        } else {
            if (pauseOverlay) pauseOverlay.classList.add('sb-an');
            if (startBtn) startBtn.classList.add('sb-an');
            if (backBtn) backBtn.classList.add('sb-an');
            if (closeBtn) closeBtn.classList.remove('sb-an');
        }

        if (theoryOverlay) theoryOverlay.classList.remove('sb-an');

        const body = document.getElementById('theory-body');
        if (body) body.scrollTop = 0;

        const heading = document.getElementById('sb-theory-heading');
        if (heading) {
            heading.focus({ preventScroll: true });
        } else if (body) {
            body.focus({ preventScroll: true });
        }
    }

    function closeTheory() {
        if (!gameState.isTheoryOpen || choBatDau) return;
        const returnTo = theoryReturnTo;
        gameState.isTheoryOpen = false;
        theoryReturnTo = null;
        SFX.book();

        const theoryOverlay = document.getElementById('theory-overlay');
        if (theoryOverlay) theoryOverlay.classList.add('sb-an');

        if (returnTo === 'title') {
            const titleOverlay = document.getElementById('title-overlay');
            if (titleOverlay) titleOverlay.classList.remove('sb-an');
            canVeLai = true;
            const openBtn = document.getElementById('btn-open-theory');
            if (openBtn) openBtn.focus({ preventScroll: true });
        } else if (returnTo === 'pause') {
            const pauseOverlay = document.getElementById('pause-overlay');
            if (pauseOverlay) pauseOverlay.classList.remove('sb-an');
            const pauseTheoryBtn = document.getElementById('btn-pause-theory');
            if (pauseTheoryBtn) pauseTheoryBtn.focus({ preventScroll: true });
        }
    }

    // Bấm bắt đầu khi cảnh 3D chưa tải xong thì chờ tối đa 8 giây
    function batDauKhiSanSang() {
        if (choBatDau) return;
        if (trangThai3D !== 'dang-tai') {
            startGame();
            return;
        }
        const dsNut = ['btn-start-game', 'btn-start-from-theory']
            .map(id => document.getElementById(id))
            .filter(Boolean)
            .map(nut => {
                const chu = nut.querySelector('span:last-child');
                return { nut, chu, chuCu: chu ? chu.textContent : '' };
            });
        dsNut.forEach(({ nut, chu }) => {
            nut.disabled = true;
            if (chu) chu.textContent = CHU_TAI_3D;
        });
        const xong = () => {
            clearTimeout(hen);
            choBatDau = null;
            dsNut.forEach(({ nut, chu, chuCu }) => {
                nut.disabled = false;
                if (chu) chu.textContent = chuCu;
            });
            startGame();
        };
        const hen = setTimeout(xong, 8000);
        choBatDau = xong;
    }

    function clampCamera() {
        const halfW = viewW / 2 / camera.scale;
        if (halfW < WORLD_W / 2) {
            camera.x = Math.max(halfW, Math.min(WORLD_W - halfW, camera.x));
        } else {
            camera.x = WORLD_W / 2;
        }

        const halfH = viewH / 2 / camera.scale;
        const topPad = (viewW < 640 ? 150 : 70) / camera.scale;
        const minY = halfH - topPad;
        const maxY = WORLD_H - halfH;
        if (minY < maxY) {
            camera.y = Math.max(minY, Math.min(maxY, camera.y));
        } else {
            camera.y = (minY + maxY) / 2;
        }
    }

    function resizeCanvas() {
        if (!canvas) return;
        const container = document.getElementById('sb-game');
        const rect = container ? container.getBoundingClientRect() : canvas.getBoundingClientRect();
        const rawW = rect.width || (container ? container.clientWidth : 800);
        const rawH = rect.height || (container ? container.clientHeight : 600);
        viewW = Math.max(1, Math.floor(rawW));
        viewH = Math.max(1, Math.floor(rawH));
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.floor(viewW * dpr);
        canvas.height = Math.floor(viewH * dpr);
        canvas.style.width = viewW + 'px';
        canvas.style.height = viewH + 'px';

        fogCanvas.width = Math.floor(viewW);
        fogCanvas.height = Math.floor(viewH);

        // Tỷ lệ thu phóng đồng nhất hai chiều để hình không bị méo
        const minDim = Math.min(viewW, viewH);
        camera.scale = Math.max(0.72, Math.min(1.15, minDim / 680));
        clampCamera();
        canVeLai = true;
        if (may3D) may3D.doiKichThuoc(viewW, viewH);
    }

    function screenToWorld(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const localX = clientX - rect.left;
        const localY = clientY - rect.top;
        return {
            x: (localX - rect.width / 2) / camera.scale + camera.x,
            y: (localY - rect.height / 2) / camera.scale + camera.y
        };
    }

    function drawRoundRect(context, x, y, w, h, r) {
        if (typeof context.roundRect === 'function') {
            context.beginPath();
            context.roundRect(x, y, w, h, r);
            return;
        }
        const radius = Math.min(r, w / 2, h / 2);
        context.beginPath();
        context.moveTo(x + radius, y);
        context.arcTo(x + w, y, x + w, y + h, radius);
        context.arcTo(x + w, y + h, x, y + h, radius);
        context.arcTo(x, y + h, x, y, radius);
        context.arcTo(x, y, x + w, y, radius);
        context.closePath();
    }

    /* ============================================================================
       6. NHÂN VẬT, BẢN ĐỒ 5 MÀN VÀ ĐỐI TƯỢNG TƯƠNG TÁC
    ============================================================================ */
    const player = {
        x: 600,
        y: 660,
        radius: 18,
        speed: 240,
        target: null,
        pendingInteract: null,
        walkPhase: 0,
        stepTimer: 0,
        facing: 1
    };

    let currentMap = {
        bg: '#102418',
        paths: [],
        rivers: [],
        trees: [],
        interactables: []
    };

    let fireflies = [];
    function initFireflies() {
        fireflies = [];
        for (let i = 0; i < 36; i++) {
            fireflies.push({
                x: Math.random() * WORLD_W,
                y: Math.random() * WORLD_H,
                r: 1.5 + Math.random() * 2.2,
                vx: (Math.random() - 0.5) * 20,
                vy: (Math.random() - 0.5) * 20,
                phase: Math.random() * Math.PI * 2
            });
        }
    }

    function generateTrees(avoidRects, count = 42, avoidPoints = []) {
        const trees = [];
        let attempts = 0;
        while (trees.length < count && attempts < 800) {
            attempts++;
            const x = 60 + Math.random() * (WORLD_W - 120);
            const y = 60 + Math.random() * (WORLD_H - 120);
            let blocked = false;
            for (const r of avoidRects) {
                if (x > r.x - r.w / 2 && x < r.x + r.w / 2 && y > r.y - r.h / 2 && y < r.y + r.h / 2) {
                    blocked = true;
                    break;
                }
            }
            if (!blocked) {
                for (const pt of avoidPoints) {
                    if (Math.hypot(x - pt.x, y - pt.y) < 90) {
                        blocked = true;
                        break;
                    }
                }
            }
            if (!blocked) {
                trees.push({
                    x,
                    y,
                    r: 22 + Math.random() * 16,
                    shade: Math.random() > 0.5 ? '#173824' : '#1e462d'
                });
            }
        }
        return trees;
    }

    function isInteractableVisible(obj) {
        return obj.unlocked !== false;
    }

    /* ============================================================================
       7. TẢI TỪNG MÀN CHƠI THEO runConfig
    ============================================================================ */
    function loadStage(stageNum) {
        gameState.stage = stageNum;
        gameState.mode = 'playing';
        player.target = null;
        player.pendingInteract = null;
        clearKeys();
        closeDialogue();

        const cfg = gameState.runConfig;
        bat3D();

        if (stageNum === 1) {
            player.x = 600;
            player.y = 660;
            const interactables = [
                { id: 's1_log', x: 410, y: 540, icon: '📓', label: 'Team 1 Log', type: 'clue', visited: false },
                { id: 's1_map', x: 790, y: 540, icon: '🗺️', label: 'Hydrological Map', type: 'clue', visited: false },
                { id: 's1_note', x: 600, y: 380, icon: '📄', label: 'Dr Minh’s Note', type: 'clue', visited: false },
                { id: 's1_west', x: 220, y: 210, icon: '🪧', label: 'West Path', type: 'portal', dirKey: 'west' },
                { id: 's1_north', x: 600, y: 155, icon: '🪧', label: 'North Path', type: 'portal', dirKey: 'north' },
                { id: 's1_east', x: 980, y: 210, icon: '🪧', label: 'East Path', type: 'portal', dirKey: 'east' }
            ];
            const avoidPoints = [{ x: player.x, y: player.y }, ...interactables];
            currentMap = {
                bg: '#102418',
                rivers: [],
                paths: [
                    { pts: [[600, 740], [600, 480], [220, 210]], w: 56, color: '#4d3b28' },
                    { pts: [[600, 480], [600, 150]], w: 56, color: '#4d3b28' },
                    { pts: [[600, 480], [980, 210]], w: 56, color: '#4d3b28' }
                ],
                trees: generateTrees([
                    { x: 600, y: 580, w: 300, h: 320 },
                    { x: 220, y: 210, w: 220, h: 220 },
                    { x: 600, y: 170, w: 220, h: 220 },
                    { x: 980, y: 210, w: 220, h: 220 },
                    { x: 400, y: 460, w: 180, h: 160 },
                    { x: 800, y: 460, w: 180, h: 160 }
                ], 44, avoidPoints),
                interactables
            };
            updateHUD('Step 1/5: Old Camp at the Forest Edge', 'Read all 3 records around camp to choose the right path upstream.');
        } else if (stageNum === 2) {
            player.x = 600;
            player.y = 690;
            const interactables = [
                { id: 's2_hunter', x: 430, y: 610, icon: '🏹', label: 'Hunter', type: 'npc', visited: false },
                { id: 's2_ph', x: 770, y: 610, icon: '🧪', label: '3-Branch pH', type: 'clue', visited: false },
                { id: 's2_current', x: 600, y: 500, icon: '🌊', label: 'Swirling Current', type: 'clue', visited: false },
                { id: 's2_moss', x: 600, y: 620, icon: '🌿', label: 'Plant Guide', type: 'clue', visited: false },
                { id: 's2_left', x: 230, y: 190, icon: '🚣', label: 'Left Branch', type: 'portal', branchKey: 'left' },
                { id: 's2_mid', x: 600, y: 155, icon: '🚣', label: 'Middle Branch', type: 'portal', branchKey: 'mid' },
                { id: 's2_right', x: 970, y: 190, icon: '🚣', label: 'Right Branch', type: 'portal', branchKey: 'right' }
            ];
            const avoidPoints = [{ x: player.x, y: player.y }, ...interactables];
            currentMap = {
                bg: '#0e221b',
                rivers: [
                    { pts: [[600, 820], [600, 440], [210, 120]], w: 68, color: '#5c7c8a' },
                    { pts: [[600, 440], [600, 100]], w: 60, color: '#5c7c8a' },
                    { pts: [[600, 440], [990, 120]], w: 68, color: '#5c7c8a' }
                ],
                paths: [
                    { pts: [[600, 740], [420, 580], [780, 580], [600, 740]], w: 36, color: '#47392b' }
                ],
                trees: generateTrees([
                    { x: 600, y: 560, w: 500, h: 340 },
                    { x: 220, y: 180, w: 220, h: 220 },
                    { x: 600, y: 150, w: 220, h: 220 },
                    { x: 980, y: 180, w: 220, h: 220 }
                ], 36, avoidPoints),
                interactables
            };
            updateHUD('Step 2/5: White Rapids Fork', 'Inspect all 4 pieces of evidence at the fork to choose the right river branch.');
        } else if (stageNum === 3) {
            player.x = 600;
            player.y = 680;
            gameState.flags.s3aDone = false;
            gameState.flags.s3bDone = false;
            const interactables = [
                { id: 's3_swamp', x: 340, y: 490, icon: '🛰️', label: '50-Hectare Marsh (Step 3A)', type: 'task', visited: false },
                { id: 's3_village', x: 860, y: 490, icon: '🛖', label: 'Forest Village (Step 3B)', type: 'task', visited: false }
            ];
            const avoidPoints = [{ x: player.x, y: player.y }, ...interactables];
            currentMap = {
                bg: '#112119',
                rivers: [
                    { pts: [[120, 320], [500, 360], [1080, 300]], w: 90, color: '#39574e' }
                ],
                paths: [
                    { pts: [[600, 740], [340, 500]], w: 46, color: '#4d3d2b' },
                    { pts: [[600, 740], [860, 500]], w: 46, color: '#4d3d2b' }
                ],
                trees: generateTrees([
                    { x: 600, y: 580, w: 680, h: 320 },
                    { x: 600, y: 320, w: 960, h: 180 }
                ], 34, avoidPoints),
                interactables
            };
            updateHUD('Step 3/5: Marsh and Forest Village', 'Survey the marsh and find out why the monitoring station was smashed.');
        } else if (stageNum === 4) {
            player.x = 600;
            player.y = 730;
            gameState.flags.samples = [];
            gameState.flags.s4Retested = false;
            const mossPos = cfg.s4BranchPos[0];
            const noMossPos = cfg.s4BranchPos[1];
            const interactables = [
                { id: 's4_minh', x: 600, y: 570, icon: '👨‍🔬', label: 'Dr Minh', type: 'npc', visited: false },
                { id: 's4_near_left', x: 500, y: 350, icon: '🧪', label: 'Cave Mouth (Left)', type: 'sample', sampleKey: 'near_left', cost: 5, visited: false },
                { id: 's4_near_right', x: 700, y: 350, icon: '🧪', label: 'Cave Mouth (Right)', type: 'sample', sampleKey: 'near_right', cost: 5, visited: false },
                { id: 's4_control', x: 600, y: 130, icon: '💧', label: 'Upstream', type: 'sample', sampleKey: 'control', cost: 10, visited: false },
                { id: 's4_moss', x: mossPos.x, y: mossPos.y, icon: '✨', label: 'Mossy Branch', type: 'sample', sampleKey: 'moss', cost: 10, visited: false },
                { id: 's4_no_moss', x: noMossPos.x, y: noMossPos.y, icon: '🧪', label: 'Moss-Free Branch', type: 'sample', sampleKey: 'no_moss', cost: 10, visited: false, unlocked: false }
            ];
            const avoidPoints = [{ x: player.x, y: player.y }, ...interactables];
            currentMap = {
                bg: '#191815',
                rivers: [
                    { pts: [[600, 60], [600, 370]], w: 62, color: '#58727c' },
                    { pts: [[600, 370], [270, 600], [270, 820]], w: 56, color: '#647d86' },
                    { pts: [[600, 370], [930, 600], [930, 820]], w: 56, color: '#647d86' }
                ],
                paths: [
                    { pts: [[600, 760], [600, 600]], w: 44, color: '#4f3f30' }
                ],
                trees: generateTrees([
                    { x: 600, y: 215, w: 200, h: 340 },
                    { x: 600, y: 660, w: 220, h: 260 },
                    { x: 270, y: 700, w: 180, h: 280 },
                    { x: 930, y: 700, w: 180, h: 280 },
                    { x: 435, y: 485, w: 220, h: 200 },
                    { x: 765, y: 485, w: 220, h: 200 }
                ], 24, avoidPoints),
                interactables
            };
            updateHUD('Step 4/5: Red Rock Cave', 'Meet Dr Minh, then collect water samples around the cave.');
        } else if (stageNum === 5) {
            player.x = 600;
            player.y = 650;
            gameState.flags.s5q1Done = false;
            const interactables = [
                { id: 's5_council', x: 600, y: 310, icon: '⚖️', label: 'Village Council', type: 'npc', visited: false }
            ];
            const avoidPoints = [{ x: player.x, y: player.y }, ...interactables];
            currentMap = {
                bg: '#1c1812',
                rivers: [],
                paths: [
                    { pts: [[600, 740], [600, 320]], w: 90, color: '#59442e' }
                ],
                trees: generateTrees([
                    { x: 600, y: 480, w: 480, h: 520 }
                ], 26, avoidPoints),
                interactables
            };
            updateHUD('Step 5/5: Village Council Meeting', 'Step up to the Village Council platform to present your evidence and defend your conclusions.');
        }

        camera.x = player.x;
        camera.y = player.y;
        clampCamera();
        nearestInteractable = null;
        if (may3D) {
            try {
                may3D.taiMan({ stage: stageNum, map: currentMap, player });
            } catch (loi) {
                tat3D();
            }
        }
        canVeLai = true;
    }

    function hasClue(id) {
        return gameState.clues.some(c => c.id === id);
    }

    /* ============================================================================
       8. XỬ LÝ TƯƠNG TÁC TỪNG MÀN
    ============================================================================ */
    function handleInteract(obj) {
        if (gameState.mode !== 'playing' || gameState.isPaused || gameState.isNotebookOpen) return;
        const cfg = gameState.runConfig;

        // -------------------- MÀN 1 --------------------
        if (gameState.stage === 1) {
            if (obj.id === 's1_log') {
                obj.visited = true;
                const d = cfg.s1ByRole.closed_mine;
                addClue('s1_log', 1, `Team 1 Log (${d.name})`, `A logging party surveyed the ${d.name} last week and noted the water was clear, with the old quarry closed for 20 years.`);
                openDialogue(
                    '📓',
                    'Team 1 Log',
                    `“Last week we followed the ${d.name} past the old quarry. The quarry has been closed for over 20 years, and the stream along the ${d.name} was still clear with no cloudy silver colour.”`,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.id === 's1_map') {
                obj.visited = true;
                const d = cfg.s1ByRole.other_valley;
                addClue('s1_map', 1, `Hydrological Map (${d.name})`, `The stream on the ${d.name} flows into another valley, not the village river, and the trek takes 10 days.`);
                openDialogue(
                    '🗺️',
                    'Old Hydrological Map',
                    `A note on the map reads: “The stream on the ${d.name} drains into the neighbouring valley and does not join the village river. The terrain is rough and requires at least 10 days of Food.”`,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.id === 's1_note') {
                obj.visited = true;
                const d = cfg.s1ByRole.correct;
                addClue('s1_note', 1, `Dr Minh’s Note (${d.name})`, `Dr Minh wrote that the water starts turning cloudy silver beyond White Rapids further up the ${d.name}. Dr Minh went ahead to set up monitoring stations and is waiting for the group at Red Rock Cave.`);
                openDialogue(
                    '📄',
                    'Dr Minh’s Note',
                    `“The river begins turning cloudy silver beyond White Rapids along the ${d.name}. I have gone ahead to set up the monitoring stations and will meet you at Red Rock Cave to guide the sampling. Compare all the records at camp before you choose a path.”`,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.type === 'portal') {
                const missing = [];
                if (!hasClue('s1_log')) missing.push('Team 1 Log');
                if (!hasClue('s1_map')) missing.push('Hydrological Map');
                if (!hasClue('s1_note')) missing.push('Dr Minh’s Note');

                if (missing.length > 0) {
                    openDialogue(
                        '📋',
                        'Not Enough Records Yet',
                        `Read all 3 records around camp before choosing a path into the forest. You are still missing: ${missing.join(', ')}. Go back and check them first.`,
                        [],
                        { quickClose: true }
                    );
                    return;
                }

                const dirObj = cfg.s1Dirs.find(d => d.key === obj.dirKey);
                openDialogue(
                    '🪧',
                    dirObj.name,
                    `This signpost points to the ${dirObj.name}. Have you checked all 3 records in your Notebook and do you want to take the ${dirObj.name}?`,
                    [
                        {
                            text: `Choose ${dirObj.name}`,
                            action: () => {
                                if (dirObj.role === 'correct') {
                                    closeDialogue();
                                    completeStage(1, `After checking all 3 records around camp, you ruled out two unsuitable routes and chose the ${dirObj.name}, which matches Dr Minh’s note, to head upstream.`);
                                } else if (dirObj.role === 'closed_mine') {
                                    changeStamina(-15);
                                    gameState.mistakes++;
                                    SFX.wrong();
                                    openDialogue(
                                        '⚠️',
                                        'Wrong Path: Already Checked (-15 Food)',
                                        `You took the ${dirObj.name}, and just as Team 1’s log recorded, the quarry has been abandoned for 20 years and the water is still clear. Open your Notebook and review all 3 records.`,
                                        [],
                                        { quickClose: true }
                                    );
                                } else {
                                    changeStamina(-15);
                                    gameState.mistakes++;
                                    SFX.wrong();
                                    openDialogue(
                                        '⚠️',
                                        'Off Target and Beyond Your Supply (-15 Food)',
                                        `Just as the Hydrological Map warned, the stream on the ${dirObj.name} flows into another valley and takes 10 days, which exceeds your Food supply. Open your Notebook and review all 3 records.`,
                                        [],
                                        { quickClose: true }
                                    );
                                }
                            }
                        },
                        { text: 'Check Notebook', action: closeDialogue }
                    ]
                );
            }
        }

        // -------------------- MÀN 2 --------------------
        else if (gameState.stage === 2) {
            const acidB = cfg.s2ByRole.acid;
            const trapB = cfg.s2ByRole.trap_fish;

            if (obj.id === 's2_hunter') {
                obj.visited = true;
                addClue('s2_hunter', 2, `Hunter’s Account (${trapB.name})`, `The hunter believes the ${trapB.name} is the source of poison because dead fish and Glowing Moss appear there together.`);
                openDialogue(
                    '🏹',
                    'Local Hunter',
                    `“I have worked this forest for 20 years and I can tell at a glance. On the ${trapB.name}, wherever Glowing Moss grows, you find dead fish. The poison must come from the ${trapB.name}.”`,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.id === 's2_ph') {
                obj.visited = true;
                const lines = cfg.s2Branches.map(b => {
                    if (b.role === 'acid') return `- ${b.name}: pH 4.2 (strongly acidic water; fish struggle to survive).`;
                    if (b.role === 'trap_fish') return `- ${b.name}: pH 7.0 (neutral water, not acidic).`;
                    return `- ${b.name}: pH 6.5 (slightly cloudy with silt; acidity too low to cause mass fish deaths).`;
                }).join('\n');
                addClue('s2_ph', 2, '3-Branch pH Results', lines.replace(/\n/g, ' '));
                openDialogue(
                    '🧪',
                    'Water pH Results Across 3 Branches',
                    lines,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.id === 's2_current') {
                obj.visited = true;
                addClue('s2_current', 2, 'Swirling Current', `A strong swirling current flows from the ${acidB.name} towards the bank of the ${trapB.name}, pushing dead fish onto the ${trapB.name}.`);
                openDialogue(
                    '🌊',
                    'Current and Dead Fish Observation',
                    `Dropping dry leaves into the rapids reveals a strong swirling current flowing from the ${acidB.name} towards the bank of the ${trapB.name}. This current pushes dead fish over to the ${trapB.name}.`,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.id === 's2_moss') {
                obj.visited = true;
                addClue('s2_moss', 2, 'Plant Guide', `Glowing Moss grows along both the ${trapB.name} and the ${acidB.name}, not just where dead fish gather.`);
                openDialogue(
                    '🌿',
                    'Plant Guide',
                    `Bankside observations show Glowing Moss growing along both the ${trapB.name} and the ${acidB.name}. Seeing moss near dead fish is not enough to conclude that it killed them.`,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.type === 'portal') {
                const missing = [];
                if (!hasClue('s2_hunter')) missing.push('Hunter');
                if (!hasClue('s2_ph')) missing.push('3-Branch pH');
                if (!hasClue('s2_current')) missing.push('Swirling Current');
                if (!hasClue('s2_moss')) missing.push('Plant Guide');

                if (missing.length > 0) {
                    openDialogue(
                        '📋',
                        'Not Enough Evidence Yet',
                        `Inspect all 4 pieces of evidence at the fork before choosing a river branch. You are still missing: ${missing.join(', ')}. Check them all first.`,
                        [],
                        { quickClose: true }
                    );
                    return;
                }

                const br = cfg.s2Branches.find(b => b.key === obj.branchKey);
                openDialogue(
                    '🚣',
                    br.name,
                    `You are at the mouth of the ${br.name}. Have you checked all 4 pieces of evidence in your Notebook and do you want to head up the ${br.name}?`,
                    [
                        {
                            text: `Choose ${br.name}`,
                            action: () => {
                                if (br.role === 'acid') {
                                    closeDialogue();
                                    completeStage(2, `You reviewed all 4 pieces of evidence, avoided confusing correlation with causation, and rightly chose the ${br.name}, where the water is acidic.`);
                                } else if (br.role === 'trap_fish') {
                                    changeStamina(-15);
                                    gameState.mistakes++;
                                    SFX.wrong();
                                    openDialogue(
                                        '⚠️',
                                        'Correlation Confused with Causation (-15 Food)',
                                        `The water in the ${br.name} has a pH of 7.0, meaning it is neutral and not acidic. Dead fish washed onto this bank because a swirling current carried them from another branch. Open your Notebook to review the pH data and current.`,
                                        [],
                                        { quickClose: true }
                                    );
                                } else {
                                    changeStamina(-15);
                                    gameState.mistakes++;
                                    SFX.wrong();
                                    openDialogue(
                                        '⚠️',
                                        'Not the Acidic Branch (-15 Food)',
                                        `The water in the ${br.name} is only slightly cloudy with silt at pH 6.5, which is not acidic enough to cause mass fish deaths. Open your Notebook to review the pH results and current direction.`,
                                        [],
                                        { quickClose: true }
                                    );
                                }
                            }
                        },
                        { text: 'Check Notebook', action: closeDialogue }
                    ]
                );
            }
        }

        // -------------------- MÀN 3 --------------------
        else if (gameState.stage === 3) {
            if (obj.id === 's3_swamp') {
                if (gameState.flags.s3aDone) {
                    showToast('You have already completed the marsh survey in Step 3A.');
                    return;
                }
                const choiceMap = {
                    sensor: {
                        text: 'Deploy sensor buoys on a grid to measure toxin levels',
                        action: () => {
                            gameState.flags.s3aDone = true;
                            obj.visited = true;
                            SFX.success();
                            addClue('s3a', 3, 'Marsh Concentration Map', 'The grid sensor buoys show toxin levels rising sharply along the edge near Red Rock Cave.');
                            closeDialogue();
                            showToast('Step 3A complete. You have located the area with the highest toxin concentration.');
                            checkStage3Complete();
                        }
                    },
                    interview: {
                        text: 'Interview 5 local hunters about the water colour they remember',
                        action: () => {
                            changeStamina(-12);
                            gameState.mistakes++;
                            SFX.wrong();
                            openDialogue(
                                '⚠️',
                                'Unsuitable Method (-12 Food)',
                                'Memory and impressions of water colour are subjective, and the hunters do not cover all 50 hectares of marsh. To answer where and how much, you need quantitative measurements using grid-placed sensors.',
                                [{ text: 'Pick Another Method', action: () => { closeDialogue(); handleInteract(obj); } }]
                            );
                        }
                    }
                };
                const choices = cfg.s3aOrder.map(k => choiceMap[k]);
                openDialogue(
                    '🛰️',
                    'Step 3A: The 50-Hectare Marsh',
                    'A vast marsh stretches ahead of you. You need to know precisely where toxin levels are highest and how concentrated they are to trace the discharge. Which method do you choose?',
                    choices
                );
            } else if (obj.id === 's3_village') {
                if (gameState.flags.s3bDone) {
                    showToast('You have already spoken with the village elder in Step 3B.');
                    return;
                }
                const choiceMap = {
                    tea: {
                        text: 'Put away your gear, bring tea, and have an open talk with the village elder',
                        action: () => {
                            gameState.flags.s3bDone = true;
                            obj.visited = true;
                            SFX.success();
                            addClue('s3b', 3, 'Village Elder’s Account', 'Villagers smashed the monitoring station because they mistook Dr Minh for the mining crew that dug a waste tunnel inside Red Rock Cave last year.');
                            openDialogue(
                                '🛖',
                                'The Village Elder Explains',
                                '“So you are not with the mining crew after all. Last year they dug a wastewater tunnel inside Red Rock Cave. Our village smashed the monitoring station thinking they had come back. Go on up to Red Rock Cave and take samples to check for yourselves.”',
                                [{ text: 'Thank the Elder', action: () => { closeDialogue(); checkStage3Complete(); } }]
                            );
                        }
                    },
                    survey: {
                        text: 'Hand out a 10-question multiple-choice survey rated 1 to 5',
                        action: () => {
                            changeStamina(-12);
                            gameState.mistakes++;
                            SFX.wrong();
                            openDialogue(
                                '⚠️',
                                'Unsuitable Method (-12 Food)',
                                'The villagers are wary of outsiders and unwilling to fill in questionnaires. A closed-ended survey will not help you understand why they smashed the monitoring station.',
                                [{ text: 'Pick Another Approach', action: () => { closeDialogue(); handleInteract(obj); } }]
                            );
                        }
                    }
                };
                const choices = cfg.s3bOrder.map(k => choiceMap[k]);
                openDialogue(
                    '🛖',
                    'Step 3B: The Forest Village',
                    'You find Dr Minh’s monitoring station smashed near the forest village. How will you find out why the villagers did this?',
                    choices
                );
            }
        }

        // -------------------- MÀN 4 --------------------
        else if (gameState.stage === 4) {
            if (obj.id === 's4_minh') {
                const samples = gameState.flags.samples || [];
                const hasCave = samples.includes('near_left') || samples.includes('near_right');
                const hasControl = samples.includes('control');
                const hasMoss = samples.includes('moss');
                const hasNoMoss = samples.includes('no_moss');

                if (!hasCave || !hasControl || !hasMoss) {
                    const missingParts = [];
                    if (!hasCave) {
                        missingParts.push('a cave mouth sample (at least one bank) to test water flowing straight from Red Rock Cave');
                    }
                    if (!hasControl) {
                        missingParts.push('an upstream sample as a control before the water passes the cave');
                    }
                    if (!hasMoss) {
                        missingParts.push('a sample from the mossy branch to test the villagers’ rumour about Glowing Moss');
                    }

                    let msg = '';
                    if (samples.length === 0) {
                        msg = '“Good, your group has reached Red Rock Cave. I have the sampling kit ready here and will guide you as you collect the water samples yourselves. First, a cave mouth sample from at least one bank to test water leaving the cave. Second, an upstream sample as a control above the cave. Third, a sample from the mossy branch to test the rumour about Glowing Moss.”';
                    } else if (missingParts.length === 1) {
                        msg = `“You are still missing ${missingParts[0]}. Please collect that sample and come back to me.”`;
                    } else {
                        msg = `“You are still missing ${missingParts[0]}, as well as ${missingParts[1]}. Please collect those samples and come back to me.”`;
                    }

                    openDialogue('👨‍🔬', 'Dr Minh', msg, [], { quickClose: true });
                } else if (!gameState.flags.s4Retested) {
                    const choiceMap = {
                        retest: {
                            text: 'Rinse the probe, retest the mossy branch, and sample the moss-free branch to compare (-5 Food)',
                            action: () => {
                                changeStamina(-5);
                                gameState.flags.s4Retested = true;
                                SFX.success();
                                const noMossObj = currentMap.interactables.find(item => item.id === 's4_no_moss');
                                if (noMossObj) noMossObj.unlocked = true;
                                addClue(
                                    's4_retest',
                                    4,
                                    'Retest of Mossy Branch',
                                    'After rinsing the probe and retesting, the mossy branch still reads pH 5.8. A sample from the moss-free branch is needed for comparison.'
                                );
                                updateHUD(null, 'Collect a water sample from the moss-free branch to compare, then return to Dr Minh.');
                                openDialogue(
                                    '👨‍🔬',
                                    'Mossy Branch Retest Result',
                                    '“You rinsed the probe and retested, and it still reads pH 5.8. Now go and collect a sample from the moss-free branch for comparison.”',
                                    [],
                                    { saved: true, quickClose: true }
                                );
                            }
                        },
                        drop: {
                            text: 'Discard the mossy branch reading because it does not match initial expectations',
                            action: () => {
                                changeStamina(-10);
                                gameState.mistakes++;
                                SFX.wrong();
                                openDialogue(
                                    '⚠️',
                                    'Confirmation Bias (-10 Food)',
                                    'Throwing out data simply because it does not match what you expected is confirmation bias. Ignoring this result without rechecking could make you miss an important finding about Glowing Moss.',
                                    [{ text: 'Choose Again', action: () => { closeDialogue(); handleInteract(obj); } }]
                                );
                            }
                        },
                        jump: {
                            text: 'Conclude straight away that Glowing Moss filters acid from the river',
                            action: () => {
                                changeStamina(-10);
                                gameState.mistakes++;
                                SFX.wrong();
                                openDialogue(
                                    '⚠️',
                                    'Not Enough Evidence Yet (-10 Food)',
                                    'Lower acidity in the mossy branch could be due to dilution or stream length. As in Step 2, two things occurring together cannot establish a cause without comparing against the moss-free branch.',
                                    [{ text: 'Choose Again', action: () => { closeDialogue(); handleInteract(obj); } }]
                                );
                            }
                        }
                    };
                    const choices = cfg.s4CheckOrder.map(k => choiceMap[k]);
                    openDialogue(
                        '👨‍🔬',
                        'Unexpected Reading in Mossy Branch',
                        '“The upstream water is pH 7.1 and the cave mouth water is pH 3.9. Yet the mossy branch reads pH 5.8, which goes completely against the rumour. Both lower branches have the same length and flow. How should we handle this result?”',
                        choices
                    );
                } else if (!hasNoMoss) {
                    openDialogue(
                        '👨‍🔬',
                        'Dr Minh',
                        '“The retest in the mossy branch still reads pH 5.8. Head over to the moss-free branch for a control sample and report back.”',
                        [],
                        { quickClose: true }
                    );
                } else {
                    addClue(
                        's4_compare',
                        4,
                        'Comparison of Both Branches Below Cave',
                        'Both branches share the same source, length, and flow, differing only in moss: pH 5.8 in the mossy branch versus pH 4.0 in the moss-free branch. There is good evidence that the moss helps reduce acidity, though repeated tests at more sites are needed.'
                    );
                    openDialogue(
                        '👨‍🔬',
                        'Dr Minh’s Summary',
                        '“Both branches share the same water source, length, and flow, differing only in Glowing Moss. The mossy branch reads pH 5.8 while the moss-free branch stays at pH 4.0. We have good evidence that the moss helps reduce acidity, though we still need further measurements across more sites.”',
                        [
                            {
                                text: 'Continue',
                                action: () => {
                                    closeDialogue();
                                    completeStage(4, 'You sampled upstream and at the cave mouth, retested the mossy branch, and compared it with the moss-free branch, gathering good evidence on the role of Glowing Moss.');
                                }
                            }
                        ]
                    );
                }
            } else if (obj.type === 'sample') {
                if (obj.visited) {
                    showToast('You have already sampled water at this spot.');
                    return;
                }
                openDialogue(
                    obj.icon,
                    `Sample: ${obj.label}`,
                    `Taking a water sample here (${obj.label}) costs ${obj.cost} Food. Do you want to proceed?`,
                    [
                        {
                            text: `Take Sample (-${obj.cost} Food)`,
                            action: () => {
                                obj.visited = true;
                                changeStamina(-obj.cost);
                                gameState.flags.samples.push(obj.sampleKey);
                                SFX.clue();
                                let msg = '';
                                if (obj.sampleKey === 'control') {
                                    msg = 'The upstream sample reads pH 7.1: neutral water, not acidic.';
                                    addClue('s4_ctrl', 4, 'Upstream Sample', 'Water before Red Rock Cave reads pH 7.1 and is not acidic.');
                                } else if (obj.sampleKey === 'moss') {
                                    msg = 'The mossy branch sample reads pH 5.8, much less acidic than the water at the cave mouth.';
                                    addClue('s4_moss', 4, 'Mossy Branch Sample', 'Water flowing through Glowing Moss reads pH 5.8, less acidic than at the cave mouth.');
                                } else if (obj.sampleKey === 'no_moss') {
                                    msg = 'The moss-free branch sample reads pH 4.0, still nearly as strongly acidic as the cave mouth.';
                                    addClue('s4_no_moss', 4, 'Moss-Free Branch Sample', 'Water in the moss-free branch reads pH 4.0, remaining nearly as acidic as at the cave mouth.');
                                    updateHUD(null, 'Return to Dr Minh to review the comparison between both branches.');
                                } else {
                                    msg = `The sample from ${obj.label} reads pH 3.9, with cloudy silver, strongly acidic water.`;
                                    addClue('s4_' + obj.sampleKey, 4, `Sample: ${obj.label}`, 'Water leaving Red Rock Cave is cloudy silver and strongly acidic at pH 3.9.');
                                }
                                const nextHint = obj.sampleKey === 'no_moss'
                                    ? 'Return to Dr Minh to review the results.'
                                    : 'Return to Dr Minh once you have collected the required samples.';
                                openDialogue(
                                    '🧪',
                                    'Sampling Result',
                                    `${msg} ${nextHint}`,
                                    [],
                                    { saved: true, quickClose: true }
                                );
                            }
                        },
                        { text: 'Later', action: closeDialogue }
                    ]
                );
            }
        }

        // -------------------- MÀN 5 --------------------
        else if (gameState.stage === 5) {
            if (obj.id === 's5_council') {
                if (!gameState.flags.s5q1Done) {
                    const q1Map = {
                        evidence: {
                            text: 'Present the upstream, cave mouth, and two-branch comparison; the available evidence suggests the moss helps reduce acidity.',
                            action: () => {
                                gameState.flags.s5q1Done = true;
                                SFX.success();
                                openStage5Q2();
                            }
                        },
                        blame_moss: {
                            text: 'Suggest burning half the Glowing Moss as a precaution while sending a team to Red Rock Cave to deal with the waste tunnel.',
                            action: () => {
                                changeStamina(-10);
                                gameState.mistakes++;
                                SFX.wrong();
                                openDialogue(
                                    '⚠️',
                                    'Contradicts the Evidence (-10 Food)',
                                    'The available evidence suggests Glowing Moss helps reduce acidity in the stream. Burning it could make the river water even more acidic.',
                                    [{ text: 'Try Again', action: () => { closeDialogue(); handleInteract(obj); } }]
                                );
                            }
                        },
                        guess: {
                            text: 'Claim Glowing Moss is completely harmless because its glow looks natural and the bankside plants look healthy.',
                            action: () => {
                                changeStamina(-10);
                                gameState.mistakes++;
                                SFX.wrong();
                                openDialogue(
                                    '⚠️',
                                    'Lacks Scientific Basis (-10 Food)',
                                    'The Village Council needs field evidence, not guesswork. Present the control samples and the comparison between both branches that you collected.',
                                    [{ text: 'Try Again', action: () => { closeDialogue(); handleInteract(obj); } }]
                                );
                            }
                        }
                    };
                    const choices = cfg.s5q1Order.map(k => q1Map[k]);
                    openDialogue(
                        '⚖️',
                        'Village Council Meeting: Question 1/2',
                        'Holding a torch, the Village Chief prepares to send villagers to burn the Glowing Moss: “Young one, on what grounds do you stop us from burning this moss?”',
                        choices
                    );
                } else {
                    openStage5Q2();
                }
            }
        }
    }

    function openStage5Q2() {
        openDialogue(
            '⚖️',
            'Village Chief’s Follow-Up: Question 2/2',
            '“Very well, we will spare the Glowing Moss. So if the village deals with the waste tunnel in Red Rock Cave, will every stream across the region definitely stay clean for good?”',
            buildStage5Q2Choices()
        );
    }

    function buildStage5Q2Choices() {
        const cfg = gameState.runConfig;
        const q2Map = {
            scoped: {
                text: 'I cannot make claims for the whole region, as I only surveyed around Red Rock Cave. For now, the village should deal with the waste tunnel, keep the moss, and continue surveying.',
                action: () => {
                    closeDialogue();
                    completeStage(5, 'You presented the full set of control samples and two-branch comparison to the Village Council, saved Glowing Moss, and clearly stated the limits of your survey.');
                }
            },
            overclaim: {
                text: 'Yes, the water samples prove Red Rock Cave is the only source of acidity in Lam Forest, so I can guarantee the streams will stay clean for good.',
                action: () => {
                    changeStamina(-10);
                    gameState.mistakes++;
                    SFX.wrong();
                    openDialogue(
                        '⚠️',
                        'Overclaiming the Study Scope (-10 Food)',
                        'You only surveyed around Red Rock Cave for a few days, so you cannot make claims about all of Lam Forest. Extending conclusions beyond your data is overgeneralisation.',
                        [{ text: 'Revise Answer', action: openStage5Q2 }]
                    );
                }
            },
            vague: {
                text: 'Right now I cannot draw any conclusion because Lam Forest has too many complex streams, so the Red Rock Cave data is not enough to recommend action.',
                action: () => {
                    changeStamina(-10);
                    gameState.mistakes++;
                    SFX.wrong();
                    openDialogue(
                        '⚠️',
                        'Conclusion Too Vague (-10 Food)',
                        'You already have clear data on Red Rock Cave and the two branches below it. State what the available evidence supports, along with your survey’s limits and next steps.',
                        [{ text: 'Revise Answer', action: openStage5Q2 }]
                    );
                }
            }
        };
        return cfg.s5q2Order.map(k => q2Map[k]);
    }

    function checkStage3Complete() {
        if (gameState.flags.s3aDone && gameState.flags.s3bDone) {
            completeStage(3, 'You used grid-placed sensor buoys to locate the polluted zone in the marsh and spoke openly with the village elder to learn why the monitoring station was smashed.');
        }
    }

    /* ============================================================================
       9. GIAO DIỆN: HUD, SỔ TAY, HỘP THOẠI, HOÀN THÀNH MÀN VÀ TỔNG KẾT
    ============================================================================ */
    function updateHUD(title, objective) {
        if (title) {
            const titleEl = document.getElementById('hud-stage-title');
            if (titleEl) titleEl.textContent = title;
        }
        if (objective) {
            const objEl = document.getElementById('hud-objective');
            if (objEl) objEl.textContent = objective;
        }
        const staminaText = document.getElementById('hud-stamina-text');
        if (staminaText) staminaText.textContent = `${gameState.stamina}/100`;

        const bar = document.getElementById('hud-stamina-bar');
        if (bar) {
            bar.style.width = `${gameState.stamina}%`;
            bar.style.backgroundColor = gameState.stamina > 50 ? '#a3e635' : (gameState.stamina > 25 ? '#facc15' : '#ef4444');
        }

        const badge = document.getElementById('clue-count-badge');
        if (badge) badge.textContent = String(gameState.clues.length);

        const campBtn = document.getElementById('btn-camp');
        if (campBtn) {
            if (gameState.stamina <= 30) campBtn.classList.remove('sb-an');
            else campBtn.classList.add('sb-an');
        }
    }

    function changeStamina(delta) {
        gameState.stamina = Math.max(10, Math.min(100, gameState.stamina + delta));
        updateHUD();
    }

    function doCamp() {
        if (gameState.mode !== 'playing' || gameState.isPaused || gameState.isNotebookOpen) return;
        SFX.camp();
        changeStamina(25);
        showToast('You made camp and restored 25 Food.');
    }

    function addClue(id, stage, title, detail) {
        if (!gameState.clues.some(c => c.id === id)) {
            gameState.clues.push({ id, stage, title, detail });
            SFX.clue();
            updateHUD();
            showToast(`Recorded in Notebook: ${title}`);
        }
    }

    function renderNotebook() {
        const list = document.getElementById('notebook-list');
        if (!list) return;
        list.textContent = '';

        if (gameState.clues.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'sb-so-trong';
            empty.textContent = 'Your Notebook is empty. Inspect the records and survey points on the map.';
            list.appendChild(empty);
            return;
        }

        for (let s = 1; s <= 5; s++) {
            const stageClues = gameState.clues.filter(c => c.stage === s);
            if (stageClues.length === 0) continue;

            const section = document.createElement('section');
            section.className = 'sb-so-nhom';

            const heading = document.createElement('h3');
            heading.textContent = `Step ${s}: ${LESSONS[s - 1].title}`;
            section.appendChild(heading);

            stageClues.forEach(c => {
                const item = document.createElement('div');
                item.className = 'sb-so-muc';

                const strong = document.createElement('strong');
                strong.textContent = c.title;
                item.appendChild(strong);

                const p = document.createElement('p');
                p.textContent = c.detail;
                item.appendChild(p);

                section.appendChild(item);
            });

            list.appendChild(section);
        }
    }

    function openNotebook() {
        if (gameState.mode !== 'playing' && gameState.mode !== 'dialogue') return;
        if (gameState.isPaused || gameState.isNotebookOpen) return;
        gameState.isNotebookOpen = true;
        if (document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
        }
        hideToast();
        clearKeys();
        player.target = null;
        player.pendingInteract = null;
        SFX.book();
        renderNotebook();
        const overlay = document.getElementById('notebook-overlay');
        if (overlay) overlay.classList.remove('sb-an');
    }

    function closeNotebook() {
        if (!gameState.isNotebookOpen) return;
        gameState.isNotebookOpen = false;
        SFX.book();
        const overlay = document.getElementById('notebook-overlay');
        if (overlay) overlay.classList.add('sb-an');
        lastPerfNow = performance.now();
    }

    let dialogueQuickClose = false;

    function openDialogue(icon, speaker, text, choices = [], options = {}) {
        hideToast();
        clearKeys();
        gameState.mode = 'dialogue';
        player.target = null;
        player.pendingInteract = null;

        const iconEl = document.getElementById('dlg-icon');
        const speakerEl = document.getElementById('dlg-speaker');
        const textEl = document.getElementById('dlg-text');
        if (iconEl) iconEl.textContent = icon;
        if (speakerEl) speakerEl.textContent = speaker;
        if (textEl) textEl.textContent = text;

        const savedBadge = document.getElementById('dlg-saved-badge');
        if (savedBadge) {
            if (options.saved) savedBadge.classList.remove('sb-an');
            else savedBadge.classList.add('sb-an');
        }

        const container = document.getElementById('dlg-choices');
        const quickFooter = document.getElementById('dlg-quick-footer');
        if (container) container.textContent = '';

        const hasChoices = Array.isArray(choices) && choices.length > 0;
        dialogueQuickClose = !hasChoices || Boolean(options.quickClose);

        if (hasChoices) {
            if (container) {
                container.classList.remove('sb-an');
                choices.forEach(ch => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'sb-lua-chon';
                    btn.textContent = ch.text;
                    btn.addEventListener('click', ch.action);
                    container.appendChild(btn);
                });
            }
            if (quickFooter) quickFooter.classList.add('sb-an');
        } else {
            if (container) container.classList.add('sb-an');
            if (quickFooter) quickFooter.classList.remove('sb-an');
        }

        const overlay = document.getElementById('dialogue-overlay');
        if (overlay) {
            overlay.classList.toggle('sb-co-lua-chon', hasChoices);
            overlay.classList.remove('sb-an');
            const panel = overlay.querySelector('.sb-dialogue-panel');
            if (panel) panel.scrollTop = 0;
        }
    }

    function closeDialogue() {
        dialogueQuickClose = false;
        const overlay = document.getElementById('dialogue-overlay');
        if (overlay) overlay.classList.add('sb-an');
        if (gameState.mode === 'dialogue') gameState.mode = 'playing';
    }

    let toastTimeout = null;

    function hideToast() {
        clearTimeout(toastTimeout);
        toastTimeout = null;
        const box = document.getElementById('toast-box');
        if (box) box.classList.add('sb-an');
    }

    function showToast(msg) {
        if (
            gameState.mode === 'dialogue' ||
            gameState.mode === 'transition' ||
            gameState.mode === 'ending' ||
            gameState.isNotebookOpen
        ) {
            return;
        }
        const box = document.getElementById('toast-box');
        if (!box) return;
        box.textContent = msg;
        box.classList.remove('sb-an');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            box.classList.add('sb-an');
            toastTimeout = null;
        }, 2600);
    }

    function completeStage(stageNum, summaryText) {
        hideToast();
        clearKeys();
        if (gameState.isNotebookOpen) closeNotebook();
        gameState.mode = 'transition';
        SFX.success();

        const lesson = LESSONS[stageNum - 1];
        const titleEl = document.getElementById('sc-title');
        const descEl = document.getElementById('sc-desc');
        if (titleEl) titleEl.textContent = `Step ${stageNum} Complete: ${lesson.title}`;
        if (descEl) descEl.textContent = summaryText;

        const stageTimeEl = document.getElementById('sc-stage-time');
        const totalTimeEl = document.getElementById('sc-total-time');
        const staminaEl = document.getElementById('sc-stamina');
        if (stageTimeEl) stageTimeEl.textContent = formatTime(gameState.stageTimesMs[stageNum - 1] || 0);
        if (totalTimeEl) totalTimeEl.textContent = formatTime(gameState.totalElapsedMs);
        if (staminaEl) staminaEl.textContent = `${gameState.stamina}/100`;

        const reasoningList = document.getElementById('sc-reasoning-list');
        if (reasoningList) {
            reasoningList.textContent = '';
            const reasoning = getStageReasoning(stageNum);
            reasoning.forEach(r => {
                const row = document.createElement('div');
                row.className = `sb-ly-do sb-ly-do--${r.loai}`;

                const tagSpan = document.createElement('span');
                tagSpan.className = 'sb-ly-do-nhan';
                tagSpan.textContent = r.tag;
                row.appendChild(tagSpan);

                const textSpan = document.createElement('span');
                textSpan.textContent = r.text;
                row.appendChild(textSpan);

                reasoningList.appendChild(row);
            });
        }

        const lessonTitleEl = document.getElementById('sc-lesson-title');
        const lessonTextEl = document.getElementById('sc-lesson-text');
        if (lessonTitleEl) lessonTitleEl.textContent = lesson.concept;
        if (lessonTextEl) lessonTextEl.textContent = lesson.text;

        const nextBtn = document.getElementById('sc-next-btn');
        if (nextBtn) {
            nextBtn.textContent = stageNum < 5
                ? `Proceed to Step ${stageNum + 1}: ${LESSONS[stageNum].title}`
                : 'View the Survey Findings Summary';
        }

        const overlay = document.getElementById('stage-complete-overlay');
        if (overlay) overlay.classList.remove('sb-an');
    }

    function proceedNextStage() {
        const overlay = document.getElementById('stage-complete-overlay');
        if (overlay) overlay.classList.add('sb-an');
        if (gameState.stage < 5) {
            loadStage(gameState.stage + 1);
        } else {
            showEnding();
        }
    }

    function showEnding() {
        hideToast();
        clearKeys();
        gameState.mode = 'ending';
        gameState.isPaused = false;
        gameState.isNotebookOpen = false;

        const pauseOverlay = document.getElementById('pause-overlay');
        const notebookOverlay = document.getElementById('notebook-overlay');
        const dialogueOverlay = document.getElementById('dialogue-overlay');
        if (pauseOverlay) pauseOverlay.classList.add('sb-an');
        if (notebookOverlay) notebookOverlay.classList.add('sb-an');
        if (dialogueOverlay) dialogueOverlay.classList.add('sb-an');

        const rankEl = document.getElementById('end-rank');
        const statsEl = document.getElementById('end-stats');
        const totalTimeEl = document.getElementById('end-total-time');
        if (rankEl) rankEl.textContent = 'Survey Findings Summary';
        if (statsEl) {
            statsEl.textContent = `Food remaining: ${gameState.stamina}/100. Notes saved: ${gameState.clues.length}. Wrong choices: ${gameState.mistakes}.`;
        }
        if (totalTimeEl) totalTimeEl.textContent = formatTime(gameState.totalElapsedMs);

        const maxStageMs = Math.max(1000, ...gameState.stageTimesMs);
        const breakdownEl = document.getElementById('end-time-breakdown');
        if (breakdownEl) {
            breakdownEl.textContent = '';
            LESSONS.forEach((l, idx) => {
                const ms = gameState.stageTimesMs[idx] || 0;
                const pct = Math.max(6, Math.round((ms / maxStageMs) * 100));

                const row = document.createElement('div');
                row.className = 'sb-tg-hang';

                const nameSpan = document.createElement('span');
                nameSpan.className = 'sb-tg-ten';
                nameSpan.textContent = `Step ${l.stage}: ${l.title}`;
                row.appendChild(nameSpan);

                const barOuter = document.createElement('span');
                barOuter.className = 'sb-tg-thanh';
                const barInner = document.createElement('span');
                barInner.style.width = `${pct}%`;
                barOuter.appendChild(barInner);
                row.appendChild(barOuter);

                const timeSpan = document.createElement('span');
                timeSpan.className = 'sb-tg-so';
                timeSpan.textContent = formatTime(ms);
                row.appendChild(timeSpan);

                breakdownEl.appendChild(row);
            });
        }

        const lessonsEl = document.getElementById('end-lessons');
        if (lessonsEl) {
            lessonsEl.textContent = '';
            LESSONS.forEach(l => {
                const box = document.createElement('div');
                box.className = 'sb-bai-hoc';

                const strong = document.createElement('strong');
                strong.textContent = `${l.stage}. ${l.concept}:`;
                box.appendChild(strong);
                box.appendChild(document.createTextNode(` ${l.text}`));

                lessonsEl.appendChild(box);
            });
        }

        const endingOverlay = document.getElementById('ending-overlay');
        if (endingOverlay) endingOverlay.classList.remove('sb-an');
    }

    function startGame() {
        ensureAudio();
        SFX.clue();
        hideToast();
        clearKeys();

        const titleOverlay = document.getElementById('title-overlay');
        const theoryOverlay = document.getElementById('theory-overlay');
        const endingOverlay = document.getElementById('ending-overlay');
        const pauseOverlay = document.getElementById('pause-overlay');
        const notebookOverlay = document.getElementById('notebook-overlay');
        const stageCompleteOverlay = document.getElementById('stage-complete-overlay');
        const hudOverlay = document.getElementById('hud-overlay');

        if (titleOverlay) titleOverlay.classList.add('sb-an');
        if (theoryOverlay) theoryOverlay.classList.add('sb-an');
        if (endingOverlay) endingOverlay.classList.add('sb-an');
        if (pauseOverlay) pauseOverlay.classList.add('sb-an');
        if (notebookOverlay) notebookOverlay.classList.add('sb-an');
        if (stageCompleteOverlay) stageCompleteOverlay.classList.add('sb-an');
        if (hudOverlay) hudOverlay.classList.remove('sb-an');

        const pauseIcon = document.getElementById('pause-icon');
        if (pauseIcon) pauseIcon.textContent = '⏸️';

        theoryReturnTo = null;
        gameState = {
            mode: 'playing',
            stage: 1,
            stamina: 100,
            mistakes: 0,
            clues: [],
            flags: {},
            runConfig: generateRunConfig(),
            totalElapsedMs: 0,
            stageTimesMs: [0, 0, 0, 0, 0],
            isPaused: false,
            isNotebookOpen: false,
            isTheoryOpen: false
        };
        lastPerfNow = performance.now();
        updateTimerHUD();
        loadStage(1);
    }

    /* ============================================================================
       10. ĐIỀU KHIỂN CON TRỎ VÀ BÀN PHÍM
    ============================================================================ */
    const keys = {};
    let nearestInteractable = null;

    function handlePointer(clientX, clientY) {
        if (gameState.isPaused || gameState.isNotebookOpen || gameState.isTheoryOpen) return;
        if (gameState.mode === 'dialogue') {
            if (dialogueQuickClose) closeDialogue();
            return;
        }
        if (gameState.mode !== 'playing') return;
        ensureAudio();
        const wp = may3D ? may3D.bam(clientX, clientY) : screenToWorld(clientX, clientY);
        if (!wp) return;
        const tx = Math.max(40, Math.min(WORLD_W - 40, wp.x));
        const ty = Math.max(40, Math.min(WORLD_H - 40, wp.y));

        let clickedObj = wp.obj || null;
        for (const obj of currentMap.interactables) {
            if (clickedObj) break;
            if (!isInteractableVisible(obj)) continue;
            if (Math.hypot(obj.x - tx, obj.y - ty) < 46) {
                clickedObj = obj;
                break;
            }
        }

        if (clickedObj) {
            if (Math.hypot(player.x - clickedObj.x, player.y - clickedObj.y) < 62) {
                handleInteract(clickedObj);
            } else {
                player.target = { x: clickedObj.x, y: clickedObj.y };
                player.pendingInteract = clickedObj;
            }
        } else {
            player.target = { x: tx, y: ty };
            player.pendingInteract = null;
        }
    }

    function isTypingTarget(el) {
        if (!el) return false;
        const tag = el.tagName;
        return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
    }

    function isInteractiveControl(el) {
        if (!el) return false;
        const tag = el.tagName;
        return tag === 'BUTTON' || tag === 'A';
    }

    function handleKeyDown(e) {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (isTypingTarget(e.target) || isTypingTarget(document.activeElement)) return;

        if (gameState.isTheoryOpen) {
            if (e.code === 'Escape') {
                if (e.repeat) return;
                e.preventDefault();
                closeTheory();
            }
            return;
        }

        const isArrow = e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.code === 'ArrowLeft' || e.code === 'ArrowRight';
        const isActionKey = e.code === 'Space' || e.code === 'KeyE' || e.code === 'Enter';
        const activeOnControl = isInteractiveControl(document.activeElement);

        if (e.code === 'Escape') {
            if (e.repeat) return;
            if (gameState.isNotebookOpen) {
                e.preventDefault();
                closeNotebook();
                return;
            }
            if (gameState.mode === 'playing' || gameState.mode === 'dialogue') {
                e.preventDefault();
                togglePause();
                return;
            }
            return;
        }

        if (e.code === 'KeyN') {
            if (e.repeat) return;
            if (gameState.isNotebookOpen) {
                e.preventDefault();
                closeNotebook();
                return;
            }
            if ((gameState.mode === 'playing' || gameState.mode === 'dialogue') && !gameState.isPaused) {
                e.preventDefault();
                openNotebook();
                return;
            }
            return;
        }

        if (gameState.isPaused || gameState.isNotebookOpen) return;

        if (gameState.mode === 'dialogue') {
            if (isArrow) e.preventDefault();
            if (e.code === 'Space' && !activeOnControl) e.preventDefault();

            if (!e.repeat && (e.key === '1' || e.key === '2' || e.key === '3')) {
                const container = document.getElementById('dlg-choices');
                if (container && !container.classList.contains('sb-an')) {
                    const buttons = container.querySelectorAll('.sb-lua-chon');
                    const idx = parseInt(e.key, 10) - 1;
                    if (buttons[idx]) {
                        e.preventDefault();
                        buttons[idx].click();
                        return;
                    }
                }
            }

            if (isActionKey) {
                if ((e.code === 'Enter' || e.code === 'Space') && activeOnControl) return;
                if (e.repeat) return;
                if (dialogueQuickClose) {
                    e.preventDefault();
                    closeDialogue();
                }
            }
            return;
        }

        if (gameState.mode === 'playing') {
            if (e.code === 'KeyQ' || e.code === 'KeyR') {
                if (!e.repeat) xoayGocNhin(e.code === 'KeyR' ? 1 : -1);
                return;
            }
            if (isArrow) e.preventDefault();
            if (e.code === 'Space' && !activeOnControl) e.preventDefault();

            keys[e.code] = true;

            if (isActionKey) {
                if ((e.code === 'Enter' || e.code === 'Space') && activeOnControl) return;
                if (e.repeat) return;
                if (nearestInteractable) {
                    e.preventDefault();
                    handleInteract(nearestInteractable);
                }
            }
        }
    }

    function handleKeyUp(e) {
        keys[e.code] = false;
    }

    /* ============================================================================
       11. VÒNG LẶP CẬP NHẬT VÀ VẼ BẢN ĐỒ 2D
    ============================================================================ */
    let lastTime = 0;
    let lastPerfNow = 0;
    let globalTime = 0;

    function update(dt) {
        if (gameState.isPaused || gameState.isNotebookOpen) return;
        globalTime += dt;

        if (!reducedMotion) {
            for (const f of fireflies) {
                f.x += f.vx * dt;
                f.y += f.vy * dt;
                if (f.x < 0) f.x = WORLD_W;
                if (f.x > WORLD_W) f.x = 0;
                if (f.y < 0) f.y = WORLD_H;
                if (f.y > WORLD_H) f.y = 0;
            }
        }

        if (gameState.mode !== 'playing') return;

        let dx = 0;
        let dy = 0;
        if (keys['KeyW'] || keys['ArrowUp']) dy -= 1;
        if (keys['KeyS'] || keys['ArrowDown']) dy += 1;
        if (keys['KeyA'] || keys['ArrowLeft']) dx -= 1;
        if (keys['KeyD'] || keys['ArrowRight']) dx += 1;

        if (may3D && (dx !== 0 || dy !== 0)) {
            // Đi theo hướng đang nhìn trên màn hình
            const goc = may3D.gocXoay();
            const ngang = dx * Math.cos(goc) + dy * Math.sin(goc);
            dy = -dx * Math.sin(goc) + dy * Math.cos(goc);
            dx = ngang;
        }

        if (dx !== 0 || dy !== 0) {
            player.target = null;
            player.pendingInteract = null;
            const len = Math.hypot(dx, dy);
            dx /= len;
            dy /= len;
            player.x = Math.max(40, Math.min(WORLD_W - 40, player.x + dx * player.speed * dt));
            player.y = Math.max(40, Math.min(WORLD_H - 40, player.y + dy * player.speed * dt));
            if (dx !== 0) player.facing = dx > 0 ? 1 : -1;
            player.walkPhase += dt * 10;
            player.stepTimer += dt;
            if (player.stepTimer > 0.32) {
                SFX.step();
                player.stepTimer = 0;
            }
        } else if (player.target) {
            const dist = Math.hypot(player.target.x - player.x, player.target.y - player.y);
            const stopDist = player.pendingInteract ? 48 : 8;
            if (dist <= stopDist) {
                const obj = player.pendingInteract;
                player.target = null;
                player.pendingInteract = null;
                if (obj) handleInteract(obj);
            } else {
                const vx = (player.target.x - player.x) / dist;
                const vy = (player.target.y - player.y) / dist;
                player.x += vx * player.speed * dt;
                player.y += vy * player.speed * dt;
                if (Math.abs(vx) > 0.1) player.facing = vx > 0 ? 1 : -1;
                player.walkPhase += dt * 10;
                player.stepTimer += dt;
                if (player.stepTimer > 0.32) {
                    SFX.step();
                    player.stepTimer = 0;
                }
            }
        }

        if (may3D) may3D.chinhViTri(player);

        nearestInteractable = null;
        let minD = 68;
        for (const obj of currentMap.interactables) {
            if (!isInteractableVisible(obj)) continue;
            const d = Math.hypot(obj.x - player.x, obj.y - player.y);
            if (d < minD) {
                minD = d;
                nearestInteractable = obj;
            }
        }

        camera.x += (player.x - camera.x) * Math.min(1, dt * 6);
        camera.y += (player.y - camera.y) * Math.min(1, dt * 6);
        clampCamera();
    }

    function drawPolyline(pts, width, color) {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        pts.forEach((p, i) => {
            if (i === 0) ctx.moveTo(p[0], p[1]);
            else ctx.lineTo(p[0], p[1]);
        });
        ctx.stroke();
        ctx.restore();
    }

    function render() {
        if (!ctx) return;
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Nền ngoài bản đồ
        ctx.fillStyle = '#07110b';
        ctx.fillRect(0, 0, viewW, viewH);

        // Áp dụng camera 2D đồng nhất hai chiều
        ctx.translate(viewW / 2, viewH / 2);
        ctx.scale(camera.scale, camera.scale);
        ctx.translate(-camera.x, -camera.y);

        // Nền bản đồ
        ctx.fillStyle = currentMap.bg;
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Sông suối
        for (const r of currentMap.rivers) {
            drawPolyline(r.pts, r.w, r.color);
            drawPolyline(r.pts, r.w * 0.25, 'rgba(220, 245, 255, 0.22)');
        }

        // Đường mòn
        for (const p of currentMap.paths) {
            drawPolyline(p.pts, p.w, p.color);
        }

        // Vẽ cây trước các điểm tương tác để cây không che tên
        for (const t of currentMap.trees) {
            ctx.fillStyle = 'rgba(0,0,0,0.32)';
            ctx.beginPath();
            ctx.arc(t.x + 5, t.y + 6, t.r, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = t.shade;
            ctx.beginPath();
            ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = 'rgba(163, 230, 53, 0.1)';
            ctx.beginPath();
            ctx.arc(t.x - t.r * 0.25, t.y - t.r * 0.25, t.r * 0.55, 0, Math.PI * 2);
            ctx.fill();
        }

        // Vòng mục tiêu khi bấm di chuyển
        if (player.target) {
            const pulse = reducedMotion ? 11 : 10 + Math.sin(globalTime * 8) * 3;
            ctx.strokeStyle = 'rgba(163, 230, 53, 0.7)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(player.target.x, player.target.y, pulse, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Các điểm tương tác
        for (const obj of currentMap.interactables) {
            if (!isInteractableVisible(obj)) continue;
            const isNear = nearestInteractable === obj;
            const bob = reducedMotion ? 0 : Math.sin(globalTime * 3.5 + obj.x) * 3;
            ctx.save();
            ctx.translate(obj.x, obj.y + bob);

            // Vòng phát sáng dưới chân
            ctx.fillStyle = obj.visited ? 'rgba(163, 230, 53, 0.22)' : 'rgba(240, 201, 117, 0.28)';
            ctx.beginPath();
            ctx.arc(0, 0, isNear ? 28 : 23, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = isNear ? '#a3e635' : (obj.visited ? '#65a30d' : '#f0c975');
            ctx.lineWidth = isNear ? 2.8 : 1.8;
            ctx.beginPath();
            ctx.arc(0, 0, isNear ? 28 : 23, 0, Math.PI * 2);
            ctx.stroke();

            // Biểu tượng: đặt màu đặc và độ đục 1 để không bị mờ
            ctx.globalAlpha = 1;
            ctx.fillStyle = '#ffffff';
            ctx.font = '24px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(obj.icon, 0, 1);

            // Nhãn tên
            ctx.font = '600 13px "Be Vietnam Pro", sans-serif';
            const labelW = ctx.measureText(obj.label).width + 14;
            ctx.fillStyle = 'rgba(7, 17, 11, 0.85)';
            drawRoundRect(ctx, -labelW / 2, 26, labelW, 20, 6);
            ctx.fill();
            ctx.fillStyle = obj.visited ? '#bef264' : '#fdf4dc';
            ctx.fillText(obj.label, 0, 36);
            ctx.restore();
        }

        // Nhân vật nhà thám hiểm cầm đèn lồng
        const hop = reducedMotion ? 0 : Math.abs(Math.sin(player.walkPhase)) * 3;
        ctx.save();
        ctx.translate(player.x, player.y - hop);
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath();
        ctx.ellipse(0, 14 + hop, 14, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#c9583c';
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#b07d48';
        ctx.beginPath();
        ctx.arc(0, -6, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#7c5329';
        ctx.beginPath();
        ctx.arc(0, -6, 9, 0, Math.PI * 2);
        ctx.fill();
        const lx = player.facing * 16;
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(lx, 2, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Đom đóm
        for (const f of fireflies) {
            const alpha = reducedMotion ? 0.55 : 0.35 + 0.55 * Math.abs(Math.sin(globalTime * 2.5 + f.phase));
            ctx.fillStyle = `rgba(190, 242, 100, ${alpha})`;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();

        // Sương mù nhạt quanh đèn lồng để vẫn thấy các điểm ở xa
        fogCtx.clearRect(0, 0, fogCanvas.width, fogCanvas.height);
        fogCtx.fillStyle = 'rgba(4, 12, 8, 0.5)';
        fogCtx.fillRect(0, 0, fogCanvas.width, fogCanvas.height);

        const pxScreen = (player.x - camera.x) * camera.scale + viewW / 2;
        const pyScreen = (player.y - camera.y) * camera.scale + viewH / 2;
        const lightR = 260 * camera.scale;

        fogCtx.globalCompositeOperation = 'destination-out';
        const grad = fogCtx.createRadialGradient(pxScreen, pyScreen, lightR * 0.2, pxScreen, pyScreen, lightR);
        grad.addColorStop(0, 'rgba(0,0,0,1)');
        grad.addColorStop(0.65, 'rgba(0,0,0,0.85)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        fogCtx.fillStyle = grad;
        fogCtx.beginPath();
        fogCtx.arc(pxScreen, pyScreen, lightR, 0, Math.PI * 2);
        fogCtx.fill();
        fogCtx.globalCompositeOperation = 'source-over';

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.drawImage(fogCanvas, 0, 0, viewW, viewH);
        ctx.restore();
    }

    // Khi tạm dừng, mở Sổ Tay hoặc xem bảng tổng kết thì chỉ vẽ lại khi có thay đổi
    function ve3D(dt) {
        const mode = gameState.mode;
        const dangDong = (mode === 'title' || mode === 'playing' || mode === 'dialogue') &&
            !gameState.isPaused && !gameState.isNotebookOpen && !gameState.isTheoryOpen;
        may3D.lopNhan.classList.toggle('sb-an', mode === 'title' || mode === 'ending');
        if (!trongManHinh || (!dangDong && !canVeLai)) return;
        canVeLai = dangDong;
        may3D.ve({
            player,
            near: nearestInteractable,
            dt: dangDong ? dt : 0,
            time: globalTime,
            giamChuyenDong: reducedMotion,
            dangChoi: mode === 'playing'
        });
    }

    function gameLoop(timestamp) {
        const now = performance.now();
        const rawDeltaMs = lastPerfNow ? Math.min(100, Math.max(0, now - lastPerfNow)) : 0;
        lastPerfNow = now;

        if (
            (gameState.mode === 'playing' || gameState.mode === 'dialogue') &&
            !gameState.isPaused &&
            !gameState.isNotebookOpen &&
            !gameState.isTheoryOpen
        ) {
            gameState.totalElapsedMs += rawDeltaMs;
            const idx = gameState.stage - 1;
            if (idx >= 0 && idx < gameState.stageTimesMs.length) {
                gameState.stageTimesMs[idx] += rawDeltaMs;
            }
            updateTimerHUD();
        }

        const dt = Math.min(0.05, (timestamp - lastTime) / 1000 || 0.016);
        lastTime = timestamp;
        update(dt);
        if (may3D) ve3D(dt);
        else render();
        requestAnimationFrame(gameLoop);
    }

    /* ============================================================================
       12. KHỞI TẠO SỰ KIỆN VÀ VÒNG LẶP
    ============================================================================ */
    function bindButton(id, handler, shouldBlur = false) {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.addEventListener('click', e => {
            handler(e);
            if (shouldBlur) btn.blur();
        });
    }

    function init() {
        canvas = document.getElementById('game-canvas');
        if (!canvas) return;
        ctx = canvas.getContext('2d');

        const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
        if (motionQuery) {
            reducedMotion = motionQuery.matches;
            const onMotionChange = e => { reducedMotion = e.matches; };
            if (typeof motionQuery.addEventListener === 'function') {
                motionQuery.addEventListener('change', onMotionChange);
            } else if (typeof motionQuery.addListener === 'function') {
                motionQuery.addListener(onMotionChange);
            }
        }

        const gameBox = document.getElementById('sb-game');
        if (typeof ResizeObserver === 'function' && gameBox) {
            const ro = new ResizeObserver(() => resizeCanvas());
            ro.observe(gameBox);
        }
        window.addEventListener('resize', resizeCanvas);

        canvas.addEventListener('pointerdown', khiBamKhung);
        if (typeof IntersectionObserver === 'function' && gameBox) {
            new IntersectionObserver(ds => {
                trongManHinh = ds[ds.length - 1].isIntersecting;
                canVeLai = true;
            }).observe(gameBox);
        }

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        window.addEventListener('blur', clearKeys);

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                clearKeys();
                if (
                    (gameState.mode === 'playing' || gameState.mode === 'dialogue') &&
                    !gameState.isPaused &&
                    !gameState.isNotebookOpen
                ) {
                    togglePause();
                }
            }
        });

        bindButton('btn-open-theory', () => openTheory('title'), true);
        bindButton('btn-start-game', batDauKhiSanSang, true);
        bindButton('btn-start-from-theory', batDauKhiSanSang, true);
        bindButton('btn-theory-back', closeTheory, true);
        bindButton('btn-theory-close', closeTheory, true);
        bindButton('btn-camp', doCamp, true);
        bindButton('btn-xoay', () => xoayGocNhin(1), true);
        bindButton('btn-pause', togglePause, true);
        bindButton('btn-pause-theory', () => openTheory('pause'), true);
        bindButton('btn-notebook', () => {
            if (gameState.isNotebookOpen) closeNotebook();
            else openNotebook();
        }, true);
        bindButton('btn-sound', toggleSound, true);
        bindButton('btn-resume', togglePause, true);
        bindButton('btn-restart-pause', startGame, true);
        bindButton('dlg-continue', closeDialogue, true);
        bindButton('btn-close-notebook', closeNotebook, true);
        bindButton('sc-next-btn', proceedNextStage, true);
        bindButton('btn-restart-end', startGame, true);

        resizeCanvas();
        initFireflies();
        nap3D();

        if (!loopStarted) {
            loopStarted = true;
            lastPerfNow = performance.now();
            requestAnimationFrame(gameLoop);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
