// Phần bình luận dưới bài viết, gọi trực tiếp Supabase REST API bằng fetch thuần
const SUPABASE_URL = 'https://kvcuanagkiphvmjcawph.supabase.co';
const SUPABASE_KEY = 'sb_publishable_2VrQzpWZFjDe9PDhj5xcbA_wmIf5p2-';

(function () {
  'use strict';

  const CHUOI = {
    vi: {
      thanhCong: 'Tôi đã nhận bình luận của bạn. Bình luận sẽ hiện trên trang sau khi tôi duyệt.',
      dangTai: 'Đang tải bình luận...',
      trong: 'Chưa có bình luận nào. Bạn có thể chia sẻ trước.',
      loiTai: 'Chưa tải được bình luận lúc này. Bạn vẫn có thể gửi bình luận bên dưới.',
      thieuTen: 'Bạn vui lòng nhập tên trước khi gửi.',
      tenQuaDai: 'Tên không vượt quá 60 ký tự.',
      noiDungQuaNgan: 'Nội dung bình luận cần có ít nhất 2 ký tự.',
      noiDungQuaDai: 'Nội dung bình luận không vượt quá 2000 ký tự.',
      nutDangGui: 'Đang gửi...',
      dangGui: 'Đang gửi bình luận của bạn...',
      loiQuaNhieu: 'Hiện có khá nhiều bình luận được gửi trong thời gian ngắn. Nội dung bạn viết vẫn còn nguyên, bạn thử gửi lại sau ít phút.',
      loiGui: 'Không gửi được bình luận lúc này. Nội dung bạn viết vẫn còn nguyên, bạn thử gửi lại sau ít phút.',
      loiHetHan: 'Hết thời gian chờ phản hồi từ máy chủ. Nội dung bạn viết vẫn còn nguyên, bạn thử gửi lại sau ít phút.',
      loiMang: 'Không kết nối được tới máy chủ lúc này. Nội dung bạn viết vẫn còn nguyên, bạn kiểm tra mạng rồi thử lại.'
    },
    en: {
      thanhCong: 'Thank you. Your comment will appear on this page once I have approved it.',
      dangTai: 'Loading comments...',
      trong: 'No comments yet. You can be the first.',
      loiTai: 'Could not load comments at the moment. You can still leave a comment below.',
      thieuTen: 'Please enter your name before sending.',
      tenQuaDai: 'Your name must be 60 characters or fewer.',
      noiDungQuaNgan: 'Your comment must be at least 2 characters long.',
      noiDungQuaDai: 'Your comment must be 2000 characters or fewer.',
      nutDangGui: 'Sending...',
      dangGui: 'Sending your comment...',
      loiQuaNhieu: 'Too many comments have been sent in a short time. What you wrote is still here, so please try again in a few minutes.',
      loiGui: 'Could not send your comment at the moment. What you wrote is still here, so please try again in a few minutes.',
      loiHetHan: 'The server took too long to respond. What you wrote is still here, so please try again in a few minutes.',
      loiMang: 'Could not connect to the server at the moment. What you wrote is still here, so please check your connection and try again.'
    }
  };
  const THANG_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const laTiengAnh = /^en(?:-|$)/i.test((document.documentElement.lang || '').trim());
  const tb = laTiengAnh ? CHUOI.en : CHUOI.vi;

  // Tìm đúng khối bình luận gắn với slug bài viết; không có thì dừng ngay
  const khung = document.querySelector('section.binh-luan#binh-luan[data-bai]');
  if (!khung) return;

  const slug = (khung.dataset.bai || '').trim();
  if (!slug) return;

  const khungDanhSach = khung.querySelector('#binh-luan-danh-sach');
  const form = khung.querySelector('#binh-luan-form');
  const oTen = khung.querySelector('#binh-luan-ten');
  const oNoiDung = khung.querySelector('#binh-luan-noi-dung');
  const oBay = khung.querySelector('#binh-luan-trang-web');
  const nutGui = khung.querySelector('#binh-luan-gui');
  const dongTrangThai = khung.querySelector('#binh-luan-trang-thai');

  if (!khungDanhSach || !form || !oTen || !oNoiDung || !nutGui || !dongTrangThai) {
    return;
  }

  // Hiện danh sách và form khi trình duyệt có bật JavaScript
  khungDanhSach.hidden = false;
  form.hidden = false;

  const endpoint = SUPABASE_URL.replace(/\/+$/, '') + '/rest/v1/binh_luan';
  const THOI_HAN_MS = 15000;
  const TOI_DA_BINH_LUAN = 200;
  const NHAN_NUT_GOC = nutGui.textContent;

  let dangGui = false;

  // Định dạng mốc thời gian ISO sang DD/MM/YYYY (hoặc "22 Dec 2026" khi là tiếng Anh)
  function dinhDangNgay(chuoiIso) {
    const ngay = new Date(chuoiIso);
    if (Number.isNaN(ngay.getTime())) return '';
    const yyyy = ngay.getFullYear();
    if (laTiengAnh) {
      return ngay.getDate() + ' ' + THANG_EN[ngay.getMonth()] + ' ' + yyyy;
    }
    const dd = String(ngay.getDate()).padStart(2, '0');
    const mm = String(ngay.getMonth() + 1).padStart(2, '0');
    return dd + '/' + mm + '/' + yyyy;
  }

  // Hiển thị thông báo trạng thái cho form (chỉ dùng textContent)
  function datTrangThai(noiDung, kieu) {
    dongTrangThai.textContent = noiDung;
    dongTrangThai.className = 'binh-luan-trang-thai' + (kieu ? ' la-' + kieu : '');
  }

  // Hiện một câu ngắn trong khung danh sách (khi đang tải, trống hoặc lỗi)
  function hienThongBaoDanhSach(noiDung, laLoi) {
    const p = document.createElement('p');
    p.className = laLoi ? 'binh-luan-trong binh-luan-loi' : 'binh-luan-trong';
    p.textContent = noiDung;
    khungDanhSach.replaceChildren(p);
  }

  // Tạo phần tử hiển thị cho từng bình luận, tuyệt đối chỉ dùng textContent
  function taoMucBinhLuan(muc) {
    const li = document.createElement('li');
    li.className = 'binh-luan-muc card';

    const dau = document.createElement('div');
    dau.className = 'binh-luan-dau';

    const ten = document.createElement('strong');
    ten.className = 'binh-luan-ten';
    ten.textContent = typeof muc.ten === 'string' ? muc.ten : '';

    const thoiGian = document.createElement('time');
    thoiGian.className = 'binh-luan-ngay meta';
    if (typeof muc.tao_luc === 'string') {
      thoiGian.setAttribute('datetime', muc.tao_luc);
      thoiGian.textContent = dinhDangNgay(muc.tao_luc);
    }

    dau.append(ten, thoiGian);

    const noiDung = document.createElement('p');
    noiDung.className = 'binh-luan-noi-dung';
    noiDung.textContent = typeof muc.noi_dung === 'string' ? muc.noi_dung : '';

    li.append(dau, noiDung);
    return li;
  }

  // Gọi fetch có giới hạn thời gian chờ 15 giây
  async function goiCoThoiHan(url, tuyChon) {
    const boHuy = new AbortController();
    const henGio = window.setTimeout(function () {
      boHuy.abort();
    }, THOI_HAN_MS);

    try {
      return await fetch(url, Object.assign({}, tuyChon, { signal: boHuy.signal }));
    } finally {
      window.clearTimeout(henGio);
    }
  }

  // Tải tối đa 200 bình luận đã duyệt của bài, xếp cũ trước mới sau
  async function taiBinhLuan() {
    hienThongBaoDanhSach(tb.dangTai, false);

    const url = endpoint
      + '?select=id,ten,noi_dung,tao_luc'
      + '&bai=eq.' + encodeURIComponent(slug)
      + '&order=tao_luc.asc,id.asc'
      + '&limit=' + TOI_DA_BINH_LUAN;

    try {
      const phanHoi = await goiCoThoiHan(url, {
        method: 'GET',
        headers: {
          apikey: SUPABASE_KEY,
          Accept: 'application/json'
        }
      });

      if (!phanHoi.ok) {
        throw new Error('HTTP ' + phanHoi.status);
      }

      const danhSach = await phanHoi.json();
      if (!Array.isArray(danhSach)) {
        throw new Error('Dữ liệu không hợp lệ');
      }

      if (danhSach.length === 0) {
        hienThongBaoDanhSach(tb.trong, false);
        return;
      }

      const ol = document.createElement('ol');
      ol.className = 'binh-luan-ds';

      const manh = document.createDocumentFragment();
      for (let i = 0; i < danhSach.length; i += 1) {
        manh.appendChild(taoMucBinhLuan(danhSach[i]));
      }
      ol.appendChild(manh);
      khungDanhSach.replaceChildren(ol);
    } catch (_) {
      hienThongBaoDanhSach(tb.loiTai, true);
    }
  }

  // Xử lý gửi bình luận mới
  form.addEventListener('submit', async function (suKien) {
    suKien.preventDefault();
    if (dangGui) return;

    // Ô bẫy máy gửi rác: nếu có chữ thì báo như thành công nhưng không gửi đi
    if (oBay && oBay.value !== '') {
      oNoiDung.value = '';
      datTrangThai(tb.thanhCong, 'ok');
      return;
    }

    const ten = oTen.value.trim();
    const noiDung = oNoiDung.value.trim();

    if (ten.length < 1) {
      datTrangThai(tb.thieuTen, 'loi');
      oTen.focus();
      return;
    }
    if (ten.length > 60) {
      datTrangThai(tb.tenQuaDai, 'loi');
      oTen.focus();
      return;
    }
    if (noiDung.length < 2) {
      datTrangThai(tb.noiDungQuaNgan, 'loi');
      oNoiDung.focus();
      return;
    }
    if (noiDung.length > 2000) {
      datTrangThai(tb.noiDungQuaDai, 'loi');
      oNoiDung.focus();
      return;
    }

    dangGui = true;
    nutGui.disabled = true;
    nutGui.textContent = tb.nutDangGui;
    datTrangThai(tb.dangGui, '');

    try {
      const phanHoi = await goiCoThoiHan(endpoint, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_KEY,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({
          bai: slug,
          ten: ten,
          noi_dung: noiDung
        })
      });

      if (phanHoi.ok) {
        oNoiDung.value = '';
        datTrangThai(tb.thanhCong, 'ok');
        return;
      }

      // Đọc nội dung lỗi từ Supabase để phân biệt lỗi gửi dồn 'qua-nhieu'
      let thongDiepLoi = '';
      try {
        const duLieuLoi = await phanHoi.json();
        if (duLieuLoi && typeof duLieuLoi.message === 'string') {
          thongDiepLoi = duLieuLoi.message;
        }
      } catch (_) {
        // Phản hồi lỗi không phải JSON
      }

      if (thongDiepLoi.indexOf('qua-nhieu') !== -1) {
        datTrangThai(tb.loiQuaNhieu, 'loi');
      } else {
        datTrangThai(tb.loiGui, 'loi');
      }
    } catch (loi) {
      if (loi && loi.name === 'AbortError') {
        datTrangThai(tb.loiHetHan, 'loi');
      } else {
        datTrangThai(tb.loiMang, 'loi');
      }
    } finally {
      dangGui = false;
      nutGui.disabled = false;
      nutGui.textContent = NHAN_NUT_GOC;
    }
  });

  taiBinhLuan();
})();
