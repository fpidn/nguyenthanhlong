/*
 * © 2026 Nguyễn Thành Long (ga.edu.vn). Bảo lưu mọi quyền.
 * Vui lòng không sao chép, đăng lại hoặc bán khi chưa có đồng ý của tác giả.
 * Liên hệ: https://ga.edu.vn/lien-he.html
 */
/* Mô hình và cảnh 3D của game "Bí ẩn dòng sông bạc". Dùng chung cho bản tiếng Việt và tiếng Anh. */
(() => {
'use strict';

/* ============================================================================
   1. BỘ NHỚ ĐỆM HÌNH KHỐI, VẬT LIỆU VÀ GỘP VẬT TĨNH
============================================================================ */
let THREE = null;
let flickeringLights = [];
let animatedFlames = [];
let animatedParticles = [];
const kho = new Map();

function nho(khoa, tao) {
    if (!kho.has(khoa)) {
        const v = tao();
        v.userData = Object.assign({}, v.userData, { dungChung: true });
        kho.set(khoa, v);
    }
    return kho.get(khoa);
}

// Hình khối dùng chung theo loại và kích thước
function hh(loai, ...so) {
    return nho(loai + so.join(','), () => new THREE[loai](...so));
}

// Đổi màu sang không gian tuyến tính vì máy vẽ xuất sRGB
function tuyenTinh(mat) {
    if (mat.color) mat.color.convertSRGBToLinear();
    if (mat.emissive) mat.emissive.convertSRGBToLinear();
    return mat;
}

function vl(ts) {
    return nho('s' + JSON.stringify(ts), () => tuyenTinh(new THREE.MeshStandardMaterial(ts)));
}

function vlb(ts) {
    return nho('b' + JSON.stringify(ts), () => tuyenTinh(new THREE.MeshBasicMaterial(ts)));
}

function vlGop(haiMat) {
    return nho('gop' + haiMat, () => new THREE.MeshStandardMaterial({
        vertexColors: true, roughness: 0.9, flatShading: true,
        side: haiMat ? THREE.DoubleSide : THREE.FrontSide
    }));
}

function laTinh(m, dong) {
    const v = m.material;
    return m.isMesh && !m.isInstancedMesh && !dong.has(m) && v.isMeshStandardMaterial && !v.transparent &&
        !v.map && !v.vertexColors && v.emissive.getHex() === 0;
}

// Gộp mọi khối tĩnh trong nhóm thành một lưới có màu ở đỉnh để máy yếu vẽ nhanh hơn
function gop(g) {
    const dong = new Set([...animatedFlames, ...animatedParticles].map(a => a.mesh));
    g.updateMatrixWorld(true);
    const nguoc = new THREE.Matrix4().copy(g.matrixWorld).invert();
    const thung = [[], []];
    g.traverse(m => {
        if (m.isMesh && laTinh(m, dong)) thung[m.material.side === THREE.DoubleSide ? 1 : 0].push(m);
    });
    const mt = new THREE.Matrix4();
    thung.forEach((ds, haiMat) => {
        if (!ds.length) return;
        const viTri = [];
        const mau = [];
        ds.forEach(m => {
            const geo = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone());
            mt.multiplyMatrices(nguoc, m.matrixWorld);
            geo.applyMatrix4(mt);
            const p = geo.attributes.position.array;
            const c = m.material.color;
            for (let i = 0; i < p.length; i += 3) {
                viTri.push(p[i], p[i + 1], p[i + 2]);
                mau.push(c.r, c.g, c.b);
            }
            geo.dispose();
            m.parent.remove(m);
        });
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(viTri, 3));
        geo.setAttribute('color', new THREE.Float32BufferAttribute(mau, 3));
        geo.computeVertexNormals();
        const luoi = new THREE.Mesh(geo, vlGop(haiMat));
        luoi.castShadow = true;
        luoi.receiveShadow = true;
        g.add(luoi);
    });
    return g;
}

// Số giả ngẫu nhiên cố định theo vị trí, để cảnh không đổi giữa các lần vẽ
function so(x, z, k = 0) {
    const s = Math.sin(x * 12.9898 + z * 78.233 + k * 37.719) * 43758.5453;
    return s - Math.floor(s);
}

function bongChan(radius) {
    const mesh = new THREE.Mesh(hh('PlaneGeometry', radius * 2, radius * 2), nho('bongChan', () => {
        const c = document.createElement('canvas');
        c.width = c.height = 128;
        const x = c.getContext('2d');
        const gr = x.createRadialGradient(64, 64, 6, 64, 64, 62);
        gr.addColorStop(0, 'rgba(0,0,0,0.48)');
        gr.addColorStop(0.55, 'rgba(0,0,0,0.22)');
        gr.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = gr;
        x.fillRect(0, 0, 128, 128);
        return new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false });
    }));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.13;
    return mesh;
}
const createContactShadow = bongChan;

/* ============================================================================
   2. MÔ HÌNH LOW-POLY
============================================================================ */
function taoNguoiChoi() {
    const g = new THREE.Group();
    g.add(createContactShadow(0.88));

    const matCoat = vl({ color: 0xb67b43, roughness: 0.85, flatShading: true });
    const matCollar = vl({ color: 0x7c4d25, roughness: 0.9, flatShading: true });
    const matPants = vl({ color: 0x3b4d3f, roughness: 0.9, flatShading: true });
    const matBoots = vl({ color: 0x3e2723, roughness: 0.9, flatShading: true });
    const matSkin = vl({ color: 0xf2c9a0, roughness: 0.7, flatShading: true });
    const matHat = vl({ color: 0x6b4423, roughness: 0.85, flatShading: true });
    const matBelt = vl({ color: 0x2e1c11, roughness: 0.8, flatShading: true });
    const matGold = vl({ color: 0xf59e0b, roughness: 0.4, metalness: 0.6, flatShading: true });
    const matPack = vl({ color: 0x4b5d32, roughness: 0.9, flatShading: true });
    const matMatRoll = vl({ color: 0xc2410c, roughness: 0.85, flatShading: true });
    const matIron = vl({ color: 0x263238, roughness: 0.5, metalness: 0.6, flatShading: true });

    // Thân áo khoác + cổ áo + thắt lưng khóa vàng
    const torso = new THREE.Mesh(hh('BoxGeometry', 0.76, 0.96, 0.46), matCoat);
    torso.position.y = 1.26;
    torso.castShadow = true;
    torso.receiveShadow = true;
    g.add(torso);

    const collar = new THREE.Mesh(hh('BoxGeometry', 0.62, 0.14, 0.48), matCollar);
    collar.position.set(0, 1.72, 0.02);
    g.add(collar);

    const belt = new THREE.Mesh(hh('BoxGeometry', 0.8, 0.14, 0.5), matBelt);
    belt.position.y = 0.92;
    g.add(belt);

    const buckle = new THREE.Mesh(hh('BoxGeometry', 0.18, 0.14, 0.08), matGold);
    buckle.position.set(0, 0.92, 0.25);
    g.add(buckle);

    // Ba lô 2 ngăn + cuộn thảm ngủ buộc ngang phía sau
    const packMain = new THREE.Mesh(hh('BoxGeometry', 0.56, 0.7, 0.3), matPack);
    packMain.position.set(0, 1.32, -0.36);
    packMain.castShadow = true;
    packMain.receiveShadow = true;
    g.add(packMain);

    const packPocket = new THREE.Mesh(hh('BoxGeometry', 0.42, 0.34, 0.14), matCollar);
    packPocket.position.set(0, 1.16, -0.54);
    g.add(packPocket);

    const sleepingRoll = new THREE.Mesh(hh('CylinderGeometry', 0.13, 0.13, 0.64, 8), matMatRoll);
    sleepingRoll.rotation.z = Math.PI / 2;
    sleepingRoll.position.set(0, 1.74, -0.36);
    sleepingRoll.castShadow = true;
    sleepingRoll.receiveShadow = true;
    g.add(sleepingRoll);

    // Đầu + khuôn mặt (mắt, mũi)
    const head = new THREE.Mesh(hh('BoxGeometry', 0.5, 0.5, 0.5), matSkin);
    head.position.y = 2.0;
    head.castShadow = true;
    head.receiveShadow = true;
    g.add(head);

    const eyeMat = vlb({ color: 0x1e293b });
    const eyeL = new THREE.Mesh(hh('BoxGeometry', 0.07, 0.07, 0.05), eyeMat);
    eyeL.position.set(-0.11, 2.04, 0.24);
    g.add(eyeL);
    const eyeR = new THREE.Mesh(hh('BoxGeometry', 0.07, 0.07, 0.05), eyeMat);
    eyeR.position.set(0.11, 2.04, 0.24);
    g.add(eyeR);
    const nose = new THREE.Mesh(hh('BoxGeometry', 0.07, 0.09, 0.08), matSkin);
    nose.position.set(0, 1.96, 0.26);
    g.add(nose);

    // Mũ thám hiểm rộng vành có dây đai
    const brim = new THREE.Mesh(hh('CylinderGeometry', 0.58, 0.64, 0.07, 10), matHat);
    brim.position.y = 2.26;
    brim.castShadow = true;
    brim.receiveShadow = true;
    g.add(brim);

    const hatBand = new THREE.Mesh(hh('CylinderGeometry', 0.35, 0.37, 0.1, 8), matBelt);
    hatBand.position.y = 2.33;
    g.add(hatBand);

    const crown = new THREE.Mesh(hh('CylinderGeometry', 0.28, 0.35, 0.26, 8), matHat);
    crown.position.y = 2.48;
    crown.castShadow = true;
    crown.receiveShadow = true;
    g.add(crown);

    // Chân trái & phải có trục xoay + đôi ủng nâu chạm chính xác mặt đất y = 0
    const createLeg = (xOff) => {
        const pivot = new THREE.Group();
        pivot.position.set(xOff, 0.81, 0);
        const leg = new THREE.Mesh(hh('BoxGeometry', 0.24, 0.56, 0.26), matPants);
        leg.position.y = -0.28;
        leg.castShadow = true;
        leg.receiveShadow = true;
        pivot.add(leg);
        const boot = new THREE.Mesh(hh('BoxGeometry', 0.26, 0.26, 0.34), matBoots);
        boot.position.set(0, -0.68, 0.04);
        boot.castShadow = true;
        boot.receiveShadow = true;
        pivot.add(boot);
        g.add(pivot);
        return pivot;
    };
    const leftLeg = createLeg(-0.2);
    const rightLeg = createLeg(0.2);

    // Tay trái có trục xoay
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.5, 1.62, 0);
    const lArmMesh = new THREE.Mesh(hh('BoxGeometry', 0.2, 0.68, 0.22), matCoat);
    lArmMesh.position.y = -0.32;
    lArmMesh.castShadow = true;
    lArmMesh.receiveShadow = true;
    leftArm.add(lArmMesh);
    const lHand = new THREE.Mesh(hh('BoxGeometry', 0.16, 0.16, 0.16), matSkin);
    lHand.position.y = -0.68;
    leftArm.add(lHand);
    g.add(leftArm);

    // Tay phải cầm ĐÈN LỒNG CHI TIẾT (tắt castShadow trên khung & ánh sáng đèn lồng để không tạo bóng méo)
    const rightArm = new THREE.Group();
    rightArm.position.set(0.5, 1.62, 0);
    const rArmMesh = new THREE.Mesh(hh('BoxGeometry', 0.2, 0.66, 0.22), matCoat);
    rArmMesh.position.set(0, -0.26, 0.14);
    rArmMesh.rotation.x = -0.55;
    rArmMesh.castShadow = true;
    rArmMesh.receiveShadow = true;
    rightArm.add(rArmMesh);

    const lanternGroup = new THREE.Group();
    lanternGroup.position.set(0, -0.52, 0.42);
    const lanternCap = new THREE.Mesh(hh('ConeGeometry', 0.2, 0.14, 6), matIron);
    lanternCap.position.y = 0.2;
    lanternCap.castShadow = false;
    lanternGroup.add(lanternCap);
    const lanternBase = new THREE.Mesh(hh('CylinderGeometry', 0.16, 0.18, 0.08, 6), matIron);
    lanternBase.position.y = -0.18;
    lanternBase.castShadow = false;
    lanternGroup.add(lanternBase);
    const lanternGlass = new THREE.Mesh(
        hh('CylinderGeometry', 0.12, 0.11, 0.3, 6),
        vl({ color: 0xffef9f, emissive: 0xffb703, emissiveIntensity: 2.4 })
    );
    lanternGlass.castShadow = false;
    lanternGroup.add(lanternGlass);
    // 4 thanh khung sắt quanh lồng kính
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const bar = new THREE.Mesh(hh('BoxGeometry', 0.025, 0.34, 0.025), matIron);
        bar.position.set(Math.cos(a) * 0.14, 0, Math.sin(a) * 0.14);
        bar.castShadow = false;
        lanternGroup.add(bar);
    }
    const lanternLight = new THREE.PointLight(0xffb74d, 2.8, 18, 1.35);
    lanternLight.position.set(0, 0.1, 0.1);
    lanternLight.castShadow = false;
    lanternGroup.add(lanternLight);

    rightArm.add(lanternGroup);
    g.add(rightArm);

    g.children.slice().forEach(c => { if (c.isGroup) gop(c); });
    return { group: g, leftLeg, rightLeg, leftArm, rightArm, lanternLight };
}

