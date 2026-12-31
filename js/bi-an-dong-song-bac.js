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
            { key: 'west', name: 'Lối Tây', role: s1Roles[0] },
            { key: 'north', name: 'Lối Bắc', role: s1Roles[1] },
            { key: 'east', name: 'Lối Đông', role: s1Roles[2] }
        ];
        const s1ByRole = {};
        s1Dirs.forEach(d => { s1ByRole[d.role] = d; });

        // Màn 2: 3 nhánh sông (Trái, Giữa, Phải), xáo trộn 3 vai trò
        const s2Roles = shuffle(['acid', 'trap_fish', 'murky']);
        const s2Branches = [
            { key: 'left', name: 'Nhánh Trái', role: s2Roles[0] },
            { key: 'mid', name: 'Nhánh Giữa', role: s2Roles[1] },
            { key: 'right', name: 'Nhánh Phải', role: s2Roles[2] }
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
            title: 'Trại cũ bìa rừng',
            concept: 'Tổng quan tài liệu và phạm vi nghiên cứu',
            text: 'Đọc kỹ ghi chép của người đi trước giúp bạn tránh làm lại việc đã có kết luận và chọn đúng hướng đi phù hợp với nguồn lực.'
        },
        {
            stage: 2,
            title: 'Ngã ba Ghềnh Đá',
            concept: 'Tương quan không đồng nghĩa với nhân quả',
            text: 'Hai hiện tượng xuất hiện cùng nhau như xác cá và Rêu Phát Sáng chưa đủ để kết luận cái này gây ra cái kia. Bạn cần đối chiếu số liệu đo đạc để giải thích vì sao hiện tượng đó xảy ra.'
        },
        {
            stage: 3,
            title: 'Đầm lầy và bản làng trong rừng',
            concept: 'Chọn đúng phương pháp cho từng câu hỏi',
            text: 'Phương pháp định lượng bằng cảm biến theo lưới tọa độ trả lời câu hỏi ở đâu và bao nhiêu. Phương pháp định tính bằng trò chuyện mở giúp hiểu vì sao người dân hành động như vậy.'
        },
        {
            stage: 4,
            title: 'Hang Đá Đỏ',
            concept: 'Mẫu đối chứng và thiên kiến xác nhận',
            text: 'Mẫu đối chứng giúp bạn kiểm tra nguyên nhân một cách chặt chẽ hơn. Khi gặp kết quả trái với dự đoán, bạn cần kiểm tra lại và so sánh thay vì vội bỏ qua hoặc kết luận ngay.'
        },
        {
            stage: 5,
            title: 'Phiên họp Hội đồng làng',
            concept: 'Kết luận trung thực và giới hạn nghiên cứu',
            text: 'Kết luận khoa học chỉ khẳng định trong phạm vi bằng chứng đã thu thập. Bạn cần nêu rõ giới hạn của đợt khảo sát và đề xuất hướng kiểm tra tiếp theo.'
        }
    ];

    function getStageReasoning(stageNum) {
        const cfg = gameState.runConfig;
        if (stageNum === 1) {
            return [
                {
                    loai: 'loai',
                    tag: 'Loại trừ',
                    text: `${cfg.s1ByRole.closed_mine.name}: Nhật ký Đoàn 1 ghi tuần trước nước ở đây trong và mỏ đá đã đóng cửa 20 năm, nên bạn tránh lặp lại việc đã có kết luận.`
                },
                {
                    loai: 'loai',
                    tag: 'Loại trừ',
                    text: `${cfg.s1ByRole.other_valley.name}: Bản đồ thủy văn cho thấy suối chảy sang thung lũng khác và đường đi mất 10 ngày, lệch mục tiêu và vượt quá Lương thực mang theo.`
                },
                {
                    loai: 'xac',
                    tag: 'Xác nhận',
                    text: `${cfg.s1ByRole.correct.name}: Hướng đi này khớp với mảnh giấy của Tiến sĩ Minh ghi nước bắt đầu chuyển màu bạc từ sau Ghềnh Đá Trắng.`
                }
            ];
        }
        if (stageNum === 2) {
            return [
                {
                    loai: 'loai',
                    tag: 'Loại trừ',
                    text: `${cfg.s2ByRole.trap_fish.name}: Ông thợ săn nghi nhánh này vì thấy xác cá và Rêu Phát Sáng cùng xuất hiện, nhưng kết quả đo pH 7.0 cho thấy nước trung tính, không bị nhiễm axit.`
                },
                {
                    loai: 'loai',
                    tag: 'Loại trừ',
                    text: `${cfg.s2ByRole.murky.name}: Nước có pH 6.5, hơi đục vì phù sa, độ axit không đủ gây cá chết hàng loạt.`
                },
                {
                    loai: 'xac',
                    tag: 'Xác nhận',
                    text: `${cfg.s2ByRole.acid.name}: Kết quả đo pH 4.2 cho thấy nước có tính axit mạnh khiến cá khó sống, kết hợp với dòng xoáy đẩy xác cá giải thích vì sao xác cá lại nằm ở ${cfg.s2ByRole.trap_fish.name}.`
                }
            ];
        }
        if (stageNum === 3) {
            return [
                {
                    loai: 'giai',
                    tag: 'Giải thích',
                    text: 'Bước 3A tại đầm lầy 50 hecta: Phao cảm biến theo lưới tọa độ cung cấp bản đồ nồng độ khách quan, trả lời câu hỏi ở đâu và bao nhiêu.'
                },
                {
                    loai: 'giai',
                    tag: 'Giải thích',
                    text: 'Bước 3B tại bản làng trong rừng: Trò chuyện mở cùng già làng giúp xóa bỏ sự đề phòng, hiểu vì sao người dân đập hỏng trạm đo và chỉ ra hầm xả thải ở Hang Đá Đỏ.'
                },
                {
                    loai: 'xac',
                    tag: 'Xác nhận',
                    text: 'Kết hợp định lượng và định tính giúp bạn vừa xác định đúng vị trí ô nhiễm, vừa hiểu được lý do đằng sau hành động của người dân.'
                }
            ];
        }
        if (stageNum === 4) {
            return [
                {
                    loai: 'giai',
                    tag: 'Giải thích',
                    text: 'Mẫu thượng nguồn (pH 7.1, không bị nhiễm axit) đối chiếu với mẫu cửa hang (pH 3.9, nước màu bạc đục) cho thấy Hang Đá Đỏ là nguồn gây axit cho dòng suối.'
                },
                {
                    loai: 'giai',
                    tag: 'Giải thích',
                    text: 'Trước kết quả bất ngờ ở nhánh có rêu (pH 5.8), bạn không bỏ qua số liệu mà rửa đầu đo, đo lại và lấy thêm mẫu ở nhánh không có rêu (pH 4.0) có cùng nguồn, chiều dài và lượng nước.'
                },
                {
                    loai: 'xac',
                    tag: 'Xác nhận',
                    text: 'So sánh hai nhánh cho thấy bằng chứng tốt rằng Rêu Phát Sáng giúp giảm axit, nhưng vẫn cần đo thêm nhiều lần ở nhiều nơi khác.'
                }
            ];
        }
        return [
            {
                loai: 'giai',
                tag: 'Giải thích',
                text: 'Bạn trình bày mẫu thượng nguồn, mẫu cửa hang và so sánh hai nhánh có rêu với không có rêu để nêu rằng bằng chứng hiện có cho thấy rêu giúp giảm axit.'
            },
            {
                loai: 'xac',
                tag: 'Xác nhận',
                text: 'Bạn nêu rõ mới khảo sát khu vực quanh Hang Đá Đỏ trong vài ngày nên chỉ khẳng định Hang Đá Đỏ là nguồn gây axit chính ở khu vực đã khảo sát, đồng thời đề nghị xử lý hầm thải, giữ rêu và khảo sát tiếp vào mùa mưa.'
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
    const CHU_TAI_3D = 'Đang tải cảnh 3D…';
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
                { id: 's1_log', x: 410, y: 540, icon: '📓', label: 'Nhật ký Đoàn 1', type: 'clue', visited: false },
                { id: 's1_map', x: 790, y: 540, icon: '🗺️', label: 'Bản đồ thủy văn', type: 'clue', visited: false },
                { id: 's1_note', x: 600, y: 380, icon: '📄', label: 'Mảnh giấy Tiến sĩ Minh', type: 'clue', visited: false },
                { id: 's1_west', x: 220, y: 210, icon: '🪧', label: 'Lối Tây', type: 'portal', dirKey: 'west' },
                { id: 's1_north', x: 600, y: 155, icon: '🪧', label: 'Lối Bắc', type: 'portal', dirKey: 'north' },
                { id: 's1_east', x: 980, y: 210, icon: '🪧', label: 'Lối Đông', type: 'portal', dirKey: 'east' }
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
            updateHUD('Bước 1/5: Trại cũ bìa rừng', 'Đọc đủ 3 hồ sơ quanh trại để chọn đúng lối vào thượng nguồn.');
        } else if (stageNum === 2) {
            player.x = 600;
            player.y = 690;
            const interactables = [
                { id: 's2_hunter', x: 430, y: 610, icon: '🏹', label: 'Ông thợ săn', type: 'npc', visited: false },
                { id: 's2_ph', x: 770, y: 610, icon: '🧪', label: 'Đo pH 3 nhánh', type: 'clue', visited: false },
                { id: 's2_current', x: 600, y: 500, icon: '🌊', label: 'Quan sát dòng xoáy', type: 'clue', visited: false },
                { id: 's2_moss', x: 600, y: 620, icon: '🌿', label: 'Sổ tay thực vật', type: 'clue', visited: false },
                { id: 's2_left', x: 230, y: 190, icon: '🚣', label: 'Nhánh Trái', type: 'portal', branchKey: 'left' },
                { id: 's2_mid', x: 600, y: 155, icon: '🚣', label: 'Nhánh Giữa', type: 'portal', branchKey: 'mid' },
                { id: 's2_right', x: 970, y: 190, icon: '🚣', label: 'Nhánh Phải', type: 'portal', branchKey: 'right' }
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
            updateHUD('Bước 2/5: Ngã ba Ghềnh Đá', 'Xem đủ 4 bằng chứng tại ngã ba để chọn đúng nhánh sông.');
        } else if (stageNum === 3) {
            player.x = 600;
            player.y = 680;
            gameState.flags.s3aDone = false;
            gameState.flags.s3bDone = false;
            const interactables = [
                { id: 's3_swamp', x: 340, y: 490, icon: '🛰️', label: 'Đầm lầy 50 hecta (Bước 3A)', type: 'task', visited: false },
                { id: 's3_village', x: 860, y: 490, icon: '🛖', label: 'Bản làng trong rừng (Bước 3B)', type: 'task', visited: false }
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
            updateHUD('Bước 3/5: Đầm lầy và bản làng trong rừng', 'Bạn hãy khảo sát đầm lầy và tìm hiểu vì sao trạm đo bị đập hỏng.');
        } else if (stageNum === 4) {
            player.x = 600;
            player.y = 730;
            gameState.flags.samples = [];
            gameState.flags.s4Retested = false;
            const mossPos = cfg.s4BranchPos[0];
            const noMossPos = cfg.s4BranchPos[1];
            const interactables = [
                { id: 's4_minh', x: 600, y: 570, icon: '👨‍🔬', label: 'Tiến sĩ Minh', type: 'npc', visited: false },
                { id: 's4_near_left', x: 500, y: 350, icon: '🧪', label: 'Cửa hang, bờ trái', type: 'sample', sampleKey: 'near_left', cost: 5, visited: false },
                { id: 's4_near_right', x: 700, y: 350, icon: '🧪', label: 'Cửa hang, bờ phải', type: 'sample', sampleKey: 'near_right', cost: 5, visited: false },
                { id: 's4_control', x: 600, y: 130, icon: '💧', label: 'Thượng nguồn', type: 'sample', sampleKey: 'control', cost: 10, visited: false },
                { id: 's4_moss', x: mossPos.x, y: mossPos.y, icon: '✨', label: 'Nhánh có rêu', type: 'sample', sampleKey: 'moss', cost: 10, visited: false },
                { id: 's4_no_moss', x: noMossPos.x, y: noMossPos.y, icon: '🧪', label: 'Nhánh không có rêu', type: 'sample', sampleKey: 'no_moss', cost: 10, visited: false, unlocked: false }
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
            updateHUD('Bước 4/5: Hang Đá Đỏ', 'Bạn hãy gặp Tiến sĩ Minh rồi lấy mẫu nước quanh hang.');
        } else if (stageNum === 5) {
            player.x = 600;
            player.y = 650;
            gameState.flags.s5q1Done = false;
            const interactables = [
                { id: 's5_council', x: 600, y: 310, icon: '⚖️', label: 'Hội đồng làng', type: 'npc', visited: false }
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
            updateHUD('Bước 5/5: Phiên họp Hội đồng làng', 'Tiến lên bục Hội đồng làng để trình bày bằng chứng và bảo vệ kết luận.');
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
                addClue('s1_log', 1, `Nhật ký Đoàn 1 (${d.name})`, `Đoàn buôn gỗ đã khảo sát ${d.name} tuần trước và ghi nước ở đây trong, mỏ đá cũ đã đóng cửa 20 năm.`);
                openDialogue(
                    '📓',
                    'Nhật ký Đoàn 1',
                    `"Tuần trước chúng tôi đi dọc ${d.name} qua khu mỏ đá cũ. Mỏ đã đóng cửa hơn 20 năm, nước suối ở ${d.name} vẫn trong và không có màu bạc đục."`,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.id === 's1_map') {
                obj.visited = true;
                const d = cfg.s1ByRole.other_valley;
                addClue('s1_map', 1, `Bản đồ thủy văn (${d.name})`, `Suối tại ${d.name} chảy sang thung lũng khác, không đổ về sông làng, và đường đi mất 10 ngày.`);
                openDialogue(
                    '🗺️',
                    'Bản đồ thủy văn cũ',
                    `Ghi chú trên bản đồ viết: "Nhánh suối tại ${d.name} đổ sang thung lũng bên kia, không nối với sông làng. Đường đi hiểm trở nên cần ít nhất 10 ngày Lương thực."`,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.id === 's1_note') {
                obj.visited = true;
                const d = cfg.s1ByRole.correct;
                addClue('s1_note', 1, `Mảnh giấy Tiến sĩ Minh (${d.name})`, `Tiến sĩ Minh để lại ghi chú rằng nước bắt đầu chuyển màu bạc đục từ sau Ghềnh Đá Trắng nằm sâu trong ${d.name}. Thầy đã đi trước để đặt trạm đo và đợi nhóm ở Hang Đá Đỏ.`);
                openDialogue(
                    '📄',
                    'Mảnh giấy của Tiến sĩ Minh',
                    `"Nước sông bắt đầu chuyển màu bạc đục từ sau Ghềnh Đá Trắng ở phía ${d.name}. Thầy đi trước để đặt trạm đo và đợi nhóm ở Hang Đá Đỏ để hướng dẫn lấy mẫu. Các em đối chiếu đủ hồ sơ ở trại rồi hãy chọn lối đi nhé."`,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.type === 'portal') {
                const missing = [];
                if (!hasClue('s1_log')) missing.push('Nhật ký Đoàn 1');
                if (!hasClue('s1_map')) missing.push('Bản đồ thủy văn');
                if (!hasClue('s1_note')) missing.push('Mảnh giấy Tiến sĩ Minh');

                if (missing.length > 0) {
                    openDialogue(
                        '📋',
                        'Chưa đủ hồ sơ để chọn lối',
                        `Bạn cần đọc đủ 3 hồ sơ quanh trại trước khi chọn lối vào rừng. Bạn còn thiếu: ${missing.join(', ')}. Hãy quay lại xem đủ hồ sơ rồi chọn lối.`,
                        [],
                        { quickClose: true }
                    );
                    return;
                }

                const dirObj = cfg.s1Dirs.find(d => d.key === obj.dirKey);
                openDialogue(
                    '🪧',
                    dirObj.name,
                    `Biển chỉ đường dẫn vào ${dirObj.name}. Bạn đã đối chiếu đủ 3 hồ sơ trong Sổ Tay và muốn đi theo ${dirObj.name} chứ?`,
                    [
                        {
                            text: `Chọn ${dirObj.name}`,
                            action: () => {
                                if (dirObj.role === 'correct') {
                                    closeDialogue();
                                    completeStage(1, `Đối chiếu đủ 3 hồ sơ quanh trại, bạn loại trừ hai lối đi không phù hợp và chọn đúng ${dirObj.name} theo ghi chú của Tiến sĩ Minh để tiến lên thượng nguồn.`);
                                } else if (dirObj.role === 'closed_mine') {
                                    changeStamina(-15);
                                    gameState.mistakes++;
                                    SFX.wrong();
                                    openDialogue(
                                        '⚠️',
                                        'Đi nhầm lối đã có kết luận (-15 Lương thực)',
                                        `Bạn đi vào ${dirObj.name} nhưng đúng như Nhật ký Đoàn 1 đã ghi: mỏ đá bỏ hoang 20 năm và nước ở đây vẫn trong. Bạn hãy mở Sổ Tay đối chiếu lại 3 hồ sơ.`,
                                        [],
                                        { quickClose: true }
                                    );
                                } else {
                                    changeStamina(-15);
                                    gameState.mistakes++;
                                    SFX.wrong();
                                    openDialogue(
                                        '⚠️',
                                        'Lệch mục tiêu và vượt quá nguồn lực (-15 Lương thực)',
                                        `Đúng như Bản đồ thủy văn ghi chú, suối ở ${dirObj.name} chảy sang thung lũng khác và đường đi mất 10 ngày, vượt quá lượng Lương thực bạn mang theo. Bạn hãy mở Sổ Tay xem lại 3 hồ sơ.`,
                                        [],
                                        { quickClose: true }
                                    );
                                }
                            }
                        },
                        { text: 'Quay lại xem Sổ Tay', action: closeDialogue }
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
                addClue('s2_hunter', 2, `Lời ông thợ săn (${trapB.name})`, `Ông thợ săn tin rằng ${trapB.name} là nguồn độc vì thấy xác cá chết và Rêu Phát Sáng cùng xuất hiện ở đó.`);
                openDialogue(
                    '🏹',
                    'Ông thợ săn địa phương',
                    `"Tôi đi rừng 20 năm rồi nên nhìn là biết ngay. Ở ${trapB.name}, chỗ nào có Rêu Phát Sáng mọc là chỗ đó có xác cá. Chắc chắn nguồn độc nằm ở ${trapB.name}."`,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.id === 's2_ph') {
                obj.visited = true;
                const lines = cfg.s2Branches.map(b => {
                    if (b.role === 'acid') return `- ${b.name}: pH 4.2 (nước có tính axit mạnh, cá khó sống).`;
                    if (b.role === 'trap_fish') return `- ${b.name}: pH 7.0 (nước trung tính, không bị nhiễm axit).`;
                    return `- ${b.name}: pH 6.5 (hơi đục vì phù sa, độ axit không đủ gây cá chết hàng loạt).`;
                }).join('\n');
                addClue('s2_ph', 2, 'Kết quả đo pH 3 nhánh', lines.replace(/\n/g, ' '));
                openDialogue(
                    '🧪',
                    'Kết quả đo pH nước tại 3 nhánh',
                    lines,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.id === 's2_current') {
                obj.visited = true;
                addClue('s2_current', 2, 'Quan sát dòng xoáy', `Luồng nước xoáy mạnh chảy từ ${acidB.name} sang bờ ${trapB.name}, đẩy xác cá dạt về phía ${trapB.name}.`);
                openDialogue(
                    '🌊',
                    'Quan sát dòng chảy và xác cá',
                    `Khi thả lá khô xuống ghềnh đá, bạn thấy một luồng nước xoáy mạnh chảy từ ${acidB.name} sang bờ ${trapB.name}. Dòng xoáy này đẩy xác cá trôi dạt về phía ${trapB.name}.`,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.id === 's2_moss') {
                obj.visited = true;
                addClue('s2_moss', 2, 'Sổ tay thực vật', `Rêu Phát Sáng mọc ở cả ${trapB.name} và ${acidB.name}, không riêng nơi có xác cá.`);
                openDialogue(
                    '🌿',
                    'Sổ tay thực vật',
                    `Quan sát ven bờ cho thấy Rêu Phát Sáng mọc ở cả ${trapB.name} và ${acidB.name}. Việc rêu xuất hiện gần xác cá không đủ để kết luận rêu làm cá chết.`,
                    [],
                    { saved: true, quickClose: true }
                );
            } else if (obj.type === 'portal') {
                const missing = [];
                if (!hasClue('s2_hunter')) missing.push('Ông thợ săn');
                if (!hasClue('s2_ph')) missing.push('Đo pH 3 nhánh');
                if (!hasClue('s2_current')) missing.push('Quan sát dòng xoáy');
                if (!hasClue('s2_moss')) missing.push('Sổ tay thực vật');

                if (missing.length > 0) {
                    openDialogue(
                        '📋',
                        'Chưa đủ bằng chứng để chọn nhánh',
                        `Bạn cần xem đủ 4 bằng chứng tại ngã ba trước khi chọn nhánh sông. Bạn còn thiếu: ${missing.join(', ')}. Hãy kiểm tra đủ rồi quay lại chọn nhánh.`,
                        [],
                        { quickClose: true }
                    );
                    return;
                }

                const br = cfg.s2Branches.find(b => b.key === obj.branchKey);
                openDialogue(
                    '🚣',
                    br.name,
                    `Bạn đang đứng trước cửa ${br.name}. Bạn đã đối chiếu đủ 4 bằng chứng trong Sổ Tay và muốn đi ngược dòng theo ${br.name} chứ?`,
                    [
                        {
                            text: `Chọn ${br.name}`,
                            action: () => {
                                if (br.role === 'acid') {
                                    closeDialogue();
                                    completeStage(2, `Bạn đã đối chiếu đủ 4 bằng chứng, tránh nhầm lẫn giữa tương quan và nhân quả, và chọn đúng ${br.name} có nguồn nước nhiễm axit.`);
                                } else if (br.role === 'trap_fish') {
                                    changeStamina(-15);
                                    gameState.mistakes++;
                                    SFX.wrong();
                                    openDialogue(
                                        '⚠️',
                                        'Nhầm lẫn tương quan với nhân quả (-15 Lương thực)',
                                        `Nước ở ${br.name} có pH 7.0, là nước trung tính và không bị nhiễm axit. Xác cá dạt vào bờ này do dòng xoáy từ nhánh khác đẩy sang. Bạn hãy mở Sổ Tay xem lại số liệu pH và dòng xoáy.`,
                                        [],
                                        { quickClose: true }
                                    );
                                } else {
                                    changeStamina(-15);
                                    gameState.mistakes++;
                                    SFX.wrong();
                                    openDialogue(
                                        '⚠️',
                                        'Không phải nhánh nhiễm axit (-15 Lương thực)',
                                        `Nước ở ${br.name} chỉ hơi đục vì phù sa với pH 6.5, độ axit không đủ gây cá chết hàng loạt. Bạn hãy mở Sổ Tay đối chiếu lại kết quả đo pH và hướng dòng xoáy.`,
                                        [],
                                        { quickClose: true }
                                    );
                                }
                            }
                        },
                        { text: 'Quay lại xem Sổ Tay', action: closeDialogue }
                    ]
                );
            }
        }

        // -------------------- MÀN 3 --------------------
        else if (gameState.stage === 3) {
            if (obj.id === 's3_swamp') {
                if (gameState.flags.s3aDone) {
                    showToast('Bạn đã hoàn thành khảo sát đầm lầy ở Bước 3A.');
                    return;
                }
                const choiceMap = {
                    sensor: {
                        text: 'Thả phao cảm biến đo nồng độ chất độc theo lưới tọa độ',
                        action: () => {
                            gameState.flags.s3aDone = true;
                            obj.visited = true;
                            SFX.success();
                            addClue('s3a', 3, 'Bản đồ nồng độ đầm lầy', 'Phao cảm biến theo lưới tọa độ cho thấy nồng độ chất độc tăng mạnh ở rìa phía Hang Đá Đỏ.');
                            closeDialogue();
                            showToast('Bước 3A đã hoàn thành. Bạn đã xác định được vùng có nồng độ độc cao nhất.');
                            checkStage3Complete();
                        }
                    },
                    interview: {
                        text: 'Phỏng vấn 5 người thợ săn quanh vùng về màu nước họ còn nhớ',
                        action: () => {
                            changeStamina(-12);
                            gameState.mistakes++;
                            SFX.wrong();
                            openDialogue(
                                '⚠️',
                                'Chưa đúng phương pháp (-12 Lương thực)',
                                'Trí nhớ và cảm nhận về màu nước mang tính chủ quan, còn người thợ săn không đi hết 50 hecta đầm lầy. Để trả lời câu hỏi ở đâu và bao nhiêu, bạn cần đo đạc định lượng bằng cảm biến theo lưới tọa độ.',
                                [{ text: 'Chọn lại phương pháp', action: () => { closeDialogue(); handleInteract(obj); } }]
                            );
                        }
                    }
                };
                const choices = cfg.s3aOrder.map(k => choiceMap[k]);
                openDialogue(
                    '🛰️',
                    'Bước 3A: Đầm lầy rộng 50 hecta',
                    'Trước mặt bạn là vùng đầm lầy rộng lớn. Bạn cần biết chính xác nơi nào có nồng độ chất độc cao và mức độ ra sao để lần ra nguồn thải. Bạn chọn phương pháp nào?',
                    choices
                );
            } else if (obj.id === 's3_village') {
                if (gameState.flags.s3bDone) {
                    showToast('Bạn đã trò chuyện cùng già làng ở Bước 3B.');
                    return;
                }
                const choiceMap = {
                    tea: {
                        text: 'Cất thiết bị, mang trà vào trò chuyện mở cùng già làng',
                        action: () => {
                            gameState.flags.s3bDone = true;
                            obj.visited = true;
                            SFX.success();
                            addClue('s3b', 3, 'Lời kể của già làng', 'Người dân đập hỏng trạm đo vì tưởng Tiến sĩ Minh thuộc nhóm khai khoáng năm ngoái đã đào hầm xả thải trong Hang Đá Đỏ.');
                            openDialogue(
                                '🛖',
                                'Già làng chia sẻ sự thật',
                                '"Hóa ra các cháu không phải người của nhóm khai khoáng. Năm ngoái họ đã đào hầm xả nước thải trong Hang Đá Đỏ. Bản làng ta đập hỏng trạm đo vì tưởng họ quay lại. Các cháu cứ lên khu vực Hang Đá Đỏ để lấy mẫu kiểm tra."',
                                [{ text: 'Cảm ơn già làng', action: () => { closeDialogue(); checkStage3Complete(); } }]
                            );
                        }
                    },
                    survey: {
                        text: 'Phát bảng khảo sát trắc nghiệm 10 câu theo thang điểm từ 1 đến 5',
                        action: () => {
                            changeStamina(-12);
                            gameState.mistakes++;
                            SFX.wrong();
                            openDialogue(
                                '⚠️',
                                'Chưa đúng phương pháp (-12 Lương thực)',
                                'Người dân trong bản đang đề phòng người lạ nên họ không muốn hợp tác với phiếu khảo sát. Bảng câu hỏi đóng không giúp bạn hiểu lý do vì sao họ đập hỏng trạm đo.',
                                [{ text: 'Chọn lại cách tiếp cận', action: () => { closeDialogue(); handleInteract(obj); } }]
                            );
                        }
                    }
                };
                const choices = cfg.s3bOrder.map(k => choiceMap[k]);
                openDialogue(
                    '🛖',
                    'Bước 3B: Bản làng trong rừng',
                    'Bạn thấy trạm đo của Tiến sĩ Minh bị đập hỏng gần bản làng trong rừng. Bạn chọn cách nào để hiểu vì sao người dân lại làm như vậy?',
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
                        missingParts.push('mẫu cửa hang (ít nhất một bờ) để đo nước chảy trực tiếp từ Hang Đá Đỏ');
                    }
                    if (!hasControl) {
                        missingParts.push('mẫu thượng nguồn để làm mẫu đối chứng trước khi nước đi qua hang');
                    }
                    if (!hasMoss) {
                        missingParts.push('mẫu ở nhánh có rêu để kiểm tra lời đồn của dân làng về Rêu Phát Sáng');
                    }

                    let msg = '';
                    if (samples.length === 0) {
                        msg = '"Nhóm em đã lên tới Hang Đá Đỏ rồi. Thầy đã chuẩn bị sẵn dụng cụ đo tại đây để hướng dẫn em tự lấy mẫu nước quanh hang. Một là mẫu cửa hang (ít nhất một bờ) để đo nước chảy ra từ hang. Hai là mẫu thượng nguồn làm đối chứng trước hang. Ba là mẫu ở nhánh có rêu để kiểm tra lời đồn về Rêu Phát Sáng."';
                    } else if (missingParts.length === 1) {
                        msg = `"Em vẫn còn thiếu ${missingParts[0]}. Em hãy lấy thêm mẫu này rồi quay lại gặp thầy nhé."`;
                    } else {
                        msg = `"Em vẫn còn thiếu ${missingParts[0]}, và còn thiếu ${missingParts[1]}. Em hãy lấy đủ các mẫu này rồi quay lại gặp thầy nhé."`;
                    }

                    openDialogue('👨‍🔬', 'Tiến sĩ Minh', msg, [], { quickClose: true });
                } else if (!gameState.flags.s4Retested) {
                    const choiceMap = {
                        retest: {
                            text: 'Rửa sạch đầu đo, đo lại nhánh có rêu và lấy mẫu nhánh không có rêu để so sánh (-5 Lương thực)',
                            action: () => {
                                changeStamina(-5);
                                gameState.flags.s4Retested = true;
                                SFX.success();
                                const noMossObj = currentMap.interactables.find(item => item.id === 's4_no_moss');
                                if (noMossObj) noMossObj.unlocked = true;
                                addClue(
                                    's4_retest',
                                    4,
                                    'Đo lại ở nhánh có rêu',
                                    'Sau khi rửa sạch đầu đo và đo lại, nước ở nhánh có rêu vẫn có pH 5.8. Cần lấy thêm mẫu ở nhánh không có rêu để so sánh.'
                                );
                                updateHUD(null, 'Lấy mẫu nước ở nhánh không có rêu để so sánh, sau đó quay lại gặp Tiến sĩ Minh.');
                                openDialogue(
                                    '👨‍🔬',
                                    'Kết quả đo lại ở nhánh có rêu',
                                    '"Em đã rửa sạch đầu đo và đo lại, kết quả vẫn là pH 5.8. Bây giờ em hãy lấy thêm mẫu ở nhánh không có rêu để so sánh nhé."',
                                    [],
                                    { saved: true, quickClose: true }
                                );
                            }
                        },
                        drop: {
                            text: 'Bỏ kết quả ở nhánh có rêu vì kết quả này không giống dự đoán ban đầu',
                            action: () => {
                                changeStamina(-10);
                                gameState.mistakes++;
                                SFX.wrong();
                                openDialogue(
                                    '⚠️',
                                    'Thiên kiến xác nhận (-10 Lương thực)',
                                    'Loại bỏ số liệu chỉ vì nó không giống dự đoán ban đầu là biểu hiện của thiên kiến xác nhận. Nếu bỏ qua kết quả này mà không kiểm tra lại, bạn có thể bỏ lỡ phát hiện quan trọng về Rêu Phát Sáng.',
                                    [{ text: 'Chọn lại cách xử lý', action: () => { closeDialogue(); handleInteract(obj); } }]
                                );
                            }
                        },
                        jump: {
                            text: 'Kết luận ngay rằng Rêu Phát Sáng lọc được axit cho dòng sông',
                            action: () => {
                                changeStamina(-10);
                                gameState.mistakes++;
                                SFX.wrong();
                                openDialogue(
                                    '⚠️',
                                    'Chưa đủ cơ sở để kết luận (-10 Lương thực)',
                                    'Độ axit giảm ở nhánh có rêu có thể do nước bị pha loãng hoặc do đoạn suối dài. Giống bài học ở Bước 2, hai điều cùng xuất hiện chưa đủ để kết luận nguyên nhân nếu bạn chưa so sánh với nhánh không có rêu.',
                                    [{ text: 'Chọn lại cách xử lý', action: () => { closeDialogue(); handleInteract(obj); } }]
                                );
                            }
                        }
                    };
                    const choices = cfg.s4CheckOrder.map(k => choiceMap[k]);
                    openDialogue(
                        '👨‍🔬',
                        'Kết quả bất ngờ ở nhánh có rêu',
                        '"Nước ở thượng nguồn có pH 7.1 còn nước ở cửa hang có pH 3.9. Tuy nhiên, nước ở nhánh có rêu lại đạt pH 5.8 và kết quả này trái hẳn với lời đồn. Hai nhánh suối phía dưới dài bằng nhau và có lượng nước như nhau. Vậy em nghĩ chúng ta nên xử lý kết quả này như thế nào?"',
                        choices
                    );
                } else if (!hasNoMoss) {
                    openDialogue(
                        '👨‍🔬',
                        'Tiến sĩ Minh',
                        '"Kết quả đo lại ở nhánh có rêu vẫn là pH 5.8. Em hãy sang nhánh không có rêu để lấy mẫu đối chứng rồi quay lại báo thầy nhé."',
                        [],
                        { quickClose: true }
                    );
                } else {
                    addClue(
                        's4_compare',
                        4,
                        'So sánh hai nhánh sau hang',
                        'Hai nhánh cùng nguồn nước, dài như nhau và lượng nước như nhau, chỉ khác nhau ở rêu: nhánh có rêu pH 5.8, nhánh không có rêu pH 4.0. Có bằng chứng tốt cho thấy rêu giúp giảm axit, nhưng cần đo thêm nhiều lần và nhiều nơi.'
                    );
                    openDialogue(
                        '👨‍🔬',
                        'Tiến sĩ Minh tổng hợp kết quả',
                        '"Hai nhánh suối cùng nguồn nước, dài như nhau và có lượng nước như nhau, chỉ khác nhau ở Rêu Phát Sáng. Nhánh có rêu đạt pH 5.8 còn nhánh không có rêu vẫn ở mức pH 4.0. Vì vậy chúng ta có bằng chứng tốt rằng rêu giúp giảm axit, nhưng vẫn cần đo thêm nhiều lần và ở nhiều nơi khác."',
                        [
                            {
                                text: 'Tiếp tục',
                                action: () => {
                                    closeDialogue();
                                    completeStage(4, 'Bạn đã lấy mẫu thượng nguồn, cửa hang, đo lại ở nhánh có rêu và so sánh với nhánh không có rêu để thu được bằng chứng tốt về vai trò của Rêu Phát Sáng.');
                                }
                            }
                        ]
                    );
                }
            } else if (obj.type === 'sample') {
                if (obj.visited) {
                    showToast('Bạn đã lấy mẫu nước tại vị trí này rồi.');
                    return;
                }
                openDialogue(
                    obj.icon,
                    `Lấy mẫu: ${obj.label}`,
                    `Lấy mẫu nước tại ${obj.label} sẽ tốn ${obj.cost} Lương thực. Bạn có muốn tiến hành không?`,
                    [
                        {
                            text: `Lấy mẫu (-${obj.cost} Lương thực)`,
                            action: () => {
                                obj.visited = true;
                                changeStamina(-obj.cost);
                                gameState.flags.samples.push(obj.sampleKey);
                                SFX.clue();
                                let msg = '';
                                if (obj.sampleKey === 'control') {
                                    msg = 'Mẫu thượng nguồn cho kết quả pH 7.1, nước trung tính và không bị nhiễm axit.';
                                    addClue('s4_ctrl', 4, 'Mẫu thượng nguồn', 'Nước trước khi chảy qua Hang Đá Đỏ có pH 7.1, không bị nhiễm axit.');
                                } else if (obj.sampleKey === 'moss') {
                                    msg = 'Mẫu ở nhánh có rêu cho kết quả pH 5.8, độ axit thấp hơn hẳn so với nước ở cửa hang.';
                                    addClue('s4_moss', 4, 'Mẫu nhánh có rêu', 'Nước chảy qua nhánh có thảm Rêu Phát Sáng có pH 5.8, ít axit hơn so với cửa hang.');
                                } else if (obj.sampleKey === 'no_moss') {
                                    msg = 'Mẫu ở nhánh không có rêu cho kết quả pH 4.0, nước vẫn có tính axit mạnh gần bằng cửa hang.';
                                    addClue('s4_no_moss', 4, 'Mẫu nhánh không có rêu', 'Nước ở nhánh không có rêu có pH 4.0, tính axit vẫn mạnh gần bằng nước tại cửa hang.');
                                    updateHUD(null, 'Quay lại gặp Tiến sĩ Minh để tổng hợp kết quả so sánh hai nhánh.');
                                } else {
                                    msg = `Mẫu tại ${obj.label} cho kết quả pH 3.9, nước có màu bạc đục và tính axit mạnh.`;
                                    addClue('s4_' + obj.sampleKey, 4, `Mẫu ${obj.label}`, 'Nước chảy ra từ Hang Đá Đỏ có màu bạc đục, pH 3.9 với tính axit mạnh.');
                                }
                                const nextHint = obj.sampleKey === 'no_moss'
                                    ? 'Bạn hãy quay lại gặp Tiến sĩ Minh để tổng hợp kết quả.'
                                    : 'Bạn hãy quay lại gặp Tiến sĩ Minh khi đã lấy đủ mẫu cần thiết.';
                                openDialogue(
                                    '🧪',
                                    'Kết quả lấy mẫu',
                                    `${msg} ${nextHint}`,
                                    [],
                                    { saved: true, quickClose: true }
                                );
                            }
                        },
                        { text: 'Để sau', action: closeDialogue }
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
                            text: 'Trình bày mẫu thượng nguồn, cửa hang và so sánh hai nhánh; bằng chứng hiện có cho thấy rêu giúp giảm axit.',
                            action: () => {
                                gameState.flags.s5q1Done = true;
                                SFX.success();
                                openStage5Q2();
                            }
                        },
                        blame_moss: {
                            text: 'Đề nghị đốt bớt một nửa Rêu Phát Sáng để phòng ngừa, đồng thời cử người lên Hang Đá Đỏ xử lý hầm thải.',
                            action: () => {
                                changeStamina(-10);
                                gameState.mistakes++;
                                SFX.wrong();
                                openDialogue(
                                    '⚠️',
                                    'Mâu thuẫn với bằng chứng (-10 Lương thực)',
                                    'Bằng chứng hiện có cho thấy Rêu Phát Sáng giúp giảm axit cho dòng suối. Việc đốt rêu có thể khiến nước sông nhiễm axit nặng hơn.',
                                    [{ text: 'Trả lời lại', action: () => { closeDialogue(); handleInteract(obj); } }]
                                );
                            }
                        },
                        guess: {
                            text: 'Khẳng định Rêu Phát Sáng hoàn toàn vô hại vì ánh sáng trông tự nhiên và cây cỏ ven suối vẫn xanh tốt.',
                            action: () => {
                                changeStamina(-10);
                                gameState.mistakes++;
                                SFX.wrong();
                                openDialogue(
                                    '⚠️',
                                    'Thiếu căn cứ khoa học (-10 Lương thực)',
                                    'Hội đồng làng cần căn cứ thực địa chứ không thể quyết định theo cảm tính. Bạn hãy trình bày bộ mẫu đối chứng và kết quả so sánh hai nhánh đã thu thập được.',
                                    [{ text: 'Trả lời lại', action: () => { closeDialogue(); handleInteract(obj); } }]
                                );
                            }
                        }
                    };
                    const choices = cfg.s5q1Order.map(k => q1Map[k]);
                    openDialogue(
                        '⚖️',
                        'Phiên họp Hội đồng làng — Câu hỏi 1/2',
                        'Trưởng làng cầm đuốc chuẩn bị cho người lên rừng đốt Rêu Phát Sáng: "Người trẻ kia, cháu căn cứ vào đâu mà dám ngăn chúng tôi đốt loài rêu này?"',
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
            'Trưởng làng hỏi tiếp — Câu hỏi 2/2',
            '"Được, chúng tôi sẽ giữ lại Rêu Phát Sáng. Vậy có phải làng chỉ cần xử lý hầm thải ở Hang Đá Đỏ thì sông suối toàn vùng chắc chắn sẽ sạch mãi không, cháu?"',
            buildStage5Q2Choices()
        );
    }

    function buildStage5Q2Choices() {
        const cfg = gameState.runConfig;
        const q2Map = {
            scoped: {
                text: 'Cháu chưa thể khẳng định cho cả vùng vì cháu mới khảo sát quanh Hang Đá Đỏ. Trước mắt, làng cần xử lý hầm thải, giữ rêu và khảo sát tiếp.',
                action: () => {
                    closeDialogue();
                    completeStage(5, 'Bạn đã trình bày đầy đủ bộ mẫu đối chứng và so sánh hai nhánh trước Hội đồng làng, giữ lại Rêu Phát Sáng và nêu rõ giới hạn của đợt khảo sát.');
                }
            },
            overclaim: {
                text: 'Đúng vậy, mẫu nước đã chứng minh Hang Đá Đỏ là nguồn gây axit duy nhất của Rừng Lam. Vì thế, cháu khẳng định chắc chắn sông suối sẽ sạch mãi.',
                action: () => {
                    changeStamina(-10);
                    gameState.mistakes++;
                    SFX.wrong();
                    openDialogue(
                        '⚠️',
                        'Phóng đại phạm vi nghiên cứu (-10 Lương thực)',
                        'Bạn mới khảo sát khu vực quanh Hang Đá Đỏ trong vài ngày nên không thể khẳng định cho toàn bộ Rừng Lam. Kết luận vượt quá phạm vi dữ liệu là lỗi khái quát hóa quá mức.',
                        [{ text: 'Điều chỉnh câu trả lời', action: openStage5Q2 }]
                    );
                }
            },
            vague: {
                text: 'Hiện tại, cháu không thể kết luận gì vì Rừng Lam có nhiều khe suối phức tạp. Do đó, số liệu ở Hang Đá Đỏ chưa đủ để cháu đề xuất cách xử lý.',
                action: () => {
                    changeStamina(-10);
                    gameState.mistakes++;
                    SFX.wrong();
                    openDialogue(
                        '⚠️',
                        'Kết luận quá mơ hồ (-10 Lương thực)',
                        'Bạn đã có số liệu rõ ràng về Hang Đá Đỏ và hai nhánh suối sau hang. Bạn hãy nêu đúng điều bằng chứng hiện có ủng hộ, kèm theo giới hạn khảo sát và đề xuất bước tiếp theo.',
                        [{ text: 'Điều chỉnh câu trả lời', action: openStage5Q2 }]
                    );
                }
            }
        };
        return cfg.s5q2Order.map(k => q2Map[k]);
    }

    function checkStage3Complete() {
        if (gameState.flags.s3aDone && gameState.flags.s3bDone) {
            completeStage(3, 'Bạn đã dùng phao cảm biến theo lưới tọa độ để xác định vùng ô nhiễm tại đầm lầy và trò chuyện mở cùng già làng để hiểu lý do trạm đo bị đập hỏng.');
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
        showToast('Bạn đã nghỉ cắm trại và hồi thêm 25 Lương thực.');
    }

    function addClue(id, stage, title, detail) {
        if (!gameState.clues.some(c => c.id === id)) {
            gameState.clues.push({ id, stage, title, detail });
            SFX.clue();
            updateHUD();
            showToast(`Đã ghi vào Sổ Tay: ${title}`);
        }
    }

    function renderNotebook() {
        const list = document.getElementById('notebook-list');
        if (!list) return;
        list.textContent = '';

        if (gameState.clues.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'sb-so-trong';
            empty.textContent = 'Chưa có ghi chép nào trong Sổ Tay. Bạn hãy kiểm tra các hồ sơ và điểm khảo sát trên bản đồ.';
            list.appendChild(empty);
            return;
        }

        for (let s = 1; s <= 5; s++) {
            const stageClues = gameState.clues.filter(c => c.stage === s);
            if (stageClues.length === 0) continue;

            const section = document.createElement('section');
            section.className = 'sb-so-nhom';

            const heading = document.createElement('h3');
            heading.textContent = `Bước ${s}: ${LESSONS[s - 1].title}`;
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
        if (titleEl) titleEl.textContent = `Hoàn thành Bước ${stageNum}: ${lesson.title}`;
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
                ? `Tiến sang Bước ${stageNum + 1}: ${LESSONS[stageNum].title}`
                : 'Xem bản tóm tắt kết quả khảo sát';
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
        if (rankEl) rankEl.textContent = 'Bản tóm tắt kết quả khảo sát';
        if (statsEl) {
            statsEl.textContent = `Lương thực còn lại: ${gameState.stamina}/100. Ghi chép đã lưu: ${gameState.clues.length}. Số lần chọn sai: ${gameState.mistakes}.`;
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
                nameSpan.textContent = `Bước ${l.stage}: ${l.title}`;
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
