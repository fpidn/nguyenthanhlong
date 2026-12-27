// Kiểm tra trang hiện tại có phải bản tiếng Anh hay không.
function laTrangTiengAnh() {
  return (document.documentElement.lang || '').trim().toLowerCase().split('-')[0] === 'en';
}

// Form liên hệ: gửi lời nhắn tới Supabase, kèm liên kết email và Zalo dự phòng khi lỗi.
(function () {
  // Trang Liên hệ
  var form = document.getElementById('contact-form');
  if (!form) return;

  var status = document.getElementById('form-status');
  var oTen = form.elements.name;
  var oEmail = form.elements.email;
  var oChuDe = form.elements.topic;
  var oNoiDung = form.elements.message;
  var oBay = form.elements.ghi_chu_phu;
  var nutGui = form.querySelector('button[type="submit"]');
  if (!status || !oTen || !oEmail || !oChuDe || !oNoiDung || !nutGui) return;

  var SUPABASE_URL = 'https://kvcuanagkiphvmjcawph.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_2VrQzpWZFjDe9PDhj5xcbA_wmIf5p2-';
  var ENDPOINT = SUPABASE_URL + '/rest/v1/lien_he';
  var THOI_HAN_MS = 15000;
  var NHAN_NUT_GOC = nutGui.textContent;
  var dangGui = false;

  // Chuỗi thông báo theo ngôn ngữ trang (Việt / Anh)
  function chuoiForm() {
    if (laTrangTiengAnh()) {
      return {
        thanhCong: 'Thank you. Your message has been received and I will reply by email within one day.',
        moEmail: 'open a pre-filled email',
        hoacZalo: ' or message ',
        thieuThongTin: 'Please fill in your name, a valid email address, and your message.',
        tenQuaDai: 'Name must be 100 characters or fewer.',
        emailSai: 'Please enter a valid email address.',
        thieuChuDe: 'Please choose a topic.',
        noiDungNgan: 'Message must be at least 2 characters.',
        noiDungDai: 'Message must be 5000 characters or fewer.',
        nutDangGui: 'Sending...',
        dangGui: 'Sending your message...',
        quaNhieu: 'Too many messages have been sent recently, so yours could not be sent right now. Your text is still here. Please try again in a few minutes, or ',
        loiChung: 'Could not send your message right now. Your text is still here. Please try again in a few minutes, or ',
        hetGio: 'The request timed out, so your message may not have gone through. Your text is still here. Please try again, or ',
        loiMang: 'Could not send your message due to a network error. Your text is still here. Please check your connection and try again, or '
      };
    }
    return {
      thanhCong: 'Tôi đã nhận lời nhắn của bạn và sẽ trả lời qua email trong vòng 1 ngày.',
      moEmail: 'mở email điền sẵn',
      hoacZalo: ' hay nhắn ',
      thieuThongTin: 'Bạn điền giúp họ tên, email hợp lệ và nội dung nhé.',
      tenQuaDai: 'Họ và tên không vượt quá 100 ký tự.',
      emailSai: 'Email chưa đúng định dạng, bạn kiểm tra lại giúp tôi.',
      thieuChuDe: 'Bạn chọn giúp chủ đề trao đổi.',
      noiDungNgan: 'Nội dung cần có ít nhất 2 ký tự.',
      noiDungDai: 'Nội dung không vượt quá 5000 ký tự.',
      nutDangGui: 'Đang gửi...',
      dangGui: 'Đang gửi lời nhắn của bạn...',
      quaNhieu: 'Hiện có khá nhiều lời nhắn được gửi trong thời gian ngắn nên lời nhắn của bạn chưa gửi được. Nội dung bạn gõ vẫn còn nguyên, bạn có thể thử lại sau ít phút, hoặc ',
      loiChung: 'Chưa gửi được lời nhắn lúc này. Nội dung bạn gõ vẫn còn nguyên, bạn có thể thử lại sau ít phút, hoặc ',
      hetGio: 'Chờ quá lâu chưa có phản hồi nên chưa chắc lời nhắn đã tới. Nội dung vẫn còn nguyên, bạn có thể thử lại, hoặc ',
      loiMang: 'Chưa gửi được lời nhắn lúc này do lỗi kết nối. Nội dung bạn gõ vẫn còn nguyên, bạn kiểm tra mạng rồi thử lại, hoặc '
    };
  }

  // Lấy chữ hiển thị của lựa chọn chủ đề (dùng cho tiêu đề email dự phòng ở bản Anh)
  function layNhanChuDe(macDinh) {
    if (oChuDe.tagName === 'SELECT') {
      var opt = oChuDe.options && oChuDe.selectedIndex >= 0 ? oChuDe.options[oChuDe.selectedIndex] : null;
      var txt = opt ? (opt.textContent || '').trim() : '';
      return txt || macDinh;
    }
    var radio = form.querySelector('input[name="topic"]:checked');
    if (radio) {
      var nhanEl = (radio.labels && radio.labels[0]) || (radio.closest ? radio.closest('label') : null);
      var nhan = nhanEl ? (nhanEl.textContent || '').trim() : '';
      return nhan || macDinh;
    }
    return macDinh;
  }

  function xoaTrangThai() {
    while (status.firstChild) status.removeChild(status.firstChild);
  }

  function datTrangThai(chu, kieu) {
    status.hidden = false;
    status.className = 'form-status' + (kieu ? ' la-' + kieu : '');
    xoaTrangThai();
    status.textContent = chu;
  }

  function taoLinkMailto(chuDe, hoTen, email, noiDung) {
    var subject = '[Website] ' + chuDe + ' — ' + hoTen;
    var body = noiDung + '\n\n—\n' + hoTen + '\n' + email;
    return 'mailto:longntswin@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function hienLoiKemDuPhong(moDau, linkMailto, tb) {
    status.hidden = false;
    status.className = 'form-status la-loi';
    xoaTrangThai();

    var aMail = document.createElement('a');
    aMail.href = linkMailto;
    aMail.textContent = tb.moEmail;

    var aZalo = document.createElement('a');
    aZalo.href = 'https://zalo.me/0905112095';
    aZalo.target = '_blank';
    aZalo.rel = 'noopener';
    aZalo.textContent = 'Zalo 0905 112 095';

    status.appendChild(document.createTextNode(moDau));
    status.appendChild(aMail);
    status.appendChild(document.createTextNode(tb.hoacZalo));
    status.appendChild(aZalo);
    status.appendChild(document.createTextNode('.'));
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (dangGui) return;
    var tb = chuoiForm();

    // Ô bẫy máy gửi rác: nếu có chữ thì báo như thành công nhưng không gửi đi
    if (oBay && oBay.value !== '') {
      oNoiDung.value = '';
      datTrangThai(tb.thanhCong, 'ok');
      return;
    }

    var hoTen = (oTen.value || '').trim();
    var email = (oEmail.value || '').trim();
    var chuDe = (oChuDe.value || '').trim();
    var noiDung = (oNoiDung.value || '').trim();

    if (!form.checkValidity() || !hoTen || !email || !noiDung) {
      datTrangThai(tb.thieuThongTin, 'loi');
      var dauLoi = form.querySelector(':invalid');
      if (dauLoi) dauLoi.focus();
      else if (!hoTen) oTen.focus();
      else if (!email) oEmail.focus();
      else oNoiDung.focus();
      return;
    }
    if (hoTen.length > 100) {
      datTrangThai(tb.tenQuaDai, 'loi');
      oTen.focus();
      return;
    }
    if (email.length < 3 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      datTrangThai(tb.emailSai, 'loi');
      oEmail.focus();
      return;
    }
    if (chuDe.length < 1 || chuDe.length > 100) {
      datTrangThai(tb.thieuChuDe, 'loi');
      if (oChuDe.focus) oChuDe.focus();
      return;
    }
    if (noiDung.length < 2) {
      datTrangThai(tb.noiDungNgan, 'loi');
      oNoiDung.focus();
      return;
    }
    if (noiDung.length > 5000) {
      datTrangThai(tb.noiDungDai, 'loi');
      oNoiDung.focus();
      return;
    }

    var chuDeEmail = laTrangTiengAnh() ? layNhanChuDe(chuDe) : chuDe;
    var linkMailto = taoLinkMailto(chuDeEmail, hoTen, email, noiDung);
    dangGui = true;
    nutGui.disabled = true;
    nutGui.textContent = tb.nutDangGui;
    datTrangThai(tb.dangGui, '');

    var boHuy = typeof AbortController === 'function' ? new AbortController() : null;
    var henGio = boHuy ? window.setTimeout(function () { boHuy.abort(); }, THOI_HAN_MS) : null;
    var tuyChon = {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({
        ho_ten: hoTen,
        email: email,
        chu_de: chuDe,
        noi_dung: noiDung
      })
    };
    if (boHuy) tuyChon.signal = boHuy.signal;

    fetch(ENDPOINT, tuyChon)
      .then(function (phanHoi) {
        if (phanHoi.ok) {
          oNoiDung.value = '';
          datTrangThai(tb.thanhCong, 'ok');
          return;
        }
        return phanHoi.json().catch(function () { return null; }).then(function (duLieuLoi) {
          var thongDiepLoi = duLieuLoi && typeof duLieuLoi.message === 'string' ? duLieuLoi.message : '';
          if (thongDiepLoi.indexOf('qua-nhieu') !== -1) {
            hienLoiKemDuPhong(tb.quaNhieu, linkMailto, tb);
          } else {
            hienLoiKemDuPhong(tb.loiChung, linkMailto, tb);
          }
        });
      })
      .catch(function (loi) {
        if (loi && loi.name === 'AbortError') {
          hienLoiKemDuPhong(tb.hetGio, linkMailto, tb);
        } else {
          hienLoiKemDuPhong(tb.loiMang, linkMailto, tb);
        }
      })
      .then(function () {
        if (henGio !== null) window.clearTimeout(henGio);
        dangGui = false;
        nutGui.disabled = false;
        nutGui.textContent = NHAN_NUT_GOC;
      });
  });
})();