// 1. LỀU TRẠI THÁM HIỂM CHI TIẾT (Mái A 2 lớp, sống nóc gỗ, 4 dây neo + cọc, cửa vén mở, túi ngủ, đèn pin, thùng tiếp tế)
function createDetailedTent(parent, x, z, rotY = 0) {
    const g = new THREE.Group();
    const matCanvasOut = vl({ color: 0xc26d3a, roughness: 0.9, flatShading: true, side: THREE.DoubleSide });
    const matCanvasIn = vl({ color: 0x8c4720, roughness: 0.95, flatShading: true, side: THREE.DoubleSide });
    const matWood = vl({ color: 0x5c3d24, roughness: 0.9, flatShading: true });
    const matRope = vl({ color: 0xd6c7a1, roughness: 0.9 });
    const matFloor = vl({ color: 0x2d3b32, roughness: 0.95 });

    // Tấm bạt lót sàn
    const floor = new THREE.Mesh(hh('BoxGeometry', 2.8, 0.06, 3.4), matFloor);
    floor.position.y = 0.03;
    floor.receiveShadow = true;
    g.add(floor);

    // 2 cọc chống chính & sống nóc gỗ
    const poleF = new THREE.Mesh(hh('CylinderGeometry', 0.06, 0.07, 2.35, 6), matWood);
    poleF.position.set(0, 1.18, 1.6);
    poleF.castShadow = true;
    g.add(poleF);

    const poleB = new THREE.Mesh(hh('CylinderGeometry', 0.06, 0.07, 2.35, 6), matWood);
    poleB.position.set(0, 1.18, -1.6);
    poleB.castShadow = true;
    g.add(poleB);

    const ridge = new THREE.Mesh(hh('CylinderGeometry', 0.065, 0.065, 3.55, 6), matWood);
    ridge.rotation.x = Math.PI / 2;
    ridge.position.set(0, 2.32, 0);
    ridge.castShadow = true;
    g.add(ridge);

    // Mái chữ A 2 lớp (trái & phải)
    const roofGeo = hh('BoxGeometry', 2.75, 0.07, 3.45);
    const roofL = new THREE.Mesh(roofGeo, matCanvasOut);
    roofL.position.set(-0.76, 1.18, 0);
    roofL.rotation.z = 0.96;
    roofL.castShadow = true;
    roofL.receiveShadow = true;
    g.add(roofL);

    const roofR = new THREE.Mesh(roofGeo, matCanvasOut);
    roofR.position.set(0.76, 1.18, 0);
    roofR.rotation.z = -0.96;
    roofR.castShadow = true;
    roofR.receiveShadow = true;
    g.add(roofR);

    // Mái phủ phụ lớp 2 trên đỉnh
    const flyL = new THREE.Mesh(hh('BoxGeometry', 1.5, 0.05, 3.55), matCanvasIn);
    flyL.position.set(-0.46, 1.72, 0);
    flyL.rotation.z = 0.96;
    g.add(flyL);
    const flyR = new THREE.Mesh(hh('BoxGeometry', 1.5, 0.05, 3.55), matCanvasIn);
    flyR.position.set(0.46, 1.72, 0);
    flyR.rotation.z = -0.96;
    g.add(flyR);

    // Vách sau tam giác
    const backWall = new THREE.Mesh(hh('ConeGeometry', 1.45, 2.25, 3), matCanvasIn);
    backWall.position.set(0, 1.12, -1.62);
    backWall.scale.set(1.0, 1.0, 0.1);
    g.add(backWall);

    // 2 vạt cửa lều vén mở sang hai bên
    const flapL = new THREE.Mesh(hh('BoxGeometry', 0.7, 1.65, 0.06), matCanvasIn);
    flapL.position.set(-1.12, 0.9, 1.68);
    flapL.rotation.y = 0.55;
    flapL.rotation.z = 0.25;
    g.add(flapL);

    const flapR = new THREE.Mesh(hh('BoxGeometry', 0.7, 1.65, 0.06), matCanvasIn);
    flapR.position.set(1.12, 0.9, 1.68);
    flapR.rotation.y = -0.55;
    flapR.rotation.z = -0.25;
    g.add(flapR);

    // 4 dây neo căng chéo xuống 4 cọc gỗ cắm đất
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
        const stake = new THREE.Mesh(hh('CylinderGeometry', 0.04, 0.02, 0.4, 5), matWood);
        stake.position.set(sx * 2.1, 0.16, sz * 1.45);
        stake.rotation.z = sx * -0.25;
        g.add(stake);

        const rope = new THREE.Mesh(hh('CylinderGeometry', 0.015, 0.015, 1.1, 4), matRope);
        rope.position.set(sx * 1.72, 0.58, sz * 1.45);
        rope.rotation.z = sx * 0.72;
        g.add(rope);
    });

    // Bên trong lều: túi ngủ cuộn & đèn pin nhỏ phát sáng
    const sleepBag = new THREE.Mesh(
        hh('CylinderGeometry', 0.24, 0.24, 1.15, 8),
        vl({ color: 0x2563eb, roughness: 0.85, flatShading: true })
    );
    sleepBag.rotation.z = Math.PI / 2;
    sleepBag.position.set(-0.35, 0.28, -0.3);
    g.add(sleepBag);

    const pillow = new THREE.Mesh(
        hh('BoxGeometry', 0.55, 0.16, 0.38),
        vl({ color: 0xfef3c7, roughness: 0.9 })
    );
    pillow.position.set(0.45, 0.14, -0.6);
    g.add(pillow);

    const flashlight = new THREE.Mesh(
        hh('CylinderGeometry', 0.06, 0.05, 0.28, 6),
        vl({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 1.2 })
    );
    flashlight.rotation.x = Math.PI / 2;
    flashlight.position.set(0.45, 0.12, 0.65);
    g.add(flashlight);

    // Bên cạnh lều: Thùng gỗ tiếp tế + Bình nước dã chiến
    const crate = new THREE.Mesh(
        hh('BoxGeometry', 0.85, 0.75, 0.85),
        vl({ color: 0x7c4d2b, roughness: 0.9, flatShading: true })
    );
    crate.position.set(2.35, 0.38, 0.6);
    crate.rotation.y = 0.2;
    crate.castShadow = true;
    crate.receiveShadow = true;
    g.add(crate);

    const canteen = new THREE.Mesh(
        hh('CylinderGeometry', 0.18, 0.2, 0.42, 8),
        vl({ color: 0x4d7c0f, roughness: 0.7, flatShading: true })
    );
    canteen.position.set(2.35, 0.96, 0.6);
    g.add(canteen);

    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    parent.add(g);
    return g;
}

// 2. LỬA TRẠI SỐNG ĐỘNG (10 đá cuội, than hồng, 6 khúc củi, giá 3 chân treo ấm sắt, 6 lưỡi lửa 3 lớp, tia lửa & khói, 2 ghế gỗ)
function createDetailedCampfire(parent, x, z) {
    const g = new THREE.Group();
    const matWood = vl({ color: 0x4a2e1b, roughness: 0.95, flatShading: true });
    const matIron = vl({ color: 0x26292e, roughness: 0.5, metalness: 0.7, flatShading: true });

    // Vòng 10 viên đá cuội gồ ghề nhiều kích cỡ
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const r = 0.95 + (i % 2) * 0.08;
        const stone = new THREE.Mesh(
            hh('DodecahedronGeometry', 0.24 + (i % 3) * 0.06, 0),
            vl({ color: i % 2 === 0 ? 0x57534e : 0x44403c, roughness: 0.95, flatShading: true })
        );
        stone.position.set(Math.cos(a) * r, 0.16, Math.sin(a) * r);
        stone.rotation.set(i, i * 0.7, 0);
        stone.castShadow = true;
        g.add(stone);
    }

    // Lớp tro & than hồng phát sáng ở lõi
    const coalBed = new THREE.Mesh(
        hh('CylinderGeometry', 0.75, 0.85, 0.12, 8),
        vl({ color: 0x29150c, emissive: 0xdc2626, emissiveIntensity: 1.1, flatShading: true })
    );
    coalBed.position.y = 0.06;
    g.add(coalBed);

    // 6 khúc củi xếp chéo hình chóp
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const log = new THREE.Mesh(hh('CylinderGeometry', 0.08, 0.1, 1.15, 6), matWood);
        log.position.set(Math.cos(a) * 0.28, 0.28, Math.sin(a) * 0.28);
        log.rotation.z = Math.cos(a) * 0.65;
        log.rotation.x = -Math.sin(a) * 0.65;
        log.castShadow = true;
        g.add(log);
    }

    // Giá 3 chân (tripod) bằng cành cây + Ấm sắt treo
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.3;
        const pole = new THREE.Mesh(hh('CylinderGeometry', 0.04, 0.055, 2.35, 5), matWood);
        pole.position.set(Math.cos(a) * 0.55, 1.05, Math.sin(a) * 0.55);
        pole.rotation.z = Math.cos(a) * 0.45;
        pole.rotation.x = -Math.sin(a) * 0.45;
        pole.castShadow = true;
        g.add(pole);
    }
    const chain = new THREE.Mesh(hh('CylinderGeometry', 0.015, 0.015, 0.65, 4), matIron);
    chain.position.set(0, 1.65, 0);
    g.add(chain);

    const kettle = new THREE.Mesh(hh('SphereGeometry', 0.28, 8, 6), matIron);
    kettle.scale.set(1.0, 0.82, 1.0);
    kettle.position.set(0, 1.25, 0);
    kettle.castShadow = true;
    g.add(kettle);
    const kettleLid = new THREE.Mesh(hh('CylinderGeometry', 0.14, 0.18, 0.08, 7), matIron);
    kettleLid.position.set(0, 1.48, 0);
    g.add(kettleLid);

    // 6 lưỡi lửa 3 lớp màu (vàng trắng, cam rực, đỏ) nhấp nhô lệch pha
    const flameColors = [
        { c: 0xfff7ad, e: 0xfef08a, r: 0.22, h: 0.72, ox: 0, oz: 0 },
        { c: 0xff9f1c, e: 0xff7b00, r: 0.28, h: 0.95, ox: 0.14, oz: 0.08 },
        { c: 0xff7b00, e: 0xf97316, r: 0.26, h: 0.88, ox: -0.15, oz: 0.1 },
        { c: 0xef4444, e: 0xdc2626, r: 0.22, h: 0.78, ox: 0.06, oz: -0.16 },
        { c: 0xfb923c, e: 0xea580c, r: 0.2, h: 0.7, ox: -0.12, oz: -0.12 },
        { c: 0xfef08a, e: 0xfacc15, r: 0.16, h: 0.58, ox: 0.08, oz: 0.14 }
    ];
    flameColors.forEach((fc, idx) => {
        const tongue = new THREE.Mesh(
            hh('ConeGeometry', fc.r, fc.h, 5),
            vl({ color: fc.c, emissive: fc.e, emissiveIntensity: 2.3, flatShading: true })
        );
        tongue.position.set(fc.ox, 0.35 + fc.h * 0.4, fc.oz);
        g.add(tongue);
        animatedFlames.push({ mesh: tongue, baseY: tongue.position.y, phase: idx * 1.15, speed: 10 + idx * 1.7 });
    });

    // Hệ thống hạt tia lửa (embers) & khói mờ bay xoắn lên cao
    for (let i = 0; i < 8; i++) {
        const ember = new THREE.Mesh(
            hh('BoxGeometry', 0.06, 0.06, 0.06),
            vlb({ color: i % 2 === 0 ? 0xfef08a : 0xf97316 })
        );
        g.add(ember);
        animatedParticles.push({
            mesh: ember, type: 'ember',
            baseX: 0, baseZ: 0, yOffset: Math.random() * 2.5, maxH: 2.8,
            speed: 0.9 + Math.random() * 0.7, phase: Math.random() * 6.28, radius: 0.32
        });
    }
    for (let i = 0; i < 5; i++) {
        const smoke = new THREE.Mesh(
            hh('DodecahedronGeometry', 0.16, 0),
            vlb({ color: 0x94a3b8, transparent: true, opacity: 0.26 })
        );
        g.add(smoke);
        animatedParticles.push({
            mesh: smoke, type: 'smoke',
            baseX: 0, baseZ: 0, yOffset: 1.2 + Math.random() * 2.4, maxH: 4.2,
            speed: 0.55 + Math.random() * 0.3, phase: Math.random() * 6.28, radius: 0.45
        });
    }

    // 2 khúc gỗ làm ghế ngồi xung quanh
    [[-1.85, 0.9, 0.45], [1.75, 1.15, -0.55]].forEach(([lx, lz, rot]) => {
        const seat = new THREE.Mesh(hh('CylinderGeometry', 0.24, 0.26, 1.55, 7), matWood);
        seat.rotation.z = Math.PI / 2;
        seat.rotation.y = rot;
        seat.position.set(lx, 0.24, lz);
        seat.castShadow = true;
        seat.receiveShadow = true;
        g.add(seat);
    });

    const light = new THREE.PointLight(0xff7b29, 3.2, 17, 1.4);
    light.position.set(0, 1.4, 0);
    g.add(light);
    flickeringLights.push({ light, base: 3.2 });

    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

