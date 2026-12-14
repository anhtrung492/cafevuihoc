/* =========================================================
   4. TRÒ CHƠI SÁNG TẠO & NGHỆ THUẬT – 10 trò (island: 'sangtao')
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const E = BVH.E;
  const R = BVH.registerGame;

  // 1. Bé tập tô màu
  R(E.coloring({
    id: 'st-to-mau', island: 'sangtao', title: 'Bé tập tô màu', icon: '🎨', levelHint: 'mam',
    pics: [
      {
        svg: '<svg viewBox="0 0 300 280" class="color-svg"><rect data-paint x="0" y="0" width="300" height="180" fill="#f8fafc" stroke="#333" stroke-width="3"/><rect data-paint x="0" y="180" width="300" height="100" fill="#f1f5f9" stroke="#333" stroke-width="3"/><circle data-paint cx="55" cy="52" r="28" fill="#fff" stroke="#333" stroke-width="4"/><rect data-paint x="85" y="125" width="130" height="105" fill="#fff" stroke="#333" stroke-width="4"/><polygon data-paint points="68,128 150,55 232,128" fill="#fff" stroke="#333" stroke-width="4"/><rect data-paint x="130" y="170" width="40" height="60" fill="#fff" stroke="#333" stroke-width="4"/><rect data-paint x="96" y="145" width="26" height="26" fill="#fff" stroke="#333" stroke-width="3"/><rect data-paint x="178" y="145" width="26" height="26" fill="#fff" stroke="#333" stroke-width="3"/></svg>',
      },
      {
        svg: '<svg viewBox="0 0 300 280" class="color-svg"><ellipse data-paint cx="95" cy="115" rx="68" ry="52" fill="#fff" stroke="#333" stroke-width="4"/><ellipse data-paint cx="205" cy="115" rx="68" ry="52" fill="#fff" stroke="#333" stroke-width="4"/><ellipse data-paint cx="105" cy="188" rx="48" ry="42" fill="#fff" stroke="#333" stroke-width="4"/><ellipse data-paint cx="195" cy="188" rx="48" ry="42" fill="#fff" stroke="#333" stroke-width="4"/><ellipse data-paint cx="150" cy="150" rx="18" ry="68" fill="#fff" stroke="#333" stroke-width="4"/><circle data-paint cx="150" cy="72" r="22" fill="#fff" stroke="#333" stroke-width="4"/></svg>',
      },
      {
        svg: '<svg viewBox="0 0 300 280" class="color-svg"><circle data-paint cx="150" cy="70" r="36" fill="#fff" stroke="#333" stroke-width="4"/><circle data-paint cx="212" cy="112" r="36" fill="#fff" stroke="#333" stroke-width="4"/><circle data-paint cx="188" cy="182" r="36" fill="#fff" stroke="#333" stroke-width="4"/><circle data-paint cx="112" cy="182" r="36" fill="#fff" stroke="#333" stroke-width="4"/><circle data-paint cx="88" cy="112" r="36" fill="#fff" stroke="#333" stroke-width="4"/><circle data-paint cx="150" cy="130" r="34" fill="#fff" stroke="#333" stroke-width="4"/><rect data-paint x="142" y="210" width="16" height="65" fill="#fff" stroke="#333" stroke-width="4"/></svg>',
      },
    ],
  }));

  // 2. Vẽ tranh tự do
  R(E.freeDraw({ id: 'st-ve-tu-do', island: 'sangtao', title: 'Vẽ tranh tự do', icon: '🖌️' }));

  // 3. Tô màu theo số
  R(E.coloring({
    id: 'st-to-theo-so', island: 'sangtao', title: 'Tô màu theo số', icon: '🔢', levelHint: 'choi', byNumber: true,
    pics: [
      {
        legend: [{ n: 1, color: '#ffca3a' }, { n: 2, color: '#ff595e' }, { n: 3, color: '#1982c4' }, { n: 4, color: '#8ac926' }],
        svg: '<svg viewBox="0 0 300 280" class="color-svg"><circle data-paint data-num="1" cx="60" cy="52" r="30" fill="#fff" stroke="#333" stroke-width="4"/><text x="60" y="58" text-anchor="middle" font-size="22" font-weight="bold" pointer-events="none">1</text><polygon data-paint data-num="2" points="70,130 150,55 230,130" fill="#fff" stroke="#333" stroke-width="4"/><text x="150" y="108" text-anchor="middle" font-size="24" font-weight="bold" pointer-events="none">2</text><rect data-paint data-num="3" x="86" y="130" width="128" height="96" fill="#fff" stroke="#333" stroke-width="4"/><text x="150" y="186" text-anchor="middle" font-size="24" font-weight="bold" pointer-events="none">3</text><rect data-paint data-num="4" x="0" y="226" width="300" height="54" fill="#fff" stroke="#333" stroke-width="4"/><text x="150" y="260" text-anchor="middle" font-size="22" font-weight="bold" pointer-events="none">4</text></svg>',
      },
      {
        legend: [{ n: 1, color: '#ff595e' }, { n: 2, color: '#ffca3a' }, { n: 3, color: '#6ec6ff' }],
        svg: '<svg viewBox="0 0 300 280" class="color-svg"><polygon data-paint data-num="1" points="150,24 108,94 192,94" fill="#fff" stroke="#333" stroke-width="4"/><text x="150" y="76" text-anchor="middle" font-size="22" font-weight="bold" pointer-events="none">1</text><rect data-paint data-num="2" x="108" y="94" width="84" height="122" rx="12" fill="#fff" stroke="#333" stroke-width="4"/><text x="150" y="185" text-anchor="middle" font-size="24" font-weight="bold" pointer-events="none">2</text><circle data-paint data-num="3" cx="150" cy="136" r="24" fill="#fff" stroke="#333" stroke-width="4"/><text x="150" y="144" text-anchor="middle" font-size="22" font-weight="bold" pointer-events="none">3</text></svg>',
      },
    ],
  }));

  // 4. Vẽ hình bằng nét chấm
  R(E.connectDots({
    id: 'st-net-cham', island: 'sangtao', title: 'Vẽ hình bằng nét chấm', icon: '✨',
    shapes: [
      { name: 'ngôi nhà', fill: '#ffd6e0', pts: [[100, 290], [100, 150], [210, 60], [320, 150], [320, 290]] },
      { name: 'ngôi sao', fill: '#fff3a3', pts: [[210, 35], [248, 130], [350, 136], [270, 200], [300, 305], [210, 245], [120, 305], [150, 200], [70, 136], [172, 130]] },
      { name: 'con cá', fill: '#b3e5fc', pts: [[80, 180], [170, 95], [270, 140], [350, 95], [350, 265], [270, 220], [170, 265]] },
    ],
  }));

  // 5. Ghép hình trang trí
  R(E.sceneBuilder({
    id: 'st-ghep-trang-tri', island: 'sangtao', title: 'Ghép hình trang trí', icon: '🎀',
    bg: 'radial-gradient(circle,#fff5f7,#ffe4ec)', goal: 5,
    intro: 'Bé chọn nơ, bóng bay, hoa và ngôi sao để trang trí tấm thiệp thật xinh nha!',
    parts: [{ e: '🎂', n: 'Bánh' }, { e: '🎈', n: 'Bóng bay' }, { e: '🎀', n: 'Nơ hồng' }, { e: '🌸', n: 'Hoa' }, { e: '⭐', n: 'Sao' }, { e: '🎁', n: 'Quà' }, { e: '🌈', n: 'Cầu vồng' }, { e: '💖', n: 'Trái tim' }],
  }));

  // 6. Thiết kế ngôi nhà
  R(E.sceneBuilder({
    id: 'st-thiet-ke-nha', island: 'sangtao', title: 'Thiết kế ngôi nhà', icon: '🏡',
    bg: 'linear-gradient(#bae6fd 0 65%,#bbf7d0 65% 100%)', goal: 5,
    intro: 'Bé tự tay thiết kế ngôi nhà mơ ước thật ấm cúng nha!',
    parts: [{ e: '🏠', n: 'Nhà' }, { e: '🪟', n: 'Cửa sổ' }, { e: '🚪', n: 'Cửa gỗ' }, { e: '☀️', n: 'Mặt trời' }, { e: '🌳', n: 'Cây xanh' }, { e: '🌻', n: 'Hoa' }, { e: '🐶', n: 'Cún con' }, { e: '🚗', n: 'Xe hơi' }],
  }));

  // 7. Thiết kế khu vườn
  R(E.sceneBuilder({
    id: 'st-thiet-ke-vuon', island: 'sangtao', title: 'Thiết kế khu vườn', icon: '🌻',
    bg: 'linear-gradient(#9be2ff 0 42%,#86efac 42% 100%)', goal: 5,
    intro: 'Bé trồng hoa, cây ăn trái và thêm bươm bướm cho khu vườn thật tươi nha!',
    parts: [{ e: '🌻', n: 'Hướng dương' }, { e: '🌷', n: 'Hoa tulip' }, { e: '🌹', n: 'Hoa hồng' }, { e: '🌳', n: 'Cây to' }, { e: '🦋', n: 'Bướm' }, { e: '🐝', n: 'Ong' }, { e: '🍄', n: 'Nấm' }, { e: '⛲', n: 'Đài nước' }],
  }));

  // 8. Phối màu quần áo
  R(E.customizer({
    id: 'st-phoi-quan-ao', island: 'sangtao', title: 'Phối màu quần áo', icon: '👗',
    intro: 'Bé chọn màu áo, màu quần và mũ để phối bộ đồ thật xinh nha!',
    slots: [
      { name: 'Mũ:', options: [{ label: '👒', v: '👒' }, { label: '🧢', v: '🧢' }, { label: '👑', v: '👑' }, { label: '🎀', v: '🎀' }] },
      { name: 'Màu áo:', options: [{ color: '#ff595e', v: '#ff595e' }, { color: '#3b82f6', v: '#3b82f6' }, { color: '#facc15', v: '#facc15' }, { color: '#22c55e', v: '#22c55e' }, { color: '#ec4899', v: '#ec4899' }] },
      { name: 'Màu quần:', options: [{ color: '#1d4ed8', v: '#1d4ed8' }, { color: '#9333ea', v: '#9333ea' }, { color: '#f97316', v: '#f97316' }, { color: '#14b8a6', v: '#14b8a6' }] },
      { name: 'Giày:', options: [{ label: '👟', v: '👟' }, { label: '👢', v: '👢' }, { label: '🩰', v: '🩰' }] },
    ],
    render([hat, shirt, pants, shoes]) {
      return `<svg viewBox="0 0 200 250" class="avatar-svg">
        <text x="100" y="42" text-anchor="middle" font-size="40">${hat.v}</text>
        <circle cx="100" cy="78" r="28" fill="#ffe0bd" stroke="#5a4636" stroke-width="3"/>
        <circle cx="90" cy="74" r="3.5" fill="#333"/><circle cx="110" cy="74" r="3.5" fill="#333"/>
        <path d="M90 88 Q100 96 110 88" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
        <path d="M62 112 L138 112 L152 152 L134 158 L128 135 L128 178 L72 178 L72 135 L66 158 L48 152 Z" fill="${shirt.v}" stroke="#5a4636" stroke-width="3"/>
        <path d="M72 178 L128 178 L134 224 L106 224 L100 198 L94 224 L66 224 Z" fill="${pants.v}" stroke="#5a4636" stroke-width="3"/>
        <text x="78" y="246" text-anchor="middle" font-size="28">${shoes.v}</text>
        <text x="122" y="246" text-anchor="middle" font-size="28">${shoes.v}</text>
      </svg>`;
    },
  }));

  // 9. Tạo nhân vật hoạt hình
  R(E.customizer({
    id: 'st-nhan-vat', island: 'sangtao', title: 'Tạo nhân vật hoạt hình', icon: '👾',
    intro: 'Bé chọn màu da, đôi mắt, nụ cười và phụ kiện để tạo nhân vật hoạt hình thật ngộ nghĩnh nha!',
    slots: [
      { name: 'Thân:', options: [{ color: '#ff8fab', v: '#ff8fab' }, { color: '#6ec6ff', v: '#6ec6ff' }, { color: '#7bd389', v: '#7bd389' }, { color: '#ffc93c', v: '#ffc93c' }, { color: '#b79cff', v: '#b79cff' }] },
      { name: 'Tai:', options: [{ label: '🐰 Tai thỏ', v: 'bunny' }, { label: '🐻 Tai gấu', v: 'bear' }, { label: '🐱 Tai mèo', v: 'cat' }] },
      { name: 'Miệng:', options: [{ label: '😊 Cười', v: 'smile' }, { label: '😮 Ngạc nhiên', v: 'o' }, { label: '😁 Cười lớn', v: 'big' }] },
      { name: 'Phụ kiện:', options: [{ label: '👑', v: '👑' }, { label: '🕶️', v: '🕶️' }, { label: '🎀', v: '🎀' }, { label: '⭐', v: '⭐' }] },
    ],
    render([body, ears, mouth, acc]) {
      const earSvg = ears.v === 'bunny'
        ? `<ellipse cx="75" cy="48" rx="14" ry="38" fill="${body.v}" stroke="#4a3b2f" stroke-width="4"/><ellipse cx="125" cy="48" rx="14" ry="38" fill="${body.v}" stroke="#4a3b2f" stroke-width="4"/>`
        : ears.v === 'cat'
        ? `<polygon points="52,102 68,52 96,86" fill="${body.v}" stroke="#4a3b2f" stroke-width="4"/><polygon points="148,102 132,52 104,86" fill="${body.v}" stroke="#4a3b2f" stroke-width="4"/>`
        : `<circle cx="62" cy="78" r="20" fill="${body.v}" stroke="#4a3b2f" stroke-width="4"/><circle cx="138" cy="78" r="20" fill="${body.v}" stroke="#4a3b2f" stroke-width="4"/>`;
      const mSvg = mouth.v === 'o'
        ? '<circle cx="100" cy="162" r="10" fill="#ff595e" stroke="#4a3b2f" stroke-width="3"/>'
        : mouth.v === 'big'
        ? '<path d="M78 152 Q100 185 122 152 Z" fill="#fff" stroke="#4a3b2f" stroke-width="3"/>'
        : '<path d="M82 156 Q100 174 118 156" fill="none" stroke="#4a3b2f" stroke-width="4" stroke-linecap="round"/>';
      return `<svg viewBox="0 0 200 220" class="avatar-svg">
        ${earSvg}
        <circle cx="100" cy="134" r="58" fill="${body.v}" stroke="#4a3b2f" stroke-width="4"/>
        <circle cx="78" cy="126" r="10" fill="#fff"/><circle cx="80" cy="126" r="5" fill="#222"/>
        <circle cx="122" cy="126" r="10" fill="#fff"/><circle cx="120" cy="126" r="5" fill="#222"/>
        <circle cx="64" cy="146" r="7" fill="rgba(255,100,120,0.45)"/><circle cx="136" cy="146" r="7" fill="rgba(255,100,120,0.45)"/>
        ${mSvg}
        <text x="100" y="76" text-anchor="middle" font-size="38">${acc.v}</text>
      </svg>`;
    },
  }));

  // 10. Xếp hình xây dựng thành phố
  R(E.sceneBuilder({
    id: 'st-xay-thanh-pho', island: 'sangtao', title: 'Xếp hình xây dựng thành phố', icon: '🏙️',
    bg: 'linear-gradient(#bae6fd 0 55%,#cbd5e1 55% 75%,#86efac 75% 100%)', goal: 6,
    intro: 'Bé xây dựng thành phố với nhà cửa, trường học, công viên và xe cộ nha!',
    parts: [{ e: '🏠', n: 'Nhà' }, { e: '🏫', n: 'Trường học' }, { e: '🏥', n: 'Bệnh viện' }, { e: '🏢', n: 'Tòa nhà' }, { e: '🌳', n: 'Công viên' }, { e: '🚗', n: 'Xe hơi' }, { e: '🚌', n: 'Xe buýt' }, { e: '🚦', n: 'Đèn xanh đỏ' }],
  }));
})();
