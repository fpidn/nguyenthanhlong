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
  var TB_THANH_CONG = 'Tôi đã nhận lời nhắn của bạn và sẽ trả lời qua email sớm.';
  var dangGui = false;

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

  function hienLoiKemDuPhong(moDau, linkMailto) {
    status.hidden = false;
    status.className = 'form-status la-loi';
    xoaTrangThai();

    var aMail = document.createElement('a');
    aMail.href = linkMailto;
    aMail.textContent = 'mở email điền sẵn';

    var aZalo = document.createElement('a');
    aZalo.href = 'https://zalo.me/0905112095';
    aZalo.target = '_blank';
    aZalo.rel = 'noopener';
    aZalo.textContent = 'Zalo 0905 112 095';

    status.appendChild(document.createTextNode(moDau));
    status.appendChild(aMail);
    status.appendChild(document.createTextNode(' hay nhắn '));
    status.appendChild(aZalo);
    status.appendChild(document.createTextNode('.'));
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (dangGui) return;

    // Ô bẫy máy gửi rác: nếu có chữ thì báo như thành công nhưng không gửi đi
    if (oBay && oBay.value !== '') {
      oNoiDung.value = '';
      datTrangThai(TB_THANH_CONG, 'ok');
      return;
    }

    var hoTen = (oTen.value || '').trim();
    var email = (oEmail.value || '').trim();
    var chuDe = (oChuDe.value || '').trim();
    var noiDung = (oNoiDung.value || '').trim();

    if (!form.checkValidity() || !hoTen || !email || !noiDung) {
      datTrangThai('Bạn điền giúp họ tên, email hợp lệ và nội dung nhé.', 'loi');
      var dauLoi = form.querySelector(':invalid');
      if (dauLoi) dauLoi.focus();
      else if (!hoTen) oTen.focus();
      else if (!email) oEmail.focus();
      else oNoiDung.focus();
      return;
    }
    if (hoTen.length > 100) {
      datTrangThai('Họ và tên không vượt quá 100 ký tự.', 'loi');
      oTen.focus();
      return;
    }
    if (email.length < 3 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      datTrangThai('Email chưa đúng định dạng, bạn kiểm tra lại giúp tôi.', 'loi');
      oEmail.focus();
      return;
    }
    if (chuDe.length < 1 || chuDe.length > 100) {
      datTrangThai('Bạn chọn giúp chủ đề trao đổi.', 'loi');
      oChuDe.focus();
      return;
    }
    if (noiDung.length < 2) {
      datTrangThai('Nội dung cần có ít nhất 2 ký tự.', 'loi');
      oNoiDung.focus();
      return;
    }
    if (noiDung.length > 5000) {
      datTrangThai('Nội dung không vượt quá 5000 ký tự.', 'loi');
      oNoiDung.focus();
      return;
    }

    var linkMailto = taoLinkMailto(chuDe, hoTen, email, noiDung);
    dangGui = true;
    nutGui.disabled = true;
    nutGui.textContent = 'Đang gửi...';
    datTrangThai('Đang gửi lời nhắn của bạn...', '');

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
          datTrangThai(TB_THANH_CONG, 'ok');
          return;
        }
        return phanHoi.json().catch(function () { return null; }).then(function (duLieuLoi) {
          var thongDiepLoi = duLieuLoi && typeof duLieuLoi.message === 'string' ? duLieuLoi.message : '';
          if (thongDiepLoi.indexOf('qua-nhieu') !== -1) {
            hienLoiKemDuPhong(
              'Hiện có khá nhiều lời nhắn được gửi trong thời gian ngắn nên lời nhắn của bạn chưa gửi được. Nội dung bạn gõ vẫn còn nguyên, bạn có thể thử lại sau ít phút, hoặc ',
              linkMailto
            );
          } else {
            hienLoiKemDuPhong(
              'Chưa gửi được lời nhắn lúc này. Nội dung bạn gõ vẫn còn nguyên, bạn có thể thử lại sau ít phút, hoặc ',
              linkMailto
            );
          }
        });
      })
      .catch(function (loi) {
        if (loi && loi.name === 'AbortError') {
          hienLoiKemDuPhong(
            'Chờ quá lâu chưa có phản hồi nên chưa chắc lời nhắn đã tới. Nội dung vẫn còn nguyên, bạn có thể thử lại, hoặc ',
            linkMailto
          );
        } else {
          hienLoiKemDuPhong(
            'Chưa gửi được lời nhắn lúc này do lỗi kết nối. Nội dung bạn gõ vẫn còn nguyên, bạn kiểm tra mạng rồi thử lại, hoặc ',
            linkMailto
          );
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
function thuGon(khung, soHien, chu, chiDienThoai) {
  if (!khung) return;
  var an = Array.prototype.slice.call(khung.children, soHien);
  if (!an.length) return;
  var lop = chiDienThoai ? 'thu-gon-dt' : 'thu-gon';
  an.forEach(function (el) { el.classList.add(lop); });
  var nut = document.createElement('button');
  nut.type = 'button';
  nut.className = 'btn btn-light nut-xem-them' + (chiDienThoai ? ' chi-dt' : '');
  nut.textContent = 'Xem thêm ' + an.length + ' ' + chu;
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
thuGon(document.querySelector('.timeline-wrap .timeline'), 4, 'công việc trước đây', true);
thuGon(document.querySelector('.certs ul'), 3, 'chứng chỉ', true);

// Trang Giới thiệu: lọc ảnh + xem ảnh lớn
(function () {
  var gallery = document.getElementById('gallery');
  if (!gallery) return;
  var figures = Array.prototype.slice.call(gallery.querySelectorAll('figure'));
  var filter = document.querySelector('[data-filter="gallery"]');
  var chips = filter.querySelectorAll('.chip');
  var moHetAnh = thuGon(gallery, 7, 'ảnh', false);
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
    document.removeEventListener('keydown', onKey);
    if (opener) opener.focus();
  }
  function onKey(e) {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'ArrowLeft') show(idx - 1);
  }
  function open(fig) {
    box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Xem ảnh');
    box.innerHTML = '<img alt=""><p></p>' +
      '<button type="button" class="lb-close" aria-label="Đóng">×</button>' +
      '<button type="button" class="lb-prev" aria-label="Ảnh trước">‹</button>' +
      '<button type="button" class="lb-next" aria-label="Ảnh sau">›</button>';
    document.body.appendChild(box);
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