// 3. CÂY THÔNG & CÂY LÁ RỘNG ĐA TẦNG + THẢM THỰC VẬT
function createPineTree(parent, x, z, scale = 1) {
    const g = new THREE.Group();
    const matBark = vl({ color: 0x4a3222, roughness: 0.95, flatShading: true });
    // Thân gỗ có gốc rễ loe ra
    const trunk = new THREE.Mesh(hh('CylinderGeometry', 0.18 * scale, 0.38 * scale, 1.5 * scale, 7), matBark);
    trunk.position.y = 0.75 * scale;
    trunk.castShadow = true;
    g.add(trunk);

    // 4 tầng tán nón xoay góc lệch nhau với độ xanh đậm nhạt tự nhiên
    const greens = [0x113623, 0x16462e, 0x1c593a, 0x246b46];
    for (let i = 0; i < 4; i++) {
        const cone = new THREE.Mesh(
            hh('ConeGeometry', (1.8 - i * 0.34) * scale, (1.65 - i * 0.14) * scale, 7),
            vl({ color: greens[i], roughness: 0.9, flatShading: true })
        );
        cone.position.y = (1.65 + i * 0.92) * scale;
        cone.rotation.y = i * 0.52;
        cone.castShadow = true;
        cone.receiveShadow = true;
        g.add(cone);
    }
    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function createBroadTree(parent, x, z, scale = 1) {
    const g = new THREE.Group();
    const matBark = vl({ color: 0x523724, roughness: 0.95, flatShading: true });
    // Thân hơi nghiêng + nhánh phụ
    const trunk = new THREE.Mesh(hh('CylinderGeometry', 0.2 * scale, 0.34 * scale, 2.2 * scale, 6), matBark);
    trunk.position.y = 1.05 * scale;
    trunk.rotation.z = 0.08;
    trunk.castShadow = true;
    g.add(trunk);

    const branch = new THREE.Mesh(hh('CylinderGeometry', 0.08 * scale, 0.14 * scale, 1.1 * scale, 5), matBark);
    branch.position.set(0.45 * scale, 1.8 * scale, 0.15 * scale);
    branch.rotation.z = -0.7;
    g.add(branch);

    // Tán ghép từ 5 khối Dodecahedron kích cỡ khác nhau
    const foliageColors = [0x1d4d32, 0x256340, 0x2e754d, 0x1a422b, 0x358255];
    const offsets = [
        [0, 2.8, 0, 1.15], [-0.8, 2.4, 0.4, 0.85], [0.85, 2.45, -0.3, 0.9],
        [0.2, 2.5, 0.8, 0.78], [-0.35, 3.15, -0.45, 0.75]
    ];
    offsets.forEach(([ox, oy, oz, r], idx) => {
        const cluster = new THREE.Mesh(
            hh('DodecahedronGeometry', r * scale, 0),
            vl({ color: foliageColors[idx], roughness: 0.9, flatShading: true })
        );
        cluster.position.set(ox * scale, oy * scale, oz * scale);
        cluster.castShadow = true;
        cluster.receiveShadow = true;
        g.add(cluster);
    });
    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function addRockCluster(parent, x, z, scale = 1, color = 0x525e5c, withMoss = true) {
    const g = new THREE.Group();
    const matRock = vl({ color, roughness: 0.92, flatShading: true });
    const main = new THREE.Mesh(hh('DodecahedronGeometry', 0.8 * scale, 0), matRock);
    main.position.set(0, 0.45 * scale, 0);
    main.rotation.set(0.4, 0.7, 0.2);
    main.castShadow = true;
    main.receiveShadow = true;
    g.add(main);

    const sub = new THREE.Mesh(hh('DodecahedronGeometry', 0.48 * scale, 0), matRock);
    sub.position.set(0.65 * scale, 0.26 * scale, 0.35 * scale);
    sub.castShadow = true;
    g.add(sub);

    if (withMoss) {
        const moss = new THREE.Mesh(
            hh('DodecahedronGeometry', 0.32 * scale, 0),
            vl({ color: 0x3f6212, roughness: 0.95, flatShading: true })
        );
        moss.position.set(-0.35 * scale, 0.65 * scale, 0.2 * scale);
        g.add(moss);
    }
    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function addFern(parent, x, z, scale = 1) {
    const g = new THREE.Group();
    const mat = vl({ color: 0x2f6e3b, roughness: 0.85, flatShading: true, side: THREE.DoubleSide });
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const leaf = new THREE.Mesh(hh('ConeGeometry', 0.18 * scale, 0.9 * scale, 3), mat);
        leaf.position.set(Math.cos(a) * 0.32 * scale, 0.28 * scale, Math.sin(a) * 0.32 * scale);
        leaf.rotation.z = -Math.cos(a) * 1.05;
        leaf.rotation.x = Math.sin(a) * 1.05;
        g.add(leaf);
    }
    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function addSmallGlowMushrooms(parent, x, z) {
    const g = new THREE.Group();
    const stemMat = vl({ color: 0xe2e8f0, flatShading: true });
    const capMat = vl({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 1.5, flatShading: true });
    [[0, 0, 1], [0.28, 0.18, 0.7], [-0.22, 0.22, 0.6]].forEach(([ox, oz, s]) => {
        const stem = new THREE.Mesh(hh('CylinderGeometry', 0.04 * s, 0.06 * s, 0.28 * s, 5), stemMat);
        stem.position.set(ox, 0.14 * s, oz);
        g.add(stem);
        const cap = new THREE.Mesh(hh('ConeGeometry', 0.18 * s, 0.14 * s, 6), capMat);
        cap.position.set(ox, 0.3 * s, oz);
        g.add(cap);
    });
    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function addTreeStump(parent, x, z) {
    const g = new THREE.Group();
    const stump = new THREE.Mesh(
        hh('CylinderGeometry', 0.42, 0.56, 0.55, 7),
        vl({ color: 0x4a3222, roughness: 0.95, flatShading: true })
    );
    stump.position.y = 0.27;
    stump.castShadow = true;
    g.add(stump);
    const top = new THREE.Mesh(
        hh('CylinderGeometry', 0.38, 0.38, 0.04, 7),
        vl({ color: 0xc29b6c, roughness: 0.9 })
    );
    top.position.y = 0.56;
    g.add(top);
    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function addReeds(parent, x, z) {
    const g = new THREE.Group();
    const stalkMat = vl({ color: 0x4d7c0f, flatShading: true });
    const headMat = vl({ color: 0x713f12, flatShading: true });
    for (let i = 0; i < 5; i++) {
        const ox = (i - 2) * 0.18;
        const oz = ((i % 2) - 0.5) * 0.25;
        const h = 1.1 + (i % 3) * 0.28;
        const stalk = new THREE.Mesh(hh('CylinderGeometry', 0.025, 0.035, h, 4), stalkMat);
        stalk.position.set(ox, h / 2, oz);
        stalk.rotation.z = (i - 2) * 0.08;
        g.add(stalk);
        const head = new THREE.Mesh(hh('CylinderGeometry', 0.06, 0.06, 0.24, 5), headMat);
        head.position.set(ox - (i - 2) * 0.05, h - 0.12, oz);
        g.add(head);
    }
    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function addSteppingStones(parent, x1, z1, x2, z2, count = 6) {
    const mat = vl({ color: 0x64748b, roughness: 0.9, flatShading: true });
    for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        const sx = x1 + (x2 - x1) * t + ((i % 2) - 0.5) * 0.4;
        const sz = z1 + (z2 - z1) * t;
        const stone = new THREE.Mesh(hh('CylinderGeometry', 0.42, 0.48, 0.08, 6), mat);
        stone.position.set(sx, 0.05, sz);
        stone.receiveShadow = true;
        parent.add(stone);
    }
}

// 4. CÁC NPC ĐẶC TRƯNG CHI TIẾT (Thợ Săn, Già Làng, TS. Minh, Trưởng Làng, Dân Làng)
function createDetailedNPC(parent, x, z, role = 'villager', rotY = 0) {
    const g = new THREE.Group();
    g.add(createContactShadow(0.82));
    const matSkin = vl({ color: 0xf2c9a0, roughness: 0.75, flatShading: true });
    const matWood = vl({ color: 0x6b4423, roughness: 0.9, flatShading: true });

    let coatColor = 0x7a5533;
    if (role === 'hunter') coatColor = 0x4d5d2b;
    else if (role === 'elder') coatColor = 0x8a3b2a;
    else if (role === 'minh') coatColor = 0xe2e8f0;
    else if (role === 'chief') coatColor = 0x7f1d1d;

    const torso = new THREE.Mesh(
        hh('BoxGeometry', 0.74, 0.96, 0.44),
        vl({ color: coatColor, roughness: 0.85, flatShading: true })
    );
    torso.position.y = 1.24;
    torso.castShadow = true;
    torso.receiveShadow = true;
    g.add(torso);

    const head = new THREE.Mesh(hh('BoxGeometry', 0.48, 0.48, 0.48), matSkin);
    head.position.y = 1.98;
    head.castShadow = true;
    head.receiveShadow = true;
    g.add(head);

    // Mắt, tay và nón lá hoặc tóc
    const yDau = head.position.y;
    [-0.11, 0.11].forEach(ex => {
        const mat = new THREE.Mesh(hh('BoxGeometry', 0.07, 0.08, 0.05), vl({ color: 0x1e293b, roughness: 0.8 }));
        mat.position.set(ex, yDau + 0.03, 0.235);
        g.add(mat);
    });
    [-0.47, 0.47].forEach(ax => {
        const tay = new THREE.Mesh(hh('BoxGeometry', 0.19, 0.72, 0.22), vl({ color: coatColor, roughness: 0.85, flatShading: true }));
        tay.position.set(ax, torso.position.y + 0.04, 0.04);
        g.add(tay);
        const ban = new THREE.Mesh(hh('BoxGeometry', 0.16, 0.15, 0.17), matSkin);
        ban.position.set(ax, torso.position.y - 0.38, 0.04);
        g.add(ban);
    });
    if (role === 'villager') {
        const non = new THREE.Mesh(hh('ConeGeometry', 0.62, 0.46, 12), vl({ color: 0xe7cf95, roughness: 0.9, flatShading: true }));
        non.position.y = yDau + 0.38;
        g.add(non);
    } else if (role === 'minh' || role === 'elder') {
        const toc = new THREE.Mesh(hh('BoxGeometry', 0.52, 0.16, 0.52), vl({ color: role === 'minh' ? 0x3a3f4a : 0xd8d8d2, roughness: 0.95, flatShading: true }));
        toc.position.set(0, yDau + 0.24, -0.02);
        g.add(toc);
    }

    // Chân chạm mặt đất y = 0
    const legMat = vl({ color: 0x1e293b, flatShading: true });
    [-0.18, 0.18].forEach(lx => {
        const leg = new THREE.Mesh(hh('BoxGeometry', 0.22, 0.76, 0.24), legMat);
        leg.position.set(lx, 0.38, 0);
        leg.castShadow = true;
        leg.receiveShadow = true;
        g.add(leg);
    });

    // Phụ kiện riêng từng NPC
    if (role === 'minh') {
        // Kính cận đúng cao độ mắt khi đứng
        const glasses = new THREE.Mesh(hh('BoxGeometry', 0.44, 0.12, 0.08), vlb({ color: 0x0f172a }));
        glasses.position.set(0, yDau + 0.03, 0.24);
        g.add(glasses);
        // Hộp dụng cụ lấy mẫu nước và vài ống mẫu nhỏ bên cạnh
        const kitBox = new THREE.Mesh(hh('BoxGeometry', 0.65, 0.42, 0.45), vl({ color: 0x475569, roughness: 0.75, flatShading: true }));
        kitBox.position.set(-0.85, 0.21, 0.2);
        kitBox.castShadow = true;
        kitBox.receiveShadow = true;
        g.add(kitBox);
        const kitClasp = new THREE.Mesh(hh('BoxGeometry', 0.18, 0.08, 0.04), vl({ color: 0xc9a45c, roughness: 0.6, flatShading: true }));
        kitClasp.position.set(-0.85, 0.32, 0.435);
        g.add(kitClasp);
        const tubeRack = new THREE.Mesh(hh('BoxGeometry', 0.48, 0.06, 0.16), vl({ color: 0x334155, roughness: 0.8, flatShading: true }));
        tubeRack.position.set(-0.85, 0.45, 0.2);
        g.add(tubeRack);
        [0x38bdf8, 0xa3e635, 0xfbbf24].forEach((c, i) => {
            const tube = new THREE.Mesh(
                hh('CylinderGeometry', 0.04, 0.04, 0.26, 6),
                vl({ color: c, emissive: c, emissiveIntensity: 0.55, flatShading: true })
            );
            tube.position.set(-1.0 + i * 0.15, 0.58, 0.2);
            g.add(tube);
        });
    } else if (role === 'hunter') {
        // Mũ lông + cung tên sau lưng
        const furHat = new THREE.Mesh(hh('CylinderGeometry', 0.32, 0.36, 0.34, 7), vl({ color: 0x713f12, flatShading: true }));
        furHat.position.y = 2.34;
        g.add(furHat);
        const bow = new THREE.Mesh(hh('TorusGeometry', 0.55, 0.04, 5, 10, Math.PI), matWood);
        bow.position.set(0, 1.35, -0.28);
        bow.rotation.z = -Math.PI / 2;
        g.add(bow);
        const quiver = new THREE.Mesh(hh('CylinderGeometry', 0.1, 0.08, 0.65, 6), vl({ color: 0x7c2d12 }));
        quiver.position.set(0.2, 1.4, -0.32);
        quiver.rotation.z = 0.25;
        g.add(quiver);
    } else if (role === 'elder') {
        // Khăn quấn đầu vàng + gậy gỗ
        const turban = new THREE.Mesh(hh('TorusGeometry', 0.27, 0.09, 6, 12), vl({ color: 0x4a2f6b, flatShading: true }));
        turban.rotation.x = Math.PI / 2;
        turban.position.y = 2.22;
        g.add(turban);
        const staff = new THREE.Mesh(hh('CylinderGeometry', 0.04, 0.05, 2.3, 5), matWood);
        staff.position.set(0.55, 1.15, 0.15);
        staff.castShadow = true;
        g.add(staff);
    } else if (role === 'chief') {
        // Khăn đóng truyền thống + viền vàng áo dài
        const khanDong = new THREE.Mesh(hh('CylinderGeometry', 0.28, 0.3, 0.24, 8), vl({ color: 0x1e1b4b, flatShading: true }));
        khanDong.position.y = 2.28;
        g.add(khanDong);
        const sash = new THREE.Mesh(hh('BoxGeometry', 0.78, 0.14, 0.48), vl({ color: 0xf59e0b }));
        sash.position.y = 1.0;
        g.add(sash);
    }

    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    parent.add(g);
    return g;
}

// 5. KIẾN TRÚC & ĐẠO CỤ BỐI CẢNH 5 MÀN
function createDetailedTorch(parent, x, z) {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(hh('CylinderGeometry', 0.1, 0.13, 2.7, 6), vl({ color: 0x5c3d24, flatShading: true }));
    pole.position.y = 1.35;
    pole.castShadow = true;
    g.add(pole);

    const basket = new THREE.Mesh(hh('CylinderGeometry', 0.28, 0.16, 0.36, 6), vl({ color: 0x26292e, metalness: 0.6, flatShading: true }));
    basket.position.y = 2.75;
    g.add(basket);

    const f1 = new THREE.Mesh(hh('ConeGeometry', 0.24, 0.72, 5), vl({ color: 0xff9e00, emissive: 0xff6d00, emissiveIntensity: 2.4, flatShading: true }));
    f1.position.y = 3.1;
    g.add(f1);
    animatedFlames.push({ mesh: f1, baseY: 3.1, phase: x + z, speed: 12 });

    const f2 = new THREE.Mesh(hh('ConeGeometry', 0.14, 0.45, 5), vl({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 2.5 }));
    f2.position.set(0.06, 3.0, 0.04);
    g.add(f2);
    animatedFlames.push({ mesh: f2, baseY: 3.0, phase: x + z + 1.5, speed: 15 });

    for (let i = 0; i < 3; i++) {
        const ember = new THREE.Mesh(hh('BoxGeometry', 0.05, 0.05, 0.05), vlb({ color: 0xfef08a }));
        g.add(ember);
        animatedParticles.push({
            mesh: ember, type: 'ember', baseX: 0, baseZ: 0, yOffset: 3.0 + Math.random() * 1.4, maxH: 4.8,
            speed: 0.8 + Math.random() * 0.5, phase: Math.random() * 6.28, radius: 0.22
        });
    }

    const light = new THREE.PointLight(0xff8c2b, 2.5, 14, 1.45);
    light.position.set(0, 3.2, 0);
    g.add(light);
    flickeringLights.push({ light, base: 2.5 });

    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function createDetailedMossCluster(parent, x, z, scale = 1) {
    const g = new THREE.Group();
    const mossMat = vl({
        color: 0x2dd4bf, emissive: 0x14b8a6, emissiveIntensity: 1.9, roughness: 0.45, flatShading: true
    });
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const blob = new THREE.Mesh(hh('DodecahedronGeometry', (0.28 + (i % 3) * 0.14) * scale, 0), mossMat);
        blob.position.set(Math.cos(a) * 0.65 * scale, (0.18 + (i % 2) * 0.12) * scale, Math.sin(a) * 0.65 * scale);
        g.add(blob);
    }
    const light = new THREE.PointLight(0x2dd4bf, 1.8 * scale, 10 * scale, 1.5);
    light.position.y = 0.85 * scale;
    g.add(light);
    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function createFieldTable(parent, x, z, withTestTubes = false) {
    const g = new THREE.Group();
    const matWood = vl({ color: 0x6b4423, roughness: 0.9, flatShading: true });
    const top = new THREE.Mesh(hh('BoxGeometry', 1.7, 0.1, 1.05), matWood);
    top.position.y = 0.85;
    top.castShadow = true;
    top.receiveShadow = true;
    g.add(top);

    [[-0.72, -0.4], [0.72, -0.4], [-0.72, 0.4], [0.72, 0.4]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(hh('BoxGeometry', 0.1, 0.85, 0.1), matWood);
        leg.position.set(lx, 0.42, lz);
        g.add(leg);
    });

    if (!withTestTubes) {
        // Bản đồ trải trên bàn + đèn bão nhỏ
        const map = new THREE.Mesh(hh('BoxGeometry', 0.9, 0.02, 0.65), vl({ color: 0xfef3c7 }));
        map.position.set(-0.22, 0.92, 0);
        map.rotation.y = 0.12;
        g.add(map);
        const lamp = new THREE.Mesh(hh('CylinderGeometry', 0.1, 0.12, 0.28, 6), vl({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 1.8 }));
        lamp.position.set(0.55, 1.04, -0.15);
        g.add(lamp);
    } else {
        // Giá ống nghiệm đo pH
        const rack = new THREE.Mesh(hh('BoxGeometry', 0.8, 0.12, 0.26), matWood);
        rack.position.set(0, 0.96, 0);
        g.add(rack);
        [0x38bdf8, 0xa3e635, 0xef4444].forEach((c, i) => {
            const tube = new THREE.Mesh(hh('CylinderGeometry', 0.05, 0.05, 0.36, 6), vl({ color: c, emissive: c, emissiveIntensity: 0.8 }));
            tube.position.set(-0.24 + i * 0.24, 1.15, 0);
            g.add(tube);
        });
    }
    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function createDetailedSignpost(parent, x, z, rotY = 0) {
    const g = new THREE.Group();
    const matWood = vl({ color: 0x5c3d24, flatShading: true });
    const matBoard = vl({ color: 0x9c6644, flatShading: true });
    const post = new THREE.Mesh(hh('CylinderGeometry', 0.1, 0.13, 2.5, 6), matWood);
    post.position.y = 1.25;
    post.castShadow = true;
    g.add(post);

    // 3 bảng mũi tên nhọn
    [[2.15, -0.35], [1.75, 0.25], [1.35, -0.1]].forEach(([by, ry]) => {
        const boardG = new THREE.Group();
        boardG.position.y = by;
        boardG.rotation.y = ry;
        const rect = new THREE.Mesh(hh('BoxGeometry', 1.1, 0.3, 0.1), matBoard);
        boardG.add(rect);
        const tip = new THREE.Mesh(hh('ConeGeometry', 0.22, 0.32, 3), matBoard);
        tip.rotation.z = -Math.PI / 2;
        tip.position.x = 0.7;
        boardG.add(tip);
        g.add(boardG);
    });
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    parent.add(g);
    return g;
}

function createWoodenFence(parent, x1, z1, x2, z2, posts = 5) {
    const matWood = vl({ color: 0x5c3d24, flatShading: true });
    for (let i = 0; i < posts; i++) {
        const t = i / (posts - 1);
        const px = x1 + (x2 - x1) * t;
        const pz = z1 + (z2 - z1) * t;
        const post = new THREE.Mesh(hh('CylinderGeometry', 0.08, 0.1, 1.05, 5), matWood);
        post.position.set(px, 0.52, pz);
        post.castShadow = true;
        parent.add(post);
    }
    const len = Math.hypot(x2 - x1, z2 - z1);
    const angle = Math.atan2(x2 - x1, z2 - z1);
    [0.35, 0.75].forEach(ry => {
        const rail = new THREE.Mesh(hh('BoxGeometry', 0.08, 0.1, len), matWood);
        rail.position.set((x1 + x2) / 2, ry, (z1 + z2) / 2);
        rail.rotation.y = angle;
        parent.add(rail);
    });
}

function createWoodenBridge(parent, x, z, length = 5.5, width = 2.6, rotY = 0) {
    const g = new THREE.Group();
    const matWood = vl({ color: 0x6b4423, roughness: 0.9, flatShading: true });
    const planks = Math.floor(length / 0.55);
    for (let i = 0; i < planks; i++) {
        const p = new THREE.Mesh(hh('BoxGeometry', width, 0.12, 0.44), matWood);
        p.position.set(0, 0.25, -length / 2 + (i + 0.5) * (length / planks));
        p.receiveShadow = true;
        g.add(p);
    }
    // Lan can 2 bên + cọc trụ
    [-width / 2 + 0.1, width / 2 - 0.1].forEach(sx => {
        const rail = new THREE.Mesh(hh('BoxGeometry', 0.1, 0.1, length), matWood);
        rail.position.set(sx, 1.0, 0);
        g.add(rail);
        [-length / 2 + 0.2, 0, length / 2 - 0.2].forEach(sz => {
            const post = new THREE.Mesh(hh('CylinderGeometry', 0.08, 0.1, 1.2, 5), matWood);
            post.position.set(sx, 0.55, sz);
            g.add(post);
        });
    });
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    parent.add(g);
    return g;
}

function createBrokenStation(parent, x, z) {
    const g = new THREE.Group();
    const matMetal = vl({ color: 0x94a3b8, metalness: 0.6, flatShading: true });
    const matSolar = vl({ color: 0x1e3a8a, roughness: 0.3, metalness: 0.5, flatShading: true });
    // Chân 3 càng đổ nghiêng
    const body = new THREE.Group();
    body.rotation.z = 0.55;
    body.position.y = 0.7;
    const box = new THREE.Mesh(hh('BoxGeometry', 0.8, 0.9, 0.6), matMetal);
    body.add(box);
    const solar = new THREE.Mesh(hh('BoxGeometry', 1.4, 0.08, 0.8), matSolar);
    solar.position.set(0.2, 0.65, 0);
    solar.rotation.z = 0.35;
    body.add(solar);
    const antenna = new THREE.Mesh(hh('CylinderGeometry', 0.03, 0.03, 1.3, 4), matMetal);
    antenna.position.set(-0.3, 0.95, 0);
    antenna.rotation.z = -0.6;
    body.add(antenna);
    g.add(body);
    // Ba lô mở nắp bị bỏ lại
    const pack = new THREE.Mesh(hh('BoxGeometry', 0.65, 0.45, 0.45), vl({ color: 0x4b5d32, flatShading: true }));
    pack.position.set(1.2, 0.22, 0.6);
    pack.rotation.y = 0.4;
    g.add(pack);
    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function createStiltHouse(parent, x, z) {
    const g = new THREE.Group();
    const matWood = vl({ color: 0x6b4423, roughness: 0.9, flatShading: true });
    const matWall = vl({ color: 0x8c5a32, roughness: 0.9, flatShading: true });
    const matThatch = vl({ color: 0x92400e, roughness: 0.95, flatShading: true });

    // 6 cột sàn cao
    [[-2.1, -1.7], [0, -1.7], [2.1, -1.7], [-2.1, 1.7], [0, 1.7], [2.1, 1.7]].forEach(([cx, cz]) => {
        const col = new THREE.Mesh(hh('CylinderGeometry', 0.14, 0.16, 1.6, 6), matWood);
        col.position.set(cx, 0.8, cz);
        col.castShadow = true;
        g.add(col);
    });
    // Sàn gỗ + lan can hiên
    const deck = new THREE.Mesh(hh('BoxGeometry', 5.0, 0.18, 4.4), matWood);
    deck.position.y = 1.6;
    deck.receiveShadow = true;
    g.add(deck);

    // Thân nhà sàn + mái tranh 2 tầng dốc
    const cabin = new THREE.Mesh(hh('BoxGeometry', 4.2, 2.1, 3.0), matWall);
    cabin.position.set(0, 2.7, -0.4);
    cabin.castShadow = true;
    g.add(cabin);

    const roof1 = new THREE.Mesh(hh('ConeGeometry', 3.8, 1.9, 4), matThatch);
    roof1.position.set(0, 4.4, -0.4);
    roof1.rotation.y = Math.PI / 4;
    roof1.castShadow = true;
    g.add(roof1);

    const roof2 = new THREE.Mesh(hh('ConeGeometry', 2.5, 1.4, 4), matThatch);
    roof2.position.set(0, 5.4, -0.4);
    roof2.rotation.y = Math.PI / 4;
    g.add(roof2);

    // Cầu thang bậc gỗ đi lên
    for (let i = 0; i < 5; i++) {
        const step = new THREE.Mesh(hh('BoxGeometry', 1.1, 0.1, 0.35), matWood);
        step.position.set(0, 0.25 + i * 0.32, 2.9 - i * 0.22);
        g.add(step);
    }

    // Bàn gỗ thấp dưới sân + ấm trà & tách trà bốc khói nhẹ
    const teaTable = new THREE.Mesh(hh('BoxGeometry', 1.4, 0.1, 0.9), matWood);
    teaTable.position.set(-2.5, 0.55, 2.6);
    g.add(teaTable);
    const teapot = new THREE.Mesh(hh('SphereGeometry', 0.18, 7, 6), vl({ color: 0xb45309, flatShading: true }));
    teapot.position.set(-2.5, 0.72, 2.6);
    g.add(teapot);
    for (let i = 0; i < 3; i++) {
        const steam = new THREE.Mesh(hh('DodecahedronGeometry', 0.08, 0), vlb({ color: 0xf8fafc, transparent: true, opacity: 0.35 }));
        g.add(steam);
        animatedParticles.push({
            mesh: steam, type: 'smoke', baseX: -2.5, baseZ: 2.6, yOffset: 0.85 + i * 0.4, maxH: 2.1,
            speed: 0.45, phase: i * 2.1, radius: 0.12
        });
    }

    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function createRedStoneCave(parent, x, z) {
    const g = new THREE.Group();
    const rockColors = [0x8c2d19, 0x9a3412, 0x7c2d12, 0x6c2410];
    // 14 khối đá góc cạnh màu đỏ đất ghép thành vòm Hang Đá Đỏ lớn
    const rockDefs = [
        [-4.2, 1.5, 0, 2.2], [4.2, 1.5, 0, 2.2], [-3.4, 3.6, -0.5, 2.0], [3.4, 3.6, -0.5, 2.0],
        [0, 4.8, -0.8, 2.5], [-1.8, 4.6, -0.6, 1.9], [1.8, 4.6, -0.6, 1.9],
        [-5.2, 0.9, 1.4, 1.6], [5.2, 0.9, 1.4, 1.6], [-2.8, 1.2, -2.5, 2.4], [2.8, 1.2, -2.5, 2.4],
        [0, 2.2, -3.5, 3.2], [-4.5, 2.8, -1.8, 1.8], [4.5, 2.8, -1.8, 1.8]
    ];
    rockDefs.forEach(([rx, ry, rz, s], idx) => {
        const rock = new THREE.Mesh(
            hh('DodecahedronGeometry', s, 0),
            vl({ color: rockColors[idx % rockColors.length], roughness: 0.92, flatShading: true })
        );
        rock.position.set(rx, ry, rz);
        rock.rotation.set(idx, idx * 0.5, 0);
        rock.castShadow = true;
        rock.receiveShadow = true;
        g.add(rock);
    });

    // Hố hang đen sâu
    const hole = new THREE.Mesh(hh('BoxGeometry', 3.4, 3.4, 2.2), vlb({ color: 0x050505 }));
    hole.position.set(0, 1.7, -0.6);
    g.add(hole);

    // Khung gỗ chống hầm mỏ cũ
    const matTimber = vl({ color: 0x4a2e1b, roughness: 0.95, flatShading: true });
    [-1.75, 1.75].forEach(tx => {
        const post = new THREE.Mesh(hh('BoxGeometry', 0.32, 3.5, 0.32), matTimber);
        post.position.set(tx, 1.75, 0.8);
        post.castShadow = true;
        g.add(post);
    });
    const beam = new THREE.Mesh(hh('BoxGeometry', 4.1, 0.34, 0.36), matTimber);
    beam.position.set(0, 3.5, 0.8);
    g.add(beam);

    // Đường ống kim loại rỉ sét nhô ra rò rỉ nước thải bạc phát sáng + bọt độc
    const pipe = new THREE.Mesh(
        hh('CylinderGeometry', 0.36, 0.36, 2.6, 8),
        vl({ color: 0x573b26, roughness: 0.75, metalness: 0.65, flatShading: true })
    );
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(0, 0.85, 1.2);
    g.add(pipe);

    const leakStream = new THREE.Mesh(
        hh('CylinderGeometry', 0.22, 0.45, 1.0, 7),
        vl({ color: 0xbae6fd, emissive: 0x38bdf8, emissiveIntensity: 1.1, transparent: true, opacity: 0.85 })
    );
    leakStream.position.set(0, 0.42, 2.55);
    g.add(leakStream);

    for (let i = 0; i < 6; i++) {
        const bubble = new THREE.Mesh(
            hh('SphereGeometry', 0.14, 6, 5),
            vl({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 1.2 })
        );
        g.add(bubble);
        animatedParticles.push({
            mesh: bubble, type: 'bubble', baseX: (i - 2.5) * 0.4, baseZ: 3.2 + (i % 3) * 0.9,
            yOffset: Math.random() * 0.6, maxH: 0.9, speed: 0.6 + Math.random() * 0.4, phase: i, radius: 0.15
        });
    }

    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function createVillagePavilion(parent, x, z) {
    const g = new THREE.Group();
    const matStone = vl({ color: 0x57534e, roughness: 0.9, flatShading: true });
    const matRed = vl({ color: 0x991b1b, roughness: 0.7, flatShading: true });
    const matRoof = vl({ color: 0x7c2d12, roughness: 0.85, flatShading: true });
    const matGold = vl({ color: 0xf59e0b, roughness: 0.4, metalness: 0.5 });

    // Bậc tam cấp
    for (let i = 0; i < 3; i++) {
        const step = new THREE.Mesh(hh('BoxGeometry', 8.6 - i * 0.6, 0.25, 4.6 - i * 0.4), matStone);
        step.position.y = 0.12 + i * 0.25;
        step.receiveShadow = true;
        g.add(step);
    }

    // 4 cột gỗ sơn đỏ
    [[-3.1, -1.4], [3.1, -1.4], [-3.1, 1.4], [3.1, 1.4]].forEach(([cx, cz]) => {
        const col = new THREE.Mesh(hh('CylinderGeometry', 0.22, 0.25, 3.8, 8), matRed);
        col.position.set(cx, 2.6, cz);
        col.castShadow = true;
        g.add(col);
    });

    // Mái Đình 2 tầng cong cách điệu
    const roof1 = new THREE.Mesh(hh('ConeGeometry', 6.2, 1.8, 4), matRoof);
    roof1.scale.set(1.2, 1.0, 0.75);
    roof1.rotation.y = Math.PI / 4;
    roof1.position.y = 5.1;
    roof1.castShadow = true;
    g.add(roof1);

    const roof2 = new THREE.Mesh(hh('ConeGeometry', 4.0, 1.5, 4), matRoof);
    roof2.scale.set(1.2, 1.0, 0.75);
    roof2.rotation.y = Math.PI / 4;
    roof2.position.y = 6.35;
    g.add(roof2);

    // Bàn hội đồng phủ khăn đỏ viền vàng
    const table = new THREE.Mesh(hh('BoxGeometry', 3.4, 0.85, 1.1), matRed);
    table.position.set(0, 1.18, 0.55);
    table.castShadow = true;
    g.add(table);
    const trim = new THREE.Mesh(hh('BoxGeometry', 3.48, 0.1, 1.16), matGold);
    trim.position.set(0, 1.58, 0.55);
    g.add(trim);

    g.position.set(x, 0, z);
    parent.add(g);
    return g;
}

function createClueProp3D(propType) {
    const g = new THREE.Group();
    if (propType === 'book') {
        const cover = new THREE.Mesh(hh('BoxGeometry', 0.55, 0.12, 0.72), vl({ color: 0x7c2d12, flatShading: true }));
        const pages = new THREE.Mesh(hh('BoxGeometry', 0.5, 0.09, 0.66), vl({ color: 0xfef3c7 }));
        pages.position.x = 0.03;
        g.add(cover, pages);
    } else if (propType === 'map') {
        const scroll = new THREE.Mesh(hh('CylinderGeometry', 0.1, 0.1, 0.75, 7), vl({ color: 0xfde68a, flatShading: true }));
        scroll.rotation.z = Math.PI / 2;
        g.add(scroll);
    } else if (propType === 'sample' || propType === 'ph') {
        const vial = new THREE.Mesh(hh('CylinderGeometry', 0.12, 0.12, 0.52, 7), vl({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 1.0 }));
        const cork = new THREE.Mesh(hh('CylinderGeometry', 0.1, 0.09, 0.12, 6), vl({ color: 0x92400e }));
        cork.position.y = 0.3;
        g.add(vial, cork);
    } else if (propType === 'sensor') {
        const buoy = new THREE.Mesh(hh('OctahedronGeometry', 0.32, 0), vl({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.8, flatShading: true }));
        g.add(buoy);
    } else {
        const page = new THREE.Mesh(hh('BoxGeometry', 0.5, 0.04, 0.62), vl({ color: 0xfef9c3, emissive: 0xfde047, emissiveIntensity: 0.35 }));
        g.add(page);
    }
    return g;
}


function taoThuyen() {
    const g = new THREE.Group();
    const go = vl({ color: 0x8a5a33, roughness: 0.9, flatShading: true });
    const toi = vl({ color: 0x5c3d24, roughness: 0.9, flatShading: true });
    const day = new THREE.Mesh(hh('BoxGeometry', 0.9, 0.12, 2.1), toi);
    day.position.y = 0.16;
    g.add(day);
    [-1, 1].forEach(s => {
        const man = new THREE.Mesh(hh('BoxGeometry', 0.1, 0.42, 2.2), go);
        man.position.set(s * 0.5, 0.36, 0);
        man.rotation.z = s * -0.3;
        g.add(man);
        const mui = new THREE.Mesh(hh('ConeGeometry', 0.62, 0.9, 4), go);
        mui.scale.set(1, 1, 0.42);
        mui.rotation.set(s * Math.PI / 2, 0, 0);
        mui.position.set(0, 0.36, s * 1.42);
        g.add(mui);
        const ghe = new THREE.Mesh(hh('BoxGeometry', 0.98, 0.08, 0.26), toi);
        ghe.position.set(0, 0.46, s * 0.5);
        g.add(ghe);
    });
    const cheo = new THREE.Mesh(hh('BoxGeometry', 0.07, 0.07, 2.3), go);
    cheo.position.set(0.3, 0.6, 0.1);
    cheo.rotation.y = 0.35;
    g.add(cheo);
    return gop(g);
}

function taoLaKho() {
    const g = new THREE.Group();
    const la = new THREE.Mesh(hh('ConeGeometry', 0.26, 0.8, 4), vl({ color: 0xd98e3a, roughness: 0.85, flatShading: true }));
    la.scale.z = 0.14;
    la.rotation.z = Math.PI / 2;
    g.add(la);
    return g;
}

// Sàn gỗ nhỏ sát mặt nước để đứng lấy mẫu
function taoSanGo(parent, x, z, rong, dai, rotY = 0) {
    const g = new THREE.Group();
    const n = Math.max(2, Math.round(dai / 0.42));
    for (let i = 0; i < n; i++) {
        const v = new THREE.Mesh(hh('BoxGeometry', rong, 0.09, 0.36),
            vl({ color: i % 3 === 1 ? 0x8a6038 : 0x76502d, roughness: 0.9, flatShading: true }));
        v.position.set(0, 0.1, -dai / 2 + (i + 0.5) * dai / n);
        g.add(v);
    }
    [-1, 1].forEach(a => [-1, 1].forEach(b => {
        const coc = new THREE.Mesh(hh('CylinderGeometry', 0.08, 0.09, 0.6, 5), vl({ color: 0x5c3d24, roughness: 0.9, flatShading: true }));
        coc.position.set(a * (rong / 2 + 0.02), 0.22, b * (dai / 2 - 0.12));
        g.add(coc);
    }));
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    parent.add(gop(g));
}

function taoReu(parent, x, z, scale) {
    const g = new THREE.Group();
    const mats = [0x2dd4bf, 0x4ade80, 0x22c55e].map(c =>
        vl({ color: c, emissive: c, emissiveIntensity: 0.42, roughness: 0.7, flatShading: true }));
    for (let i = 0; i < 5; i++) {
        const a = i / 5 * Math.PI * 2 + so(x, z) * 6;
        const b = new THREE.Mesh(hh('DodecahedronGeometry', 0.24 + (i % 3) * 0.1, 0), mats[i % 3]);
        b.scale.y = 0.6;
        b.position.set(Math.cos(a) * 0.45, 0.1, Math.sin(a) * 0.45);
        g.add(b);
    }
    g.position.set(x, 0, z);
    g.scale.setScalar(scale);
    parent.add(g);
}

/* ============================================================================
   3. MẶT ĐẤT, SÔNG, ĐƯỜNG MÒN VÀ CÂY CỎ
============================================================================ */
const X3 = x => (x - 600) / 30;
const Z3 = y => (y - 410) / 30;
const diem3 = p => [X3(p[0]), Z3(p[1])];

// Bo tròn chỗ gấp khúc
function boTron(pts, r) {
    const ra = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
        const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]];
        const d1 = Math.hypot(a[0] - b[0], a[1] - b[1]);
        const d2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
        const k = Math.min(r, d1 / 2, d2 / 2);
        const p = [b[0] + (a[0] - b[0]) * k / d1, b[1] + (a[1] - b[1]) * k / d1];
        const q = [b[0] + (c[0] - b[0]) * k / d2, b[1] + (c[1] - b[1]) * k / d2];
        for (let j = 0; j <= 8; j++) {
            const t = j / 8;
            const u = 1 - t;
            ra.push([u * u * p[0] + 2 * u * t * b[0] + t * t * q[0], u * u * p[1] + 2 * u * t * b[1] + t * t * q[1]]);
        }
    }
    ra.push(pts[pts.length - 1]);
    return ra;
}

// Dải phẳng liền mạch có hai đầu tròn
function dai(parent, pts, rong, y, mat, lonXon = 0) {
    const v = [];
    const nua = rong / 2;
    const tam = [];
    for (let i = 0; i < pts.length - 1; i++) {
        const n = Math.max(1, Math.round(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) / 0.9));
        for (let j = 0; j < n; j++) {
            tam.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * j / n, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * j / n]);
        }
    }
    tam.push(pts[pts.length - 1]);
    const mep = tam.map((p, i) => {
        const a = tam[Math.max(0, i - 1)];
        const b = tam[Math.min(tam.length - 1, i + 1)];
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const nx = -(b[1] - a[1]) / d;
        const nz = (b[0] - a[0]) / d;
        const r1 = nua * (1 + (so(p[0], p[1], 1) - 0.5) * lonXon);
        const r2 = nua * (1 + (so(p[0], p[1], 2) - 0.5) * lonXon);
        return [p[0] + nx * r1, p[1] + nz * r1, p[0] - nx * r2, p[1] - nz * r2];
    });
    const tg = (a, b, c) => {
        const cheo = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]);
        (cheo >= 0 ? [a, b, c] : [a, c, b]).forEach(p => v.push(p[0], y, p[1]));
    };
    for (let i = 0; i < mep.length - 1; i++) {
        const [ax, az, bx, bz] = mep[i];
        const [cx, cz, dx, dz] = mep[i + 1];
        tg([ax, az], [bx, bz], [cx, cz]);
        tg([bx, bz], [dx, dz], [cx, cz]);
    }
    [tam[0], tam[tam.length - 1]].forEach(p => {
        for (let k = 0; k < 14; k++) {
            const a = k / 14 * Math.PI * 2;
            const b = (k + 1) / 14 * Math.PI * 2;
            tg(p, [p[0] + Math.cos(a) * nua, p[1] + Math.sin(a) * nua], [p[0] + Math.cos(b) * nua, p[1] + Math.sin(b) * nua]);
        }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat);
    m.receiveShadow = true;
    parent.add(m);
    return m;
}

function bauDuc(parent, x, z, rx, rz, y, mat, k = 0) {
    const v = [];
    const n = 30;
    const r = i => 1 + (so(i % n, k, 3) - 0.5) * 0.12;
    for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2;
        const b = (i + 1) / n * Math.PI * 2;
        v.push(x, y, z, x + Math.cos(b) * rx * r(i + 1), y, z + Math.sin(b) * rz * r(i + 1), x + Math.cos(a) * rx * r(i), y, z + Math.sin(a) * rz * r(i));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat);
    m.receiveShadow = true;
    parent.add(m);
}

function cachDoan(px, pz, a, b) {
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / (dx * dx + dz * dz || 1)));
    return Math.hypot(px - a[0] - dx * t, pz - a[1] - dz * t);
}

