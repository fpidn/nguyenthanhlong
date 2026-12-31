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
    dinhDangSo: 'en-GB',
    donViDiem: ' pts',
    manHud: 'Level {id}/{tong}',
    tapHuan: 'Tutorial',
    huongDan: 'Practice',
    nhanNutHd: 'Intro',
    dauHoanThanh: '✓',
    dongHoDocDe: '⏱️ Reading brief',
    dongHoKhongTinhGio: '⏱️ Untimed',
    dongHoChay: '⏱️ {gio}',
    diemHud: '🏆 {diem}{donVi}',
    diemTapHuan: '🏆 Practice',
    comboHud: '🔥 x{heSo}',
    comboHudChuoi: '🔥 x{heSo} ({chuoi})',
    traiTimCon: '❤️',
    traiTimMat: '🖤',
    nhanTimAria: '{con} of {tong} lives left',
    loaBat: '🔊',
    loaTat: '🔇',
    nhanTatAm: 'Mute sound',
    nhanBatAm: 'Unmute sound',
    nhanManDaXong: '{tieuDe} (completed)',
    demThe: 'Card {hienTai} / {tong}',
    nhanTheDangLat: 'Current card: {ten}. Drag onto a diagram slot or tap the target slot.',
    thuongTocDo: '+{diem}{donVi}',
    nhanOPlaceholder: 'Drop card or tap here',
    nhanIv1Khoa: 'IV 1: Locked',
    nhanOTrongAria: '{nhan}: empty slot, press to place the current card',
    nhanODaDienAria: '{nhan}: {noiDung}',
    huongDanBuoc1: '<strong>Step 1/4:</strong> Welcome. Before each level, the timer pauses so you can read the brief and look at the diagram. Press <strong>Ready to draw the first card</strong> below to start.',
    huongDanBuoc2: '<strong>Step 2/4:</strong> The card <em>"Hours of quality sleep"</em> is the <strong>Independent variable (IV)</strong>. Drag it or tap the glowing <strong>IV: Independent</strong> slot.',
    huongDanBuoc3: '<strong>Step 3/4:</strong> Watch out! <em>"Colour of the pillow"</em> is a <strong>distractor card</strong>. Drag it or press the glowing <strong>Distractor Bin</strong> button.',
    huongDanBuoc4: '<strong>Step 4/4:</strong> The card <em>"Morning alertness"</em> is the <strong>Dependent variable (DV)</strong>. Place it into the glowing <strong>DV: Dependent</strong> slot to complete the model.',
    khenTapHuan1: 'Spot on! In scored levels, placing a card correctly within 15 seconds earns up to 25 speed bonus points per card.',
    khenTapHuan2: 'Nice catch! Discarding distractor cards keeps your lives intact and builds your combo multiplier up to x2.0.',
    khenTapHuan3: 'Well done! You have completed your first sample diagram.',
    tieuDeChinhXac: 'CORRECT',
    tieuDeGoiYTapHuan: 'TUTORIAL TIP',
    loiGoiYTapHuan: 'This card belongs in the glowing spot. Have another go!',
    loiKhen: [
      'Spot on! The panel nods in agreement with that placement.',
      'Sharp thinking! That fits the research logic.',
      'Smooth move! The hypothesis arrow lines up cleanly.'
    ],
    tienToComboX2: 'Combo multiplier has reached x2.0! ',
    tieuDeKhenCongDiem: 'PANEL FEEDBACK (+{diem}{donVi})',
    tieuDeKhenKhongDiem: 'PANEL FEEDBACK (0{donVi})',
    tieuDeSaiTruDiem: 'ILLOGICAL HYPOTHESIS (−{tru}{donVi})',
    tieuDeSaiKhongTru: 'ILLOGICAL HYPOTHESIS',
    hetTimThongBao: 'You have run out of lives, so the remaining cards in this level score 0 points. Finish placing them to see the complete model.',
    tieuDeRoiGame: 'NOTICE',
    loiRoiGame: 'You left the lesson, so 20 points were deducted.',
    diemNoiCong: '+{diem}{donVi}',
    diemNoiTru: '−{tru}{donVi}',
    khenThungRac: 'Sharp eye! You discarded the distractor card “{card}”.',
    saiNemBienThat: 'Hold on! “{card}” is a real variable in this model, so do not throw it in the bin.',
    saiDvVaoIv: '“{card}” is the dependent variable (DV), the variable this study aims to explain, so it does not belong in an independent variable slot.',
    saiMod: '“{card}” is a moderator that strengthens or weakens a relationship, so it does not belong in {slot}.',
    saiMed: '“{card}” is a mediator that explains the link between variables, so it does not belong in {slot}.',
    saiDirectVaoIv: '“{card}” affects purchase intention directly rather than building trust in the platform.',
    saiIvVaoDirect: '“{card}” builds trust in the platform first rather than going straight to the direct-effect slot.',
    saiDirectKhac: '“{card}” is an independent variable with a direct effect on the outcome, so it does not fit {slot}.',
    saiChung: 'Putting “{card}” into {slot} produces an illogical hypothesis. Try another slot.',
    mayQuetNhiu: 'The Noise Scanner spotted a distractor card and moved it to the bin automatically.',
    mayQuetBienThatTieuDe: 'NOISE SCANNER RESULT',
    mayQuetBienThat: 'This is a real variable in the model. Place it onto the diagram (no life lost).',
    goiYThungRac: 'Your supervisor helped you move this distractor card into the bin.',
    goiYDatO: 'Your supervisor placed this card into {slot}.',
    hoanThanhTapHuan: 'TUTORIAL COMPLETE',
    phuDeTapHuan: 'You know how the lesson works and are ready for the scored levels.',
    nutBatDauMan1: 'Start Level 1',
    nutQuayLaiManChinhThuc: 'Continue to Level {id}',
    hoanThanhMan: 'LEVEL {id} COMPLETE',
    thuongHoanHao: 'Perfect run (3/3 lives): +50 bonus points.',
    hoanThanhConTim: 'Model complete ({con}/3 lives left).',
    hoanThanhHetTim: 'Model complete (0/3 lives left).',
    nutManTiepTheo: 'Next level (Level {id})',
    nutXemTongKet: 'View summary card',
    ruongMayQuet: 'You received 1 Noise Scanner.',
    ruongGoiY: 'You received 1 Supervisor Hint.',
    ruongDiem: 'You received a 100-point milestone bonus.',
    xepHangCao: 'Conceptual Framework Master',
    xepHangKha: 'Conceptual Framework Specialist',
    xepHangCoBan: 'Apprentice Model Builder',
    soLanRoiGame: 'Times left the lesson: {so}',
    chuoiComboKetQua: '{so} cards',
    chuaHoanThanhManNao: 'No scored levels have been completed yet.',
    huyHieu: {
      diemCao: 'Model Architect',
      thanToc: 'Speed Runner',
      batBai: 'Flawless Streak',
      locNhieu: 'Distractor Hunter',
      boss: 'All 10 Completed',
      macDinh: 'Promising Researcher'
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
      title: 'Level 0 (Tutorial): Sleep and Morning Alertness',
      diff: 'Tutorial | Unscored',
      layout: 'direct',
      contextHtml: 'Starter example: examine the link between <span class="kw">hours of quality sleep</span> and students’ <span class="kw">morning alertness</span>.',
      goalText: 'Task: place 1 independent variable (IV), 1 dependent variable (DV), and discard 1 distractor card.',
      slots: [
        { key: 'iv', role: 'iv', label: 'IV: Independent' },
        { key: 'dv', role: 'dv', label: 'DV: Dependent' }
      ],
      edges: [
        { id: 'e1', from: 'iv', to: 'dv', label: 'H1', winLabel: 'H1 (+)' }
      ],
      cards: [
        { id: 'iv', role: 'iv', text: 'Hours of quality sleep' },
        { id: 'd1', role: 'trash', text: 'Colour of the pillow' },
        { id: 'dv', role: 'dv', text: 'Morning alertness' }
      ],
      source: 'Starter example: practise dragging cards, discarding distractors, and scoring',
      finding: 'You now know how to place an independent variable (IV), a dependent variable (DV), and discard a distractor card.',
      buildHypotheses: function (get) {
        return [{ tag: 'H1 (+)', text: get('iv') + ' affects ' + get('dv') + ' in the same direction (+).' }];
      }
    },
    {
      id: 1,
      title: 'Level 1: Reading Reviews Before Buying Online',
      diff: 'Very easy | 1 IV',
      layout: 'direct',
      contextHtml: 'When shopping on an e-commerce platform, which factor from <span class="kw">previous buyers</span> directly increases <span class="kw">purchase intention</span>?',
      goalText: 'Structure: 1 independent variable directly affecting 1 dependent variable (2 slots and 2 distractor cards).',
      slots: [
        { key: 'iv', role: 'iv', label: 'IV: Independent' },
        { key: 'dv', role: 'dv', label: 'DV: Dependent' }
      ],
      edges: [
        { id: 'e1', from: 'iv', to: 'dv', label: 'H1', winLabel: 'H1 (+)' }
      ],
      cards: [
        { id: 'iv', role: 'iv', text: 'Quality and quantity of online customer reviews' },
        { id: 'dv', role: 'dv', text: 'Purchase intention' },
        { id: 'd1', role: 'trash', text: 'Courier delivery speed', roast: 'How can a courier deliver an order you have not placed yet? Watch out for time-order traps!' },
        { id: 'd2', role: 'trash', text: 'Number of shopping apps installed on the phone', roast: 'Having lots of shopping apps installed does not explain why someone intends to buy this specific product.' }
      ],
      source: 'Park, Lee & Han (2007), International Journal of Electronic Commerce',
      finding: 'The quality and quantity of online consumer reviews (eWOM) move in the same direction (+) as consumers’ purchase intention.',
      buildHypotheses: function (get) {
        return [{ tag: 'H1 (+)', text: get('iv') + ' affects ' + get('dv') + ' in the same direction (+).' }];
      }
    },
    {
      id: 2,
      title: 'Level 2: Answering Work Messages at Night',
      diff: 'Easy | 1 IV & Mediator',
      layout: 'mediator',
      contextHtml: 'Why do employees who <span class="kw">use their smartphones for work at night</span> show <span class="kw">lower work engagement</span> the next day?',
      goalText: 'Structure: 1 independent variable acting through a mediator on 1 dependent variable (3 slots and 1 distractor card).',
      slots: [
        { key: 'iv', role: 'iv', label: 'IV: Independent' },
        { key: 'med', role: 'med', label: 'Mediator' },
        { key: 'dv', role: 'dv', label: 'DV: Dependent' }
      ],
      edges: [
        { id: 'e1', from: 'iv', to: 'med', label: 'H1', winLabel: 'H1 (+)' },
        { id: 'e2', from: 'med', to: 'dv', label: 'H2', winLabel: 'H2 (−)' }
      ],
      cards: [
        { id: 'iv', role: 'iv', text: 'Late-night smartphone use for work' },
        { id: 'med', role: 'med', text: 'Morning exhaustion' },
        { id: 'dv', role: 'dv', text: 'Next-day work engagement' },
        { id: 'd1', role: 'trash', text: 'Remaining phone battery level', roast: 'A low battery is not what leaves employees exhausted in the morning or less engaged at work.' }
      ],
      source: 'Lanaj, Johnson & Barnes (2014), Organizational Behavior and Human Decision Processes',
      finding: 'Using a smartphone for work at night harms sleep, leaving employees more exhausted the next morning and less engaged during the workday. This is a simplified model; the original study also includes sleep quantity.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv') + ' affects ' + get('med') + ' in the same direction (+), increasing it.' },
          { tag: 'H2 (−)', text: get('med') + ' affects ' + get('dv') + ' in the opposite direction (−), reducing it.' }
        ];
      }
    },
    {
      id: 3,
      title: 'Level 3: Exam Stress and Support from Friends',
      diff: 'Moderate | 1 IV & Moderator',
      layout: 'moderator',
      contextHtml: 'When students face <span class="kw">academic pressure and deadlines</span>, which factor acts as a <span class="kw">moderator (buffer)</span> that reduces psychological strain and burnout?',
      goalText: 'Structure: 1 independent variable affecting 1 dependent variable, with 1 moderator (3 slots and 2 distractor cards).',
      slots: [
        { key: 'iv', role: 'iv', label: 'IV: Independent' },
        { key: 'dv', role: 'dv', label: 'DV: Dependent' },
        { key: 'mod', role: 'mod', label: 'Moderator' }
      ],
      edges: [
        { id: 'e1', from: 'iv', to: 'dv', label: 'H1', winLabel: 'H1 (+)' },
        { id: 'e2', from: 'mod', toEdge: 'e1', type: 'moderator', label: 'H2', winLabel: 'H2 (Moderation −)' }
      ],
      cards: [
        { id: 'iv', role: 'iv', text: 'Academic pressure and deadlines' },
        { id: 'dv', role: 'dv', text: 'Psychological stress and burnout' },
        { id: 'mod', role: 'mod', text: 'Support from friends and family' },
        { id: 'd1', role: 'trash', text: 'Previous-term GPA', roast: 'Students with a high GPA can still burn out if they have nobody to lean on. GPA is not the factor cushioning stress in this model.' },
        { id: 'd2', role: 'trash', text: 'University on-time graduation rate', roast: 'One student’s exam stress cannot shift the entire university’s graduation rate. Wrong level of analysis!' }
      ],
      source: 'Cohen & Wills (1985), Psychological Bulletin',
      finding: 'Stress-Buffering Hypothesis: social support acts as a moderator that weakens the impact of academic pressure on psychological stress.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv') + ' affects ' + get('dv') + ' in the same direction (+), increasing it.' },
          { tag: 'H2 (Moderation −)', text: get('mod') + ' weakens the effect of ' + get('iv') + ' on ' + get('dv') + '.' }
        ];
      }
    },
    {
      id: 4,
      title: 'Level 4: Study Motivation at University',
      diff: 'Intermediate | 2 IVs & Mediator',
      layout: 'branch',
      contextHtml: 'What makes university students put in <span class="kw">effort and persistence</span> to achieve higher <span class="kw">course performance</span>?',
      goalText: 'Structure: 2 independent variables (IV 1 is already locked) acting through a mediator on 1 dependent variable (3 slots to fill and 1 distractor card).',
      lockedIv1: 'Belief in one’s ability to succeed',
      slots: [
        { key: 'iv2', role: 'iv', label: 'IV 2: Independent' },
        { key: 'med', role: 'med', label: 'Mediator' },
        { key: 'dv', role: 'dv', label: 'DV: Dependent' }
      ],
      edges: [
        { id: 'e1', from: 'iv1_locked', to: 'med', label: 'H1', winLabel: 'H1 (+)', fanIndex: 0, fanTotal: 2 },
        { id: 'e2', from: 'iv2', to: 'med', label: 'H2', winLabel: 'H2 (+)', fanIndex: 1, fanTotal: 2 },
        { id: 'e3', from: 'med', to: 'dv', label: 'H3', winLabel: 'H3 (+)' }
      ],
      cards: [
        { id: 'iv2', role: 'iv', text: 'Perceived usefulness of the course for the future' },
        { id: 'med', role: 'med', text: 'Study effort and persistence' },
        { id: 'dv', role: 'dv', text: 'Course performance' },
        { id: 'd1', role: 'trash', text: 'International ranking of the university', roast: 'A university’s global ranking is an institutional variable, not a student’s personal view of the course.' }
      ],
      source: 'Eccles & Wigfield (2002), Annual Review of Psychology',
      finding: 'Expectancy-Value Theory: believing you can do well and seeing value in the course boost effort and persistence, which in turn improve academic performance.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: 'Belief in one’s ability to succeed affects ' + get('med') + ' in the same direction (+).' },
          { tag: 'H2 (+)', text: get('iv2') + ' affects ' + get('med') + ' in the same direction (+).' },
          { tag: 'H3 (+)', text: get('med') + ' affects ' + get('dv') + ' in the same direction (+).' }
        ];
      }
    },
    {
      id: 5,
      title: 'Level 5: Unhappy Yet Still Keeping the App',
      diff: 'Challenging | 1 IV, Mediator & Moderator',
      layout: 'combo',
      contextHtml: 'Many customers are no longer very <span class="kw">satisfied</span> yet still have <span class="kw">intention to keep using</span> an app. Which moderator is holding them in place?',
      goalText: 'Structure: 1 independent variable through a mediator to 1 dependent variable, with a moderator on the second link (4 slots and 1 distractor card).',
      slots: [
        { key: 'iv', role: 'iv', label: 'IV: Independent' },
        { key: 'med', role: 'med', label: 'Mediator' },
        { key: 'dv', role: 'dv', label: 'DV: Dependent' },
        { key: 'mod', role: 'mod', label: 'Moderator' }
      ],
      edges: [
        { id: 'e1', from: 'iv', to: 'med', label: 'H1', winLabel: 'H1 (+)' },
        { id: 'e2', from: 'med', to: 'dv', label: 'H2', winLabel: 'H2 (+)' },
        { id: 'e3', from: 'mod', toEdge: 'e2', type: 'moderator', label: 'H3', winLabel: 'H3 (Moderation −)' }
      ],
      cards: [
        { id: 'iv', role: 'iv', text: 'Perceived service quality' },
        { id: 'med', role: 'med', text: 'Customer satisfaction' },
        { id: 'dv', role: 'dv', text: 'Intention to keep using the app' },
        { id: 'mod', role: 'mod', text: 'Switching barriers (reward points, hassle of moving)' },
        { id: 'd1', role: 'trash', text: 'Company’s national market share', roast: 'National market share is a firm-level metric, not an individual customer variable.' }
      ],
      source: 'Jones, Mothersbaugh & Beatty (2000), Journal of Retailing',
      finding: 'Switching barriers moderate in the opposite direction (−): the higher the switching barriers, the less intention to stay depends on satisfaction. Jones et al. examined this moderation; the arrow from service quality to satisfaction is added here for practice.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv') + ' affects ' + get('med') + ' in the same direction (+).' },
          { tag: 'H2 (+)', text: get('med') + ' affects ' + get('dv') + ' in the same direction (+).' },
          { tag: 'H3 (Moderation −)', text: get('mod') + ' moderates in the opposite direction (−): the higher the switching barriers, the less intention to stay depends on satisfaction.' }
        ];
      }
    },
    {
      id: 6,
      title: 'Level 6: Green Purchasing Behaviour (TPB)',
      diff: 'Hard | 3 IVs & Mediator',
      layout: 'multi-iv-med',
      contextHtml: 'Examine the <span class="kw">3 belief-based drivers</span> that shape students’ <span class="kw">intention to buy green products</span> and lead to <span class="kw">actual green purchasing</span>.',
      goalText: 'Structure: 3 independent variables (in any order) through a mediator to 1 dependent variable (5 slots and 1 distractor card).',
      slots: [
        { key: 'iv1', role: 'iv', label: 'IV 1' },
        { key: 'iv2', role: 'iv', label: 'IV 2' },
        { key: 'iv3', role: 'iv', label: 'IV 3' },
        { key: 'med', role: 'med', label: 'Mediator' },
        { key: 'dv', role: 'dv', label: 'DV: Dependent' }
      ],
      edges: [
        { id: 'e1', from: 'iv1', to: 'med', label: 'H1', winLabel: 'H1 (+)', fanIndex: 0, fanTotal: 3 },
        { id: 'e2', from: 'iv2', to: 'med', label: 'H2', winLabel: 'H2 (+)', fanIndex: 1, fanTotal: 3 },
        { id: 'e3', from: 'iv3', to: 'med', label: 'H3', winLabel: 'H3 (+)', fanIndex: 2, fanTotal: 3 },
        { id: 'e4', from: 'med', to: 'dv', label: 'H4', winLabel: 'H4 (+)' }
      ],
      cards: [
        { id: 'iv1', role: 'iv', text: 'Positive attitude towards green products' },
        { id: 'iv2', role: 'iv', text: 'Support from friends and family' },
        { id: 'iv3', role: 'iv', text: 'Perceived ease of buying green products' },
        { id: 'med', role: 'med', text: 'Intention to buy green products' },
        { id: 'dv', role: 'dv', text: 'Actual green purchasing behaviour' },
        { id: 'd1', role: 'trash', text: 'City-wide plastic ban regulation', roast: 'A city regulation is a macro policy factor, not one of the three individual drivers in the Theory of Planned Behaviour.' }
      ],
      source: 'Ajzen (1991), OBHDP (Theory of Planned Behaviour)',
      finding: 'This applies the Theory of Planned Behaviour: attitude, subjective norms, and perceived behavioural control drive intention, which predicts actual purchasing behaviour. In the original model, perceived behavioural control can also affect behaviour directly.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv1') + ' affects ' + get('med') + ' in the same direction (+).' },
          { tag: 'H2 (+)', text: get('iv2') + ' affects ' + get('med') + ' in the same direction (+).' },
          { tag: 'H3 (+)', text: get('iv3') + ' affects ' + get('med') + ' in the same direction (+).' },
          { tag: 'H4 (+)', text: get('med') + ' affects ' + get('dv') + ' in the same direction (+).' }
        ];
      }
    },
    {
      id: 7,
      title: 'Level 7: Adopting AI Tools (UTAUT2)',
      diff: 'Hard | 4 IVs',
      layout: 'multi-iv-direct',
      contextHtml: 'Examine <span class="kw">4 factors</span> that directly shape <span class="kw">intention to use AI tools</span> in study and work.',
      goalText: 'Structure: 4 independent variables (in any order) directly affecting 1 dependent variable (5 slots and 1 distractor card).',
      slots: [
        { key: 'iv1', role: 'iv', label: 'IV 1' },
        { key: 'iv2', role: 'iv', label: 'IV 2' },
        { key: 'iv3', role: 'iv', label: 'IV 3' },
        { key: 'iv4', role: 'iv', label: 'IV 4' },
        { key: 'dv', role: 'dv', label: 'DV: Dependent' }
      ],
      edges: [
        { id: 'e1', from: 'iv1', to: 'dv', label: 'H1', winLabel: 'H1 (+)', fanIndex: 0, fanTotal: 4 },
        { id: 'e2', from: 'iv2', to: 'dv', label: 'H2', winLabel: 'H2 (+)', fanIndex: 1, fanTotal: 4 },
        { id: 'e3', from: 'iv3', to: 'dv', label: 'H3', winLabel: 'H3 (+)', fanIndex: 2, fanTotal: 4 },
        { id: 'e4', from: 'iv4', to: 'dv', label: 'H4', winLabel: 'H4 (+)', fanIndex: 3, fanTotal: 4 }
      ],
      cards: [
        { id: 'iv1', role: 'iv', text: 'Performance expectancy' },
        { id: 'iv2', role: 'iv', text: 'Effort expectancy (ease of use)' },
        { id: 'iv3', role: 'iv', text: 'Social influence' },
        { id: 'iv4', role: 'iv', text: 'Facilitating conditions (technical support)' },
        { id: 'dv', role: 'dv', text: 'Intention to use AI tools' },
        { id: 'd1', role: 'trash', text: 'Share price of the AI provider', roast: 'A company’s share price is a financial market metric, not part of the UTAUT2 model.' }
      ],
      source: 'Venkatesh, Thong & Xu (2012), MIS Quarterly',
      finding: 'UTAUT2 includes seven predictors of behavioural intention; this lesson uses the four core predictors carried over from UTAUT for practice. In the 2003 UTAUT model, facilitating conditions predicted use behaviour rather than intention.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv1') + ' affects ' + get('dv') + ' in the same direction (+).' },
          { tag: 'H2 (+)', text: get('iv2') + ' affects ' + get('dv') + ' in the same direction (+).' },
          { tag: 'H3 (+)', text: get('iv3') + ' affects ' + get('dv') + ' in the same direction (+).' },
          { tag: 'H4 (+)', text: get('iv4') + ' affects ' + get('dv') + ' in the same direction (+).' }
        ];
      }
    },
    {
      id: 8,
      title: 'Level 8: Service Quality (SERVQUAL)',
      diff: 'Very hard | 5 IVs',
      layout: 'multi-iv-direct',
      contextHtml: 'Examine the <span class="kw">5 dimensions of service quality</span> that directly shape customers’ <span class="kw">overall service quality evaluation</span>.',
      goalText: 'Structure: 5 independent variables (in any order) directly affecting 1 dependent variable (6 slots and 1 distractor card).',
      slots: [
        { key: 'iv1', role: 'iv', label: 'IV 1' },
        { key: 'iv2', role: 'iv', label: 'IV 2' },
        { key: 'iv3', role: 'iv', label: 'IV 3' },
        { key: 'iv4', role: 'iv', label: 'IV 4' },
        { key: 'iv5', role: 'iv', label: 'IV 5' },
        { key: 'dv', role: 'dv', label: 'DV: Dependent' }
      ],
      edges: [
        { id: 'e1', from: 'iv1', to: 'dv', label: 'H1', winLabel: 'H1 (+)', fanIndex: 0, fanTotal: 5 },
        { id: 'e2', from: 'iv2', to: 'dv', label: 'H2', winLabel: 'H2 (+)', fanIndex: 1, fanTotal: 5 },
        { id: 'e3', from: 'iv3', to: 'dv', label: 'H3', winLabel: 'H3 (+)', fanIndex: 2, fanTotal: 5 },
        { id: 'e4', from: 'iv4', to: 'dv', label: 'H4', winLabel: 'H4 (+)', fanIndex: 3, fanTotal: 5 },
        { id: 'e5', from: 'iv5', to: 'dv', label: 'H5', winLabel: 'H5 (+)', fanIndex: 4, fanTotal: 5 }
      ],
      cards: [
        { id: 'iv1', role: 'iv', text: 'Reliability (keeping promises)' },
        { id: 'iv2', role: 'iv', text: 'Responsiveness (prompt help)' },
        { id: 'iv3', role: 'iv', text: 'Assurance and professionalism' },
        { id: 'iv4', role: 'iv', text: 'Empathy towards customers' },
        { id: 'iv5', role: 'iv', text: 'Tangibles (physical facilities)' },
        { id: 'dv', role: 'dv', text: 'Overall service quality evaluation' },
        { id: 'd1', role: 'trash', text: 'Year the company was founded', roast: 'A company’s founding year is background information, not one of the five SERVQUAL dimensions.' }
      ],
      source: 'Parasuraman, Zeithaml & Berry (1988), Journal of Retailing (SERVQUAL)',
      finding: 'SERVQUAL measures service quality across five dimensions (reliability, responsiveness, assurance, empathy, and tangibles). They are drawn here as five independent variables for practice.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv1') + ' affects ' + get('dv') + ' in the same direction (+).' },
          { tag: 'H2 (+)', text: get('iv2') + ' affects ' + get('dv') + ' in the same direction (+).' },
          { tag: 'H3 (+)', text: get('iv3') + ' affects ' + get('dv') + ' in the same direction (+).' },
          { tag: 'H4 (+)', text: get('iv4') + ' affects ' + get('dv') + ' in the same direction (+).' },
          { tag: 'H5 (+)', text: get('iv5') + ' affects ' + get('dv') + ' in the same direction (+).' }
        ];
      }
    },
    {
      id: 9,
      title: 'Level 9: Continuing to Use an Online Learning System',
      diff: 'Very hard | 2 IVs, Mediator & Moderator',
      layout: 'multi-iv-med-mod',
      contextHtml: 'Why do learners form <span class="kw">continuance intention</span> and keep up <span class="kw">actual system use</span> on an online learning platform, and how does <span class="kw">daily usage habit</span> moderate that link?',
      goalText: 'Structure: 2 independent variables through a mediator to 1 dependent variable, with a moderator on the second link (5 slots and 1 distractor card).',
      slots: [
        { key: 'iv1', role: 'iv', label: 'IV 1' },
        { key: 'iv2', role: 'iv', label: 'IV 2' },
        { key: 'med', role: 'med', label: 'Mediator' },
        { key: 'dv', role: 'dv', label: 'DV: Dependent' },
        { key: 'mod', role: 'mod', label: 'Moderator' }
      ],
      edges: [
        { id: 'e1', from: 'iv1', to: 'med', label: 'H1', winLabel: 'H1 (+)', fanIndex: 0, fanTotal: 2 },
        { id: 'e2', from: 'iv2', to: 'med', label: 'H2', winLabel: 'H2 (+)', fanIndex: 1, fanTotal: 2 },
        { id: 'e3', from: 'med', to: 'dv', label: 'H3', winLabel: 'H3 (+)' },
        { id: 'e4', from: 'mod', toEdge: 'e3', type: 'moderator', label: 'H4', winLabel: 'H4 (Moderation −)' }
      ],
      cards: [
        { id: 'iv1', role: 'iv', text: 'Satisfaction with the system' },
        { id: 'iv2', role: 'iv', text: 'Perceived usefulness of the system' },
        { id: 'med', role: 'med', text: 'Continuance intention' },
        { id: 'dv', role: 'dv', text: 'Actual system use' },
        { id: 'mod', role: 'mod', text: 'Daily usage habit' },
        { id: 'd1', role: 'trash', text: 'Number of IT staff at the software firm', roast: 'The developer’s internal headcount is not a learner perception variable.' }
      ],
      source: 'Bhattacherjee (2001) & Limayem, Hirt & Cheung (2007), MIS Quarterly',
      finding: 'Satisfaction and perceived usefulness foster continuance intention, which drives actual use. Daily usage habit moderates in the opposite direction (−): the stronger the habit, the less actual behaviour relies on conscious intention.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv1') + ' affects ' + get('med') + ' in the same direction (+).' },
          { tag: 'H2 (+)', text: get('iv2') + ' affects ' + get('med') + ' in the same direction (+).' },
          { tag: 'H3 (+)', text: get('med') + ' affects ' + get('dv') + ' in the same direction (+).' },
          { tag: 'H4 (Moderation −)', text: get('mod') + ' moderates in the opposite direction (−): the stronger the habit, the less actual use depends on intention.' }
        ];
      }
    },
    {
      id: 10,
      title: 'Level 10: Trust and Risk in Online Shopping',
      diff: 'Hardest | 4 IVs, Mediator & 1 Direct IV',
      layout: 'multi-iv-med-direct',
      contextHtml: 'Which factors build <span class="kw">trust in an e-commerce platform</span> to boost <span class="kw">online purchase intention</span>, and which risk factor has a <span class="kw">direct effect</span> that lowers purchase intention?',
      goalText: 'Structure: 4 independent variables through a mediator to 1 dependent variable, plus 1 independent variable with a direct arrow to the outcome (7 slots and 1 distractor card).',
      slots: [
        { key: 'iv1', role: 'iv', label: 'IV 1' },
        { key: 'iv2', role: 'iv', label: 'IV 2' },
        { key: 'iv3', role: 'iv', label: 'IV 3' },
        { key: 'iv4', role: 'iv', label: 'IV 4' },
        { key: 'med', role: 'med', label: 'Mediator' },
        { key: 'dv', role: 'dv', label: 'DV: Dependent' },
        { key: 'direct', role: 'direct', label: 'IV 5: Direct effect' }
      ],
      edges: [
        { id: 'e1', from: 'iv1', to: 'med', label: 'H1', winLabel: 'H1 (+)', fanIndex: 0, fanTotal: 4 },
        { id: 'e2', from: 'iv2', to: 'med', label: 'H2', winLabel: 'H2 (+)', fanIndex: 1, fanTotal: 4 },
        { id: 'e3', from: 'iv3', to: 'med', label: 'H3', winLabel: 'H3 (+)', fanIndex: 2, fanTotal: 4 },
        { id: 'e4', from: 'iv4', to: 'med', label: 'H4', winLabel: 'H4 (+)', fanIndex: 3, fanTotal: 4 },
        { id: 'e5', from: 'med', to: 'dv', label: 'H5', winLabel: 'H5 (+)' },
        { id: 'e6', from: 'direct', to: 'dv', label: 'H6', winLabel: 'H6 (−)', directEdge: true }
      ],
      cards: [
        { id: 'iv1', role: 'iv', text: 'Platform reputation' },
        { id: 'iv2', role: 'iv', text: 'Product information quality' },
        { id: 'iv3', role: 'iv', text: 'Payment and data security' },
        { id: 'iv4', role: 'iv', text: 'Familiarity with the platform' },
        { id: 'med', role: 'med', text: 'Trust in the e-commerce platform' },
        { id: 'dv', role: 'dv', text: 'Online purchase intention' },
        { id: 'direct', role: 'direct', text: 'Perceived risk of buying' },
        { id: 'd1', role: 'trash', text: 'Courier’s attitude during doorstep delivery', roast: 'Time-order trap! The courier only arrives at your door after you have already decided to buy.' }
      ],
      source: 'Kim, Ferrin & Rao (2008), Decision Support Systems',
      finding: 'Trust increases online purchase intention, while perceived risk directly reduces it. This is a simplified model; the original study also shows that trust lowers perceived risk.',
      buildHypotheses: function (get) {
        return [
          { tag: 'H1 (+)', text: get('iv1') + ' affects ' + get('med') + ' in the same direction (+).' },
          { tag: 'H2 (+)', text: get('iv2') + ' affects ' + get('med') + ' in the same direction (+).' },
          { tag: 'H3 (+)', text: get('iv3') + ' affects ' + get('med') + ' in the same direction (+).' },
          { tag: 'H4 (+)', text: get('iv4') + ' affects ' + get('med') + ' in the same direction (+).' },
          { tag: 'H5 (+)', text: get('med') + ' affects ' + get('dv') + ' in the same direction (+).' },
          { tag: 'H6 (−)', text: get('direct') + ' directly affects ' + get('dv') + ' in the opposite direction (−).' }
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