// Trang Giới thiệu: thu gọn danh sách dài, bấm nút để xem hết.
// soHien: số mục hiện sẵn; chiDienThoai: chỉ thu gọn ở màn hình nhỏ.
function thuGon(khung, soHien, chu, chiDienThoai, chuAnh) {
  if (!khung) return;
  var an = Array.prototype.slice.call(khung.children, soHien);
  if (!an.length) return;
  var lop = chiDienThoai ? 'thu-gon-dt' : 'thu-gon';
  an.forEach(function (el) { el.classList.add(lop); });
  var nut = document.createElement('button');
  nut.type = 'button';
  nut.className = 'btn btn-light nut-xem-them' + (chiDienThoai ? ' chi-dt' : '');
  if (laTrangTiengAnh() && chuAnh) {
    var danhTu = an.length === 1 ? chuAnh[0] : chuAnh[1];
    nut.textContent = 'Show ' + an.length + ' more ' + danhTu;
  } else {
    nut.textContent = 'Xem thêm ' + an.length + ' ' + chu;
  }
  function moHet(dua) {
    an.forEach(function (el) { el.classList.remove(lop); });
    nut.remove();
    if (dua === true) {
      var dich = an[0].querySelector('a') || an[0];
      if (dich === an[0]) dich.tabIndex = -1;
      dich.focus({ preventScroll: true });
    }
  }
  nut.addEventListener('click', function () { moHet(true); });
  khung.insertAdjacentElement('afterend', nut);
  return moHet;
}
thuGon(document.querySelector('.certs ul'), 3, 'chứng chỉ', true, ['certificate', 'certificates']);