function cachDuong(px, pz, pts) {
    let m = Infinity;
    for (let i = 0; i < pts.length - 1; i++) m = Math.min(m, cachDoan(px, pz, pts[i], pts[i + 1]));
    return m;
}

// Vùng chơi phẳng, ngoài mép dâng thành gò thấp
function doCao(x, z) {
    const n = Math.max(0, Math.abs(x) - 23, Math.abs(z + 1) - 17.5);
    return Math.min(2.4, n * 0.16) * (0.7 + so(Math.round(x / 3), Math.round(z / 3)) * 0.6);
}

function taoMatDat(group, mauCo, mauCo2) {
    const phang = new THREE.PlaneGeometry(116, 100, 58, 50);
    phang.rotateX(-Math.PI / 2);
    const p = phang.attributes.position;
    for (let i = 0; i < p.count; i++) {
        const x = p.getX(i);
        const z = p.getZ(i);
        p.setXYZ(i, x + (so(x, z, 5) - 0.5) * 0.9, doCao(x, z), z + (so(x, z, 6) - 0.5) * 0.9);
    }
    const geo = phang.toNonIndexed();
    phang.dispose();
    const c1 = new THREE.Color(mauCo).convertSRGBToLinear();
    const c2 = new THREE.Color(mauCo2).convertSRGBToLinear();
    const c = new THREE.Color();
    const q = geo.attributes.position;
    const mau = new Float32Array(q.count * 3);
    for (let i = 0; i < q.count; i += 3) {
        const x = q.getX(i);
        const z = q.getZ(i);
        const t = 0.5 + 0.28 * Math.sin(x * 0.23 + 1.3) * Math.cos(z * 0.27) + (so(x, z, 7) - 0.5) * 0.42;
        c.copy(c1).lerp(c2, Math.max(0, Math.min(1, t)));
        for (let j = 0; j < 3; j++) mau.set([c.r, c.g, c.b], (i + j) * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(mau, 3));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, vlGop(0));
    m.receiveShadow = true;
    group.add(m);
    return m;
}

