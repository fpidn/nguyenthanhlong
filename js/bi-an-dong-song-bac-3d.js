/*
 * © 2026 Nguyễn Thành Long (ga.edu.vn). Bảo lưu mọi quyền.
 * Vui lòng không sao chép, đăng lại hoặc bán khi chưa có đồng ý của tác giả.
 * Liên hệ: https://ga.edu.vn/lien-he.html
 */

(() => {
    'use strict';

    /* ============================================================================
       1. HẰNG SỐ HỆ TOẠ ĐỘ VÀ THAM SỐ HIỂN THỊ
    ============================================================================ */
    const RONG_2D = 1200;
    const CAO_2D = 820;
    const TAM_X_2D = RONG_2D / 2;
    const TAM_Y_2D = CAO_2D / 2;
    const TI_LE_3D = 30;

    const MIN_X_2D = 40;
    const MAX_X_2D = 1160;
    const MIN_Y_2D = 40;
    const MAX_Y_2D = 780;

    const BAN_KINH_NGUOI = 0.4;
    const RONG_DIEN_THOAI = 640;
    const MAU_NEN_MAC_DINH = 0x07130f;
    const MAU_DA_XEM_VONG = 0xa3e635;
    const MAU_DA_XEM_TRU = 0x84cc16;
    const DO_MO_CAY = 0.22;

    const KHOA_TEXTURE = [
        'map', 'alphaMap', 'aoMap', 'bumpMap', 'displacementMap',
        'emissiveMap', 'envMap', 'lightMap', 'metalnessMap',
        'normalMap', 'roughnessMap', 'specularMap'
    ];

    function doi2DSang3DX(x) {
        return (x - TAM_X_2D) / TI_LE_3D;
    }

    function doi2DSang3DZ(y) {
        return (y - TAM_Y_2D) / TI_LE_3D;
    }

    function doi3DSang2DX(x3) {
        return Math.max(MIN_X_2D, Math.min(MAX_X_2D, x3 * TI_LE_3D + TAM_X_2D));
    }

    function doi3DSang2DY(z3) {
        return Math.max(MIN_Y_2D, Math.min(MAX_Y_2D, z3 * TI_LE_3D + TAM_Y_2D));
    }

    function laDungChung(taiNguyen) {
        return Boolean(taiNguyen && taiNguyen.userData && taiNguyen.userData.dungChung === true);
    }

    function donMaterial(mat, daDon) {
        if (!mat || daDon.has(mat)) return;
        daDon.add(mat);
        if (laDungChung(mat)) return;
        for (let i = 0; i < KHOA_TEXTURE.length; i++) {
            const tex = mat[KHOA_TEXTURE[i]];
            if (tex && !daDon.has(tex)) {
                daDon.add(tex);
                if (!laDungChung(tex) && typeof tex.dispose === 'function') {
                    tex.dispose();
                }
            }
        }
        if (typeof mat.dispose === 'function') {
            mat.dispose();
        }
    }

    function donNhom(nhom) {
        if (!nhom) return;
        const daDon = new Set();
        nhom.traverse(obj => {
            if (obj.geometry && !daDon.has(obj.geometry)) {
                daDon.add(obj.geometry);
                if (!laDungChung(obj.geometry) && typeof obj.geometry.dispose === 'function') {
                    obj.geometry.dispose();
                }
            }
            if (obj.material) {
                if (Array.isArray(obj.material)) {
                    for (let i = 0; i < obj.material.length; i++) {
                        donMaterial(obj.material[i], daDon);
                    }
                } else {
                    donMaterial(obj.material, daDon);
                }
            }
        });
    }

    function taoTextureDomDom(THREE) {
        const c = document.createElement('canvas');
        c.width = 64;
        c.height = 64;
        const ctx = c.getContext('2d');
        if (ctx) {
            const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
            grad.addColorStop(0, 'rgba(255, 255, 232, 1)');
            grad.addColorStop(0.35, 'rgba(190, 242, 100, 0.72)');
            grad.addColorStop(0.7, 'rgba(163, 230, 53, 0.22)');
            grad.addColorStop(1, 'rgba(163, 230, 53, 0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, 64, 64);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.needsUpdate = true;
        return tex;
    }

    // Độ dày của sương phủ toàn cảnh, càng xa càng mờ
    const MAT_DO_SUONG = 0.021;
    const SO_DAI_SUONG = 30;

    // Tạo các dải sương mù mềm từ một ảnh loang vẽ sẵn
    function taoSuongMu(THREE) {
        const c = document.createElement('canvas');
        c.width = c.height = 128;
        const x = c.getContext('2d');
        [[64, 64, 62, 0.5], [44, 58, 40, 0.35], [84, 70, 40, 0.35]].forEach(o => {
            const g = x.createRadialGradient(o[0], o[1], 0, o[0], o[1], o[2]);
            g.addColorStop(0, 'rgba(255,255,255,' + o[3] + ')');
            g.addColorStop(0.5, 'rgba(255,255,255,' + o[3] * 0.42 + ')');
            g.addColorStop(1, 'rgba(255,255,255,0)');
            x.fillStyle = g;
            x.fillRect(0, 0, 128, 128);
        });
        const anh = new THREE.CanvasTexture(c);
        const geo = new THREE.PlaneGeometry(1, 1);
        const group = new THREE.Group();
        const dai = [];
        for (let i = 0; i < SO_DAI_SUONG; i++) {
            const mat = new THREE.MeshBasicMaterial({ map: anh, color: 0x7f9fb0, transparent: true, opacity: 0, depthWrite: false, fog: false });
            const m = new THREE.Mesh(geo, mat);
            const rong = 11 + (i * 7 % 10);
            m.rotation.x = -Math.PI / 2;
            m.rotation.z = (i * 1.7) % 0.8 - 0.4;
            m.scale.set(rong * 1.45, rong * 0.4, 1);
            m.position.y = 0.7 + (i % 5) * 0.32;
            m.renderOrder = 3;
            group.add(m);
            dai.push({
                m, mat,
                x: ((i * 0.618) % 1 - 0.5) * 58,
                z: ((i + 0.5) / SO_DAI_SUONG - 0.5) * 42,
                v: 0.22 + (i % 4) * 0.09,
                pha: i * 2.4,
                dam: 0.3 + (i % 3) * 0.09
            });
        }
        return { group, dai };
    }

    function capNhatSuongMu(suong, time, dungYen, player) {
        const t = dungYen ? 0 : time;
        const px = player ? doi2DSang3DX(player.x) : 0;
        const pz = player ? doi2DSang3DZ(player.y) : 0;
        for (let i = 0; i < suong.dai.length; i++) {
            const d = suong.dai[i];
            // Đi hết bản đồ thì vòng lại, mờ dần ở hai mép để không hiện đột ngột
            const x = ((d.x + t * d.v + 29) % 58 + 58) % 58 - 29;
            const z = d.z + Math.sin(t * 0.12 + d.pha) * 1.2;
            const mep = Math.min(1, (29 - Math.abs(x)) / 6);
            const gan = Math.min(1, Math.max(0, (Math.hypot(x - px, z - pz) - 3.5) / 7));
            d.m.position.x = x;
            d.m.position.z = z;
            d.mat.opacity = d.dam * mep * (0.12 + 0.88 * gan);
        }
    }

    function taoHeDomDom(THREE) {
        const soLuong = 76;
        const viTri = new Float32Array(soLuong * 3);
        const gocX = new Float32Array(soLuong);
        const gocY = new Float32Array(soLuong);
        const gocZ = new Float32Array(soLuong);
        const pha = new Float32Array(soLuong);
        const tocDo = new Float32Array(soLuong);

        for (let i = 0; i < soLuong; i++) {
            const bx = (Math.random() - 0.5) * 38;
            const by = 0.7 + Math.random() * 3.2;
            const bz = (Math.random() - 0.5) * 25.5;
            gocX[i] = bx;
            gocY[i] = by;
            gocZ[i] = bz;
            pha[i] = Math.random() * Math.PI * 2;
            tocDo[i] = 0.55 + Math.random() * 0.85;
            viTri[i * 3] = bx;
            viTri[i * 3 + 1] = by;
            viTri[i * 3 + 2] = bz;
        }

        const geo = new THREE.BufferGeometry();
        const thuocTinhViTri = new THREE.BufferAttribute(viTri, 3);
        geo.setAttribute('position', thuocTinhViTri);

        const texture = taoTextureDomDom(THREE);
        const mat = new THREE.PointsMaterial({
            color: 0xd9f99d,
            map: texture,
            size: 0.44,
            transparent: true,
            opacity: 0.82,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });

        const points = new THREE.Points(geo, mat);
        points.frustumCulled = false;

        return {
            points,
            geo,
            mat,
            texture,
            thuocTinhViTri,
            viTri,
            gocX,
            gocY,
            gocZ,
            pha,
            tocDo,
            soLuong
        };
    }

    function damBaoMaterialRieng(mesh, tapDaDung) {
        if (!mesh || !mesh.material || Array.isArray(mesh.material)) return null;
        const mat = mesh.material;
        if (laDungChung(mat) || tapDaDung.has(mat)) {
            const banSao = mat.clone();
            banSao.userData = Object.assign({}, mat.userData, { dungChung: false });
            mesh.material = banSao;
            return banSao;
        }
        tapDaDung.add(mat);
        return mat;
    }

    function kiemTraCayCheDiem(cay, camX, camY, camZ, tx, ty, tz, dangBiChe) {
        const vx = camX - tx;
        const vz = camZ - tz;
        const doDaiBinh = vx * vx + vz * vz;
        if (doDaiBinh < 1e-4) return false;

        const wx = cay.x - tx;
        const wz = cay.z - tz;
        const t = (wx * vx + wz * vz) / doDaiBinh;
        if (t <= 0.02 || t >= 0.98) return false;

        const chieuX = tx + t * vx;
        const chieuZ = tz + t * vz;
        const dx = cay.x - chieuX;
        const dz = cay.z - chieuZ;
        const nguong = (cay.r || 0.8) + (dangBiChe ? 1.05 : 0.9);
        if (dx * dx + dz * dz >= nguong * nguong) return false;

        const caoTia = ty + t * (camY - ty);
        const chieuCaoCay = typeof cay.cao === 'number' ? cay.cao : 4.0;
        return chieuCaoCay >= caoTia - 0.5;
    }

    /* ============================================================================
       2. KHỞI TẠO MÁY DỰNG HÌNH 3D (window.SB3D.tao)
    ============================================================================ */
    function tao(tuyChon) {
        const THREE = window.THREE;
        const CANH = window.SB3D_CANH;
        const khung = tuyChon && tuyChon.khung;
        if (!THREE || !CANH || !khung) return null;

        let renderer = null;
        let canvas = null;
        let lopNhan = null;

        try {
            const giamChuyenDongMacDinh = Boolean(tuyChon.giamChuyenDong);
            let giamChuyenDongHienTai = giamChuyenDongMacDinh;

            const rectBanDau = khung.getBoundingClientRect();
            let rongKhung = Math.max(1, Math.round(rectBanDau.width || khung.clientWidth || 800));
            let caoKhung = Math.max(1, Math.round(rectBanDau.height || khung.clientHeight || 600));
            let dangDienThoai = rongKhung < RONG_DIEN_THOAI;

            renderer = new THREE.WebGLRenderer({
                antialias: true,
                powerPreference: 'high-performance'
            });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dangDienThoai ? 1.5 : 2));
            renderer.setSize(rongKhung, caoKhung);
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = THREE.PCFSoftShadowMap;
            renderer.outputEncoding = THREE.sRGBEncoding;

            canvas = renderer.domElement;
            canvas.className = 'sb-canvas-3d';

            lopNhan = document.createElement('div');
            lopNhan.className = 'sb-lop-nhan';
            lopNhan.setAttribute('aria-hidden', 'true');
            lopNhan.style.pointerEvents = 'none';

            // Chèn canvas 3D và lớp nhãn ngay sau canvas 2D cũ (hoặc ở đầu khung) để overlay game tự phủ lên trên
            const canvasCu = khung.querySelector('#game-canvas');
            if (canvasCu && canvasCu.parentNode === khung) {
                khung.insertBefore(canvas, canvasCu.nextSibling);
                khung.insertBefore(lopNhan, canvas.nextSibling);
            } else {
                khung.insertBefore(lopNhan, khung.firstChild);
                khung.insertBefore(canvas, lopNhan);
            }

            const scene = new THREE.Scene();
            scene.background = new THREE.Color(MAU_NEN_MAC_DINH);
            scene.fog = new THREE.FogExp2(MAU_NEN_MAC_DINH, MAT_DO_SUONG);

            const camera = new THREE.PerspectiveCamera(45, rongKhung / caoKhung, 0.5, 180);
            let camDist = 15;
            let camHeight = 14;
            let camAngle = 0;
            let targetCamAngle = 0;
            let camFocusX = 0;
            let camFocusZ = 0;

            const raycaster = new THREE.Raycaster();

            // Rừng đêm: ánh sáng trời yếu, đèn lồng là nguồn sáng chính quanh nhân vật
            const hemiLight = new THREE.HemisphereLight(0x5b8c93, 0x0a1518, 0.27);
            scene.add(hemiLight);

            // Ánh trăng đi theo nhân vật để bóng luôn sắc nét quanh vùng chơi
            const moonLight = new THREE.DirectionalLight(0x8fbaff, 0.27);
            moonLight.position.set(14, 24, 12);
            moonLight.castShadow = true;
            const kichThuocBong = dangDienThoai ? 1024 : 2048;
            moonLight.shadow.mapSize.width = kichThuocBong;
            moonLight.shadow.mapSize.height = kichThuocBong;
            moonLight.shadow.camera.near = 1;
            moonLight.shadow.camera.far = 70;
            const bienBong = 22;
            moonLight.shadow.camera.left = -bienBong;
            moonLight.shadow.camera.right = bienBong;
            moonLight.shadow.camera.top = bienBong;
            moonLight.shadow.camera.bottom = -bienBong;
            moonLight.shadow.bias = -0.0004;
            moonLight.shadow.normalBias = 0.05;
            scene.add(moonLight);
            scene.add(moonLight.target);

            // Nhân vật 3D tạo bởi mô-đun cảnh
            const nhanVat = CANH.taoNhanVat(THREE) || {};
            if (nhanVat.group) {
                scene.add(nhanVat.group);
            }
            if (nhanVat.lanternLight) {
                nhanVat.lanternLight.intensity = 3.6;
                nhanVat.lanternLight.distance = 19;
            }
            const cuongDoDenGoc = nhanVat.lanternLight ? nhanVat.lanternLight.intensity : 2.6;

            // Vòng tròn mục tiêu trên mặt đất khi người chơi bấm di chuyển
            const vongMucTieuGeo = new THREE.RingGeometry(0.45, 0.65, 24);
            const vongMucTieuMat = new THREE.MeshBasicMaterial({
                color: 0xfacc15,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.86,
                depthWrite: false,
                fog: false
            });
            const vongMucTieu = new THREE.Mesh(vongMucTieuGeo, vongMucTieuMat);
            vongMucTieu.rotation.x = -Math.PI / 2;
            vongMucTieu.position.y = 0.07;
            vongMucTieu.visible = false;
            scene.add(vongMucTieu);

            // Đom đóm bay quanh bản đồ
            const domDom = taoHeDomDom(THREE);
            scene.add(domDom.points);

            // Các dải sương mù trôi là là trên mặt đất
            const suongMu = taoSuongMu(THREE);
            scene.add(suongMu.group);

            // Trạng thái màn hiện tại
            let stageGroup = null;
            let canhHienTai = null;
            let danhSachDiem = [];
            let danhSachCay = [];
            const boNhoMatMo = new Map();

            // Trạng thái nhân vật theo khung hình
            let prevPlayerX = 0;
            let prevPlayerZ = 0;
            let playerRotY = Math.PI;
            let targetPlayerRotY = Math.PI;
            let walkPhase = 0;
            let thoiGianNoiBo = 0;

            // Trạng thái chống kẹt vật cản
            let lastChinhTime = 0;
            let xuyenThoiGian = 0;
            let ketThoiGian = 0;
            let ketDistMin = Infinity;
            let ketTx = NaN;
            let ketTy = NaN;

            // Trạng thái vòng đời WebGL
            let daHuy = false;
            let matNguCanh = false;

            // Biến dùng lại để không cấp phát mỗi khung hình
            const projVec = new THREE.Vector3();
            const camFwd = new THREE.Vector3();
            const ndcVec = new THREE.Vector2();
            const nhanHien = [];
            const danhSachHit = [];

            function layBanSaoMo(matGoc) {
                if (!matGoc) return matGoc;
                let banSao = boNhoMatMo.get(matGoc);
                if (!banSao) {
                    banSao = matGoc.clone();
                    banSao.transparent = true;
                    banSao.opacity = DO_MO_CAY;
                    banSao.depthWrite = false;
                    banSao.userData = Object.assign({}, matGoc.userData, { dungChung: true });
                    boNhoMatMo.set(matGoc, banSao);
                }
                return banSao;
            }

            function datTrangThaiMoCay(cayEntry, biChe) {
                if (cayEntry.biChe === biChe) return;
                cayEntry.biChe = biChe;
                const meshes = cayEntry.meshes;
                for (let i = 0; i < meshes.length; i++) {
                    const m = meshes[i];
                    if (biChe) {
                        if (Array.isArray(m.matGoc)) {
                            if (!m.matMo) {
                                m.matMo = m.matGoc.map(layBanSaoMo);
                            }
                            m.mesh.material = m.matMo;
                        } else {
                            m.mesh.material = layBanSaoMo(m.matGoc);
                        }
                    } else {
                        m.mesh.material = m.matGoc;
                    }
                }
            }

            function capNhatThongSoCamera() {
                const tiLe = rongKhung / Math.max(1, caoKhung);
                const laManDoc = tiLe < 1;
                const fov = laManDoc ? 50 : 45;
                camera.fov = fov;

                if (laManDoc) {
                    // Lùi và nâng camera đủ để thấy bề ngang ít nhất 15 đơn vị trên màn hình dọc
                    const tanNuaFov = Math.tan(THREE.MathUtils.degToRad(fov * 0.5));
                    const khoangCachCan = 16.5 / (2 * tanNuaFov * Math.max(tiLe, 0.35));
                    const khoangCachGoc = Math.hypot(15, 13);
                    const heSo = Math.max(1, khoangCachCan / khoangCachGoc);
                    camDist = 15 * heSo;
                    camHeight = 14 * heSo;
                } else {
                    camDist = 16.5;
                    camHeight = 14.5;
                }

                // Dịch khung nhìn để nhân vật nằm hơi thấp hơn giữa khung, tránh bị HUD phía trên che
                const chieuCaoHud = rongKhung < RONG_DIEN_THOAI ? 150 : 70;
                const dichY = Math.max(caoKhung * 0.15, chieuCaoHud * 0.6);
                camera.setViewOffset(rongKhung, caoKhung, 0, -dichY, rongKhung, caoKhung);
            }

            function datCameraNgayTai(px, pz) {
                camFocusX = px;
                camFocusZ = pz;
                camAngle = targetCamAngle;
                camera.position.set(
                    camFocusX + Math.sin(camAngle) * camDist,
                    camHeight,
                    camFocusZ + Math.cos(camAngle) * camDist
                );
                camera.lookAt(camFocusX, 1.0, camFocusZ);
                moonLight.position.set(px + 14, 24, pz + 12);
                moonLight.target.position.set(px, 0, pz);
            }

            function donBoNhoMatMo() {
                boNhoMatMo.forEach(mat => {
                    if (mat && typeof mat.dispose === 'function') {
                        mat.dispose();
                    }
                });
                boNhoMatMo.clear();
            }

            function donManCu() {
                // Trả lại material gốc cho cây trước khi dọn để các material không dùng chung được dispose đúng
                for (let i = 0; i < danhSachCay.length; i++) {
                    datTrangThaiMoCay(danhSachCay[i], false);
                }
                donBoNhoMatMo();

                if (stageGroup) {
                    scene.remove(stageGroup);
                    donNhom(stageGroup);
                    stageGroup = null;
                }
                canhHienTai = null;
                danhSachDiem = [];
                danhSachCay = [];
                if (lopNhan) {
                    lopNhan.textContent = '';
                }
                vongMucTieu.visible = false;
            }

            function taoNhanHTML(obj) {
                const el = document.createElement('div');
                el.className = 'sb-nhan-3d';
                el.style.position = 'absolute';
                el.style.left = '0px';
                el.style.top = '0px';
                el.style.visibility = 'hidden';

                const iconSpan = document.createElement('span');
                iconSpan.setAttribute('aria-hidden', 'true');
                iconSpan.textContent = obj.icon || '';

                const textSpan = document.createElement('span');
                textSpan.textContent = obj.label || '';

                el.appendChild(iconSpan);
                el.appendChild(textSpan);
                lopNhan.appendChild(el);

                return { el, iconSpan, textSpan };
            }

            function doiKichThuoc(rong, cao) {
                if (daHuy || !rong || !cao || rong <= 0 || cao <= 0) return;
                const rMoi = Math.max(1, Math.round(rong));
                const cMoi = Math.max(1, Math.round(cao));
                const laDienThoaiMoi = rMoi < RONG_DIEN_THOAI;

                rongKhung = rMoi;
                caoKhung = cMoi;

                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, laDienThoaiMoi ? 1.5 : 2));
                renderer.setSize(rongKhung, caoKhung);
                capNhatThongSoCamera();

                if (laDienThoaiMoi !== dangDienThoai) {
                    dangDienThoai = laDienThoaiMoi;
                    const ktBong = dangDienThoai ? 1024 : 2048;
                    moonLight.shadow.mapSize.width = ktBong;
                    moonLight.shadow.mapSize.height = ktBong;
                    if (moonLight.shadow.map) {
                        moonLight.shadow.map.dispose();
                        moonLight.shadow.map = null;
                    }
                }

                // Cho phép đo lại kích thước nhãn sau khi khung thay đổi
                for (let i = 0; i < danhSachDiem.length; i++) {
                    danhSachDiem[i].labelW = 0;
                    danhSachDiem[i].labelH = 0;
                }
            }

            function taiMan(thamSo) {
                if (daHuy) return;
                donManCu();

                const stage = thamSo ? thamSo.stage : 1;
                const map = thamSo ? thamSo.map : null;
                const player = thamSo ? thamSo.player : null;

                stageGroup = new THREE.Group();
                scene.add(stageGroup);

                canhHienTai = CANH.dungMan(THREE, { stage, map, group: stageGroup }) || {};
                const mauNen = canhHienTai.mauNen !== undefined ? canhHienTai.mauNen : MAU_NEN_MAC_DINH;
                scene.background.set(mauNen);
                scene.fog.color.set(mauNen).convertSRGBToLinear();

                // Chuẩn bị danh sách cây có thể che nhân vật và điểm tương tác gần
                const cayRaw = Array.isArray(canhHienTai.cay) ? canhHienTai.cay : [];
                for (let i = 0; i < cayRaw.length; i++) {
                    const c = cayRaw[i];
                    if (!c || !c.group) continue;
                    const meshes = [];
                    c.group.traverse(child => {
                        if (child.isMesh && child.material) {
                            meshes.push({
                                mesh: child,
                                matGoc: child.material,
                                matMo: null
                            });
                        }
                    });
                    if (meshes.length > 0) {
                        danhSachCay.push({
                            x: c.x,
                            z: c.z,
                            r: typeof c.r === 'number' ? c.r : 0.8,
                            cao: typeof c.cao === 'number' ? c.cao : 4.0,
                            meshes,
                            biChe: false
                        });
                    }
                }

                // Tạo các điểm tương tác và nhãn HTML tương ứng
                const tapMatRing = new Set();
                const tapMatBeam = new Set();
                const interactables = map && Array.isArray(map.interactables) ? map.interactables : [];
                for (let i = 0; i < interactables.length; i++) {
                    const obj = interactables[i];
                    const diem = CANH.taoDiemTuongTac(THREE, obj, stage) || {};
                    if (diem.group && diem.group.parent !== stageGroup) {
                        stageGroup.add(diem.group);
                    }

                    const ringMat = damBaoMaterialRieng(diem.ring, tapMatRing);
                    const beamMat = damBaoMaterialRieng(diem.beam, tapMatBeam);
                    if (ringMat) ringMat.fog = false;
                    if (beamMat) beamMat.fog = false;

                    if (diem.hitMesh) {
                        diem.hitMesh.userData._sbObj = obj;
                    }

                    const hienBanDau = obj.unlocked !== false;
                    if (diem.group) {
                        diem.group.visible = hienBanDau;
                    }

                    const nhan = taoNhanHTML(obj);
                    const x3 = diem.group ? diem.group.position.x : doi2DSang3DX(obj.x);
                    const z3 = diem.group ? diem.group.position.z : doi2DSang3DZ(obj.y);

                    danhSachDiem.push({
                        obj,
                        group: diem.group || null,
                        ring: diem.ring || null,
                        beam: diem.beam || null,
                        prop: diem.prop || null,
                        hitMesh: diem.hitMesh || null,
                        labelY: typeof diem.labelY === 'number' ? diem.labelY : 2.95,
                        x3,
                        z3,
                        ringMat,
                        beamMat,
                        ringMauGoc: ringMat && ringMat.color ? ringMat.color.getHex() : 0x38bdf8,
                        beamMauGoc: beamMat && beamMat.color ? beamMat.color.getHex() : 0x7dd3fc,
                        propBaseY: diem.prop ? diem.prop.position.y : 0,
                        phase: x3 * 0.7 + z3 * 0.5,
                        ringScale: 1,
                        daXemCu: false,
                        nhanEl: nhan.el,
                        iconSpan: nhan.iconSpan,
                        textSpan: nhan.textSpan,
                        iconCu: obj.icon || '',
                        labelCu: obj.label || '',
                        labelW: 0,
                        labelH: 0,
                        nhanHienCu: false,
                        nhanXCu: NaN,
                        nhanYCu: NaN,
                        nhanDaXemCu: false,
                        nhanGanCu: false,
                        khungNhan: { it: null, distSq: 0, left: 0, top: 0, w: 0, h: 0 }
                    });
                }

                // Đặt nhân vật và camera ngay vào vị trí đầu màn, không trượt từ xa
                const px = player && typeof player.x === 'number' ? doi2DSang3DX(player.x) : 0;
                const pz = player && typeof player.y === 'number' ? doi2DSang3DZ(player.y) : doi2DSang3DZ(660);
                prevPlayerX = px;
                prevPlayerZ = pz;
                playerRotY = Math.PI;
                targetPlayerRotY = Math.PI;
                walkPhase = 0;

                if (nhanVat.group) {
                    nhanVat.group.position.set(px, 0, pz);
                    nhanVat.group.rotation.y = playerRotY;
                }
                if (nhanVat.leftLeg) nhanVat.leftLeg.rotation.x = 0;
                if (nhanVat.rightLeg) nhanVat.rightLeg.rotation.x = 0;
                if (nhanVat.leftArm) nhanVat.leftArm.rotation.x = 0;
                if (nhanVat.rightArm) nhanVat.rightArm.rotation.x = 0;

                // Đặt lại bộ đếm chống kẹt cho màn mới
                lastChinhTime = 0;
                xuyenThoiGian = 0;
                ketThoiGian = 0;
                ketDistMin = Infinity;
                ketTx = NaN;
                ketTy = NaN;

                // Đặt lại góc nhìn chuẩn hướng Bắc và đưa camera vào vị trí ngay lập tức
                camAngle = 0;
                targetCamAngle = 0;
                capNhatThongSoCamera();
                datCameraNgayTai(px, pz);
            }

            function ve(thamSo) {
                if (daHuy) return;

                // Đọc kích thước thực tế từ getBoundingClientRect trước khi ghi DOM để tránh layout thrash
                const rect = canvas.getBoundingClientRect();
                if (rect.width > 0 && rect.height > 0) {
                    const rw = Math.round(rect.width);
                    const rh = Math.round(rect.height);
                    if (rw !== rongKhung || rh !== caoKhung) {
                        doiKichThuoc(rw, rh);
                    }
                }

                // Đo kích thước các nhãn chưa được đo trong pha đọc
                for (let i = 0; i < danhSachDiem.length; i++) {
                    const it = danhSachDiem[i];
                    if (it.labelW === 0 && it.nhanEl) {
                        it.labelW = it.nhanEl.offsetWidth || 96;
                        it.labelH = it.nhanEl.offsetHeight || 26;
                    }
                }

                const ts = thamSo || {};
                const player = ts.player || null;
                const near = ts.near || null;
                const safeDt = Math.min(0.05, Math.max(0, typeof ts.dt === 'number' ? ts.dt : 0.016));
                thoiGianNoiBo += safeDt;
                const time = typeof ts.time === 'number' ? ts.time : thoiGianNoiBo;
                const giamCD = ts.giamChuyenDong !== undefined ? Boolean(ts.giamChuyenDong) : giamChuyenDongMacDinh;
                giamChuyenDongHienTai = giamCD;
                const dangChoi = ts.dangChoi !== false;

                // 1. Cập nhật cảnh động (lửa, khói, nước, đèn) khi không bật giảm chuyển động
                if (!giamCD && canhHienTai && typeof canhHienTai.capNhat === 'function') {
                    canhHienTai.capNhat(safeDt, time);
                }

                // 2. Cập nhật đom đóm quanh bản đồ
                if (!giamCD) {
                    const vt = domDom.viTri;
                    for (let i = 0; i < domDom.soLuong; i++) {
                        const t = time * domDom.tocDo[i] + domDom.pha[i];
                        vt[i * 3] = domDom.gocX[i] + Math.sin(t) * 0.7;
                        vt[i * 3 + 1] = domDom.gocY[i] + Math.sin(t * 1.4) * 0.35;
                        vt[i * 3 + 2] = domDom.gocZ[i] + Math.cos(t * 0.9) * 0.7;
                    }
                    domDom.thuocTinhViTri.needsUpdate = true;
                    domDom.mat.opacity = 0.68 + Math.sin(time * 2.2) * 0.18;
                } else {
                    domDom.mat.opacity = 0.72;
                }

                // Sương trôi chậm, tan bớt ở vùng đèn lồng chiếu tới
                capNhatSuongMu(suongMu, time, giamCD, player);

                // 3. Cập nhật nhân vật (vị trí, hướng quay mượt theo đường ngắn nhất, vung tay chân)
                let px = prevPlayerX;
                let pz = prevPlayerZ;
                if (player && typeof player.x === 'number' && typeof player.y === 'number') {
                    px = doi2DSang3DX(player.x);
                    pz = doi2DSang3DZ(player.y);
                }

                const dx = px - prevPlayerX;
                const dz = pz - prevPlayerZ;
                const buoc = Math.hypot(dx, dz);
                const dangDi = buoc > 0.002;

                if (dangDi) {
                    targetPlayerRotY = Math.atan2(dx, dz);
                }

                let lechGoc = targetPlayerRotY - playerRotY;
                while (lechGoc > Math.PI) lechGoc -= Math.PI * 2;
                while (lechGoc < -Math.PI) lechGoc += Math.PI * 2;
                if (giamCD) {
                    playerRotY = targetPlayerRotY;
                } else {
                    playerRotY += lechGoc * (1 - Math.exp(-14 * safeDt));
                }

                if (nhanVat.group) {
                    nhanVat.group.position.set(px, 0, pz);
                    nhanVat.group.rotation.y = playerRotY;
                }

                if (dangDi && !giamCD) {
                    walkPhase += safeDt * 11;
                    const swing = Math.sin(walkPhase) * 0.55;
                    if (nhanVat.leftLeg) nhanVat.leftLeg.rotation.x = swing;
                    if (nhanVat.rightLeg) nhanVat.rightLeg.rotation.x = -swing;
                    if (nhanVat.leftArm) nhanVat.leftArm.rotation.x = -swing * 0.7;
                    if (nhanVat.rightArm) nhanVat.rightArm.rotation.x = swing * 0.1;
                } else {
                    const heSoDung = giamCD ? 0 : Math.exp(-12 * safeDt);
                    if (nhanVat.leftLeg) nhanVat.leftLeg.rotation.x *= heSoDung;
                    if (nhanVat.rightLeg) nhanVat.rightLeg.rotation.x *= heSoDung;
                    if (nhanVat.leftArm) nhanVat.leftArm.rotation.x *= heSoDung;
                    if (nhanVat.rightArm) nhanVat.rightArm.rotation.x *= heSoDung;
                }

                if (nhanVat.lanternLight) {
                    nhanVat.lanternLight.intensity = giamCD
                        ? cuongDoDenGoc
                        : cuongDoDenGoc + Math.sin(time * 9) * 0.22;
                }

                prevPlayerX = px;
                prevPlayerZ = pz;

                // 4. Vòng mục tiêu tại player.target
                if (player && player.target && dangChoi) {
                    vongMucTieu.visible = true;
                    vongMucTieu.position.set(
                        doi2DSang3DX(player.target.x),
                        0.07,
                        doi2DSang3DZ(player.target.y)
                    );
                    const sMucTieu = giamCD ? 1 : 1 + Math.sin(time * 8) * 0.12;
                    vongMucTieu.scale.set(sMucTieu, sMucTieu, 1);
                } else {
                    vongMucTieu.visible = false;
                }

                // 5. Camera bám nhân vật và xoay 90 độ mượt (hoặc nhảy thẳng khi giảm chuyển động)
                if (giamCD) {
                    datCameraNgayTai(px, pz);
                } else {
                    const rotLerp = 1 - Math.exp(-8 * safeDt);
                    const posLerp = 1 - Math.exp(-7 * safeDt);
                    camAngle += (targetCamAngle - camAngle) * rotLerp;
                    camFocusX += (px - camFocusX) * posLerp;
                    camFocusZ += (pz - camFocusZ) * posLerp;

                    camera.position.set(
                        camFocusX + Math.sin(camAngle) * camDist,
                        camHeight,
                        camFocusZ + Math.cos(camAngle) * camDist
                    );
                    camera.lookAt(camFocusX, 1.0, camFocusZ);

                    moonLight.position.set(px + 14, 24, pz + 12);
                    moonLight.target.position.set(px, 0, pz);
                }

                camera.updateMatrixWorld();
                camera.getWorldDirection(camFwd);

                // 6. Làm mờ cây che nhân vật hoặc che điểm tương tác near
                const nearHien = near && near.unlocked !== false;
                const nearX = nearHien && typeof near.x === 'number' ? doi2DSang3DX(near.x) : 0;
                const nearZ = nearHien && typeof near.y === 'number' ? doi2DSang3DZ(near.y) : 0;
                const camX = camera.position.x;
                const camY = camera.position.y;
                const camZ = camera.position.z;

                for (let i = 0; i < danhSachCay.length; i++) {
                    const c = danhSachCay[i];
                    let biChe = kiemTraCayCheDiem(c, camX, camY, camZ, px, 1.1, pz, c.biChe);
                    if (!biChe && nearHien) {
                        biChe = kiemTraCayCheDiem(c, camX, camY, camZ, nearX, 1.0, nearZ, c.biChe);
                    }
                    datTrangThaiMoCay(c, biChe);
                }

                // 7. Cập nhật điểm tương tác (unlocked, visited, near, vật nổi) và chiếu nhãn HTML
                nhanHien.length = 0;
                const ringLerp = 1 - Math.exp(-12 * safeDt);

                for (let i = 0; i < danhSachDiem.length; i++) {
                    const it = danhSachDiem[i];
                    const obj = it.obj;
                    const hien = obj.unlocked !== false;

                    if (it.group && it.group.visible !== hien) {
                        it.group.visible = hien;
                    }

                    if (!hien) {
                        if (it.nhanHienCu) {
                            it.nhanEl.style.visibility = 'hidden';
                            it.nhanHienCu = false;
                        }
                        continue;
                    }

                    const daXem = Boolean(obj.visited);
                    const laGan = near === obj || Boolean(near && obj.id !== undefined && near.id === obj.id);

                    // Đổi màu xanh lục khi đã xem
                    if (daXem !== it.daXemCu) {
                        it.daXemCu = daXem;
                        if (it.ringMat && it.ringMat.color) {
                            it.ringMat.color.setHex(daXem ? MAU_DA_XEM_VONG : it.ringMauGoc);
                        }
                        if (it.beamMat && it.beamMat.color) {
                            it.beamMat.color.setHex(daXem ? MAU_DA_XEM_TRU : it.beamMauGoc);
                        }
                    }

                    // Vòng to hơn khi ở gần và xoay nhẹ
                    if (it.ring) {
                        const mucTieuScale = laGan ? 1.22 : 1.0;
                        it.ringScale = giamCD ? mucTieuScale : it.ringScale + (mucTieuScale - it.ringScale) * ringLerp;
                        it.ring.scale.set(it.ringScale, it.ringScale, it.ringScale);
                        if (!giamCD) {
                            it.ring.rotation.z += safeDt * (laGan ? 1.8 : 1.1);
                        }
                    }

                    // Vật phẩm nổi nhẹ khi không giảm chuyển động
                    if (it.prop) {
                        if (!giamCD) {
                            it.prop.position.y = it.propBaseY + Math.sin(time * 2.8 + it.phase) * 0.12;
                            it.prop.rotation.y += safeDt * 1.1;
                        } else {
                            it.prop.position.y = it.propBaseY;
                        }
                    }

                    // Cập nhật nội dung nhãn nếu game thay đổi text/icon động
                    const iconMoi = obj.icon || '';
                    const labelMoi = obj.label || '';
                    if (iconMoi !== it.iconCu) {
                        it.iconCu = iconMoi;
                        it.iconSpan.textContent = iconMoi;
                        it.labelW = 0;
                    }
                    if (labelMoi !== it.labelCu) {
                        it.labelCu = labelMoi;
                        it.textSpan.textContent = labelMoi;
                        it.labelW = 0;
                    }

                    // Cập nhật class da-xem và gan chỉ khi đổi
                    if (daXem !== it.nhanDaXemCu) {
                        it.nhanDaXemCu = daXem;
                        it.nhanEl.classList.toggle('da-xem', daXem);
                    }
                    if (laGan !== it.nhanGanCu) {
                        it.nhanGanCu = laGan;
                        it.nhanEl.classList.toggle('gan', laGan);
                    }

                    // Kiểm tra điểm nằm phía trước camera trước khi chiếu
                    const ox = it.group ? it.group.position.x : it.x3;
                    const oz = it.group ? it.group.position.z : it.z3;
                    const oy = it.labelY;
                    const dCamX = ox - camX;
                    const dCamY = oy - camY;
                    const dCamZ = oz - camZ;
                    const phiaTruoc = dCamX * camFwd.x + dCamY * camFwd.y + dCamZ * camFwd.z;

                    if (phiaTruoc <= 0.5) {
                        if (it.nhanHienCu) {
                            it.nhanEl.style.visibility = 'hidden';
                            it.nhanHienCu = false;
                        }
                        continue;
                    }

                    projVec.set(ox, oy, oz);
                    projVec.project(camera);

                    if (projVec.z < -1 || projVec.z > 1) {
                        if (it.nhanHienCu) {
                            it.nhanEl.style.visibility = 'hidden';
                            it.nhanHienCu = false;
                        }
                        continue;
                    }

                    const sx = (projVec.x * 0.5 + 0.5) * rongKhung;
                    const sy = (-projVec.y * 0.5 + 0.5) * caoKhung;
                    const w = it.labelW || 96;
                    const h = it.labelH || 26;

                    // Ẩn nhãn nếu điểm chiếu nằm ngoài khung
                    if (sx < -24 || sx > rongKhung + 24 || sy < 0 || sy > caoKhung + h + 16) {
                        if (it.nhanHienCu) {
                            it.nhanEl.style.visibility = 'hidden';
                            it.nhanHienCu = false;
                        }
                        continue;
                    }

                    // Kẹp nhãn luôn nằm trong bề ngang khung
                    const leNgang = 8;
                    const maxLeft = Math.max(leNgang, rongKhung - leNgang - w);
                    const left = Math.max(leNgang, Math.min(maxLeft, sx - w * 0.5));
                    const top = sy - h;

                    const kn = it.khungNhan;
                    kn.it = it;
                    kn.distSq = dCamX * dCamX + dCamY * dCamY + dCamZ * dCamZ;
                    kn.left = left;
                    kn.top = top;
                    kn.w = w;
                    kn.h = h;
                    nhanHien.push(kn);
                }

                // 8. Chống đè nhãn: giữ nhãn gần hơn, đẩy nhãn xa hơn lên trên cho hết đè
                if (nhanHien.length > 1) {
                    nhanHien.sort((a, b) => a.distSq - b.distSq);
                    const kheNgang = 6;
                    const kheDoc = 4;
                    for (let i = 1; i < nhanHien.length; i++) {
                        const a = nhanHien[i];
                        for (let luot = 0; luot < 6; luot++) {
                            let biDe = false;
                            for (let j = 0; j < i; j++) {
                                const b = nhanHien[j];
                                if (
                                    a.left < b.left + b.w + kheNgang &&
                                    a.left + a.w + kheNgang > b.left &&
                                    a.top < b.top + b.h + kheDoc &&
                                    a.top + a.h + kheDoc > b.top
                                ) {
                                    a.top = b.top - a.h - kheDoc;
                                    biDe = true;
                                }
                            }
                            if (!biDe) break;
                        }
                    }
                }

                // Ghi DOM nhãn bằng transform, chỉ cập nhật khi vị trí hoặc trạng thái đổi
                for (let i = 0; i < nhanHien.length; i++) {
                    const kn = nhanHien[i];
                    const it = kn.it;
                    const rx = Math.round(kn.left);
                    const ry = Math.round(kn.top);

                    if (rx !== it.nhanXCu || ry !== it.nhanYCu) {
                        it.nhanXCu = rx;
                        it.nhanYCu = ry;
                        it.nhanEl.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
                    }
                    if (!it.nhanHienCu) {
                        it.nhanHienCu = true;
                        it.nhanEl.style.visibility = 'visible';
                    }
                }

                // 9. Vẽ khung hình WebGL
                if (!matNguCanh) {
                    renderer.render(scene, camera);
                }
            }

            function bam(clientX, clientY) {
                if (daHuy || matNguCanh || !canhHienTai) return null;
                const rect = canvas.getBoundingClientRect();
                if (rect.width <= 0 || rect.height <= 0) return null;

                const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
                const ny = -((clientY - rect.top) / rect.height) * 2 + 1;
                if (nx < -1 || nx > 1 || ny < -1 || ny > 1) return null;

                ndcVec.set(nx, ny);
                camera.updateMatrixWorld();
                if (stageGroup) {
                    stageGroup.updateMatrixWorld(true);
                }
                raycaster.setFromCamera(ndcVec, camera);

                // Ưu tiên kiểm tra trúng hitMesh của các điểm tương tác đang hiện
                danhSachHit.length = 0;
                for (let i = 0; i < danhSachDiem.length; i++) {
                    const it = danhSachDiem[i];
                    if (it.obj.unlocked !== false && it.hitMesh) {
                        danhSachHit.push(it.hitMesh);
                    }
                }

                if (danhSachHit.length > 0) {
                    const ketQuaDiem = raycaster.intersectObjects(danhSachHit, false);
                    if (ketQuaDiem.length > 0) {
                        const objTrung = ketQuaDiem[0].object.userData._sbObj;
                        if (objTrung) return { obj: objTrung };
                    }
                }

                // Nếu không trúng điểm tương tác thì kiểm tra mặt đất
                if (canhHienTai.matDat) {
                    const ketQuaDat = raycaster.intersectObject(canhHienTai.matDat, false);
                    if (ketQuaDat.length > 0) {
                        const pt = ketQuaDat[0].point;
                        return {
                            x: doi3DSang2DX(pt.x),
                            y: doi3DSang2DY(pt.z)
                        };
                    }
                }

                return null;
            }

            function xoay(chieu) {
                if (daHuy) return;
                const huong = chieu < 0 ? -1 : 1;
                targetCamAngle += huong * (Math.PI / 2);
                if (giamChuyenDongHienTai) {
                    camAngle = targetCamAngle;
                }
            }

            function gocXoay() {
                return camAngle;
            }

            function chinhViTri(player) {
                if (daHuy || !player || !canhHienTai) return;
                const vatCan = canhHienTai.vatCan;
                if (!Array.isArray(vatCan) || vatCan.length === 0) return;

                const now = (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000;
                const dt = lastChinhTime > 0 ? Math.min(0.1, Math.max(0, now - lastChinhTime)) : 0;
                lastChinhTime = now;

                // Đang trong cửa sổ đi xuyên chống kẹt
                if (xuyenThoiGian > 0) {
                    xuyenThoiGian = Math.max(0, xuyenThoiGian - dt);
                    return;
                }

                let px = doi2DSang3DX(player.x);
                let pz = doi2DSang3DZ(player.y);
                let daDay = false;

                // Đẩy nhân vật ra khỏi từng vật cản hình tròn (2 lượt để trượt mượt ở góc giao)
                for (let luot = 0; luot < 2; luot++) {
                    let luotDay = false;
                    for (let i = 0; i < vatCan.length; i++) {
                        const vc = vatCan[i];
                        if (!vc) continue;
                        const minDist = (vc.r || 0) + BAN_KINH_NGUOI;
                        const dx = px - vc.x;
                        const dz = pz - vc.z;
                        const distSq = dx * dx + dz * dz;
                        if (distSq < minDist * minDist) {
                            let nx = 0;
                            let nz = 1;
                            let dist = 0;
                            if (distSq > 1e-8) {
                                dist = Math.sqrt(distSq);
                                nx = dx / dist;
                                nz = dz / dist;
                            }
                            const push = minDist - dist;
                            px += nx * push;
                            pz += nz * push;
                            luotDay = true;
                            daDay = true;
                        }
                    }
                    if (!luotDay) break;
                }

                if (daDay) {
                    player.x = doi3DSang2DX(px);
                    player.y = doi3DSang2DY(pz);
                }

                // Nếu đang di chuyển theo mục tiêu mà gần như không tiến thêm trong 0.7 giây thì cho đi xuyên 0.8 giây
                if (player.target && typeof player.target.x === 'number' && typeof player.target.y === 'number') {
                    const tx = player.target.x;
                    const ty = player.target.y;
                    const curDist = Math.hypot(tx - player.x, ty - player.y);

                    if (Number.isNaN(ketTx) || Math.hypot(tx - ketTx, ty - ketTy) > 10) {
                        ketTx = tx;
                        ketTy = ty;
                        ketDistMin = curDist;
                        ketThoiGian = 0;
                    } else if (curDist < ketDistMin - 6) {
                        ketDistMin = curDist;
                        ketThoiGian = 0;
                    } else {
                        ketThoiGian += dt;
                        if (ketThoiGian >= 0.7) {
                            xuyenThoiGian = 0.8;
                            ketThoiGian = 0;
                            ketDistMin = curDist;
                        }
                    }
                } else {
                    ketThoiGian = 0;
                    ketTx = NaN;
                    ketTy = NaN;
                    ketDistMin = Infinity;
                }
            }

            function xuLyMatNguCanh(e) {
                if (e && typeof e.preventDefault === 'function') {
                    e.preventDefault();
                }
                matNguCanh = true;
                if (typeof may.khiMatNguCanh === 'function') {
                    try {
                        may.khiMatNguCanh(e);
                    } catch (err) {}
                }
            }

            canvas.addEventListener('webglcontextlost', xuLyMatNguCanh, false);

            function huy() {
                if (daHuy) return;
                daHuy = true;

                canvas.removeEventListener('webglcontextlost', xuLyMatNguCanh, false);
                donManCu();

                if (nhanVat.group) {
                    scene.remove(nhanVat.group);
                    donNhom(nhanVat.group);
                }

                scene.remove(vongMucTieu);
                vongMucTieuGeo.dispose();
                vongMucTieuMat.dispose();

                scene.remove(domDom.points);
                domDom.geo.dispose();
                domDom.mat.dispose();
                domDom.texture.dispose();
                scene.remove(suongMu.group);
                suongMu.dai.forEach((d, i) => {
                    if (i === 0) {
                        d.m.geometry.dispose();
                        d.mat.map.dispose();
                    }
                    d.mat.dispose();
                });

                if (moonLight.shadow && moonLight.shadow.map) {
                    moonLight.shadow.map.dispose();
                }

                renderer.dispose();
                if (renderer.renderLists && typeof renderer.renderLists.dispose === 'function') {
                    renderer.renderLists.dispose();
                }

                if (canvas.parentNode) {
                    canvas.parentNode.removeChild(canvas);
                }
                if (lopNhan.parentNode) {
                    lopNhan.parentNode.removeChild(lopNhan);
                }
            }

            // Cấu hình camera ban đầu
            capNhatThongSoCamera();
            datCameraNgayTai(0, 0);

            const may = {
                canvas,
                lopNhan,
                taiMan,
                ve,
                doiKichThuoc,
                bam,
                xoay,
                gocXoay,
                chinhViTri,
                khiMatNguCanh: null,
                huy
            };

            return may;
        } catch (err) {
            try {
                if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
                if (lopNhan && lopNhan.parentNode) lopNhan.parentNode.removeChild(lopNhan);
                if (renderer) renderer.dispose();
            } catch (e) {}
            return null;
        }
    }

    window.SB3D = { tao };
})();
