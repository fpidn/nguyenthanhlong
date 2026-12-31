/*
 * © 2026 Nguyễn Thành Long (ga.edu.vn). Bảo lưu mọi quyền.
 * Vui lòng không sao chép, đăng lại hoặc bán khi chưa có đồng ý của tác giả.
 * Liên hệ: https://ga.edu.vn/lien-he.html
 */

(() => {
  'use strict';

  /* =========================================================================
     1. TOÀN BỘ CÂU CHỮ & DỮ LIỆU MÀN CHƠI (CHU & LEVELS)
     ========================================================================= */
  const CHU = {
    dinhDangSo: 'vi-VN',
    donViDiem: 'đ',
    manHud: 'Màn {id}/{tong}',
    tapHuan: 'Tập huấn',
    huongDan: 'Hướng dẫn',
    nhanNutHd: 'HD',
    dauHoanThanh: '✓',
    dongHoDocDe: '⏱️ Đang đọc đề',
    dongHoKhongTinhGio: '⏱️ Không tính giờ',
    dongHoChay: '⏱️ {gio}',
    diemHud: '🏆 {diem}{donVi}',
    diemTapHuan: '🏆 Tập huấn',
    comboHud: '🔥 x{heSo}',
    comboHudChuoi: '🔥 x{heSo} ({chuoi})',
    traiTimCon: '❤️',
    traiTimMat: '🖤',
    nhanTimAria: 'Còn {con} trên {tong} tim',
    loaBat: '🔊',
    loaTat: '🔇',
    nhanTatAm: 'Tắt âm thanh',
    nhanBatAm: 'Bật âm thanh',
    nhanManDaXong: '{tieuDe} (đã hoàn thành)',
    demThe: 'Thẻ {hienTai} / {tong}',
    nhanTheDangLat: 'Thẻ hiện tại: {ten}. Kéo lên ô sơ đồ hoặc chạm vào ô đích.',
    thuongTocDo: '+{diem}{donVi}',
    nhanOPlaceholder: 'Thả thẻ hoặc chạm vào đây',
    nhanIv1Khoa: 'IV 1: Đã khóa',
    nhanOTrongAria: '{nhan}: ô trống, bấm để đặt thẻ hiện tại',
    nhanODaDienAria: '{nhan}: {noiDung}',
    huongDanBuoc1: '<strong>Bước 1/4:</strong> Chào mừng bạn. Trước mỗi màn, đồng hồ sẽ tạm dừng để bạn đọc Bối cảnh và xem Sơ đồ. Bấm nút <strong>Sẵn sàng rút thẻ đầu tiên</strong> bên dưới để bắt đầu.',
    huongDanBuoc2: '<strong>Bước 2/4:</strong> Thẻ <em>"Thời lượng ngủ đủ giấc"</em> là <strong>Biến độc lập (IV)</strong>. Hãy kéo thẻ hoặc chạm thẳng vào ô <strong>IV: Biến độc lập</strong> đang phát sáng.',
    huongDanBuoc3: '<strong>Bước 3/4:</strong> Cẩn thận! <em>"Màu sắc chiếc gối đang dùng"</em> là <strong>Thẻ nhiễu</strong>. Hãy kéo thẻ hoặc bấm nút <strong>Thùng Rác Thẻ Nhiễu</strong> đang phát sáng.',
    huongDanBuoc4: '<strong>Bước 4/4:</strong> Thẻ <em>"Mức độ tỉnh táo buổi sáng"</em> là <strong>Biến phụ thuộc (DV)</strong>. Hãy đặt vào ô <strong>DV: Biến phụ thuộc</strong> đang phát sáng để hoàn thành mô hình.',
    khenTapHuan1: 'Chính xác! Vào màn chính thức, xếp đúng nhanh trong 15 giây sẽ được thưởng thêm tối đa 25 điểm tốc độ mỗi thẻ.',
    khenTapHuan2: 'Chuẩn rồi! Loại đúng thẻ nhiễu giúp bạn giữ nguyên tim và tăng chuỗi combo nhân điểm lên đến x2.0.',
    khenTapHuan3: 'Tuyệt vời! Bạn đã hoàn thành sơ đồ mẫu đầu tiên.',
    tieuDeChinhXac: 'CHÍNH XÁC',
    tieuDeGoiYTapHuan: 'GỢI Ý TẬP HUẤN',
    loiGoiYTapHuan: 'Thẻ này cần đặt vào vị trí đang phát sáng. Bạn hãy thử lại nhé!',
    loiKhen: [
      'Chuẩn xác! Hội đồng gật gù đồng tình với cách xếp biến này.',
      'Sắc bén quá! Đúng mạch lập luận nghiên cứu rồi.',
      'Mượt mà! Mũi tên giả thuyết đã vào đúng chỗ.'
    ],
    tienToComboX2: 'Chuỗi combo đã đạt mức nhân x2.0! ',
    tieuDeKhenCongDiem: 'HỘI ĐỒNG NHẬN XÉT (+{diem}{donVi})',
    tieuDeKhenKhongDiem: 'HỘI ĐỒNG NHẬN XÉT (0{donVi})',
    tieuDeSaiTruDiem: 'GIẢ THUYẾT NGƯỢC LOGIC (-{tru}{donVi})',
    tieuDeSaiKhongTru: 'GIẢ THUYẾT NGƯỢC LOGIC',
    hetTimThongBao: 'Bạn đã hết tim nên các thẻ còn lại của màn này không được cộng điểm. Bạn hãy xếp nốt để xem mô hình đúng.',
    tieuDeRoiGame: 'THÔNG BÁO',
    loiRoiGame: 'Bạn vừa rời bài học nên bị trừ 20 điểm.',
    diemNoiCong: '+{diem}{donVi}',
    diemNoiTru: '-{tru}{donVi}',
    khenThungRac: 'Quá tỉnh! Bạn đã loại bỏ đúng thẻ nhiễu “{card}”.',
    saiNemBienThat: 'Khoan đã! “{card}” là biến thật quan trọng của mô hình, đừng đưa vào thùng rác nhé.',
    saiDvVaoIv: '“{card}” là biến phụ thuộc (DV), là biến mà nghiên cứu muốn giải thích, nên không đặt vào ô biến độc lập.',
    saiMod: '“{card}” là biến điều tiết (Moderator) làm mạnh hoặc yếu mối quan hệ, chưa đúng ô {slot}.',
    saiMed: '“{card}” là biến trung gian (Mediator) giải thích cơ chế tác động, chưa đúng ô {slot}.',
    saiDirectVaoIv: '“{card}” tác động thẳng đến ý định mua hàng, không phải yếu tố xây dựng niềm tin vào sàn.',
    saiIvVaoDirect: '“{card}” là yếu tố xây dựng niềm tin vào sàn trước, không đi thẳng vào ô tác động trực tiếp.',
    saiDirectKhac: '“{card}” là biến độc lập tác động thẳng đến biến phụ thuộc, chưa đúng ô {slot}.',
    saiChung: 'Đặt “{card}” vào ô {slot} sẽ tạo ra giả thuyết bị ngược logic. Bạn thử ô khác nhé.',
    mayQuetNhiu: 'Máy Quét phát hiện thẻ nhiễu và đã tự động đưa vào Thùng Rác.',
    mayQuetBienThatTieuDe: 'KẾT QUẢ MÁY QUÉT NHIỄU',
    mayQuetBienThat: 'Đây là biến thật trong mô hình. Bạn hãy đặt lên sơ đồ (không mất tim).',
    goiYThungRac: 'Giảng viên hướng dẫn đã giúp bạn đưa thẻ nhiễu vào Thùng Rác.',
    goiYDatO: 'Giảng viên hướng dẫn đã đặt thẻ vào ô {slot}.',
    hoanThanhTapHuan: 'HOÀN THÀNH TẬP HUẤN',
    phuDeTapHuan: 'Bạn đã nắm vững cách làm và sẵn sàng vào các màn chính thức.',
    nutBatDauMan1: 'Bắt đầu Màn 1 chính thức',
    nutQuayLaiManChinhThuc: 'Tiếp tục Màn {id}',
    hoanThanhMan: 'HOÀN THÀNH MÀN {id}',
    thuongHoanHao: 'Đạt chuẩn hoàn hảo (3/3 tim): thưởng thêm 50 điểm.',
    hoanThanhConTim: 'Đã hoàn thành mô hình (còn {con}/3 tim).',
    hoanThanhHetTim: 'Đã hoàn thành mô hình (0/3 tim).',
    nutManTiepTheo: 'Màn tiếp theo (Màn {id})',
    nutXemTongKet: 'Xem thẻ tổng kết',
    ruongMayQuet: 'Bạn nhận được 1 Máy Quét Nhiễu.',
    ruongGoiY: 'Bạn nhận được 1 Gợi Ý Giảng Viên Hướng Dẫn.',
    ruongDiem: 'Bạn nhận được 100 điểm thưởng cột mốc.',
    xepHangCao: 'Bậc Thầy Khung Khái Niệm',
    xepHangKha: 'Chuyên Gia Khung Khái Niệm',
    xepHangCoBan: 'Người Học Việc Cứu Bản Vẽ',
    soLanRoiGame: 'Số lần rời bài học: {so}',
    chuoiComboKetQua: '{so} thẻ',
    chuaHoanThanhManNao: 'Chưa có màn chính thức nào được hoàn thành.',
    huyHieu: {
      diemCao: 'Kiến Trúc Sư Mô Hình',
      thanToc: 'Thần Tốc Phút 89',
      batBai: 'Bất Bại',
      locNhieu: 'Bậc Thầy Lọc Nhiễu',
      boss: 'Chinh Phục Boss',
      macDinh: 'Nhà Nghiên Cứu Triển Vọng'
    },
    bieuTuong: {
      khen: '👏',
      khenCombo: '🔥',
      tapHuanDung: '🌟',
      tapHuanGoiY: '💡',
      sai: '😂',
      hetTim: 'ℹ️',
      roiGame: '⏸️',
      mayQuet: '🔍'
    }
  };

  const LEVELS = [
    {
      id: 0,
      isTutorial: true,
      title: 'Màn 0 (Tập huấn): Ngủ đủ giấc và Tỉnh táo buổi sáng',
      diff: 'Hướng dẫn | Không tính điểm',
      layout: 'direct',
      contextHtml: 'Ví dụ nhập môn: Nghiên cứu mối quan hệ giữa <span class="kw">thời lượng ngủ đủ giấc</span> và <span class="kw">mức độ tỉnh táo buổi sáng</span> của sinh viên.',
      goalText: 'Nhiệm vụ: Đặt đúng 1 Biến độc lập (IV), 1 Biến phụ thuộc (DV) và đưa 1 Thẻ nhiễu vào Thùng rác.',
      slots: [
        { key: 'iv', role: 'iv', label: 'IV: Biến độc lập' },
        { key: 'dv', role: 'dv', label: 'DV: Biến phụ thuộc' }
      ],
      edges: [
        { id: 'e1', from: 'iv', to: 'dv', label: 'H1', winLabel: 'H1 (+)' }
      ],
      cards: [
        { id: 'iv', role: 'iv', text: 'Thời lượng ngủ đủ giấc' },
        { id: 'd1', role: 'trash', text: 'Màu sắc chiếc gối đang dùng' },
        { id: 'dv', role: 'dv', text: 'Mức độ tỉnh táo buổi sáng' }
      ],
      source: 'Ví dụ nhập môn: Làm quen thao tác kéo thả, lọc thẻ nhiễu và cách tính điểm',
      finding: 'Bạn đã nắm vững cách đặt Biến độc lập (IV), Biến phụ thuộc (DV) và loại bỏ Thẻ nhiễu.',
      buildHypotheses: function (get) {
        return [{ tag: 'H1 (+)', text: get('iv') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' }];
      }
    },
    {
      id: 1,
      title: 'Màn 1: Đọc đánh giá khi mua đồ online',
      diff: 'Rất dễ | 1 IV',
      layout: 'direct',
      contextHtml: 'Khi mua đồ trên sàn thương mại điện tử, yếu tố nào từ <span class="kw">người mua trước</span> tác động trực tiếp làm tăng <span class="kw">ý định mua sản phẩm</span>?',
      goalText: 'Cấu trúc: Biến độc lập tác động trực tiếp đến Biến phụ thuộc (2 ô sơ đồ và 2 thẻ nhiễu cần loại).',
      slots: [
        { key: 'iv', role: 'iv', label: 'IV: Biến độc lập' },
        { key: 'dv', role: 'dv', label: 'DV: Biến phụ thuộc' }
      ],
      edges: [
        { id: 'e1', from: 'iv', to: 'dv', label: 'H1', winLabel: 'H1 (+)' }
      ],
      cards: [
        { id: 'iv', role: 'iv', text: 'Chất lượng và số lượng đánh giá người mua trước' },
        { id: 'dv', role: 'dv', text: 'Ý định mua sản phẩm' },
        { id: 'd1', role: 'trash', text: 'Tốc độ giao hàng của shipper', roast: 'Chưa bấm mua thì shipper giao cái gì? Cẩn thận bẫy trình tự thời gian!' },
        { id: 'd2', role: 'trash', text: 'Số lượng app mua sắm cài trên máy', roast: 'Cài nhiều app mua sắm không giải thích lý do bạn quyết định mua món hàng này.' }
      ],
      source: 'Park, Lee và Han (2007), Int. J. of Electronic Commerce',
      finding: 'Chất lượng và số lượng đánh giá trực tuyến (eWOM) tác động trực tiếp và cùng chiều đến ý định mua hàng của người tiêu dùng.',
      buildHypotheses: function (get) {
        return [{ tag: 'H1 (+)', text: get('iv') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' }];
      }
    },
    {
      id: 2,
      title: 'Màn 2: Trả lời tin nhắn công việc buổi tối',
      diff: 'Dễ | 1 IV và Trung gian',
      layout: 'mediator',
      contextHtml: 'Vì sao người đi làm <span class="kw">dùng điện thoại cho công việc vào buổi tối</span> lại <span class="kw">kém gắn kết với công việc</span> vào ngày hôm sau?',
      goalText: 'Cấu trúc: Biến độc lập tác động qua Biến trung gian đến Biến phụ thuộc (3 ô sơ đồ và 1 thẻ nhiễu).',
      slots: [
        { key: 'iv', role: 'iv', label: 'IV: Biến độc lập' },
        { key: 'med', role: 'med', label: 'Mediator: Trung gian' },
        { key: 'dv', role: 'dv', label: 'DV: Biến phụ thuộc' }
      ],
      edges: [
        { id: 'e1', from: 'iv', to: 'med', label: 'H1', winLabel: 'H1 (+)' },
        { id: 'e2', from: 'med', to: 'dv', label: 'H2', winLabel: 'H2 (-)' }
      ],
      cards: [
        { id: 'iv', role: 'iv', text: 'Thời gian dùng điện thoại cho công việc vào buổi tối' },
        { id: 'med', role: 'med', text: 'Mức độ kiệt sức vào buổi sáng' },
        { id: 'dv', role: 'dv', text: 'Mức độ gắn kết với công việc trong ngày' },
        { id: 'd1', role: 'trash', text: 'Dung lượng pin còn lại của máy', roast: 'Pin tụt không giải thích được vì sao người đi làm kiệt sức vào buổi sáng hay kém gắn kết với công việc.' }
      ],
      source: 'Lanaj, Johnson và Barnes (2014), Organizational Behavior and Human Decision Processes',
      finding: 'Dùng điện thoại cho công việc vào buổi tối làm giấc ngủ kém đi, nên sáng hôm sau người đi làm kiệt sức hơn và ít gắn kết với công việc hơn. Đây là mô hình rút gọn; bài gốc có thêm biến giấc ngủ.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv') + ' tác động cùng chiều (+), làm tăng ' + get('med') + '.' },
          { tag: 'H2 (-)', text: get('med') + ' tác động ngược chiều (-), làm giảm ' + get('dv') + '.' }
        ];
      }
    },
    {
      id: 3,
      title: 'Màn 3: Stress mùa thi và Bạn bè',
      diff: 'Trung bình | 1 IV và Điều tiết',
      layout: 'moderator',
      contextHtml: 'Cùng đối mặt với <span class="kw">áp lực học tập và deadline</span>, yếu tố nào đóng vai trò <span class="kw">biến điều tiết (tấm đệm)</span> giúp giảm căng thẳng tâm lý hoặc kiệt sức?',
      goalText: 'Cấu trúc: Biến độc lập tác động đến Biến phụ thuộc, kèm Biến điều tiết (3 ô sơ đồ và 2 thẻ nhiễu).',
      slots: [
        { key: 'iv', role: 'iv', label: 'IV: Biến độc lập' },
        { key: 'dv', role: 'dv', label: 'DV: Biến phụ thuộc' },
        { key: 'mod', role: 'mod', label: 'Moderator: Điều tiết' }
      ],
      edges: [
        { id: 'e1', from: 'iv', to: 'dv', label: 'H1', winLabel: 'H1 (+)' },
        { id: 'e2', from: 'mod', toEdge: 'e1', type: 'moderator', label: 'H2', winLabel: 'H2 (Điều tiết -)' }
      ],
      cards: [
        { id: 'iv', role: 'iv', text: 'Áp lực học tập và deadline' },
        { id: 'dv', role: 'dv', text: 'Căng thẳng tâm lý và kiệt sức' },
        { id: 'mod', role: 'mod', text: 'Sự hỗ trợ từ bạn bè, gia đình' },
        { id: 'd1', role: 'trash', text: 'Điểm GPA các kỳ trước', roast: 'Người có GPA cao vẫn có thể stress nặng nếu không có ai chia sẻ. Đây không phải yếu tố giúp giảm căng thẳng trong mô hình này.' },
        { id: 'd2', role: 'trash', text: 'Tỷ lệ tốt nghiệp đúng hạn của trường', roast: 'Áp lực của một sinh viên không thể làm thay đổi tỷ lệ tốt nghiệp cả trường. Lệch cấp độ rồi!' }
      ],
      source: 'Cohen và Wills (1985), Psychological Bulletin',
      finding: 'Giả thuyết Tấm đệm (Stress-Buffering): Sự hỗ trợ xã hội đóng vai trò biến điều tiết làm giảm nhẹ tác động của áp lực lên căng thẳng tâm lý.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv') + ' tác động cùng chiều (+), làm tăng ' + get('dv') + '.' },
          { tag: 'H2 (Điều tiết -)', text: get('mod') + ' làm giảm nhẹ tác động của ' + get('iv') + ' lên ' + get('dv') + '.' }
        ];
      }
    },
    {
      id: 4,
      title: 'Màn 4: Động lực học tập',
      diff: 'Khá | 2 IV và Trung gian',
      layout: 'branch',
      contextHtml: 'Điều gì khiến sinh viên thực sự <span class="kw">nỗ lực và kiên trì học tập</span> để đạt <span class="kw">kết quả học tập môn học</span> cao trên đại học?',
      goalText: 'Cấu trúc: 2 Biến độc lập (đã khóa sẵn IV 1) tác động qua Biến trung gian đến Biến phụ thuộc (3 ô cần điền và 1 thẻ nhiễu).',
      lockedIv1: 'Niềm tin bản thân đủ khả năng làm tốt',
      slots: [
        { key: 'iv2', role: 'iv', label: 'IV 2: Biến độc lập' },
        { key: 'med', role: 'med', label: 'Mediator: Trung gian' },
        { key: 'dv', role: 'dv', label: 'DV: Biến phụ thuộc' }
      ],
      edges: [
        { id: 'e1', from: 'iv1_locked', to: 'med', label: 'H1', winLabel: 'H1 (+)', fanIndex: 0, fanTotal: 2 },
        { id: 'e2', from: 'iv2', to: 'med', label: 'H2', winLabel: 'H2 (+)', fanIndex: 1, fanTotal: 2 },
        { id: 'e3', from: 'med', to: 'dv', label: 'H3', winLabel: 'H3 (+)' }
      ],
      cards: [
        { id: 'iv2', role: 'iv', text: 'Cảm nhận môn học có ích cho tương lai' },
        { id: 'med', role: 'med', text: 'Mức độ nỗ lực và kiên trì học tập' },
        { id: 'dv', role: 'dv', text: 'Kết quả học tập môn học' },
        { id: 'd1', role: 'trash', text: 'Xếp hạng quốc tế của trường đại học', roast: 'Xếp hạng trường là yếu tố vĩ mô cấp trường, không phải nhận thức cá nhân về môn học.' }
      ],
      source: 'Eccles và Wigfield (2002), Annual Review of Psychology',
      finding: 'Thuyết Kỳ vọng và Giá trị (Expectancy-Value Theory): Tin mình làm được và thấy môn học có ích thúc đẩy sự nỗ lực, từ đó nâng cao thành tích học tập.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: 'Niềm tin bản thân đủ khả năng làm tốt tác động cùng chiều (+) đến ' + get('med') + '.' },
          { tag: 'H2 (+)', text: get('iv2') + ' tác động cùng chiều (+) đến ' + get('med') + '.' },
          { tag: 'H3 (+)', text: get('med') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' }
        ];
      }
    },
    {
      id: 5,
      title: 'Màn 5: Không hài lòng vẫn không xóa App',
      diff: 'Thử thách | 1 IV, Trung gian và Điều tiết',
      layout: 'combo',
      contextHtml: 'Nhiều khách hàng không còn quá <span class="kw">hài lòng</span> nhưng vẫn có <span class="kw">ý định tiếp tục sử dụng</span> ứng dụng. Yếu tố nào đang điều tiết giữ chân họ?',
      goalText: 'Cấu trúc: Biến độc lập qua Biến trung gian đến Biến phụ thuộc, kèm Biến điều tiết nhánh sau (4 ô sơ đồ và 1 thẻ nhiễu).',
      slots: [
        { key: 'iv', role: 'iv', label: 'IV: Biến độc lập' },
        { key: 'med', role: 'med', label: 'Mediator: Trung gian' },
        { key: 'dv', role: 'dv', label: 'DV: Biến phụ thuộc' },
        { key: 'mod', role: 'mod', label: 'Moderator: Điều tiết' }
      ],
      edges: [
        { id: 'e1', from: 'iv', to: 'med', label: 'H1', winLabel: 'H1 (+)' },
        { id: 'e2', from: 'med', to: 'dv', label: 'H2', winLabel: 'H2 (+)' },
        { id: 'e3', from: 'mod', toEdge: 'e2', type: 'moderator', label: 'H3', winLabel: 'H3 (Điều tiết -)' }
      ],
      cards: [
        { id: 'iv', role: 'iv', text: 'Chất lượng dịch vụ cảm nhận' },
        { id: 'med', role: 'med', text: 'Sự hài lòng khách hàng' },
        { id: 'dv', role: 'dv', text: 'Ý định tiếp tục sử dụng' },
        { id: 'mod', role: 'mod', text: 'Rào cản chuyển đổi (tiếc điểm thưởng, ngại đổi)' },
        { id: 'd1', role: 'trash', text: 'Thị phần toàn quốc của công ty', roast: 'Thị phần toàn quốc là chỉ số cấp doanh nghiệp, lệch cấp độ phân tích cá nhân.' }
      ],
      source: 'Jones, Mothersbaugh và Beatty (2000), Journal of Retailing',
      finding: 'Rào cản chuyển đổi điều tiết ngược chiều (-): rào cản càng cao, ý định ở lại càng ít phụ thuộc vào sự hài lòng. Jones và cộng sự nghiên cứu phần điều tiết này; mũi tên từ chất lượng dịch vụ đến sự hài lòng được thêm vào để luyện tập.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv') + ' tác động cùng chiều (+) đến ' + get('med') + '.' },
          { tag: 'H2 (+)', text: get('med') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' },
          { tag: 'H3 (Điều tiết -)', text: get('mod') + ' điều tiết ngược chiều (-): rào cản chuyển đổi càng cao, ý định ở lại càng ít phụ thuộc vào sự hài lòng.' }
        ];
      }
    },
    {
      id: 6,
      title: 'Màn 6: Hành vi tiêu dùng xanh (TPB)',
      diff: 'Khó | 3 IV và Trung gian',
      layout: 'multi-iv-med',
      contextHtml: 'Nghiên cứu <span class="kw">3 trụ cột nhận thức</span> thúc đẩy <span class="kw">ý định mua sản phẩm xanh</span> và dẫn đến <span class="kw">hành vi mua thực tế</span> của sinh viên.',
      goalText: 'Cấu trúc: 3 Biến độc lập (thả thứ tự bất kỳ) tác động qua Biến trung gian đến Biến phụ thuộc (5 ô sơ đồ và 1 thẻ nhiễu).',
      slots: [
        { key: 'iv1', role: 'iv', label: 'IV 1' },
        { key: 'iv2', role: 'iv', label: 'IV 2' },
        { key: 'iv3', role: 'iv', label: 'IV 3' },
        { key: 'med', role: 'med', label: 'Mediator: Trung gian' },
        { key: 'dv', role: 'dv', label: 'DV: Biến phụ thuộc' }
      ],
      edges: [
        { id: 'e1', from: 'iv1', to: 'med', label: 'H1', winLabel: 'H1 (+)', fanIndex: 0, fanTotal: 3 },
        { id: 'e2', from: 'iv2', to: 'med', label: 'H2', winLabel: 'H2 (+)', fanIndex: 1, fanTotal: 3 },
        { id: 'e3', from: 'iv3', to: 'med', label: 'H3', winLabel: 'H3 (+)', fanIndex: 2, fanTotal: 3 },
        { id: 'e4', from: 'med', to: 'dv', label: 'H4', winLabel: 'H4 (+)' }
      ],
      cards: [
        { id: 'iv1', role: 'iv', text: 'Thái độ tích cực với đồ xanh' },
        { id: 'iv2', role: 'iv', text: 'Sự ủng hộ từ bạn bè và gia đình' },
        { id: 'iv3', role: 'iv', text: 'Cảm nhận sự dễ dàng khi mua đồ xanh' },
        { id: 'med', role: 'med', text: 'Ý định mua sản phẩm xanh' },
        { id: 'dv', role: 'dv', text: 'Hành vi mua thực tế' },
        { id: 'd1', role: 'trash', text: 'Quy định cấm nhựa của thành phố', roast: 'Đây là biến thể chế vĩ mô bên ngoài, không nằm trong 3 trụ cột nhận thức của TPB.' }
      ],
      source: 'Ajzen (1991), OBHDP (Thuyết Hành vi Hoạch định TPB)',
      finding: 'Đây là ví dụ áp dụng Thuyết Hành vi Hoạch định: Thái độ, Chuẩn chủ quan và Nhận thức kiểm soát hành vi thúc đẩy Ý định, qua đó dự báo Hành vi mua thực tế. Trong bài gốc, nhận thức kiểm soát hành vi còn có thể tác động thẳng đến hành vi.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv1') + ' tác động cùng chiều (+) đến ' + get('med') + '.' },
          { tag: 'H2 (+)', text: get('iv2') + ' tác động cùng chiều (+) đến ' + get('med') + '.' },
          { tag: 'H3 (+)', text: get('iv3') + ' tác động cùng chiều (+) đến ' + get('med') + '.' },
          { tag: 'H4 (+)', text: get('med') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' }
        ];
      }
    },
    {
      id: 7,
      title: 'Màn 7: Chấp nhận công nghệ AI (UTAUT2)',
      diff: 'Khó | 4 IV',
      layout: 'multi-iv-direct',
      contextHtml: 'Nghiên cứu <span class="kw">4 yếu tố</span> tác động trực tiếp đến <span class="kw">ý định sử dụng công cụ AI</span> trong học tập và công việc.',
      goalText: 'Cấu trúc: 4 Biến độc lập (thả thứ tự bất kỳ) tác động trực tiếp đến Biến phụ thuộc (5 ô sơ đồ và 1 thẻ nhiễu).',
      slots: [
        { key: 'iv1', role: 'iv', label: 'IV 1' },
        { key: 'iv2', role: 'iv', label: 'IV 2' },
        { key: 'iv3', role: 'iv', label: 'IV 3' },
        { key: 'iv4', role: 'iv', label: 'IV 4' },
        { key: 'dv', role: 'dv', label: 'DV: Biến phụ thuộc' }
      ],
      edges: [
        { id: 'e1', from: 'iv1', to: 'dv', label: 'H1', winLabel: 'H1 (+)', fanIndex: 0, fanTotal: 4 },
        { id: 'e2', from: 'iv2', to: 'dv', label: 'H2', winLabel: 'H2 (+)', fanIndex: 1, fanTotal: 4 },
        { id: 'e3', from: 'iv3', to: 'dv', label: 'H3', winLabel: 'H3 (+)', fanIndex: 2, fanTotal: 4 },
        { id: 'e4', from: 'iv4', to: 'dv', label: 'H4', winLabel: 'H4 (+)', fanIndex: 3, fanTotal: 4 }
      ],
      cards: [
        { id: 'iv1', role: 'iv', text: 'Kỳ vọng hiệu quả công việc' },
        { id: 'iv2', role: 'iv', text: 'Kỳ vọng nỗ lực (dễ dùng)' },
        { id: 'iv3', role: 'iv', text: 'Ảnh hưởng xã hội' },
        { id: 'iv4', role: 'iv', text: 'Điều kiện hỗ trợ kỹ thuật' },
        { id: 'dv', role: 'dv', text: 'Ý định sử dụng công cụ AI' },
        { id: 'd1', role: 'trash', text: 'Giá cổ phiếu của hãng tạo ra AI', roast: 'Đây là biến tài chính thị trường của hãng công nghệ, không nằm trong mô hình UTAUT2.' }
      ],
      source: 'Venkatesh, Thong và Xu (2012), MIS Quarterly',
      finding: 'Mô hình UTAUT2 có bảy yếu tố tác động đến ý định, và bài học dùng bốn yếu tố kế thừa từ UTAUT để luyện tập. Ở bản UTAUT năm 2003, điều kiện hỗ trợ tác động đến hành vi sử dụng chứ không phải ý định.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv1') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' },
          { tag: 'H2 (+)', text: get('iv2') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' },
          { tag: 'H3 (+)', text: get('iv3') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' },
          { tag: 'H4 (+)', text: get('iv4') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' }
        ];
      }
    },
    {
      id: 8,
      title: 'Màn 8: Chất lượng Dịch vụ (SERVQUAL)',
      diff: 'Rất khó | 5 IV',
      layout: 'multi-iv-direct',
      contextHtml: 'Nghiên cứu <span class="kw">5 thành phần chất lượng dịch vụ</span> quyết định trực tiếp <span class="kw">đánh giá chất lượng dịch vụ tổng thể</span> của khách hàng.',
      goalText: 'Cấu trúc: 5 Biến độc lập (thả thứ tự bất kỳ) tác động trực tiếp đến Biến phụ thuộc (6 ô sơ đồ và 1 thẻ nhiễu).',
      slots: [
        { key: 'iv1', role: 'iv', label: 'IV 1' },
        { key: 'iv2', role: 'iv', label: 'IV 2' },
        { key: 'iv3', role: 'iv', label: 'IV 3' },
        { key: 'iv4', role: 'iv', label: 'IV 4' },
        { key: 'iv5', role: 'iv', label: 'IV 5' },
        { key: 'dv', role: 'dv', label: 'DV: Biến phụ thuộc' }
      ],
      edges: [
        { id: 'e1', from: 'iv1', to: 'dv', label: 'H1', winLabel: 'H1 (+)', fanIndex: 0, fanTotal: 5 },
        { id: 'e2', from: 'iv2', to: 'dv', label: 'H2', winLabel: 'H2 (+)', fanIndex: 1, fanTotal: 5 },
        { id: 'e3', from: 'iv3', to: 'dv', label: 'H3', winLabel: 'H3 (+)', fanIndex: 2, fanTotal: 5 },
        { id: 'e4', from: 'iv4', to: 'dv', label: 'H4', winLabel: 'H4 (+)', fanIndex: 3, fanTotal: 5 },
        { id: 'e5', from: 'iv5', to: 'dv', label: 'H5', winLabel: 'H5 (+)', fanIndex: 4, fanTotal: 5 }
      ],
      cards: [
        { id: 'iv1', role: 'iv', text: 'Độ tin cậy (đúng hẹn)' },
        { id: 'iv2', role: 'iv', text: 'Khả năng đáp ứng nhanh' },
        { id: 'iv3', role: 'iv', text: 'Sự đảm bảo và chuyên nghiệp' },
        { id: 'iv4', role: 'iv', text: 'Sự đồng cảm với khách' },
        { id: 'iv5', role: 'iv', text: 'Phương tiện hữu hình (cơ sở vật chất)' },
        { id: 'dv', role: 'dv', text: 'Đánh giá chất lượng dịch vụ tổng thể' },
        { id: 'd1', role: 'trash', text: 'Năm thành lập của doanh nghiệp', roast: 'Thông tin lý lịch doanh nghiệp không phải một trong 5 thành phần SERVQUAL.' }
      ],
      source: 'Parasuraman, Zeithaml và Berry (1988), Journal of Retailing (SERVQUAL)',
      finding: 'SERVQUAL đo chất lượng dịch vụ qua 5 thành phần (Tin cậy, Đáp ứng, Đảm bảo, Đồng cảm, Hữu hình). Bài học vẽ thành 5 biến độc lập để luyện tập.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv1') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' },
          { tag: 'H2 (+)', text: get('iv2') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' },
          { tag: 'H3 (+)', text: get('iv3') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' },
          { tag: 'H4 (+)', text: get('iv4') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' },
          { tag: 'H5 (+)', text: get('iv5') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' }
        ];
      }
    },
    {
      id: 9,
      title: 'Màn 9: Tiếp tục dùng hệ thống học trực tuyến',
      diff: 'Rất khó | 2 IV, Trung gian và Điều tiết',
      layout: 'multi-iv-med-mod',
      contextHtml: 'Vì sao người học có <span class="kw">ý định tiếp tục sử dụng</span> và duy trì <span class="kw">hành vi sử dụng thực tế</span> hệ thống học trực tuyến, cùng vai trò điều tiết của <span class="kw">thói quen sử dụng hằng ngày</span>?',
      goalText: 'Cấu trúc: 2 Biến độc lập qua Biến trung gian đến Biến phụ thuộc, kèm Biến điều tiết nhánh sau (5 ô sơ đồ và 1 thẻ nhiễu).',
      slots: [
        { key: 'iv1', role: 'iv', label: 'IV 1' },
        { key: 'iv2', role: 'iv', label: 'IV 2' },
        { key: 'med', role: 'med', label: 'Mediator: Trung gian' },
        { key: 'dv', role: 'dv', label: 'DV: Biến phụ thuộc' },
        { key: 'mod', role: 'mod', label: 'Moderator: Điều tiết' }
      ],
      edges: [
        { id: 'e1', from: 'iv1', to: 'med', label: 'H1', winLabel: 'H1 (+)', fanIndex: 0, fanTotal: 2 },
        { id: 'e2', from: 'iv2', to: 'med', label: 'H2', winLabel: 'H2 (+)', fanIndex: 1, fanTotal: 2 },
        { id: 'e3', from: 'med', to: 'dv', label: 'H3', winLabel: 'H3 (+)' },
        { id: 'e4', from: 'mod', toEdge: 'e3', type: 'moderator', label: 'H4', winLabel: 'H4 (Điều tiết -)' }
      ],
      cards: [
        { id: 'iv1', role: 'iv', text: 'Sự hài lòng khi dùng hệ thống' },
        { id: 'iv2', role: 'iv', text: 'Cảm nhận hệ thống hữu ích' },
        { id: 'med', role: 'med', text: 'Ý định tiếp tục sử dụng' },
        { id: 'dv', role: 'dv', text: 'Hành vi sử dụng thực tế' },
        { id: 'mod', role: 'mod', text: 'Thói quen sử dụng hằng ngày' },
        { id: 'd1', role: 'trash', text: 'Số lượng nhân sự IT của công ty phát triển', roast: 'Quy mô nhân sự nội bộ của công ty không phải biến cảm nhận của người dùng.' }
      ],
      source: 'Bhattacherjee (2001) và Limayem, Hirt và Cheung (2007), MIS Quarterly',
      finding: 'Sự hài lòng và cảm nhận hữu ích thúc đẩy ý định tiếp tục sử dụng, từ đó dẫn đến hành vi sử dụng thực tế. Thói quen sử dụng hằng ngày điều tiết ngược chiều (-): thói quen càng mạnh, hành vi càng ít phụ thuộc vào ý định.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv1') + ' tác động cùng chiều (+) đến ' + get('med') + '.' },
          { tag: 'H2 (+)', text: get('iv2') + ' tác động cùng chiều (+) đến ' + get('med') + '.' },
          { tag: 'H3 (+)', text: get('med') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' },
          { tag: 'H4 (Điều tiết -)', text: get('mod') + ' điều tiết ngược chiều (-): thói quen càng mạnh, hành vi càng ít phụ thuộc vào ý định.' }
        ];
      }
    },
    {
      id: 10,
      title: 'Màn 10: Niềm tin và rủi ro khi mua hàng trực tuyến',
      diff: 'Khó nhất | 4 IV, Trung gian và 1 IV trực tiếp',
      layout: 'multi-iv-med-direct',
      contextHtml: 'Những yếu tố nào xây dựng <span class="kw">niềm tin vào sàn thương mại điện tử</span> để thúc đẩy <span class="kw">ý định đặt mua hàng</span>, và yếu tố rủi ro nào <span class="kw">tác động trực tiếp</span> làm giảm ý định mua?',
      goalText: 'Cấu trúc: 4 Biến độc lập qua Biến trung gian đến Biến phụ thuộc, cùng 1 Biến độc lập tác động trực tiếp đến Biến phụ thuộc (7 ô sơ đồ và 1 thẻ nhiễu).',
      slots: [
        { key: 'iv1', role: 'iv', label: 'IV 1' },
        { key: 'iv2', role: 'iv', label: 'IV 2' },
        { key: 'iv3', role: 'iv', label: 'IV 3' },
        { key: 'iv4', role: 'iv', label: 'IV 4' },
        { key: 'med', role: 'med', label: 'Mediator: Trung gian' },
        { key: 'dv', role: 'dv', label: 'DV: Biến phụ thuộc' },
        { key: 'direct', role: 'direct', label: 'IV 5: Tác động trực tiếp' }
      ],
      edges: [
        { id: 'e1', from: 'iv1', to: 'med', label: 'H1', winLabel: 'H1 (+)', fanIndex: 0, fanTotal: 4 },
        { id: 'e2', from: 'iv2', to: 'med', label: 'H2', winLabel: 'H2 (+)', fanIndex: 1, fanTotal: 4 },
        { id: 'e3', from: 'iv3', to: 'med', label: 'H3', winLabel: 'H3 (+)', fanIndex: 2, fanTotal: 4 },
        { id: 'e4', from: 'iv4', to: 'med', label: 'H4', winLabel: 'H4 (+)', fanIndex: 3, fanTotal: 4 },
        { id: 'e5', from: 'med', to: 'dv', label: 'H5', winLabel: 'H5 (+)' },
        { id: 'e6', from: 'direct', to: 'dv', label: 'H6', winLabel: 'H6 (-)', directEdge: true }
      ],
      cards: [
        { id: 'iv1', role: 'iv', text: 'Uy tín của sàn' },
        { id: 'iv2', role: 'iv', text: 'Chất lượng thông tin sản phẩm' },
        { id: 'iv3', role: 'iv', text: 'Bảo mật thanh toán và dữ liệu' },
        { id: 'iv4', role: 'iv', text: 'Sự quen thuộc với sàn' },
        { id: 'med', role: 'med', text: 'Niềm tin vào sàn thương mại điện tử' },
        { id: 'dv', role: 'dv', text: 'Ý định đặt mua hàng' },
        { id: 'direct', role: 'direct', text: 'Cảm nhận rủi ro khi mua' },
        { id: 'd1', role: 'trash', text: 'Thái độ của shipper lúc giao hàng tận nhà', roast: 'Bẫy trình tự thời gian! Shipper chỉ giao hàng tận nhà sau khi bạn đã quyết định đặt mua.' }
      ],
      source: 'Kim, Ferrin và Rao (2008), Decision Support Systems',
      finding: 'Niềm tin làm tăng ý định mua hàng, còn cảm nhận rủi ro tác động trực tiếp làm giảm ý định mua. Đây là mô hình rút gọn; bài gốc còn cho thấy niềm tin làm giảm cảm nhận rủi ro.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv1') + ' tác động cùng chiều (+) đến ' + get('med') + '.' },
          { tag: 'H2 (+)', text: get('iv2') + ' tác động cùng chiều (+) đến ' + get('med') + '.' },
          { tag: 'H3 (+)', text: get('iv3') + ' tác động cùng chiều (+) đến ' + get('med') + '.' },
          { tag: 'H4 (+)', text: get('iv4') + ' tác động cùng chiều (+) đến ' + get('med') + '.' },
          { tag: 'H5 (+)', text: get('med') + ' tác động cùng chiều (+) đến ' + get('dv') + '.' },
          { tag: 'H6 (-)', text: get('direct') + ' tác động ngược chiều (-) trực tiếp đến ' + get('dv') + '.' }
        ];
      }
    }
  ];

  /* =========================================================================
     PHẦN MÁY CHẠY
     ========================================================================= */
  const elGame = document.getElementById('lr-game');
  if (!elGame) return;

  const OFFICIAL_TOTAL = LEVELS.filter((l) => !l.isTutorial).length;
  const MAX_HEARTS = 3;
  const CARD_SPEED_MS = 15000;
  const BASE_CARD_POINTS = 30;
  const MAX_SPEED_BONUS = 25;
  const WRONG_PENALTY = 15;
  const LEAVE_PENALTY = 20;
  const PERFECT_BONUS = 50;
  const CHEST_BONUS = 100;

  let audioCtx = null;
  let soundEnabled = true;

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

  function playTone(freq, duration, type, volume) {
    if (!soundEnabled) return;
    try {
      ensureAudio();
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(volume || 0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }

  const SFX = {
    pop() { playTone(520, 0.07, 'sine', 0.06); },
    correct() {
      playTone(587.33, 0.08, 'triangle', 0.08);
      setTimeout(() => playTone(880, 0.12, 'triangle', 0.09), 75);
    },
    wrong() {
      playTone(210, 0.14, 'sawtooth', 0.07);
      setTimeout(() => playTone(165, 0.18, 'sawtooth', 0.07), 110);
    },
    win() {
      playTone(523.25, 0.11, 'triangle', 0.09);
      setTimeout(() => playTone(659.25, 0.11, 'triangle', 0.09), 95);
      setTimeout(() => playTone(783.99, 0.14, 'triangle', 0.10), 190);
      setTimeout(() => playTone(1046.5, 0.22, 'triangle', 0.10), 290);
    }
  };

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function formatText(template, vars) {
    return String(template).replace(/\{(\w+)\}/g, (_, key) => (
      Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : ''
    ));
  }

  function formatNumber(n) {
    return n.toLocaleString(CHU.dinhDangSo);
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function focusSafely(el) {
    if (!el) return;
    try {
      el.focus({ preventScroll: true });
    } catch (e) {
      el.focus();
    }
  }

  function updateHeaderOffset() {
    const header = document.querySelector('.site-header');
    let height = 0;
    if (header) {
      const pos = window.getComputedStyle(header).position;
      if (pos === 'sticky' || pos === '-webkit-sticky' || pos === 'fixed') {
        height = Math.max(0, Math.ceil(header.getBoundingClientRect().height));
      }
    }
    elGame.style.setProperty('--lr-dau-trang', height + 'px');
    return height;
  }

  function scrollToGameIfNeeded() {
    const headerH = updateHeaderOffset();
    const rect = elGame.getBoundingClientRect();
    if (rect.top < headerH || rect.top > window.innerHeight) {
      elGame.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }

  function scrollDiagramForPlay() {
    if (!diagramStage || !deckPanel) return;
    const stageRect = diagramStage.getBoundingClientRect();
    const deckRect = deckPanel.getBoundingClientRect();
    if (stageRect.height === 0) return;

    const deckStyle = window.getComputedStyle(deckPanel);
    const deckBottom = (deckStyle.position === 'sticky' || deckStyle.position === '-webkit-sticky')
      ? Math.max(0, parseFloat(deckStyle.bottom) || 0)
      : 0;
    const pinnedDeckTop = window.innerHeight - deckRect.height - deckBottom;

    if (stageRect.bottom <= pinnedDeckTop && stageRect.top < window.innerHeight) {
      return;
    }

    const headerH = updateHeaderOffset();
    const desiredDelta = Math.ceil(stageRect.bottom - (pinnedDeckTop - 8));
    const maxDelta = Math.floor(stageRect.top - (headerH + 6));
    const delta = Math.min(desiredDelta, maxDelta);

    if (delta > 0) {
      window.scrollBy({
        top: delta,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    }
  }

  /* ---- Confetti ---- */
  const confettiCanvas = document.getElementById('confetti-canvas');
  const confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
  let confettiParticles = [];
  let confettiAnimId = null;

  function resizeConfetti() {
    if (!confettiCanvas) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  function clearConfetti() {
    if (confettiAnimId) {
      cancelAnimationFrame(confettiAnimId);
      confettiAnimId = null;
    }
    confettiParticles = [];
    if (confettiCtx && confettiCanvas) {
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  function fireConfetti() {
    if (prefersReducedMotion() || !confettiCanvas || !confettiCtx) return;
    resizeConfetti();
    const colors = ['#2563eb', '#059669', '#d97706', '#7c3aed', '#dc2626', '#ec4899'];
    for (let i = 0; i < 65; i++) {
      confettiParticles.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.35,
        vx: (Math.random() - 0.5) * 11,
        vy: -Math.random() * 10 - 3,
        size: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        life: 1
      });
    }
    if (!confettiAnimId) animateConfetti();
  }

  function animateConfetti() {
    if (!confettiCtx || !confettiCanvas) return;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.rot += p.vrot;
      p.life -= 0.016;
      if (p.life <= 0 || p.y > confettiCanvas.height + 20) {
        confettiParticles.splice(i, 1);
        continue;
      }
      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      confettiCtx.restore();
    }
    if (confettiParticles.length > 0) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimId = null;
    }
  }

  function spawnFloatText(text, isPos, x, y) {
    if (prefersReducedMotion()) return;
    const el = document.createElement('div');
    el.className = 'float-score ' + (isPos ? 'float-pos' : 'float-neg');
    el.textContent = text;
    el.style.left = (x || window.innerWidth / 2) + 'px';
    el.style.top = (y || 80) + 'px';
    elGame.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 920);
  }

  /* ---- DOM References ---- */
  const elScreenIntro = document.getElementById('screen-intro');
  const elScreenGame = document.getElementById('screen-game');
  const elScreenEnd = document.getElementById('screen-end');

  const btnStartTutorial = document.getElementById('btn-start-tutorial');
  const btnStartGame = document.getElementById('btn-start-game');
  const btnRestart = document.getElementById('btn-restart');
  const btnSound = document.getElementById('btn-sound');

  const hudLevel = document.getElementById('hud-level');
  const hudScore = document.getElementById('hud-score');
  const hudCombo = document.getElementById('hud-combo');
  const hudHearts = document.getElementById('hud-hearts');
  const hudTimer = document.getElementById('hud-timer');
  const levelNav = document.getElementById('level-nav');

  const levelTitle = document.getElementById('level-title');
  const levelDiff = document.getElementById('level-diff');
  const levelScenario = document.getElementById('level-scenario');
  const levelGoal = document.getElementById('level-goal');

  const councilBar = document.getElementById('council-bar');
  const councilAvatar = document.getElementById('council-avatar');
  const councilSpeaker = document.getElementById('council-speaker');
  const councilMsg = document.getElementById('council-msg');
  const coachBanner = document.getElementById('coach-banner');

  const diagramStage = document.getElementById('diagram-stage');
  const diagramInner = document.getElementById('diagram-inner');
  const diagramNodes = document.getElementById('diagram-nodes');
  const diagramSvg = document.getElementById('diagram-svg');

  const deckPanel = document.getElementById('deck-panel');
  const deckReadyBox = document.getElementById('deck-ready-box');
  const btnReady = document.getElementById('btn-ready');
  const deckActiveArea = document.getElementById('deck-active-area');
  const deckCounter = document.getElementById('deck-counter');
  const speedFill = document.getElementById('speed-fill');
  const speedLabel = document.getElementById('speed-label');
  const activeCardEl = document.getElementById('active-card');
  const activeCardText = document.getElementById('active-card-text');
  const btnTrash = document.getElementById('trash-zone');
  const pwScanCount = document.getElementById('pw-scan-count');
  const pwHintCount = document.getElementById('pw-hint-count');
  const btnPwScan = document.getElementById('btn-pw-scan');
  const btnPwHint = document.getElementById('btn-pw-hint');

  const winModal = document.getElementById('win-modal');
  const winModalCard = winModal ? winModal.querySelector('.modal-card') : null;
  const winHeading = document.getElementById('win-heading');
  const winSubbonus = document.getElementById('win-subbonus');
  const winDiagramBox = document.getElementById('win-diagram-box');
  const winDiagram = document.getElementById('win-diagram');
  const winVerifiedStamp = document.getElementById('win-verified-stamp');
  const winSource = document.getElementById('win-source');
  const winFinding = document.getElementById('win-finding');
  const winHypothesesList = document.getElementById('win-hypotheses-list');
  const tutorialRulesBox = document.getElementById('tutorial-rules-box');
  const chestBox = document.getElementById('chest-box');
  const btnOpenChest = document.getElementById('btn-open-chest');
  const chestResult = document.getElementById('chest-result');
  const btnNextLevel = document.getElementById('btn-next-level');
  const btnFinishEarly = document.getElementById('btn-finish-early');

  const endRank = document.getElementById('end-rank');
  const endIntegrity = document.getElementById('end-integrity');
  const endScore = document.getElementById('end-score');
  const endTime = document.getElementById('end-time');
  const endAcc = document.getElementById('end-acc');
  const endMaxCombo = document.getElementById('end-max-combo');
  const endBadges = document.getElementById('end-badges');
  const endModelsList = document.getElementById('end-models-list');

  /* ---- Game State ---- */
  let currentLevelIdx = 0;
  let completedLevels = [];
  let usedLevels = [];
  let openedChests = {};
  let totalScore = 0;
  let comboStreak = 0;
  let maxComboStreak = 0;
  let hearts = MAX_HEARTS;
  let zeroHeartNotified = false;
  let tabSwitches = 0;
  let pendingLeaveNotice = false;

  let totalAttempts = 0;
  let totalCorrect = 0;
  let trashCorrectCount = 0;
  let perfectLevelsCount = 0;

  let powerups = { scan: 1, hint: 1 };
  let chestOpenedThisLevel = false;

  let deck = [];
  let deckIndex = 0;
  let placedCards = {};
  let edgeState = 'default';

  let elapsedSeconds = 0;
  let timerInterval = null;

  let cardSpeedLeft = CARD_SPEED_MS;
  let speedInterval = null;
  let isReadyPhase = true;
  let isPlayingLevel = false;
  let svgRafId = null;
  let playScrollRafId = null;
  let winModalTimer = null;
  let levelSessionToken = 0;

  function cancelWinModalTimer() {
    if (winModalTimer) {
      clearTimeout(winModalTimer);
      winModalTimer = null;
    }
  }

  function showScreen(screenEl) {
    elScreenIntro.classList.remove('active');
    elScreenGame.classList.remove('active');
    elScreenEnd.classList.remove('active');
    if (screenEl) screenEl.classList.add('active');
  }

  function getComboMultiplier() {
    if (comboStreak >= 10) return 2.0;
    if (comboStreak >= 6) return 1.5;
    if (comboStreak >= 3) return 1.2;
    return 1.0;
  }

  function countCompletedOfficial() {
    let count = 0;
    for (let i = 0; i < LEVELS.length; i++) {
      if (!LEVELS[i].isTutorial && completedLevels[i]) count++;
    }
    return count;
  }

  function findNextUnplayedLevel(fromIdx) {
    for (let i = Math.max(1, fromIdx + 1); i < LEVELS.length; i++) {
      if (!LEVELS[i].isTutorial && !completedLevels[i] && !usedLevels[i]) return i;
    }
    for (let i = 1; i < Math.min(fromIdx, LEVELS.length); i++) {
      if (!LEVELS[i].isTutorial && !completedLevels[i] && !usedLevels[i]) return i;
    }
    return -1;
  }

  function findFirstUnplayedOfficial() {
    for (let i = 1; i < LEVELS.length; i++) {
      if (!LEVELS[i].isTutorial && !completedLevels[i] && !usedLevels[i]) return i;
    }
    return -1;
  }

  function updateHUD() {
    const level = LEVELS[currentLevelIdx];
    if (level && level.isTutorial) {
      hudLevel.textContent = CHU.tapHuan;
      hudScore.textContent = CHU.diemTapHuan;
      hudCombo.className = 'hud-pill combo-pill';
      hudCombo.textContent = CHU.huongDan;
      hudHearts.textContent = CHU.traiTimCon.repeat(MAX_HEARTS);
      hudHearts.setAttribute('aria-label', formatText(CHU.nhanTimAria, { con: MAX_HEARTS, tong: MAX_HEARTS }));
      diagramStage.classList.remove('glow-gold', 'glow-fire');
      pwScanCount.textContent = String(powerups.scan);
      pwHintCount.textContent = String(powerups.hint);
      btnPwScan.disabled = true;
      btnPwHint.disabled = true;
      return;
    }

    hudLevel.textContent = formatText(CHU.manHud, { id: level.id, tong: OFFICIAL_TOTAL });
    hudScore.textContent = formatText(CHU.diemHud, { diem: formatNumber(totalScore), donVi: CHU.donViDiem });

    const mult = getComboMultiplier();
    hudCombo.className = 'hud-pill combo-pill';
    diagramStage.classList.remove('glow-gold', 'glow-fire');
    if (mult >= 2.0) {
      hudCombo.classList.add('combo-fire');
      diagramStage.classList.add('glow-fire');
    } else if (mult >= 1.5) {
      hudCombo.classList.add('combo-gold');
      diagramStage.classList.add('glow-gold');
    }
    hudCombo.textContent = comboStreak > 0
      ? formatText(CHU.comboHudChuoi, { heSo: mult.toFixed(1), chuoi: comboStreak })
      : formatText(CHU.comboHud, { heSo: mult.toFixed(1) });

    const safeHearts = Math.max(0, hearts);
    hudHearts.textContent = CHU.traiTimCon.repeat(safeHearts) + CHU.traiTimMat.repeat(Math.max(0, MAX_HEARTS - safeHearts));
    hudHearts.setAttribute('aria-label', formatText(CHU.nhanTimAria, { con: safeHearts, tong: MAX_HEARTS }));

    pwScanCount.textContent = String(powerups.scan);
    pwHintCount.textContent = String(powerups.hint);
    btnPwScan.disabled = powerups.scan <= 0 || !isPlayingLevel;
    btnPwHint.disabled = powerups.hint <= 0 || !isPlayingLevel;
  }

  function setCouncil(mood, avatar, speaker, msg) {
    councilBar.className = 'council-bar visible' + (mood ? ' mood-' + mood : '');
    void councilBar.offsetWidth;
    councilAvatar.textContent = avatar;
    councilSpeaker.textContent = speaker;
    councilMsg.textContent = msg;
  }

  function hideCouncil() {
    councilBar.className = 'council-bar';
    councilMsg.textContent = '';
  }

  /* ---- Timers & Visibility ---- */
  function startMainTimer() {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
      elapsedSeconds++;
      hudTimer.textContent = formatText(CHU.dongHoChay, { gio: formatTime(elapsedSeconds) });
    }, 1000);
  }

  function pauseMainTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function getCurrentSpeedBonus() {
    if (hearts <= 0) return 0;
    return Math.round((cardSpeedLeft / CARD_SPEED_MS) * MAX_SPEED_BONUS);
  }

  function updateSpeedUI() {
    const pct = hearts <= 0 ? 0 : (cardSpeedLeft / CARD_SPEED_MS) * 100;
    speedFill.style.width = pct + '%';
    if (pct < 35) speedFill.classList.add('low');
    else speedFill.classList.remove('low');
    speedLabel.textContent = formatText(CHU.thuongTocDo, { diem: getCurrentSpeedBonus(), donVi: CHU.donViDiem });
  }

  function resumeCardSpeedTimer() {
    stopCardSpeedTimer();
    updateSpeedUI();
    if (hearts <= 0) return;
    speedInterval = setInterval(() => {
      if (!isPlayingLevel) return;
      cardSpeedLeft = Math.max(0, cardSpeedLeft - 100);
      updateSpeedUI();
    }, 100);
  }

  function startCardSpeedTimer() {
    cardSpeedLeft = CARD_SPEED_MS;
    resumeCardSpeedTimer();
  }

  function stopCardSpeedTimer() {
    if (speedInterval) {
      clearInterval(speedInterval);
      speedInterval = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    const level = LEVELS[currentLevelIdx];
    const isOfficialPlaying = Boolean(
      level && !level.isTutorial && isPlayingLevel && elScreenGame.classList.contains('active')
    );

    if (document.hidden && isOfficialPlaying) {
      pauseMainTimer();
      stopCardSpeedTimer();
      cleanupPointerDrag();
      tabSwitches++;
      totalScore = Math.max(0, totalScore - LEAVE_PENALTY);
      comboStreak = 0;
      pendingLeaveNotice = true;
      updateHUD();
    } else if (!document.hidden && pendingLeaveNotice) {
      pendingLeaveNotice = false;
      if (isOfficialPlaying) {
        startMainTimer();
        resumeCardSpeedTimer();
        SFX.wrong();
        setCouncil('warn', CHU.bieuTuong.roiGame, CHU.tieuDeRoiGame, CHU.loiRoiGame);
        spawnFloatText(formatText(CHU.diemNoiTru, { tru: LEAVE_PENALTY, donVi: CHU.donViDiem }), false, window.innerWidth / 2, 74);
      }
    }
  });

  /* ---- Dynamic SVG Arrow Engine (Horizontal & Vertical Aware) ---- */
  function scheduleDrawArrows() {
    if (svgRafId) cancelAnimationFrame(svgRafId);
    svgRafId = requestAnimationFrame(() => {
      svgRafId = null;
      drawDiagramArrows();
    });
  }

  function buildPill(cx, cy, text, border, color, isCompact) {
    const fontSize = isCompact ? 9.4 : 10.2;
    const charW = isCompact ? 5.9 : 6.7;
    const h = isCompact ? 18 : 20;
    const w = Math.max(isCompact ? 26 : 30, text.length * charW + 12);
    return (
      '<g>' +
        '<rect x="' + (cx - w / 2).toFixed(1) + '" y="' + (cy - h / 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h + '" rx="' + (h / 2) + '" fill="#ffffff" stroke="' + border + '" stroke-width="1.6" />' +
        '<text x="' + cx.toFixed(1) + '" y="' + (cy + fontSize * 0.35).toFixed(1) + '" text-anchor="middle" font-size="' + fontSize + '" font-weight="700" fill="' + color + '" font-family="Be Vietnam Pro, system-ui, sans-serif">' + text + '</text>' +
      '</g>'
    );
  }

  function estimatePillWidth(text, isCompact) {
    const charW = isCompact ? 5.9 : 6.7;
    return Math.max(isCompact ? 26 : 30, text.length * charW + 12);
  }

  function clamp(val, minVal, maxVal) {
    return Math.max(minVal, Math.min(maxVal, val));
  }

  function drawDiagramArrows() {
    const level = LEVELS[currentLevelIdx];
    if (!level || !diagramInner || !diagramSvg) return;
    const containerRect = diagramInner.getBoundingClientRect();
    if (containerRect.width === 0 || containerRect.height === 0) return;

    const containerW = containerRect.width;
    const isCompact = containerW < 420;
    const strokeColor = edgeState === 'win' ? '#059669' : '#475569';
    const badgeBorder = edgeState === 'win' ? '#059669' : '#64748b';
    const badgeText = edgeState === 'win' ? '#065f46' : '#1e293b';
    const markerId = edgeState === 'win' ? 'lr-arrow-win' : 'lr-arrow-def';

    const defs =
      '<defs>' +
        '<marker id="lr-arrow-def" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
          '<path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#475569" />' +
        '</marker>' +
        '<marker id="lr-arrow-win" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
          '<path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#059669" />' +
        '</marker>' +
      '</defs>';

    const moderatedEdges = {};
    level.edges.forEach((e) => {
      if (e.type === 'moderator' && e.toEdge) {
        moderatedEdges[e.toEdge] = true;
      }
    });

    const allSlotEls = Array.from(diagramNodes.querySelectorAll('[data-slot-id]'));
    const slotBoxes = {};
    allSlotEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      slotBoxes[el.dataset.slotId] = {
        left: r.left - containerRect.left,
        right: r.right - containerRect.left,
        top: r.top - containerRect.top,
        bottom: r.bottom - containerRect.top,
        width: r.width,
        height: r.height,
        cx: r.left - containerRect.left + r.width / 2,
        cy: r.top - containerRect.top + r.height / 2
      };
    });

    const edgeGeos = {};
    let pathsHtml = '';
    let badgesHtml = '';

    // Pre-calculate vertical downward fan edges and sort left-to-right so arrows never cross
    const verticalFanGroups = {};
    const edgeBlockersMap = {};
    level.edges.forEach((edge) => {
      if (edge.type === 'moderator') return;
      const f = slotBoxes[edge.from];
      const t = slotBoxes[edge.to];
      if (!f || !t) return;
      if (t.top >= f.bottom - 4) {
        const blockers = [];
        for (const id in slotBoxes) {
          if (id === edge.from || id === edge.to) continue;
          const b = slotBoxes[id];
          if (b.top >= f.bottom - 2 && b.bottom <= t.top + 2) {
            const hOverlap = Math.min(f.right, b.right) - Math.max(f.left, b.left);
            if (hOverlap > -6) blockers.push(b);
          }
        }
        edgeBlockersMap[edge.id] = blockers;
        if (!verticalFanGroups[edge.to]) verticalFanGroups[edge.to] = [];
        verticalFanGroups[edge.to].push(edge);
      }
    });

    const verticalShiftedMeta = {};
    Object.keys(verticalFanGroups).forEach((targetId) => {
      const grp = verticalFanGroups[targetId];
      if (grp.length >= 3) {
        grp.sort((a, b) => {
          const fa = slotBoxes[a.from];
          const fb = slotBoxes[b.from];
          const ba = (edgeBlockersMap[a.id] || []).length;
          const bb = (edgeBlockersMap[b.id] || []).length;
          const keyA = ba > 0 ? (fa.cx <= containerW / 2 ? -1000 - ba * 100 : 1000 + ba * 100) : (fa.cx - containerW / 2);
          const keyB = bb > 0 ? (fb.cx <= containerW / 2 ? -1000 - bb * 100 : 1000 + bb * 100) : (fb.cx - containerW / 2);
          return keyA - keyB;
        });

        const hasBlocked = grp.some((e) => (edgeBlockersMap[e.id] || []).length > 0);
        if (hasBlocked) {
          let minLeft = Infinity;
          let maxRight = -Infinity;
          let maxBottom = -Infinity;
          grp.forEach((e) => {
            const sb = slotBoxes[e.from];
            if (!sb) return;
            if (sb.left < minLeft) minLeft = sb.left;
            if (sb.right > maxRight) maxRight = sb.right;
            if (sb.bottom > maxBottom) maxBottom = sb.bottom;
          });
          const tBox = slotBoxes[targetId];
          const groupCenterX = (minLeft + maxRight) / 2;
          if (tBox && Math.abs(tBox.cx - groupCenterX) > 20) {
            verticalShiftedMeta[targetId] = {
              targetOnLeft: tBox.cx < groupCenterX,
              groupCenterX: groupCenterX,
              maxBottom: maxBottom
            };
          }
        }
      } else if (grp.length === 2) {
        grp.sort((a, b) => slotBoxes[a.from].cx - slotBoxes[b.from].cx);
      }
    });

    level.edges.forEach((edge) => {
      if (edge.type === 'moderator') return;
      const f = slotBoxes[edge.from];
      const t = slotBoxes[edge.to];
      if (!f || !t) return;

      const labelText = edgeState === 'win' ? edge.winLabel : edge.label;
      const isRightward = t.left >= f.right - 4;
      const isUpward = f.top >= t.bottom - 4;
      const isDownward = t.top >= f.bottom - 4;

      if (isRightward) {
        // Horizontal Left -> Right (desktop flow)
        const x1 = f.right + 2;
        const y1 = f.cy;
        const x2 = t.left - 4;
        const y2 = (edge.fanTotal && edge.fanTotal > 1)
          ? t.top + t.height * (0.18 + (edge.fanIndex / (edge.fanTotal - 1)) * 0.64)
          : t.cy;

        edgeGeos[edge.id] = { x1, y1, x2, y2, orientation: 'horizontal' };
        pathsHtml += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + strokeColor + '" stroke-width="2.2" marker-end="url(#' + markerId + ')" />';

        let ratio = moderatedEdges[edge.id] ? 0.28 : 0.5;
        if (edge.fanTotal && edge.fanTotal > 1) {
          const stagger = [0.36, 0.56, 0.36, 0.56, 0.36];
          ratio = stagger[edge.fanIndex % stagger.length];
        }
        const bx = x1 + (x2 - x1) * ratio;
        const by = y1 + (y2 - y1) * ratio;
        badgesHtml += buildPill(bx, by, labelText, badgeBorder, badgeText, false);
      } else if (isUpward) {
        // Vertical Bottom -> Top (Level 10 direct IV 5 -> DV on desktop)
        const x1 = f.cx;
        const y1 = f.top - 2;
        const x2 = t.cx;
        const y2 = t.bottom + 4;

        edgeGeos[edge.id] = { x1, y1, x2, y2, orientation: 'vertical-up' };
        pathsHtml += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + strokeColor + '" stroke-width="2.2" marker-end="url(#' + markerId + ')" />';

        const bx = (x1 + x2) / 2;
        const by = (y1 + y2) / 2;
        badgesHtml += buildPill(bx, by, labelText, badgeBorder, badgeText, isCompact);
      } else if (isDownward) {
        // Vertical Top -> Bottom (mobile stacked flow)
        const group = verticalFanGroups[edge.to] || [edge];
        const groupCount = group.length;
        const idxInGroup = group.indexOf(edge);

        const blockers = edgeBlockersMap[edge.id] || [];
        const pillW = estimatePillWidth(labelText, isCompact);
        const shiftedMeta = verticalShiftedMeta[edge.to];

        if (shiftedMeta) {
          const spreadFrac = groupCount > 1 ? (0.12 + (idxInGroup / (groupCount - 1)) * 0.76) : 0.5;
          const tx = t.left + t.width * spreadFrac;
          const ty = t.top - 4;
          const maxSrcBottom = shiftedMeta.maxBottom;
          const gapH = Math.max(80, t.top - maxSrcBottom);
          const isLeftSrc = f.cx <= shiftedMeta.groupCenterX;
          const isOnTargetSide = shiftedMeta.targetOnLeft ? isLeftSrc : !isLeftSrc;

          if (blockers.length > 0) {
            const gx = isLeftSrc
              ? Math.max(6, Math.min(14, f.left / 2))
              : Math.min(containerW - 6, Math.max(containerW - 14, (f.right + containerW) / 2));
            const turnY = isOnTargetSide
              ? (maxSrcBottom + gapH * 0.14)
              : (maxSrcBottom + gapH * 0.59);
            const startX = isLeftSrc ? f.left - 2 : f.right + 2;
            const startY = f.cy;

            const d =
              'M ' + startX.toFixed(1) + ' ' + startY.toFixed(1) +
              ' L ' + gx.toFixed(1) + ' ' + startY.toFixed(1) +
              ' L ' + gx.toFixed(1) + ' ' + turnY.toFixed(1) +
              ' L ' + tx.toFixed(1) + ' ' + turnY.toFixed(1) +
              ' L ' + tx.toFixed(1) + ' ' + ty.toFixed(1);

            edgeGeos[edge.id] = { x1: tx, y1: turnY, x2: tx, y2: ty, orientation: 'vertical' };
            pathsHtml += '<path d="' + d + '" fill="none" stroke="' + strokeColor + '" stroke-width="2" stroke-linejoin="round" marker-end="url(#' + markerId + ')" />';

            let bx;
            let by;
            if (isOnTargetSide) {
              bx = isLeftSrc
                ? Math.max(pillW / 2 + 2, tx)
                : Math.min(containerW - pillW / 2 - 2, tx);
              by = maxSrcBottom + gapH * 0.20;
            } else {
              bx = clamp((tx + gx) / 2, pillW / 2 + 4, containerW - pillW / 2 - 4);
              by = turnY;
            }
            badgesHtml += buildPill(bx, by, labelText, badgeBorder, badgeText, isCompact);
          } else {
            const turnY = isOnTargetSide
              ? (maxSrcBottom + gapH * 0.41)
              : (maxSrcBottom + gapH * 0.21);
            const startX = f.cx;
            const startY = f.bottom + 2;

            const d =
              'M ' + startX.toFixed(1) + ' ' + startY.toFixed(1) +
              ' L ' + startX.toFixed(1) + ' ' + turnY.toFixed(1) +
              ' L ' + tx.toFixed(1) + ' ' + turnY.toFixed(1) +
              ' L ' + tx.toFixed(1) + ' ' + ty.toFixed(1);

            edgeGeos[edge.id] = { x1: tx, y1: turnY, x2: tx, y2: ty, orientation: 'vertical' };
            pathsHtml += '<path d="' + d + '" fill="none" stroke="' + strokeColor + '" stroke-width="2" stroke-linejoin="round" marker-end="url(#' + markerId + ')" />';

            let bx;
            let by;
            if (isOnTargetSide) {
              bx = clamp(tx, pillW / 2 + 4, containerW - pillW / 2 - 4);
              by = maxSrcBottom + gapH * 0.72;
            } else {
              bx = clamp((tx + startX) / 2, pillW / 2 + 4, containerW - pillW / 2 - 4);
              by = turnY;
            }
            badgesHtml += buildPill(bx, by, labelText, badgeBorder, badgeText, isCompact);
          }
        } else if (blockers.length > 0 && groupCount >= 3) {
          // Route cleanly via outer left or right gutter so arrows never cross lower IV boxes
          const isLeftSide = f.cx <= containerW / 2;
          const rowDepth = blockers.length; // 1 for 2nd-from-bottom row, 2 for top row of 5 IVs
          const gutterOffset = rowDepth >= 2 ? 7 : 15;
          const gx = isLeftSide ? gutterOffset : (containerW - gutterOffset);

          // Target x along top edge of `to`
          const spreadFrac = groupCount > 1 ? (0.14 + (idxInGroup / (groupCount - 1)) * 0.72) : 0.5;
          const tx = t.left + t.width * spreadFrac;
          const ty = t.top - 4;

          // Find lowest bottom among all sources in this group to stay cleanly inside the gap above `to`
          let maxSrcBottom = f.bottom;
          group.forEach((ge) => {
            const sb = slotBoxes[ge.from];
            if (sb && sb.bottom > maxSrcBottom) maxSrcBottom = sb.bottom;
          });
          const gapH = Math.max(40, t.top - maxSrcBottom);
          const turnY = maxSrcBottom + (rowDepth >= 2 ? Math.min(14, gapH * 0.22) : Math.min(20, gapH * 0.30));

          const startX = isLeftSide ? f.left - 2 : f.right + 2;
          const startY = f.cy;

          const d =
            'M ' + startX.toFixed(1) + ' ' + startY.toFixed(1) +
            ' L ' + gx.toFixed(1) + ' ' + startY.toFixed(1) +
            ' L ' + gx.toFixed(1) + ' ' + turnY.toFixed(1) +
            ' L ' + tx.toFixed(1) + ' ' + turnY.toFixed(1) +
            ' L ' + tx.toFixed(1) + ' ' + ty.toFixed(1);

          edgeGeos[edge.id] = { x1: tx, y1: turnY, x2: tx, y2: ty, orientation: 'vertical' };
          pathsHtml += '<path d="' + d + '" fill="none" stroke="' + strokeColor + '" stroke-width="2" stroke-linejoin="round" marker-end="url(#' + markerId + ')" />';

          // Position pill cleanly along the horizontal channel above `to`
          let bx = isLeftSide
            ? Math.max(pillW / 2 + 4, Math.min(tx, gx + pillW / 2 + 6))
            : Math.min(containerW - pillW / 2 - 4, Math.max(tx, gx - pillW / 2 - 6));
          if (groupCount === 5 && rowDepth === 1) {
            bx = isLeftSide ? clamp(containerW * 0.27, pillW / 2 + 4, containerW / 2 - pillW / 2 - 4)
              : clamp(containerW * 0.73, containerW / 2 + pillW / 2 + 4, containerW - pillW / 2 - 4);
          }
          const by = (groupCount === 5 && rowDepth === 1)
            ? maxSrcBottom + gapH * 0.68
            : turnY;

          badgesHtml += buildPill(bx, by, labelText, badgeBorder, badgeText, isCompact);
        } else {
          // Direct downward arrow (unblocked)
          const x1 = f.cx;
          const y1 = f.bottom + 2;
          const spreadFrac = groupCount > 1
            ? (groupCount === 2 ? (idxInGroup === 0 ? 0.30 : 0.70) : (0.18 + (idxInGroup / (groupCount - 1)) * 0.64))
            : 0.5;
          const x2 = groupCount > 1 ? (t.left + t.width * spreadFrac) : t.cx;
          const y2 = t.top - 4;

          edgeGeos[edge.id] = { x1, y1, x2, y2, orientation: 'vertical' };
          pathsHtml += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + strokeColor + '" stroke-width="2.2" marker-end="url(#' + markerId + ')" />';

          let ratio = 0.5;
          if (moderatedEdges[edge.id]) {
            // Keep main edge pill near the top so it never collides with moderator arrow
            const gapDist = Math.max(1, y2 - y1);
            ratio = Math.min(0.24, 18 / gapDist);
          } else if (groupCount >= 4) {
            ratio = 0.68;
          } else if (groupCount === 3) {
            ratio = 0.64;
          }

          const bx = clamp(x1 + (x2 - x1) * ratio, pillW / 2 + 4, containerW - pillW / 2 - 4);
          const by = y1 + (y2 - y1) * ratio;
          badgesHtml += buildPill(bx, by, labelText, badgeBorder, badgeText, isCompact);
        }
      } else {
        // Fallback center-to-center diagonal
        const x1 = f.cx;
        const y1 = f.cy;
        const x2 = t.cx;
        const y2 = t.cy;
        edgeGeos[edge.id] = { x1, y1, x2, y2, orientation: 'diagonal' };
        pathsHtml += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + strokeColor + '" stroke-width="2.2" marker-end="url(#' + markerId + ')" />';
        badgesHtml += buildPill((x1 + x2) / 2, (y1 + y2) / 2, labelText, badgeBorder, badgeText, isCompact);
      }
    });

    // Moderator edges
    level.edges.forEach((edge) => {
      if (edge.type !== 'moderator') return;
      const f = slotBoxes[edge.from];
      const targetGeo = edgeGeos[edge.toEdge];
      if (!f || !targetGeo) return;

      const labelText = edgeState === 'win' ? edge.winLabel : edge.label;

      if (targetGeo.orientation === 'horizontal') {
        // Desktop: moderator below horizontal main arrow, pointing UP
        const tFrac = 0.58;
        const midX = targetGeo.x1 + (targetGeo.x2 - targetGeo.x1) * tFrac;
        const midY = targetGeo.y1 + (targetGeo.y2 - targetGeo.y1) * tFrac;
        const x1 = midX;
        const y1 = f.top - 2;
        const x2 = midX;
        const y2 = midY + 6;

        pathsHtml +=
          '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + strokeColor + '" stroke-width="2.2" marker-end="url(#' + markerId + ')" />' +
          '<circle cx="' + midX.toFixed(1) + '" cy="' + midY.toFixed(1) + '" r="3.8" fill="' + strokeColor + '" />';

        const pillW = estimatePillWidth(labelText, false);
        const bx = clamp(midX, pillW / 2 + 4, containerW - pillW / 2 - 4);
        const by = y1 + (y2 - y1) * 0.48;
        badgesHtml += buildPill(bx, by, labelText, badgeBorder, badgeText, false);
      } else {
        // Mobile vertical: moderator placed on the right of vertical main arrow, pointing LEFT
        const jY = clamp(f.cy, targetGeo.y1 + 34, targetGeo.y2 - 22);
        const denom = Math.max(1, targetGeo.y2 - targetGeo.y1);
        const frac = (jY - targetGeo.y1) / denom;
        const jX = targetGeo.x1 + (targetGeo.x2 - targetGeo.x1) * frac;

        const x1 = f.left - 2;
        const y1 = jY;
        const x2 = jX + 6;
        const y2 = jY;

        pathsHtml +=
          '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + strokeColor + '" stroke-width="2.2" marker-end="url(#' + markerId + ')" />' +
          '<circle cx="' + jX.toFixed(1) + '" cy="' + jY.toFixed(1) + '" r="3.8" fill="' + strokeColor + '" />';

        const pillW = estimatePillWidth(labelText, isCompact);
        const arrowSpan = Math.max(0, x1 - x2);
        let bx;
        let by;
        if (pillW <= arrowSpan - 8) {
          bx = (x1 + x2) / 2;
          by = jY;
        } else {
          // Place neatly above the moderator box so it never covers box text or the H1 pill
          bx = clamp(f.cx, jX + pillW / 2 + 10, containerW - pillW / 2 - 4);
          by = f.top - 13;
        }
        badgesHtml += buildPill(bx, by, labelText, badgeBorder, badgeText, isCompact);
      }
    });

    diagramSvg.innerHTML = defs + pathsHtml + badgesHtml;
  }

  function renderWinDiagram() {
    if (!winDiagram || !diagramInner || !diagramNodes || !diagramSvg) {
      if (winDiagramBox) winDiagramBox.hidden = true;
      return;
    }

    if (svgRafId) {
      cancelAnimationFrame(svgRafId);
      svgRafId = null;
    }
    drawDiagramArrows();

    if (winDiagramBox) winDiagramBox.hidden = false;
    winDiagram.innerHTML = '';
    winDiagram.style.height = '';

    const innerRect = diagramInner.getBoundingClientRect();
    const innerW = innerRect.width;
    const innerH = innerRect.height;
    const targetW = winDiagram.clientWidth;

    if (innerW <= 0 || innerH <= 0 || targetW <= 0) {
      if (winDiagramBox) winDiagramBox.hidden = true;
      return;
    }

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    const slotEls = diagramNodes.querySelectorAll('[data-slot-id]');
    slotEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width <= 0 && r.height <= 0) return;
      const left = r.left - innerRect.left;
      const top = r.top - innerRect.top;
      const right = r.right - innerRect.left;
      const bottom = r.bottom - innerRect.top;
      if (left < minX) minX = left;
      if (top < minY) minY = top;
      if (right > maxX) maxX = right;
      if (bottom > maxY) maxY = bottom;
    });

    try {
      const svgBox = diagramSvg.getBBox();
      if (svgBox && (svgBox.width > 0 || svgBox.height > 0)) {
        const strokePad = 3;
        const sLeft = svgBox.x - strokePad;
        const sTop = svgBox.y - strokePad;
        const sRight = svgBox.x + svgBox.width + strokePad;
        const sBottom = svgBox.y + svgBox.height + strokePad;
        if (sLeft < minX) minX = sLeft;
        if (sTop < minY) minY = sTop;
        if (sRight > maxX) maxX = sRight;
        if (sBottom > maxY) maxY = sBottom;
      }
    } catch (e) {}

    if (!Number.isFinite(minX) || !Number.isFinite(minY) || !Number.isFinite(maxX) || !Number.isFinite(maxY)) {
      if (winDiagramBox) winDiagramBox.hidden = true;
      return;
    }

    const pad = 6;
    const cropX = minX - pad;
    const cropY = minY - pad;
    const contentW = (maxX - minX) + pad * 2;
    const contentH = (maxY - minY) + pad * 2;

    if (contentW <= 0 || contentH <= 0) {
      if (winDiagramBox) winDiagramBox.hidden = true;
      return;
    }

    const scale = Math.min(1, targetW / contentW);
    const scaledW = contentW * scale;
    const scaledH = contentH * scale;
    const offsetX = Math.max(0, (targetW - scaledW) / 2);

    const nodesClone = diagramNodes.cloneNode(true);
    nodesClone.removeAttribute('id');
    nodesClone.setAttribute('aria-hidden', 'true');

    const buttons = Array.from(nodesClone.querySelectorAll('button'));
    buttons.forEach((btn) => {
      const div = document.createElement('div');
      div.className = btn.className;
      while (btn.firstChild) {
        div.appendChild(btn.firstChild);
      }
      btn.parentNode.replaceChild(div, btn);
    });

    const effectClasses = ['tutorial-highlight', 'slot-flash-err', 'drag-over', 'glow-gold', 'glow-fire', 'drop-slot'];
    const cloneEls = nodesClone.querySelectorAll('*');
    cloneEls.forEach((el) => {
      el.removeAttribute('id');
      el.removeAttribute('data-slot');
      el.removeAttribute('data-slot-id');
      el.removeAttribute('tabindex');
      effectClasses.forEach((cls) => el.classList.remove(cls));
    });

    const svgClone = diagramSvg.cloneNode(true);
    svgClone.removeAttribute('id');
    svgClone.classList.add('win-diagram-svg');
    svgClone.setAttribute('aria-hidden', 'true');

    const markerIdMap = {};
    svgClone.querySelectorAll('marker[id]').forEach((marker) => {
      const oldId = marker.getAttribute('id');
      if (!oldId) return;
      const newId = oldId + '-win-view';
      markerIdMap[oldId] = newId;
      marker.setAttribute('id', newId);
    });

    svgClone.querySelectorAll('[id]').forEach((el) => {
      if (el.tagName.toLowerCase() !== 'marker') {
        el.removeAttribute('id');
      }
    });

    svgClone.querySelectorAll('*').forEach((el) => {
      const attrs = Array.from(el.attributes);
      attrs.forEach((attr) => {
        if (attr.value && attr.value.indexOf('url(#') !== -1) {
          const updated = attr.value.replace(/url\(#([^)]+)\)/g, (_, refId) => (
            'url(#' + (markerIdMap[refId] || (refId + '-win-view')) + ')'
          ));
          el.setAttribute(attr.name, updated);
        }
      });
    });

    const canvas = document.createElement('div');
    canvas.className = 'win-diagram-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.width = innerW + 'px';
    canvas.style.height = innerH + 'px';
    canvas.style.left = (-cropX) + 'px';
    canvas.style.top = (-cropY) + 'px';

    const innerStyle = window.getComputedStyle(diagramInner);
    canvas.style.paddingTop = innerStyle.paddingTop;
    canvas.style.paddingRight = innerStyle.paddingRight;
    canvas.style.paddingBottom = innerStyle.paddingBottom;
    canvas.style.paddingLeft = innerStyle.paddingLeft;

    canvas.appendChild(svgClone);
    canvas.appendChild(nodesClone);

    const scaler = document.createElement('div');
    scaler.className = 'win-diagram-scaler';
    scaler.setAttribute('aria-hidden', 'true');
    scaler.style.width = contentW + 'px';
    scaler.style.height = contentH + 'px';
    scaler.style.left = offsetX + 'px';
    scaler.style.transform = 'scale(' + scale + ')';
    scaler.appendChild(canvas);

    winDiagram.style.height = Math.ceil(scaledH) + 'px';
    winDiagram.appendChild(scaler);

    const finalW = winDiagram.clientWidth;
    if (finalW > 0 && Math.abs(finalW - targetW) > 0.5) {
      const nextScale = Math.min(1, finalW / contentW);
      const nextScaledW = contentW * nextScale;
      const nextScaledH = contentH * nextScale;
      const nextOffsetX = Math.max(0, (finalW - nextScaledW) / 2);
      scaler.style.left = nextOffsetX + 'px';
      scaler.style.transform = 'scale(' + nextScale + ')';
      winDiagram.style.height = Math.ceil(nextScaledH) + 'px';
    }
  }

  /* ---- Render Navigation, Diagram, Cards ---- */
  function renderLevelNav() {
    levelNav.innerHTML = '';
    LEVELS.forEach((lvl, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isDone = Boolean(completedLevels[idx]);
      const isUsed = Boolean(usedLevels[idx]);
      const isActive = idx === currentLevelIdx;

      let cls = 'lvl-chip';
      if (isActive) cls += ' active';
      if (isDone) cls += ' done';
      btn.className = cls;
      btn.dataset.levelIndex = String(idx);

      const baseLabel = lvl.isTutorial ? CHU.nhanNutHd : String(lvl.id);
      btn.textContent = isDone ? baseLabel + CHU.dauHoanThanh : baseLabel;
      btn.title = isDone ? formatText(CHU.nhanManDaXong, { tieuDe: lvl.title }) : lvl.title;

      if (isActive) {
        btn.setAttribute('aria-current', 'step');
      }

      // Lock rules:
      // 1) Official level already completed or already started (used): disabled.
      // 2) Currently playing mid-level (after clicking Ready): lock all other levels.
      // 3) Tutorial (HD) can be reopened whenever not actively playing a level.
      let shouldDisable = false;
      if (!lvl.isTutorial && (isDone || isUsed)) {
        shouldDisable = true;
      } else if (isPlayingLevel && !isActive) {
        shouldDisable = true;
      } else if (isPlayingLevel && isActive) {
        shouldDisable = true;
      }
      btn.disabled = shouldDisable;

      levelNav.appendChild(btn);
    });
  }

  function updateTutorialGuide() {
    const level = LEVELS[currentLevelIdx];
    btnTrash.classList.remove('tutorial-highlight');
    const allSlots = diagramNodes.querySelectorAll('.slot');
    allSlots.forEach((el) => el.classList.remove('tutorial-highlight'));

    if (!level || !level.isTutorial) {
      coachBanner.hidden = true;
      return;
    }

    coachBanner.hidden = false;
    if (isReadyPhase) {
      coachBanner.innerHTML = CHU.huongDanBuoc1;
    } else if (deckIndex === 0) {
      coachBanner.innerHTML = CHU.huongDanBuoc2;
      const ivEl = diagramNodes.querySelector('[data-slot="iv"]');
      if (ivEl) ivEl.classList.add('tutorial-highlight');
    } else if (deckIndex === 1) {
      coachBanner.innerHTML = CHU.huongDanBuoc3;
      btnTrash.classList.add('tutorial-highlight');
    } else if (deckIndex === 2) {
      coachBanner.innerHTML = CHU.huongDanBuoc4;
      const dvEl = diagramNodes.querySelector('[data-slot="dv"]');
      if (dvEl) dvEl.classList.add('tutorial-highlight');
    } else {
      coachBanner.hidden = true;
    }
  }

  function createSlotElement(slotDef, isCompact) {
    const cardObj = placedCards[slotDef.key];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'slot drop-slot role-' + slotDef.role + (cardObj ? ' filled' : '') + (isCompact ? ' compact' : '');
    btn.dataset.slot = slotDef.key;
    btn.dataset.slotId = slotDef.key;

    if (cardObj) {
      btn.setAttribute('aria-disabled', 'true');
      btn.setAttribute('aria-label', formatText(CHU.nhanODaDienAria, { nhan: slotDef.label, noiDung: cardObj.text }));
    } else {
      btn.setAttribute('aria-label', formatText(CHU.nhanOTrongAria, { nhan: slotDef.label }));
    }

    const labelSpan = document.createElement('span');
    labelSpan.className = 'slot-label';
    labelSpan.textContent = slotDef.label;
    btn.appendChild(labelSpan);

    const bodyDiv = document.createElement('div');
    if (cardObj) {
      bodyDiv.className = 'slot-content';
      bodyDiv.textContent = cardObj.text;
    } else {
      bodyDiv.className = 'slot-placeholder';
      bodyDiv.textContent = CHU.nhanOPlaceholder;
    }
    btn.appendChild(bodyDiv);
    return btn;
  }

  function createLockedSlotElement(text) {
    const box = document.createElement('div');
    box.className = 'slot role-iv locked';
    box.dataset.slotId = 'iv1_locked';

    const labelSpan = document.createElement('span');
    labelSpan.className = 'slot-label';
    labelSpan.textContent = CHU.nhanIv1Khoa;
    box.appendChild(labelSpan);

    const contentDiv = document.createElement('div');
    contentDiv.className = 'slot-content';
    contentDiv.textContent = text;
    box.appendChild(contentDiv);
    return box;
  }

  function buildIvColumn(ivSlots, lockedIv1Text, isCompact) {
    const col = document.createElement('div');
    const totalIvs = ivSlots.length + (lockedIv1Text ? 1 : 0);
    let cls = 'cf-col cf-col-iv';
    if (totalIvs >= 2) cls += ' cf-iv-multi';
    if (totalIvs >= 3) cls += ' cf-iv-3plus';
    if (totalIvs >= 5) cls += ' cf-iv-5plus';
    if (totalIvs >= 3 && totalIvs % 2 === 1) cls += ' cf-iv-odd';
    col.className = cls;

    if (lockedIv1Text) {
      col.appendChild(createLockedSlotElement(lockedIv1Text));
    }
    ivSlots.forEach((s) => col.appendChild(createSlotElement(s, isCompact)));
    return col;
  }

  function renderDiagram() {
    const level = LEVELS[currentLevelIdx];
    const sm = {};
    level.slots.forEach((s) => { sm[s.key] = s; });

    const ivCount = level.slots.filter((s) => s.role === 'iv').length + (level.lockedIv1 ? 1 : 0);
    diagramStage.classList.toggle('stage-compact', ivCount >= 4);

    diagramNodes.innerHTML = '';

    if (level.layout === 'direct') {
      const grid = document.createElement('div');
      grid.className = 'cf-grid';
      const c1 = buildIvColumn([sm.iv], null, false);
      const c2 = document.createElement('div');
      c2.className = 'cf-col cf-col-dv';
      c2.appendChild(createSlotElement(sm.dv, false));
      grid.appendChild(c1);
      grid.appendChild(c2);
      diagramNodes.appendChild(grid);
    } else if (level.layout === 'mediator') {
      const grid = document.createElement('div');
      grid.className = 'cf-grid';
      const c1 = buildIvColumn([sm.iv], null, false);
      const c2 = document.createElement('div');
      c2.className = 'cf-col cf-col-med';
      c2.appendChild(createSlotElement(sm.med, false));
      const c3 = document.createElement('div');
      c3.className = 'cf-col cf-col-dv';
      c3.appendChild(createSlotElement(sm.dv, false));
      grid.appendChild(c1);
      grid.appendChild(c2);
      grid.appendChild(c3);
      diagramNodes.appendChild(grid);
    } else if (level.layout === 'moderator') {
      const grid = document.createElement('div');
      grid.className = 'cf-grid cf-grid-mod-iv';
      const c1 = buildIvColumn([sm.iv], null, false);
      const cMod = document.createElement('div');
      cMod.className = 'cf-col cf-col-mod';
      cMod.appendChild(createSlotElement(sm.mod, false));
      const c2 = document.createElement('div');
      c2.className = 'cf-col cf-col-dv';
      c2.appendChild(createSlotElement(sm.dv, false));
      grid.appendChild(c1);
      grid.appendChild(cMod);
      grid.appendChild(c2);
      diagramNodes.appendChild(grid);
    } else if (level.layout === 'branch') {
      const grid = document.createElement('div');
      grid.className = 'cf-grid';
      const c1 = buildIvColumn([sm.iv2], level.lockedIv1, false);
      const c2 = document.createElement('div');
      c2.className = 'cf-col cf-col-med';
      c2.appendChild(createSlotElement(sm.med, false));
      const c3 = document.createElement('div');
      c3.className = 'cf-col cf-col-dv';
      c3.appendChild(createSlotElement(sm.dv, false));
      grid.appendChild(c1);
      grid.appendChild(c2);
      grid.appendChild(c3);
      diagramNodes.appendChild(grid);
    } else if (level.layout === 'combo') {
      const grid = document.createElement('div');
      grid.className = 'cf-grid cf-grid-mod-med';
      const c1 = buildIvColumn([sm.iv], null, false);
      const c2 = document.createElement('div');
      c2.className = 'cf-col cf-col-med';
      c2.appendChild(createSlotElement(sm.med, false));
      const cMod = document.createElement('div');
      cMod.className = 'cf-col cf-col-mod';
      cMod.appendChild(createSlotElement(sm.mod, false));
      const c3 = document.createElement('div');
      c3.className = 'cf-col cf-col-dv';
      c3.appendChild(createSlotElement(sm.dv, false));
      grid.appendChild(c1);
      grid.appendChild(c2);
      grid.appendChild(cMod);
      grid.appendChild(c3);
      diagramNodes.appendChild(grid);
    } else if (level.layout === 'multi-iv-med') {
      const ivs = level.slots.filter((s) => s.role === 'iv');
      const grid = document.createElement('div');
      grid.className = 'cf-grid' + (ivs.length >= 3 ? ' has-iv-3plus' : '');
      const c1 = buildIvColumn(ivs, null, true);
      const c2 = document.createElement('div');
      c2.className = 'cf-col cf-col-med';
      c2.appendChild(createSlotElement(sm.med, false));
      const c3 = document.createElement('div');
      c3.className = 'cf-col cf-col-dv';
      c3.appendChild(createSlotElement(sm.dv, false));
      grid.appendChild(c1);
      grid.appendChild(c2);
      grid.appendChild(c3);
      diagramNodes.appendChild(grid);
    } else if (level.layout === 'multi-iv-direct') {
      const ivs = level.slots.filter((s) => s.role === 'iv');
      const grid = document.createElement('div');
      grid.className = 'cf-grid' + (ivs.length >= 5 ? ' has-iv-5plus has-iv-4plus' : (ivs.length >= 4 ? ' has-iv-4plus has-iv-3plus' : (ivs.length >= 3 ? ' has-iv-3plus' : '')));
      const c1 = buildIvColumn(ivs, null, true);
      const c2 = document.createElement('div');
      c2.className = 'cf-col cf-col-dv';
      c2.appendChild(createSlotElement(sm.dv, false));
      grid.appendChild(c1);
      grid.appendChild(c2);
      diagramNodes.appendChild(grid);
    } else if (level.layout === 'multi-iv-med-mod') {
      const ivs = level.slots.filter((s) => s.role === 'iv');
      const grid = document.createElement('div');
      grid.className = 'cf-grid cf-grid-mod-med' + (ivs.length >= 3 ? ' has-iv-3plus' : '');
      const c1 = buildIvColumn(ivs, null, ivs.length >= 3);
      const c2 = document.createElement('div');
      c2.className = 'cf-col cf-col-med';
      c2.appendChild(createSlotElement(sm.med, false));
      const cMod = document.createElement('div');
      cMod.className = 'cf-col cf-col-mod';
      cMod.appendChild(createSlotElement(sm.mod, false));
      const c3 = document.createElement('div');
      c3.className = 'cf-col cf-col-dv';
      c3.appendChild(createSlotElement(sm.dv, false));
      grid.appendChild(c1);
      grid.appendChild(c2);
      grid.appendChild(cMod);
      grid.appendChild(c3);
      diagramNodes.appendChild(grid);
    } else if (level.layout === 'multi-iv-med-direct') {
      const ivs = level.slots.filter((s) => s.role === 'iv');
      const stage = document.createElement('div');
      stage.className = 'cf-direct-stage';
      const grid = document.createElement('div');
      grid.className = 'cf-grid cf-grid-direct has-iv-3plus' + (ivs.length >= 4 ? ' has-iv-4plus' : '');
      const c1 = buildIvColumn(ivs, null, true);
      const c2 = document.createElement('div');
      c2.className = 'cf-col cf-col-med';
      c2.appendChild(createSlotElement(sm.med, false));
      const c3 = document.createElement('div');
      c3.className = 'cf-col cf-col-dv';
      c3.appendChild(createSlotElement(sm.dv, false));
      const c4 = document.createElement('div');
      c4.className = 'cf-col cf-direct-col';
      c4.appendChild(createSlotElement(sm.direct, false));
      grid.appendChild(c1);
      grid.appendChild(c2);
      grid.appendChild(c3);
      grid.appendChild(c4);

      stage.appendChild(grid);
      diagramNodes.appendChild(stage);
    }

    scheduleDrawArrows();
    updateTutorialGuide();
  }

  function renderCurrentCard() {
    if (deckIndex >= deck.length) {
      completeLevel();
      return;
    }
    const level = LEVELS[currentLevelIdx];
    const card = deck[deckIndex];
    deckCounter.textContent = formatText(CHU.demThe, { hienTai: deckIndex + 1, tong: deck.length });
    activeCardText.textContent = card.text;
    activeCardEl.setAttribute('aria-label', formatText(CHU.nhanTheDangLat, { ten: card.text }));
    activeCardEl.classList.remove('selected-card');

    if (!prefersReducedMotion()) {
      activeCardEl.style.animation = 'none';
      void activeCardEl.offsetWidth;
      activeCardEl.style.animation = 'lr-pop-in 0.2s ease';
    }

    if (level.isTutorial) {
      stopCardSpeedTimer();
      speedFill.style.width = '100%';
      speedFill.classList.remove('low');
      speedLabel.textContent = CHU.tapHuan;
    } else {
      startCardSpeedTimer();
    }
    updateTutorialGuide();
  }

  function loadLevel(idx, shouldScroll) {
    cancelWinModalTimer();
    if (playScrollRafId) {
      cancelAnimationFrame(playScrollRafId);
      playScrollRafId = null;
    }
    clearConfetti();
    cleanupPointerDrag();
    levelSessionToken++;

    currentLevelIdx = idx;
    const level = LEVELS[idx];
    hearts = MAX_HEARTS;
    zeroHeartNotified = false;
    pendingLeaveNotice = false;
    placedCards = {};
    edgeState = 'default';
    deck = level.isTutorial ? level.cards.slice() : shuffleArray(level.cards);
    deckIndex = 0;
    isReadyPhase = true;
    isPlayingLevel = false;
    chestOpenedThisLevel = Boolean(openedChests[level.id]);

    elGame.classList.remove('is-playing');
    pauseMainTimer();
    stopCardSpeedTimer();
    winModal.classList.remove('open');
    if (winDiagram) {
      winDiagram.innerHTML = '';
      winDiagram.style.height = '';
    }
    hudTimer.textContent = level.isTutorial ? CHU.dongHoKhongTinhGio : CHU.dongHoDocDe;

    levelTitle.textContent = level.title;
    levelDiff.textContent = level.diff;
    levelScenario.innerHTML = level.contextHtml;
    levelGoal.textContent = level.goalText;

    deckReadyBox.hidden = false;
    deckActiveArea.hidden = true;

    hideCouncil();
    renderLevelNav();
    renderDiagram();
    updateHUD();

    if (shouldScroll) {
      scrollToGameIfNeeded();
    }
  }

  /* ---- Core Gameplay ---- */
  function handleCorrectMove(basePoints, customMsg, isTrash, isAssisted) {
    const level = LEVELS[currentLevelIdx];
    if (level.isTutorial) {
      SFX.correct();
      let tutMsg = customMsg;
      if (deckIndex === 0) tutMsg = CHU.khenTapHuan1;
      else if (deckIndex === 1) tutMsg = CHU.khenTapHuan2;
      else tutMsg = CHU.khenTapHuan3;

      setCouncil('praise', CHU.bieuTuong.tapHuanDung, CHU.tieuDeChinhXac, tutMsg);
      deckIndex++;
      updateHUD();
      renderDiagram();
      renderCurrentCard();
      return;
    }

    if (!isAssisted) {
      totalAttempts++;
      totalCorrect++;
      if (isTrash) trashCorrectCount++;
      if (hearts > 0) {
        comboStreak++;
        if (comboStreak > maxComboStreak) maxComboStreak = comboStreak;
      }
    }

    let gained = 0;
    let mult = getComboMultiplier();
    if (hearts > 0) {
      if (isAssisted) {
        gained = basePoints;
      } else {
        const speedBonus = getCurrentSpeedBonus();
        gained = Math.round((basePoints + speedBonus) * mult);
      }
      totalScore += gained;
    }

    SFX.correct();
    if (gained > 0) {
      spawnFloatText(formatText(CHU.diemNoiCong, { diem: gained, donVi: CHU.donViDiem }), true, window.innerWidth / 2, 140);
    }

    const avatar = (!isAssisted && hearts > 0 && comboStreak >= 5) ? CHU.bieuTuong.khenCombo : CHU.bieuTuong.khen;
    let praiseText = customMsg || CHU.loiKhen[Math.floor(Math.random() * CHU.loiKhen.length)];
    if (!isAssisted && hearts > 0 && mult >= 2.0) {
      praiseText = CHU.tienToComboX2 + praiseText;
    }

    const speakerTitle = gained > 0
      ? formatText(CHU.tieuDeKhenCongDiem, { diem: gained, donVi: CHU.donViDiem })
      : formatText(CHU.tieuDeKhenKhongDiem, { donVi: CHU.donViDiem });
    setCouncil('praise', avatar, speakerTitle, praiseText);

    deckIndex++;
    updateHUD();
    renderDiagram();
    renderCurrentCard();
  }

  function handleWrongMove(roastText, slotKey) {
    const level = LEVELS[currentLevelIdx];
    if (level.isTutorial) {
      SFX.wrong();
      setCouncil('warn', CHU.bieuTuong.tapHuanGoiY, CHU.tieuDeGoiYTapHuan, CHU.loiGoiYTapHuan);
      return;
    }

    totalAttempts++;
    comboStreak = 0;

    let deducted = false;
    let justHitZero = false;
    if (hearts > 0) {
      hearts--;
      totalScore = Math.max(0, totalScore - WRONG_PENALTY);
      deducted = true;
      if (hearts === 0 && !zeroHeartNotified) {
        zeroHeartNotified = true;
        justHitZero = true;
        stopCardSpeedTimer();
        updateSpeedUI();
      }
    }

    SFX.wrong();
    if (deducted) {
      spawnFloatText(formatText(CHU.diemNoiTru, { tru: WRONG_PENALTY, donVi: CHU.donViDiem }), false, window.innerWidth / 2, 140);
    }

    const speaker = deducted
      ? formatText(CHU.tieuDeSaiTruDiem, { tru: WRONG_PENALTY, donVi: CHU.donViDiem })
      : CHU.tieuDeSaiKhongTru;
    const msg = justHitZero ? (roastText + ' ' + CHU.hetTimThongBao) : roastText;
    setCouncil('roast', CHU.bieuTuong.sai, speaker, msg);

    if (slotKey) {
      const el = diagramNodes.querySelector('[data-slot="' + slotKey + '"]');
      if (el) {
        el.classList.remove('slot-flash-err');
        void el.offsetWidth;
        el.classList.add('slot-flash-err');
      }
    }
    updateHUD();
  }

  function completeLevel() {
    isPlayingLevel = false;
    elGame.classList.remove('is-playing');
    stopCardSpeedTimer();
    pauseMainTimer();
    edgeState = 'win';
    scheduleDrawArrows();
    SFX.win();
    fireConfetti();

    const level = LEVELS[currentLevelIdx];
    const tokenAtComplete = levelSessionToken;
    completedLevels[currentLevelIdx] = true;

    const getSlotText = (key) => (placedCards[key] ? placedCards[key].text : '');
    const hypos = level.buildHypotheses(getSlotText);
    winHypothesesList.innerHTML = '';
    hypos.forEach((h) => {
      const li = document.createElement('li');
      li.className = 'hypo-item';
      const tagSpan = document.createElement('span');
      tagSpan.className = 'hypo-tag';
      tagSpan.textContent = h.tag;
      const textSpan = document.createElement('span');
      textSpan.textContent = h.text;
      li.appendChild(tagSpan);
      li.appendChild(textSpan);
      winHypothesesList.appendChild(li);
    });

    winSource.textContent = level.source;
    winFinding.textContent = level.finding;
    winVerifiedStamp.hidden = false;

    if (level.isTutorial) {
      btnTrash.classList.remove('tutorial-highlight');
      coachBanner.hidden = true;
      updateHUD();
      renderLevelNav();

      winHeading.textContent = CHU.hoanThanhTapHuan;
      winSubbonus.textContent = CHU.phuDeTapHuan;
      tutorialRulesBox.hidden = false;
      chestBox.hidden = true;
      btnFinishEarly.hidden = true;

      const firstUnplayed = findFirstUnplayedOfficial();
      if (firstUnplayed === 1 && countCompletedOfficial() === 0) {
        btnNextLevel.textContent = CHU.nutBatDauMan1;
      } else if (firstUnplayed !== -1) {
        btnNextLevel.textContent = formatText(CHU.nutQuayLaiManChinhThuc, { id: LEVELS[firstUnplayed].id });
      } else {
        btnNextLevel.textContent = CHU.nutXemTongKet;
      }

      cancelWinModalTimer();
      winModalTimer = setTimeout(() => {
        winModalTimer = null;
        if (tokenAtComplete !== levelSessionToken) return;
        winModal.classList.add('open');
        renderWinDiagram();
        focusSafely(btnNextLevel);
        if (winModalCard) winModalCard.scrollTop = 0;
      }, 280);
      return;
    }

    const perfectBonus = (hearts === MAX_HEARTS) ? PERFECT_BONUS : 0;
    if (perfectBonus > 0) {
      totalScore += perfectBonus;
      perfectLevelsCount++;
    }

    updateHUD();
    renderLevelNav();

    winHeading.textContent = formatText(CHU.hoanThanhMan, { id: level.id });
    if (perfectBonus > 0) {
      winSubbonus.textContent = CHU.thuongHoanHao;
    } else if (hearts > 0) {
      winSubbonus.textContent = formatText(CHU.hoanThanhConTim, { con: hearts });
    } else {
      winSubbonus.textContent = CHU.hoanThanhHetTim;
    }

    tutorialRulesBox.hidden = true;

    const canHaveChest = (level.id === 3 || level.id === 6 || level.id === 8) && hearts > 0 && !openedChests[level.id];
    if (canHaveChest) {
      chestBox.hidden = false;
      btnOpenChest.hidden = false;
      btnOpenChest.disabled = false;
      chestResult.hidden = true;
      chestResult.textContent = '';
    } else {
      chestBox.hidden = true;
    }

    const nextIdx = findNextUnplayedLevel(currentLevelIdx);
    if (nextIdx !== -1) {
      btnNextLevel.textContent = formatText(CHU.nutManTiepTheo, { id: LEVELS[nextIdx].id });
      btnFinishEarly.hidden = false;
    } else {
      btnNextLevel.textContent = CHU.nutXemTongKet;
      btnFinishEarly.hidden = true;
    }

    cancelWinModalTimer();
    winModalTimer = setTimeout(() => {
      winModalTimer = null;
      if (tokenAtComplete !== levelSessionToken) return;
      winModal.classList.add('open');
      renderWinDiagram();
      focusSafely(btnNextLevel);
      if (winModalCard) winModalCard.scrollTop = 0;
    }, 280);
  }

  /* ---- Actions & Transitions ---- */
  function resetOfficialStats() {
    completedLevels = new Array(LEVELS.length).fill(false);
    usedLevels = new Array(LEVELS.length).fill(false);
    openedChests = {};
    totalScore = 0;
    comboStreak = 0;
    maxComboStreak = 0;
    tabSwitches = 0;
    pendingLeaveNotice = false;
    totalAttempts = 0;
    totalCorrect = 0;
    trashCorrectCount = 0;
    perfectLevelsCount = 0;
    powerups = { scan: 1, hint: 1 };
    elapsedSeconds = 0;
  }

  function startTutorialFromIntro() {
    ensureAudio();
    SFX.pop();
    cancelWinModalTimer();
    clearConfetti();
    winModal.classList.remove('open');
    resetOfficialStats();
    showScreen(elScreenGame);
    loadLevel(0, true);
  }

  function startNewRun() {
    ensureAudio();
    SFX.pop();
    cancelWinModalTimer();
    clearConfetti();
    winModal.classList.remove('open');
    resetOfficialStats();
    showScreen(elScreenGame);
    loadLevel(1, true);
  }

  function selectLevel(idx) {
    if (idx < 0 || idx >= LEVELS.length) return;
    if (isPlayingLevel) return;
    const lvl = LEVELS[idx];
    if (!lvl.isTutorial && (completedLevels[idx] || usedLevels[idx])) return;

    SFX.pop();
    winModal.classList.remove('open');
    loadLevel(idx, true);
  }

  function beginLevelPlay() {
    if (!isReadyPhase) return;
    ensureAudio();
    SFX.pop();
    isReadyPhase = false;
    isPlayingLevel = true;
    elGame.classList.add('is-playing');

    const level = LEVELS[currentLevelIdx];
    if (!level.isTutorial) {
      usedLevels[currentLevelIdx] = true;
    }

    deckReadyBox.hidden = true;
    deckActiveArea.hidden = false;

    if (level.isTutorial) {
      hudTimer.textContent = CHU.dongHoKhongTinhGio;
    } else {
      hudTimer.textContent = formatText(CHU.dongHoChay, { gio: formatTime(elapsedSeconds) });
      startMainTimer();
    }
    hideCouncil();
    renderLevelNav();
    renderCurrentCard();
    updateHUD();
    scheduleDrawArrows();

    const token = levelSessionToken;
    if (playScrollRafId) cancelAnimationFrame(playScrollRafId);
    playScrollRafId = requestAnimationFrame(() => {
      playScrollRafId = null;
      if (!isPlayingLevel || token !== levelSessionToken) return;
      scrollDiagramForPlay();
    });
  }

  function handleSlotAction(slotKey) {
    if (!isPlayingLevel || deckIndex >= deck.length) return;
    if (placedCards[slotKey]) return;

    const level = LEVELS[currentLevelIdx];
    const slotDef = level.slots.find((s) => s.key === slotKey);
    const card = deck[deckIndex];
    if (!slotDef || !card) return;

    if (card.role === slotDef.role) {
      placedCards[slotKey] = card;
      handleCorrectMove(BASE_CARD_POINTS, null, false, false);
    } else {
      let roast = card.roast;
      if (!roast) {
        if (card.role === 'direct' && slotDef.role === 'iv') {
          roast = formatText(CHU.saiDirectVaoIv, { card: card.text });
        } else if (card.role === 'iv' && slotDef.role === 'direct') {
          roast = formatText(CHU.saiIvVaoDirect, { card: card.text });
        } else if (card.role === 'direct') {
          roast = formatText(CHU.saiDirectKhac, { card: card.text, slot: slotDef.label });
        } else if (card.role === 'dv' && slotDef.role === 'iv') {
          roast = formatText(CHU.saiDvVaoIv, { card: card.text });
        } else if (card.role === 'mod') {
          roast = formatText(CHU.saiMod, { card: card.text, slot: slotDef.label });
        } else if (card.role === 'med') {
          roast = formatText(CHU.saiMed, { card: card.text, slot: slotDef.label });
        } else {
          roast = formatText(CHU.saiChung, { card: card.text, slot: slotDef.label });
        }
      }
      handleWrongMove(roast, slotKey);
    }
  }

  function handleTrashAction() {
    if (!isPlayingLevel || deckIndex >= deck.length) return;
    const card = deck[deckIndex];
    if (card.role === 'trash') {
      handleCorrectMove(BASE_CARD_POINTS, formatText(CHU.khenThungRac, { card: card.text }), true, false);
    } else {
      handleWrongMove(formatText(CHU.saiNemBienThat, { card: card.text }), null);
    }
  }

  function usePowerup(type) {
    if (!isPlayingLevel || deckIndex >= deck.length) return;
    const card = deck[deckIndex];
    const level = LEVELS[currentLevelIdx];

    if (type === 'scan') {
      if (powerups.scan <= 0) return;
      powerups.scan--;
      SFX.pop();
      if (card.role === 'trash') {
        handleCorrectMove(BASE_CARD_POINTS, CHU.mayQuetNhiu, true, true);
      } else {
        setCouncil('warn', CHU.bieuTuong.mayQuet, CHU.mayQuetBienThatTieuDe, CHU.mayQuetBienThat);
        updateHUD();
      }
    } else if (type === 'hint') {
      if (powerups.hint <= 0) return;
      powerups.hint--;
      if (card.role === 'trash') {
        handleCorrectMove(BASE_CARD_POINTS, CHU.goiYThungRac, true, true);
      } else {
        const targetSlot = level.slots.find((s) => s.role === card.role && !placedCards[s.key]);
        if (targetSlot) {
          placedCards[targetSlot.key] = card;
          handleCorrectMove(BASE_CARD_POINTS, formatText(CHU.goiYDatO, { slot: targetSlot.label }), false, true);
        }
      }
    }
  }

  function openChest() {
    const level = LEVELS[currentLevelIdx];
    if (!level || chestOpenedThisLevel || openedChests[level.id]) return;
    chestOpenedThisLevel = true;
    openedChests[level.id] = true;
    btnOpenChest.disabled = true;
    btnOpenChest.hidden = true;

    SFX.win();
    fireConfetti();

    const roll = Math.floor(Math.random() * 3);
    let rewardText = '';
    if (roll === 0) {
      powerups.scan++;
      rewardText = CHU.ruongMayQuet;
    } else if (roll === 1) {
      powerups.hint++;
      rewardText = CHU.ruongGoiY;
    } else {
      totalScore += CHEST_BONUS;
      rewardText = CHU.ruongDiem;
    }
    updateHUD();
    chestResult.textContent = rewardText;
    chestResult.hidden = false;
  }

  function goNextLevel() {
    SFX.pop();
    winModal.classList.remove('open');
    const level = LEVELS[currentLevelIdx];
    if (level && level.isTutorial) {
      const firstUnplayed = findFirstUnplayedOfficial();
      if (firstUnplayed !== -1) {
        loadLevel(firstUnplayed, true);
      } else {
        showEndScreen();
      }
      return;
    }

    const nextIdx = findNextUnplayedLevel(currentLevelIdx);
    if (nextIdx !== -1) {
      loadLevel(nextIdx, true);
    } else {
      showEndScreen();
    }
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    btnSound.textContent = soundEnabled ? CHU.loaBat : CHU.loaTat;
    const label = soundEnabled ? CHU.nhanTatAm : CHU.nhanBatAm;
    btnSound.title = label;
    btnSound.setAttribute('aria-label', label);
    btnSound.setAttribute('aria-pressed', soundEnabled ? 'false' : 'true');
    if (soundEnabled) SFX.pop();
  }

  function showEndScreen() {
    cancelWinModalTimer();
    if (playScrollRafId) {
      cancelAnimationFrame(playScrollRafId);
      playScrollRafId = null;
    }
    clearConfetti();
    cleanupPointerDrag();
    pauseMainTimer();
    stopCardSpeedTimer();
    isPlayingLevel = false;
    elGame.classList.remove('is-playing');
    winModal.classList.remove('open');

    const completedOfficial = countCompletedOfficial();
    const allTenDone = completedOfficial === OFFICIAL_TOTAL;
    const acc = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 100;

    let rank = CHU.xepHangCoBan;
    if (totalScore >= 2200) rank = CHU.xepHangCao;
    else if (totalScore >= 1400) rank = CHU.xepHangKha;

    endRank.textContent = rank;
    endScore.textContent = formatNumber(totalScore) + CHU.donViDiem;
    endTime.textContent = formatTime(elapsedSeconds);
    endAcc.textContent = acc + '%';
    endMaxCombo.textContent = formatText(CHU.chuoiComboKetQua, { so: maxComboStreak });

    endIntegrity.className = 'integrity-stamp ' + (tabSwitches === 0 ? 'integrity-ok' : 'integrity-warn');
    endIntegrity.textContent = formatText(CHU.soLanRoiGame, { so: tabSwitches });

    const badges = [];
    if (totalScore >= 2000) badges.push(CHU.huyHieu.diemCao);
    if (allTenDone && elapsedSeconds <= 360) badges.push(CHU.huyHieu.thanToc);
    if (perfectLevelsCount >= 5) badges.push(CHU.huyHieu.batBai);
    if (trashCorrectCount >= 8) badges.push(CHU.huyHieu.locNhieu);
    if (allTenDone) badges.push(CHU.huyHieu.boss);
    if (badges.length === 0) badges.push(CHU.huyHieu.macDinh);

    endBadges.innerHTML = '';
    badges.forEach((b) => {
      const chip = document.createElement('span');
      chip.className = 'badge-chip';
      chip.textContent = b;
      endBadges.appendChild(chip);
    });

    endModelsList.innerHTML = '';
    const playedModels = LEVELS.filter((l, idx) => !l.isTutorial && completedLevels[idx]);
    if (playedModels.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'models-empty';
      empty.textContent = CHU.chuaHoanThanhManNao;
      endModelsList.appendChild(empty);
    } else {
      playedModels.forEach((lvl) => {
        const chip = document.createElement('div');
        chip.className = 'model-chip';
        const strong = document.createElement('strong');
        strong.textContent = lvl.title;
        const span = document.createElement('span');
        span.textContent = lvl.source;
        chip.appendChild(strong);
        chip.appendChild(span);
        endModelsList.appendChild(chip);
      });
    }

    showScreen(elScreenEnd);
    scrollToGameIfNeeded();
    focusSafely(endRank);
    fireConfetti();
  }

  /* ---- Pointer Drag & Drop + Edge Auto-Scroll ---- */
  const dragState = {
    active: false,
    dragging: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    ghostEl: null,
    hoveredTarget: null,
    hoveredType: null,
    autoScrollRaf: null
  };

  function clearDragHighlights() {
    const slots = diagramNodes.querySelectorAll('.drop-slot.drag-over');
    slots.forEach((el) => el.classList.remove('drag-over'));
    if (btnTrash) btnTrash.classList.remove('drag-over');
    dragState.hoveredTarget = null;
    dragState.hoveredType = null;
  }

  function hitTestDropTargets(clientX, clientY) {
    const pad = 8;
    let foundEl = null;
    let foundType = null;

    const slots = diagramNodes.querySelectorAll('.drop-slot:not(.filled):not(.locked)');
    for (let i = 0; i < slots.length; i++) {
      const r = slots[i].getBoundingClientRect();
      if (clientX >= r.left - pad && clientX <= r.right + pad && clientY >= r.top - pad && clientY <= r.bottom + pad) {
        foundEl = slots[i];
        foundType = 'slot';
        break;
      }
    }

    if (!foundEl && btnTrash) {
      const tr = btnTrash.getBoundingClientRect();
      if (clientX >= tr.left - pad && clientX <= tr.right + pad && clientY >= tr.top - pad && clientY <= tr.bottom + pad) {
        foundEl = btnTrash;
        foundType = 'trash';
      }
    }

    clearDragHighlights();
    if (foundEl) {
      foundEl.classList.add('drag-over');
      dragState.hoveredTarget = foundEl;
      dragState.hoveredType = foundType;
    }
  }

  function runDragAutoScroll() {
    if (!dragState.dragging) {
      dragState.autoScrollRaf = null;
      return;
    }

    const edge = 68;
    const vh = window.innerHeight;
    let deltaY = 0;

    if (dragState.lastY < edge) {
      const intensity = (edge - dragState.lastY) / edge;
      deltaY = -Math.ceil(4 + intensity * 10);
    } else if (dragState.lastY > vh - edge) {
      const intensity = (dragState.lastY - (vh - edge)) / edge;
      deltaY = Math.ceil(4 + intensity * 10);
    }

    if (deltaY !== 0) {
      window.scrollBy(0, deltaY);
      hitTestDropTargets(dragState.lastX, dragState.lastY);
    }

    dragState.autoScrollRaf = requestAnimationFrame(runDragAutoScroll);
  }

  function cleanupPointerDrag() {
    window.removeEventListener('pointermove', onWindowPointerMove);
    window.removeEventListener('pointerup', onWindowPointerUp);
    window.removeEventListener('pointercancel', onWindowPointerCancel);

    if (dragState.autoScrollRaf) {
      cancelAnimationFrame(dragState.autoScrollRaf);
      dragState.autoScrollRaf = null;
    }
    if (dragState.ghostEl && dragState.ghostEl.parentNode) {
      dragState.ghostEl.parentNode.removeChild(dragState.ghostEl);
    }
    activeCardEl.style.opacity = '';
    clearDragHighlights();

    dragState.active = false;
    dragState.dragging = false;
    dragState.pointerId = null;
    dragState.ghostEl = null;
  }

  function onWindowPointerMove(e) {
    if (!dragState.active || e.pointerId !== dragState.pointerId) return;

    dragState.lastX = e.clientX;
    dragState.lastY = e.clientY;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    const dist = Math.hypot(dx, dy);

    if (!dragState.dragging && dist > 6) {
      dragState.dragging = true;
      activeCardEl.style.opacity = '0.25';
      activeCardEl.classList.remove('selected-card');

      const ghost = document.createElement('div');
      ghost.className = 'drag-ghost';
      const span = document.createElement('span');
      span.textContent = activeCardText.textContent;
      ghost.appendChild(span);
      ghost.style.left = e.clientX + 'px';
      ghost.style.top = e.clientY + 'px';
      elGame.appendChild(ghost);
      dragState.ghostEl = ghost;

      if (!dragState.autoScrollRaf) {
        dragState.autoScrollRaf = requestAnimationFrame(runDragAutoScroll);
      }
    }

    if (dragState.dragging && dragState.ghostEl) {
      e.preventDefault();
      dragState.ghostEl.style.left = e.clientX + 'px';
      dragState.ghostEl.style.top = e.clientY + 'px';
      hitTestDropTargets(e.clientX, e.clientY);
    }
  }

  function onWindowPointerUp(e) {
    if (!dragState.active || e.pointerId !== dragState.pointerId) return;

    const wasDragging = dragState.dragging;
    const target = dragState.hoveredTarget;
    const type = dragState.hoveredType;

    cleanupPointerDrag();

    if (wasDragging) {
      if (type === 'slot' && target && target.dataset.slot) {
        handleSlotAction(target.dataset.slot);
      } else if (type === 'trash') {
        handleTrashAction();
      }
    } else {
      SFX.pop();
      activeCardEl.classList.toggle('selected-card');
    }
  }

  function onWindowPointerCancel(e) {
    if (!dragState.active || e.pointerId !== dragState.pointerId) return;
    cleanupPointerDrag();
  }

  /* ---- Event Bindings ---- */
  function init() {
    updateHeaderOffset();
    resizeConfetti();

    btnStartTutorial.addEventListener('click', startTutorialFromIntro);
    btnStartGame.addEventListener('click', startNewRun);
    btnRestart.addEventListener('click', startNewRun);
    btnSound.addEventListener('click', toggleSound);
    btnReady.addEventListener('click', beginLevelPlay);
    btnTrash.addEventListener('click', handleTrashAction);
    btnPwScan.addEventListener('click', () => usePowerup('scan'));
    btnPwHint.addEventListener('click', () => usePowerup('hint'));
    btnOpenChest.addEventListener('click', openChest);
    btnNextLevel.addEventListener('click', goNextLevel);
    btnFinishEarly.addEventListener('click', () => {
      SFX.pop();
      showEndScreen();
    });

    levelNav.addEventListener('click', (e) => {
      const btn = e.target.closest('.lvl-chip');
      if (!btn || btn.disabled) return;
      const idx = Number(btn.dataset.levelIndex);
      if (!Number.isNaN(idx)) selectLevel(idx);
    });

    diagramNodes.addEventListener('click', (e) => {
      const slotBtn = e.target.closest('.drop-slot');
      if (!slotBtn || slotBtn.classList.contains('filled') || slotBtn.classList.contains('locked')) return;
      if (slotBtn.dataset.slot) handleSlotAction(slotBtn.dataset.slot);
    });

    activeCardEl.addEventListener('pointerdown', (e) => {
      if (!isPlayingLevel || deckIndex >= deck.length) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      ensureAudio();
      dragState.active = true;
      dragState.dragging = false;
      dragState.pointerId = e.pointerId;
      dragState.startX = e.clientX;
      dragState.startY = e.clientY;
      dragState.lastX = e.clientX;
      dragState.lastY = e.clientY;

      window.addEventListener('pointermove', onWindowPointerMove, { passive: false });
      window.addEventListener('pointerup', onWindowPointerUp);
      window.addEventListener('pointercancel', onWindowPointerCancel);
    });

    activeCardEl.addEventListener('keydown', (e) => {
      if (!isPlayingLevel || deckIndex >= deck.length) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        SFX.pop();
        activeCardEl.classList.toggle('selected-card');
      }
    });

    if (typeof ResizeObserver !== 'undefined' && diagramInner) {
      const ro = new ResizeObserver(() => {
        if (winModal && winModal.classList.contains('open')) {
          renderWinDiagram();
        } else {
          scheduleDrawArrows();
        }
      });
      ro.observe(diagramInner);
    }

    window.addEventListener('resize', () => {
      updateHeaderOffset();
      resizeConfetti();
      if (winModal && winModal.classList.contains('open')) {
        renderWinDiagram();
      } else {
        scheduleDrawArrows();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