// Sáu mẫu cây gộp sẵn, mỗi cây trên bản đồ chỉ là một lần vẽ
function mauCay(i) {
    return nho('cay' + i, () => {
        const tam = new THREE.Group();
        if (i % 2 === 0) createPineTree(tam, 0, 0, 1);
        else createBroadTree(tam, 0, 0, 1);
        const g = tam.children[0];
        g.rotation.y = i;
        const luoi = gop(tam).children.find(c => c.isMesh);
        const geo = luoi.geometry;
        // Đổi sắc nhẹ giữa các mẫu
        const c = geo.attributes.color;
        const k = [1.5, 1.45, 1.75, 1.8, 1.3, 1.6][i];
        for (let j = 0; j < c.count; j++) c.setXYZ(j, c.getX(j) * k * (i > 3 ? 1.25 : 1), c.getY(j) * k, c.getZ(j) * k * 0.9);
        return geo;
    });
}

function rai(group, geo, mat, ds, bong) {
    if (!ds.length) return null;
    const im = new THREE.InstancedMesh(geo, mat, ds.length);
    const o = new THREE.Object3D();
    ds.forEach((d, i) => {
        o.position.set(d.x, d.y || 0, d.z);
        o.rotation.set(d.rx || 0, d.ry || 0, 0);
        o.scale.setScalar(d.s);
        o.updateMatrix();
        im.setMatrixAt(i, o.matrix);
        if (d.mau !== undefined) im.setColorAt(i, new THREE.Color(d.mau).convertSRGBToLinear());
    });
    im.castShadow = !!bong;
    im.receiveShadow = true;
    im.frustumCulled = false;
    group.add(im);
    return im;
}