// Trang Giới thiệu: lọc ảnh + xem ảnh lớn
(function () {
  var gallery = document.getElementById('gallery');
  if (!gallery) return;
  var figures = Array.prototype.slice.call(gallery.querySelectorAll('figure'));
  var filter = document.querySelector('[data-filter="gallery"]');
  var chips = filter.querySelectorAll('.chip');
  var moHetAnh = thuGon(gallery, 7, 'ảnh', false, ['photo', 'photos']);
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      var v = chip.dataset.value;
      if (moHetAnh) moHetAnh();
      figures.forEach(function (f) { f.hidden = !(v === 'all' || f.dataset.tag === v); });
    });
  });

  var box = null, idx = 0, opener = null;
  function visible() { return figures.filter(function (f) { return !f.hidden; }); }
  function show(i) {
    var list = visible();
    idx = (i + list.length) % list.length;
    var f = list[idx], img = f.querySelector('img');
    box.querySelector('img').src = f.querySelector('a').getAttribute('href');
    box.querySelector('img').alt = img.alt;
    box.querySelector('p').textContent = f.querySelector('figcaption').textContent;
  }
  function close() {
    if (!box) return;
    box.remove(); box = null;
    document.documentElement.classList.remove('khoa-cuon');
    document.removeEventListener('keydown', onKey);
    if (opener) opener.focus();
  }
  function onKey(e) {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'Tab' && box) {
      var btns = Array.prototype.slice.call(box.querySelectorAll('button'));
      if (!btns.length) return;
      e.preventDefault();
      var i = btns.indexOf(document.activeElement);
      var next = e.shiftKey ? (i <= 0 ? btns.length - 1 : i - 1) : (i + 1) % btns.length;
      btns[next].focus();
    }
  }
  function open(fig) {
    var laAnh = laTrangTiengAnh();
    box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', laAnh ? 'View photo' : 'Xem ảnh');
    box.innerHTML = '<img alt=""><p></p>' +
      '<button type="button" class="lb-close" aria-label="' + (laAnh ? 'Close' : 'Đóng') + '">×</button>' +
      '<button type="button" class="lb-prev" aria-label="' + (laAnh ? 'Previous photo' : 'Ảnh trước') + '">‹</button>' +
      '<button type="button" class="lb-next" aria-label="' + (laAnh ? 'Next photo' : 'Ảnh sau') + '">›</button>';
    document.body.appendChild(box);
    document.documentElement.classList.add('khoa-cuon');
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    box.querySelector('.lb-close').addEventListener('click', close);
    box.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
    box.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
    document.addEventListener('keydown', onKey);
    show(visible().indexOf(fig));
    box.querySelector('.lb-close').focus();
  }
  figures.forEach(function (f) {
    f.querySelector('a').addEventListener('click', function (e) {
      e.preventDefault(); opener = this; open(f);
    });
  });
})();
