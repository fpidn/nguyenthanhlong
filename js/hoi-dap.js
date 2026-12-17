// Mục hỏi đáp công khai ở Trang chủ, tải dữ liệu từ Supabase bằng fetch thuần
(function () {
  'use strict';

  const khung = document.getElementById('hoi-dap');
  const danhSachKhung = document.getElementById('hoi-dap-danh-sach');
  if (!khung || !danhSachKhung || typeof fetch !== 'function') return;

  const SUPABASE_URL = 'https://kvcuanagkiphvmjcawph.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_2VrQzpWZFjDe9PDhj5xcbA_wmIf5p2-';
  const ENDPOINT = SUPABASE_URL.replace(/\/+$/, '') + '/rest/v1/hoi_dap';
  const THOI_HAN_MS = 15000;
  const TOI_DA_CAU_HOI = 50;
  const SO_HIEN_BAN_DAU = 5;

  // Định dạng mốc thời gian ISO sang DD/MM/YYYY
  function dinhDangNgay(chuoiIso) {
    if (typeof chuoiIso !== 'string' || !chuoiIso) return '';
    const ngay = new Date(chuoiIso);
    if (Number.isNaN(ngay.getTime())) return '';
    const dd = String(ngay.getDate()).padStart(2, '0');
    const mm = String(ngay.getMonth() + 1).padStart(2, '0');
    const yyyy = ngay.getFullYear();
    return dd + '/' + mm + '/' + yyyy;
  }

  // Tạo một mục hỏi đáp dạng <details><summary>, chỉ dùng textContent
  function taoMucHoiDap(muc, anBanDau) {
    const details = document.createElement('details');
    details.className = 'hoi-dap-muc';
    if (anBanDau) details.hidden = true;

    const summary = document.createElement('summary');
    const tieuDe = document.createElement('span');
    tieuDe.className = 'hoi-dap-cau-hoi';
    tieuDe.textContent = muc.cau_hoi.trim();
    summary.appendChild(tieuDe);

    const noiDung = document.createElement('div');
    noiDung.className = 'hoi-dap-noi-dung';

    const traLoi = document.createElement('p');
    traLoi.className = 'hoi-dap-tra-loi';
    traLoi.textContent = muc.tra_loi.trim();
    noiDung.appendChild(traLoi);

    const ngayChuoi = dinhDangNgay(muc.dang_luc);
    if (ngayChuoi) {
      const thoiGian = document.createElement('time');
      thoiGian.className = 'hoi-dap-ngay meta';
      thoiGian.setAttribute('datetime', muc.dang_luc);
      thoiGian.textContent = ngayChuoi;
      noiDung.appendChild(thoiGian);
    }

    details.appendChild(summary);
    details.appendChild(noiDung);
    return details;
  }

  // Gọi fetch có giới hạn thời gian chờ 15 giây
  async function goiCoThoiHan(url, tuyChon) {
    const boHuy = typeof AbortController === 'function' ? new AbortController() : null;
    const henGio = boHuy
      ? window.setTimeout(function () {
          boHuy.abort();
        }, THOI_HAN_MS)
      : null;

    try {
      const cauHinh = boHuy ? Object.assign({}, tuyChon, { signal: boHuy.signal }) : tuyChon;
      return await fetch(url, cauHinh);
    } finally {
      if (henGio !== null) window.clearTimeout(henGio);
    }
  }

  // Tải tối đa 50 câu hỏi đã đăng, mới nhất trước; lỗi hoặc trống thì giữ nguyên khối ẩn
  async function taiHoiDap() {
    const url = ENDPOINT
      + '?select=id,cau_hoi,tra_loi,dang_luc'
      + '&order=dang_luc.desc,id.desc'
      + '&limit=' + TOI_DA_CAU_HOI;

    try {
      const phanHoi = await goiCoThoiHan(url, {
        method: 'GET',
        headers: {
          apikey: SUPABASE_KEY,
          Accept: 'application/json'
        }
      });

      if (!phanHoi.ok) return;

      const duLieu = await phanHoi.json();
      if (!Array.isArray(duLieu)) return;

      const danhSach = duLieu.filter(function (muc) {
        return muc
          && typeof muc.cau_hoi === 'string' && muc.cau_hoi.trim().length > 0
          && typeof muc.tra_loi === 'string' && muc.tra_loi.trim().length > 0;
      });

      if (danhSach.length === 0) return;

      const manh = document.createDocumentFragment();
      const mucAn = [];

      for (let i = 0; i < danhSach.length; i += 1) {
        const laAn = i >= SO_HIEN_BAN_DAU;
        const theMuc = taoMucHoiDap(danhSach[i], laAn);
        if (laAn) mucAn.push(theMuc);
        manh.appendChild(theMuc);
      }

      while (danhSachKhung.firstChild) {
        danhSachKhung.removeChild(danhSachKhung.firstChild);
      }
      danhSachKhung.appendChild(manh);

      if (mucAn.length > 0) {
        const nutXemThem = document.createElement('button');
        nutXemThem.type = 'button';
        nutXemThem.className = 'btn btn-light nut-xem-them hoi-dap-xem-them';
        nutXemThem.textContent = 'Xem thêm câu hỏi';
        nutXemThem.addEventListener('click', function () {
          for (let j = 0; j < mucAn.length; j += 1) {
            mucAn[j].hidden = false;
          }
          nutXemThem.remove();
          const dauTien = mucAn[0].querySelector('summary');
          if (dauTien) dauTien.focus({ preventScroll: true });
        });
        danhSachKhung.insertAdjacentElement('afterend', nutXemThem);
      }

      khung.hidden = false;
    } catch (_) {
      // Lỗi mạng hoặc hết thời gian chờ: giữ nguyên khối ẩn, không báo gì
    }
  }

  taiHoiDap();
})();