function taoRungNgoai(group, tham) {
    const nhom = [[], [], [], [], [], []];
    for (let x = -46; x <= 46; x += 2.7) {
        for (let z = -36; z <= 32; z += 2.7) {
            const px = x + (so(x, z, 11) - 0.5) * 2;
            const pz = z + (so(x, z, 12) - 0.5) * 2;
            const ngoai = Math.abs(px) > 21.5 || pz < -15 || pz > 15.5;
            if (!ngoai || so(x, z, 13) < 0.2) continue;
            if (tham.some(t => cachDuong(px, pz, t.pts) < t.r + 1.3)) continue;
            const nam = pz > 14;
            nhom[Math.floor(so(x, z, 14) * 6)].push({
                x: px, z: pz, y: doCao(px, pz) - 0.05, ry: so(x, z, 15) * 6.28,
                s: nam ? 0.45 + so(x, z, 16) * 0.2 : 0.72 + so(x, z, 16) * 0.4
            });
        }
    }
    nhom.forEach((ds, i) => rai(group, mauCay(i), vlGop(0), ds));
}

/* ============================================================================
   4. DỰNG TỪNG MÀN
============================================================================ */
const MAU_MAN = {
    1: { nen: 0x0b1c22, co: 0x2c5a35, co2: 0x3f7a45 },
    2: { nen: 0x0b1d27, co: 0x2a5a42, co2: 0x3f7d57 },
    3: { nen: 0x0e2024, co: 0x2f5638, co2: 0x4d7443 },
    4: { nen: 0x1a161d, co: 0x5a3f31, co2: 0x75543c },
    5: { nen: 0x0f1828, co: 0x3a5a37, co2: 0x567a44 }
};
const NUOC_BAC = 0x9db4bf;
const NUOC_TRONG = 0x2f8fc0;

function dungMan(T, { stage, map, group }) {
    THREE = T;
    flickeringLights = [];
    animatedFlames = [];
    animatedParticles = [];
    const mau = MAU_MAN[stage] || MAU_MAN[1];
    const vatCan = [];
    const cay = [];
    const troi = [];
    const cam = [];     // vùng không trồng cây, cỏ: { x, z, r }
    const tham = [];    // sông và đường: { pts, r }
    const diem = {};
    map.interactables.forEach(o => { diem[o.id] = [X3(o.x), Z3(o.y)]; });

    const matDat = taoMatDat(group, mau.co, mau.co2);

    const vatLieuNuoc = c => vl({ color: c, roughness: 0.22, metalness: 0.12, side: THREE.DoubleSide });
    const matBo = vl({ color: stage === 4 ? 0x6b5a4c : 0x7d7a62, roughness: 0.95, side: THREE.DoubleSide });

    function song(pts, rong, mauNuoc, coBo = true) {
        const b = boTron(pts, 2.4);
        if (coBo) dai(group, b, rong + 0.75, 0.035, matBo, 0.22);
        dai(group, b, rong, 0.06, vatLieuNuoc(mauNuoc));
        tham.push({ pts: b, r: rong / 2 + 0.4 });
        const doan = [0];
        for (let i = 1; i < b.length; i++) doan.push(doan[i - 1] + Math.hypot(b[i][0] - b[i - 1][0], b[i][1] - b[i - 1][1]));
        const tong = doan[doan.length - 1];
        const soVet = Math.max(3, Math.round(tong * 0.9));
        for (let i = 0; i < soVet; i++) {
            const vet = new THREE.Mesh(hh('PlaneGeometry', 0.07, 0.5 + (i % 3) * 0.3).clone(),
                vlb({ color: 0xffffff, transparent: true, opacity: 0.34, depthWrite: false }));
            vet.geometry.rotateX(-Math.PI / 2);
            group.add(vet);
            troi.push({ mesh: vet, b, doan, tong, s: tong * i / soVet, lech: (so(i, tong) - 0.5) * rong * 0.75, v: 1.1 + so(i, tong, 2) * 0.7 });
        }
    }
    function duong(pts, rong, c) {
        const b = boTron(pts, 1.8);
        dai(group, b, rong + 0.35, 0.018, vl({ color: 0x4d5a35, roughness: 0.95, side: THREE.DoubleSide }), 0.35);
        dai(group, b, rong, 0.028, vl({ color: c, roughness: 0.95, side: THREE.DoubleSide }), 0.16);
        tham.push({ pts: b, r: rong / 2 + 0.15 });
    }
    // Đặt một mô hình: gộp khối tĩnh, thêm vùng cấm cây và vật cản
    function dat(g, x, z, r, chan, coTheMo, cao) {
        g.position.set(0, 0, 0);
        const xoay = g.rotation.y;
        g.rotation.y = 0;
        gop(g);
        g.position.set(x, 0, z);
        g.rotation.y = xoay;
        if (r) cam.push({ x, z, r });
        if (chan) vatCan.push({ x, z, r: chan });
        if (coTheMo) cay.push({ group: g, x, z, r: r * 0.8, cao });
        return g;
    }
    const da = (x, z, s, c, reu, chan = true) =>
        dat(addRockCluster(group, x, z, s, c, reu), x, z, s, chan && s > 0.8 ? s * 0.75 : 0);
    const nguoi = (x, z, vai, quay) => dat(createDetailedNPC(group, x, z, vai, quay), x, z, 0.9, 0.35);
    const lau = (x, z) => dat(addReeds(group, x, z), x, z, 0.4);

    // Nước chảy từ Bắc xuống Nam nên đảo các đường được ghi từ Nam lên
    const cacSong = map.rivers.map(r => ({ pts: r.pts.map(diem3), w: r.w / 30 }));
    const cacDuong = map.paths.map(p => ({ pts: p.pts.map(diem3), w: p.w / 30, c: 0x9a7650 }));

    if (stage === 1) {
        cacDuong.forEach(d => duong(d.pts, d.w, d.c));
        const leu = createDetailedTent(group, 0, 0, 0);
        leu.rotation.y = 0.95;
        dat(leu, -9.7, 7.2, 2.7, 1.9);
        dat(createDetailedCampfire(group, 0, 0), -3.7, 7.6, 2.3, 1.0);
        const ban = createFieldTable(group, 0, 0, false);
        ban.rotation.y = -0.4;
        dat(ban, 8.8, 6.7, 1.3, 0.9);
        createWoodenFence(group, -13, 11.2, -3, 11.2, 7);
        createWoodenFence(group, 3, 11.2, 13, 11.2, 7);
        cam.push({ x: -8, z: 11.2, r: 1 }, { x: -4, z: 11.2, r: 1 }, { x: -12, z: 11.2, r: 1 }, { x: 8, z: 11.2, r: 1 }, { x: 4, z: 11.2, r: 1 }, { x: 12, z: 11.2, r: 1 });
        dat(addTreeStump(group, 0, 0), 3.4, 7.6, 0.8);
        [[-2.7, -5.2], [2.7, -5.2], [-8.6, 0.6], [8.6, 0.6]].forEach(([x, z]) => da(x, z, 0.8, 0x7c8583, true));
    } else if (stage === 2) {
        // Ba nhánh giống hệt nhau về màu nước và trang trí để không lộ đáp án
        cacDuong.forEach(d => duong(d.pts, d.w, d.c));
        const [trai, giua, phai] = [cacSong[0], cacSong[1], cacSong[2]];
        song([trai.pts[2], trai.pts[1], [0, 2.6]], 2.5, NUOC_BAC);
        song([phai.pts[1], phai.pts[0], [0, 2.6]], 2.5, NUOC_BAC);
        song([giua.pts[1], giua.pts[0]], 2.5, NUOC_BAC);
        song([[0, 0.6], [0, 40]], 4.6, NUOC_BAC);
        taoSanGo(group, 0, 6.6, 1.5, 9.4);
        taoSanGo(group, 0, 5.75, 1.5, 6.6, Math.PI / 2);
        const ban = createFieldTable(group, 0, 0, true);
        dat(ban, 7.7, 5.6, 1.2);
        const trang = 0xc9d0d2;
        [-1, 1].forEach(s => {
            da(s * 1.7, -2.6, 0.75, trang, false);
            da(s * 3.7, 0.2, 1.05, trang, false);
            da(s * 6.3, -2.2, 0.85, trang, false);
            da(s * 9.6, -8.6, 0.9, trang, false);
            da(s * 2.2, -9.2, 0.8, trang, false);
            da(s * 3.0, 9.6, 0.6, trang, false);
            lau(s * 2.9, 3.4); lau(s * 2.9, 8.2); lau(s * 1.8, -6.2); lau(s * 7.4, -7.2); lau(s * 5.0, -0.6);
        });
    } else if (stage === 3) {
        cacDuong.forEach(d => duong(d.pts, d.w, d.c));
        const dam = 0x5f8f86;
        song([[-24, -2.4], ...cacSong[0].pts, [24, -4.2]], 2.6, dam);
        bauDuc(group, -11.2, -0.9, 8.6, 4.5, 0.045, matBo, 1);
        bauDuc(group, -11.2, -0.9, 8, 3.9, 0.075, vatLieuNuoc(dam), 1);
        for (let i = -3; i <= 3; i++) cam.push({ x: -11.2 + i * 2.2, z: -0.9, r: 4.4 - Math.abs(i) * 0.6 });
        const la = new THREE.Group();
        [[-13, 0.6], [-14.6, -0.8], [-10.8, -1.6], [-6.4, -0.4], [-12.2, -2.6], [-16.4, 0.4], [-5.8, -1.6], [-9.4, -0.2]].forEach(([x, z], i) => {
            const m = new THREE.Mesh(hh('CylinderGeometry', 0.42 + (i % 3) * 0.12, 0.42 + (i % 3) * 0.12, 0.05, 8, 1, false, 0.3, 5.6), vl({ color: i % 2 ? 0x5aa04e : 0x3f8a46, roughness: 0.8, flatShading: true }));
            m.position.set(x, 0.11, z);
            m.rotation.y = i * 1.3;
            la.add(m);
            if (i % 3 === 0) {
                const hoa = new THREE.Mesh(hh('ConeGeometry', 0.16, 0.26, 6), vl({ color: 0xf5a3c7, roughness: 0.7, flatShading: true }));
                hoa.position.set(x + 0.1, 0.26, z);
                la.add(hoa);
            }
        });
        group.add(gop(la));
        [[-17.4, 2.2], [-14.6, 3.4], [-11.6, 3.7], [-4.2, 1.6], [-3.6, -0.6], [-16.8, -3.6]].forEach(([x, z]) => lau(x, z));
        taoSanGo(group, -8.67, 2.3, 1.6, 2.6);
        dat(createBrokenStation(group, 0, 0), 4.4, 2.6, 1.5, 0.8);
        const nha = createStiltHouse(group, 0, 0);
        nha.rotation.y = -0.55;
        dat(nha, 14.4, 2.6, 3.6, 2.7, true, 6);
        const nha2 = createStiltHouse(group, 0, 0);
        nha2.scale.setScalar(0.85);
        nha2.rotation.y = 0.1;
        dat(nha2, 8.6, -8.4, 3.4, 2.4, true, 5);
        const nha3 = createStiltHouse(group, 0, 0);
        nha3.scale.setScalar(0.8);
        nha3.rotation.y = -0.3;
        dat(nha3, 16, -9.6, 3.2, 2.2, true, 5);
        taoSanGo(group, 11.4, -3.3, 1.5, 4.4);
        dat(createDetailedTorch(group, 0, 0), 6.7, 0.6, 0.6);
        dat(createDetailedTorch(group, 0, 0), 10.9, 5.2, 0.6);
        nguoi(12.2, -6.6, 'villager', -0.4);
    } else if (stage === 4) {
        cacDuong.forEach(d => duong(d.pts, d.w, 0xa07a55));
        const [tren, tr, ph] = cacSong;
        const w = 2.2;
        // Rãnh thải từ miệng hang và hai nhánh hạ lưu cùng một màu bạc đục
        song([[6.9, -5.3], [4.6, -4.6], [0.6, -2.9]], 0.95, NUOC_BAC);
        song([[0, -3.0], tr.pts[0], tr.pts[1], [tr.pts[1][0], 40]], w, NUOC_BAC);
        song([[0, -3.0], ph.pts[0], ph.pts[1], [ph.pts[1][0], 40]], w, NUOC_BAC);
        song([[0, -19], [0, -3.4]], w, NUOC_TRONG);
        const hang = createRedStoneCave(group, 0, 0);
        hang.rotation.y = -1.2;
        hang.scale.setScalar(0.82);
        dat(hang, 9.6, -6.4, 5.2, 3.9, true, 5.5);
        const denHang = new THREE.PointLight(0x9fe0ff, 1.1, 8, 1.6);
        denHang.position.set(6.2, 1.6, -4.8);
        group.add(denHang);
        const doDa = 0xa8472c;
        [[-5.4, -5.6, 1.2], [-9.6, -7.4, 1.6], [-13.6, -4.2, 1.3], [-7.6, -1.4, 0.9], [15.6, -1.8, 1.4], [7.4, 1.4, 0.8], [-3.6, -9.8, 1.1], [3.8, -10.2, 1.2], [-15.4, 2.4, 1.1], [15.2, 4.4, 1.1]]
            .forEach(([x, z, s]) => da(x, z, s, doDa, false));
        da(1.5, 4.7, 0.85, 0x8a5a45, false, false);
        [diem.s4_control, diem.s4_moss, diem.s4_no_moss].forEach(p => p && taoSanGo(group, p[0], p[1], 1.5, 1.7));
        // Rêu chỉ mọc dọc hai bờ của nhánh có rêu, nhánh kia chỉ có sỏi đá
        const dau = diem.s4_moss[0] < 0 ? -1 : 1;
        const bo = boTron([[0, -1.33], [11, 6.33], [11, 18]], 2.4);
        let tong = 0;
        for (let i = 1; i < b2(bo).length; i++) {
            const [p, q] = [b2(bo)[i - 1], b2(bo)[i]];
            tong++;
            if (tong < 4 || q[1] > 14 || tong % 2) continue;
            const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
            const nx = -(q[1] - p[1]) / d;
            const nz = (q[0] - p[0]) / d;
            [-1, 1].forEach(s => {
                const k = 1.5 + so(i, s) * 0.35;
                const x = q[0] + nx * s * k;
                const z = q[1] + nz * s * k;
                taoReu(group, x * dau, z, 0.7 + so(i, s, 4) * 0.4);
                if (so(i, s, 8) > 0.45) da(x * -dau, z, 0.36 + so(i, s, 5) * 0.2, 0x9a8f86, false, false);
            });
        }
        [[7, 3.6], [11, 9]].forEach(([x, z]) => {
            const den = new THREE.PointLight(0x4ade80, 0.8, 8, 1.5);
            den.position.set(x * dau, 1.3, z);
            group.add(den);
        });
    } else if (stage === 5) {
        const gach = cacDuong[0];
        duong([[0, 14], gach.pts[1]], 4.6, 0x8d7257);
        const vien = [];
        for (let z = 13; z > -4; z -= 1.15) {
            for (let k = -1; k <= 1; k++) vien.push({ x: k * 1.35 + (Math.round(z) % 2) * 0.12, z, y: 0.045, s: 1, mau: so(k, z) > 0.5 ? 0xb09a80 : 0x9c866c });
        }
        rai(group, hh('BoxGeometry', 1.2, 0.05, 1.0), vl({ color: 0xffffff, roughness: 0.95 }), vien);
        const dinh = createVillagePavilion(group, 0, 0);
        dat(dinh, 0, -8.2, 6.2, 0, true, 6);
        [-3.6, -1.8, 0, 1.8, 3.6].forEach(x => vatCan.push({ x, z: -8.2, r: 2 }));
        [[-5.3, -3.6], [5.3, -3.6], [-5.2, 6.2], [5.2, 6.2]].forEach(([x, z]) => dat(createDetailedTorch(group, 0, 0), x, z, 0.6, 0.25));
        nguoi(-3.7, -1.2, 'villager', 1.1);
        nguoi(3.7, -1.2, 'elder', -1.1);
        nguoi(-4.2, 1.4, 'hunter', 1.3);
        nguoi(4.2, 1.4, 'villager', -1.3);
        nguoi(-4.0, 3.9, 'villager', 1.8);
        nguoi(4.3, 3.9, 'villager', -1.9);
        const nha = createStiltHouse(group, 0, 0);
        nha.scale.setScalar(0.85);
        nha.rotation.y = 0.7;
        dat(nha, -13.6, -4.4, 3.4, 2.4, true, 5);
        const nha2 = createStiltHouse(group, 0, 0);
        nha2.scale.setScalar(0.85);
        nha2.rotation.y = -0.7;
        dat(nha2, 13.6, -4.4, 3.4, 2.4, true, 5);
    }

    // Cây trong bản đồ
    Object.keys(diem).forEach(k => {
        const [x, z] = diem[k];
        cam.push({ x, z, r: 2.1 }, { x, z: z + 2.6, r: 1.8 }, { x, z: z + 4.4, r: 1.3 });
    });
    const thoang = (x, z, le) =>
        !cam.some(c => Math.hypot(c.x - x, c.z - z) < c.r + le) && !tham.some(t => cachDuong(x, z, t.pts) < t.r + le);
    map.trees.forEach((t, i) => {
        const x = X3(t.x);
        const z = Z3(t.y);
        // Phía Nam của đồ vật là hướng nhìn mặc định nên cũng để trống
        if (!thoang(x, z, 0.9) || !thoang(x, z - 2.4, 0.1)) return;
        const s = 0.56 + (t.r - 22) / 16 * 0.24;
        const m = new THREE.Mesh(mauCay(i % 6), vlGop(0));
        m.position.set(x, 0, z);
        m.rotation.y = so(x, z) * 6.28;
        m.scale.setScalar(s);
        m.castShadow = true;
        m.receiveShadow = true;
        group.add(m);
        cay.push({ group: m, x, z, r: 1.35 * s, cao: 4.6 * s });
        vatCan.push({ x, z, r: 0.3 });
    });
    taoRungNgoai(group, tham);

    // Cỏ, sỏi, hoa
    const co = [];
    const soi = [];
    const hoa = [];
    const mauHoa = [0xf5d565, 0xf2a3b8, 0xe8eef5, 0xb7a3f2];
    for (let i = 0; i < 620; i++) {
        const x = (so(i, 1) - 0.5) * 42;
        const z = (so(i, 2) - 0.5) * 30;
        if (!thoang(x, z, 0.12)) continue;
        const k = i % 8;
        if (k < 5) co.push({ x, z, y: 0.12, s: 0.6 + so(i, 3) * 0.8, ry: so(i, 4) * 6, mau: stage === 4 ? 0x9a7a4e : (i % 2 ? 0x5f9a4c : 0x4a8547) });
        else if (k < 7) soi.push({ x, z, y: 0.04, s: 0.5 + so(i, 3), ry: i, rx: i, mau: stage === 4 ? 0xa06a50 : 0x8f9a92 });
        else if (stage !== 4) hoa.push({ x, z, y: 0.2, s: 0.8 + so(i, 3) * 0.5, ry: i, mau: mauHoa[i % 4] });
    }
    const trang = vl({ color: 0xffffff, roughness: 0.9, flatShading: true });
    rai(group, hh('ConeGeometry', 0.13, 0.42, 3), trang, co);
    rai(group, hh('DodecahedronGeometry', 0.13, 0), trang, soi);
    rai(group, hh('OctahedronGeometry', 0.1, 0), trang, hoa);

    return { mauNen: mau.nen, matDat, cay, vatCan, capNhat: taoCapNhat(flickeringLights, animatedFlames, animatedParticles, troi) };
}

// Chia đều các điểm trên đường gấp khúc, mỗi điểm cách nhau khoảng 1.1
function b2(pts) {
    if (pts._chia) return pts._chia;
    const ra = [pts[0]];
    let du = 0;
    for (let i = 1; i < pts.length; i++) {
        const [a, b] = [pts[i - 1], pts[i]];
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
        let t = 1.1 - du;
        while (t <= d) {
            ra.push([a[0] + (b[0] - a[0]) * t / d, a[1] + (b[1] - a[1]) * t / d]);
            t += 1.1;
        }
        du = d - (t - 1.1);
    }
    pts._chia = ra;
    return ra;
}

function taoCapNhat(den, lua, hat, troi) {
    const datVet = w => {
        let i = 1;
        while (i < w.doan.length - 1 && w.doan[i] < w.s) i++;
        const a = w.b[i - 1];
        const b = w.b[i];
        const d = w.doan[i] - w.doan[i - 1] || 1;
        const t = (w.s - w.doan[i - 1]) / d;
        const dx = (b[0] - a[0]) / d;
        const dz = (b[1] - a[1]) / d;
        w.mesh.position.set(a[0] + (b[0] - a[0]) * t - dz * w.lech, 0.085, a[1] + (b[1] - a[1]) * t + dx * w.lech);
        w.mesh.rotation.y = Math.atan2(dx, dz);
    };
    const capNhat = (dt, time) => {
        den.forEach(f => { f.light.intensity = f.base * 0.6 + Math.sin(time * 11 + f.light.id) * 0.18; });
        lua.forEach(f => {
            const s = 0.86 + Math.sin(time * f.speed + f.phase) * 0.22;
            f.mesh.scale.set(0.92 + Math.cos(time * f.speed + f.phase) * 0.1, s, 0.92);
            f.mesh.position.y = f.baseY + (s - 1) * 0.25;
        });
        hat.forEach(p => {
            p.yOffset += p.speed * dt;
            if (p.yOffset > p.maxH) p.yOffset = p.dayH;
            const a = time * 2.2 + p.phase;
            const r = p.radius * (p.yOffset / p.maxH);
            p.mesh.position.set(p.baseX + Math.cos(a) * r, p.yOffset, p.baseZ + Math.sin(a) * r);
            if (p.type === 'smoke') p.mesh.scale.setScalar(0.7 + (p.yOffset / p.maxH) * 1.4);
        });
        troi.forEach(w => { w.s = (w.s + w.v * dt) % w.tong; datVet(w); });
    };
    // Tia lửa trên đuốc phải quay về ngọn đuốc, không rơi xuống đất
    hat.forEach(p => { p.dayH = p.maxH > 4.5 ? 3.0 : (p.type === 'smoke' ? Math.min(0.9, p.maxH * 0.4) : 0.2); });
    capNhat(0, 0);
    return capNhat;
}

/* ============================================================================
   5. NHÂN VẬT VÀ ĐIỂM TƯƠNG TÁC
============================================================================ */
function taoNhanVat(T) {
    THREE = T;
    const nv = taoNguoiChoi();
    nv.lanternLight.intensity = 1.5;
    nv.lanternLight.distance = 13;
    return nv;
}

const VAT_NOI = {
    s1_log: 'book', s1_map: 'map', s1_note: 'note', s2_ph: 'sample', s2_moss: 'book', s3_swamp: 'sensor',
    s4_near_left: 'sample', s4_near_right: 'sample', s4_control: 'sample', s4_moss: 'sample', s4_no_moss: 'sample'
};
const NGUOI = { s2_hunter: ['hunter', 0.5], s3_village: ['elder', -0.4], s4_minh: ['minh', 0.15], s5_council: ['chief', 0] };

function taoDiemTuongTac(T, obj) {
    THREE = T;
    const g = new THREE.Group();
    g.position.set(X3(obj.x), 0, Z3(obj.y));
    const cua = obj.type === 'portal';
    let labelY = 2.3;
    let prop = null;

    const ring = new THREE.Mesh(hh('RingGeometry', 0.8, 1.02, 28),
        vlb({ color: cua ? 0xf59e0b : 0x5cc8ff, side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.17;
    g.add(ring);
    const beam = new THREE.Mesh(hh('CylinderGeometry', 0.2, 0.5, 2.2, 10, 1, true),
        vlb({ color: cua ? 0xfbbf24 : 0x9bdcff, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
    beam.position.y = 1.1;
    g.add(beam);

    if (NGUOI[obj.id]) {
        const n = createDetailedNPC(g, 0, 0, NGUOI[obj.id][0], 0);
        gop(n);
        n.rotation.y = NGUOI[obj.id][1];
        labelY = 2.85;
    } else if (cua && obj.dirKey) {
        gop(createDetailedSignpost(g, 0, 0, 0));
        labelY = 2.85;
    } else if (cua) {
        const t = taoThuyen();
        t.rotation.y = 0;
        g.add(t);
        labelY = 1.9;
    } else {
        prop = obj.id === 's2_current' ? taoLaKho() : createClueProp3D(VAT_NOI[obj.id]);
        prop.scale.setScalar(1.25);
        prop.position.y = 1.2;
        prop.traverse(m => { if (m.isMesh) m.castShadow = true; });
        g.add(prop);
    }

    const hitMesh = new THREE.Mesh(hh('CylinderGeometry', 1.25, 1.25, 2.8, 8),
        vlb({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
    hitMesh.position.y = 1.4;
    g.add(hitMesh);
    return { group: g, ring, beam, prop, hitMesh, labelY };
}

window.SB3D_CANH = { taoNhanVat, dungMan, taoDiemTuongTac };
})();
