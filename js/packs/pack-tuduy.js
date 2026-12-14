/* =========================================================
   3. TRÒ CHƠI TƯ DUY & TRÍ TUỆ – 15 trò (island: 'tuduy')
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const E = BVH.E;
  const R = BVH.registerGame;

  // 1. Lật thẻ tìm cặp giống nhau
  R(E.memory({ id: 'td-lat-the', island: 'tuduy', title: 'Lật thẻ tìm cặp giống nhau', icon: '🃏', levelHint: 'mam' }));

  // 2. Tìm điểm khác biệt
  R(E.spotDiff({
    id: 'td-khac-biet', island: 'tuduy', title: 'Tìm điểm khác biệt', icon: '🔎', levelHint: 'choi',
    scenes: [
      {
        bg: 'linear-gradient(#bde7ff 0 60%,#a8e6a3 60% 100%)',
        items: [
          { e: '☀️', x: 18, y: 18, sz: 54 }, { e: '☁️', x: 55, y: 18, sz: 48, alt: '🌈' },
          { e: '🏠', x: 35, y: 54, sz: 64 }, { e: '🌳', x: 78, y: 50, sz: 60 },
          { e: '🐶', x: 20, y: 78, sz: 46, alt: '🐱' }, { e: '🌸', x: 64, y: 80, sz: 40, alt: '🌻' },
        ],
      },
      {
        bg: 'linear-gradient(#7dd3fc 0 25%,#38bdf8 25% 82%,#fde68a 82% 100%)',
        items: [
          { e: '🐳', x: 30, y: 38, sz: 62 }, { e: '🐠', x: 72, y: 34, sz: 46, alt: '🐙' },
          { e: '🐢', x: 52, y: 62, sz: 50 }, { e: '⭐', x: 22, y: 82, sz: 42, alt: '🐚' },
          { e: '🦀', x: 76, y: 80, sz: 44, alt: '🦞' },
        ],
      },
    ],
  }));

  // 3. Ghép tranh Puzzle
  R(E.puzzle({
    id: 'td-puzzle', island: 'tuduy', title: 'Ghép tranh Puzzle', icon: '🧩', levelHint: 'choi',
    scenes: [
      {
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="190" fill="#9be2ff"/><rect y="190" width="300" height="110" fill="#8ce08a"/><circle cx="55" cy="55" r="32" fill="#ffd43b"/><rect x="85" y="130" width="130" height="100" rx="8" fill="#ff8fab" stroke="#5a4636" stroke-width="5"/><polygon points="70,135 150,65 230,135" fill="#ff595e" stroke="#5a4636" stroke-width="5"/><rect x="132" y="175" width="36" height="55" rx="6" fill="#ffe8a3" stroke="#5a4636" stroke-width="4"/><circle cx="255" cy="175" r="30" fill="#40c057"/><rect x="247" y="198" width="16" height="45" fill="#8d5524"/></svg>',
      },
      {
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#1e1b4b"/><circle cx="60" cy="60" r="24" fill="#fef08a"/><circle cx="240" cy="70" r="10" fill="#fff"/><circle cx="40" cy="220" r="8" fill="#fff"/><ellipse cx="150" cy="155" rx="38" ry="75" fill="#f8fafc" stroke="#334155" stroke-width="5"/><polygon points="150,62 118,118 182,118" fill="#ef4444" stroke="#334155" stroke-width="5"/><circle cx="150" cy="148" r="18" fill="#38bdf8" stroke="#334155" stroke-width="4"/><polygon points="112,185 88,230 124,215" fill="#ef4444"/><polygon points="188,185 212,230 176,215" fill="#ef4444"/><polygon points="132,230 150,280 168,230" fill="#f97316"/></svg>',
      },
    ],
  }));

  // 4. Sudoku trẻ em
  R(E.sudoku({ id: 'td-sudoku', island: 'tuduy', title: 'Sudoku trẻ em', icon: '🔢', levelHint: 'la' }));

  // 5. Tìm đường trong mê cung
  R(E.maze({
    id: 'td-me-cung', island: 'tuduy', title: 'Tìm đường trong mê cung', icon: '🌀', levelHint: 'choi',
    hero: '🐰', goal: '🥕', wall: '🌳',
    intro: 'Bé dẫn bạn thỏ đi qua mê cung để lấy củ cà rốt nha!',
    maps: [
      [[9, 0, 1, 1, 1], [1, 0, 0, 2, 1], [1, 1, 1, 0, 1], [1, 3, 0, 0, 1]],
      [[9, 0, 2, 0, 1, 1], [1, 1, 1, 0, 1, 1], [1, 2, 0, 0, 0, 1], [1, 0, 1, 1, 0, 3]],
      [[1, 1, 2, 0, 0, 3], [9, 0, 0, 1, 1, 1], [1, 1, 0, 0, 2, 1], [1, 1, 1, 1, 0, 1]],
    ],
  }));

  // 6. Tìm vật thể ẩn
  R(E.hiddenObj({
    id: 'td-vat-the-an', island: 'tuduy', title: 'Tìm vật thể ẩn', icon: '🕵️', levelHint: 'mam',
    intro: 'Có nhiều đồ vật trốn trong khu rừng! Bé tìm đủ các món ở trên nha!',
    targets: [
      { e: '🔑', n: 'Chìa khóa' }, { e: '🍎', n: 'Trái táo' }, { e: '🦋', n: 'Con bướm' },
      { e: '👑', n: 'Vương miện' }, { e: '🐸', n: 'Con ếch' }, { e: '🎁', n: 'Hộp quà' },
      { e: '💎', n: 'Viên đá quý' },
    ],
  }));

  // 7. Xếp hình Tangram
  R(E.sceneBuilder({
    id: 'td-tangram', island: 'tuduy', title: 'Xếp hình Tangram', icon: '📐', levelHint: 'choi',
    bg: 'linear-gradient(#fff9db,#fef3c7)', rotatable: true, goal: 4,
    intro: 'Bé chạm hình bên dưới rồi kéo xếp vào khung hình mẫu, chạm vào hình để xoay nha!',
    guideSvg: '<svg viewBox="0 0 200 180" width="220" height="190"><polygon points="100,20 170,90 30,90" fill="rgba(0,0,0,0.08)" stroke="#999" stroke-dasharray="6 4" stroke-width="3"/><rect x="55" y="90" width="90" height="75" fill="rgba(0,0,0,0.08)" stroke="#999" stroke-dasharray="6 4" stroke-width="3"/></svg>',
    parts: [
      { n: 'Tam giác to', svg: '<svg viewBox="0 0 80 80"><polygon points="40,6 76,74 4,74" fill="#ff595e" stroke="#4a3b2f" stroke-width="3"/></svg>' },
      { n: 'Tam giác nhỏ', svg: '<svg viewBox="0 0 80 80"><polygon points="40,18 68,70 12,70" fill="#ffca3a" stroke="#4a3b2f" stroke-width="3"/></svg>' },
      { n: 'Hình vuông', svg: '<svg viewBox="0 0 80 80"><rect x="12" y="12" width="56" height="56" fill="#1982c4" stroke="#4a3b2f" stroke-width="3"/></svg>' },
      { n: 'Hình bình hành', svg: '<svg viewBox="0 0 80 80"><polygon points="22,18 74,18 58,64 6,64" fill="#8ac926" stroke="#4a3b2f" stroke-width="3"/></svg>' },
      { n: 'Hình thoi', svg: '<svg viewBox="0 0 80 80"><polygon points="40,8 70,40 40,72 10,40" fill="#b79cff" stroke="#4a3b2f" stroke-width="3"/></svg>' },
    ],
  }));

  // 8. Hoàn thành hình còn thiếu
  R(E.quiz({
    id: 'td-hoan-thanh-hinh', island: 'tuduy', title: 'Hoàn thành hình còn thiếu', icon: '🧩', levelHint: 'choi',
    questions: [
      { visual: '☀️ ☁️\n🌳 ❓', qText: 'Chọn mảnh hình phù hợp với khu vườn:', options: [{ emoji: '🌸', label: 'Bông hoa', correct: true }, { emoji: '🚀', label: 'Tên lửa' }, { emoji: '🐙', label: 'Bạch tuộc' }] },
      { visual: '🔴 🔵\n🔵 ❓', qText: 'Ô nào hoàn thành bảng đối xứng?', options: [{ emoji: '🔴', label: 'Đỏ', correct: true }, { emoji: '🟢', label: 'Xanh lá' }, { emoji: '🟡', label: 'Vàng' }] },
      { visual: '🐶 🦴\n🐱 ❓', qText: 'Chó thích xương, vậy mèo thích gì?', options: [{ emoji: '🐟', label: 'Con cá', correct: true }, { emoji: '🥕', label: 'Cà rốt' }, { emoji: '🍌', label: 'Chuối' }] },
      { visual: '🐰 🥕\n🐒 ❓', qText: 'Thỏ ăn cà rốt, vậy khỉ thích ăn gì?', options: [{ emoji: '🍌', label: 'Trái chuối', correct: true }, { emoji: '🦴', label: 'Xương' }, { emoji: '🐟', label: 'Cá' }] },
      { visual: '🌞 🌅\n🌙 ❓', qText: 'Ban ngày có mặt trời, ban đêm có trăng và gì?', options: [{ emoji: '⭐', label: 'Ngôi sao', correct: true }, { emoji: '🌈', label: 'Cầu vồng' }, { emoji: '🌻', label: 'Hoa' }] },
    ],
  }));

  // 9. Tìm quy luật hình ảnh
  R(E.quiz({
    id: 'td-quy-luat-hinh', island: 'tuduy', title: 'Tìm quy luật hình ảnh', icon: '🔄', levelHint: 'choi',
    questions: [
      { visual: '🐱 🐶 🐱 🐶 ❓', qText: 'Con vật tiếp theo là con nào?', options: [{ emoji: '🐱', correct: true, big: true }, { emoji: '🐶', big: true }, { emoji: '🐰', big: true }] },
      { visual: '⭐ ⭐ 🌙 ⭐ ⭐ ❓', qText: 'Hình tiếp theo là hình nào?', options: [{ emoji: '🌙', correct: true, big: true }, { emoji: '⭐', big: true }, { emoji: '☀️', big: true }] },
      { visual: '🍎 🍌 🍇 🍎 🍌 ❓', qText: 'Trái cây tiếp theo là trái nào?', options: [{ emoji: '🍇', correct: true, big: true }, { emoji: '🍎', big: true }, { emoji: '🍓', big: true }] },
      { visual: '🚗 🚌 🚗 🚌 ❓', qText: 'Xe tiếp theo là chiếc nào?', options: [{ emoji: '🚗', correct: true, big: true }, { emoji: '🚌', big: true }, { emoji: '🚂', big: true }] },
      { visual: '🌸 🍃 🍃 🌸 🍃 ❓', qText: 'Hình tiếp theo là gì?', options: [{ emoji: '🍃', correct: true, big: true }, { emoji: '🌸', big: true }, { emoji: '🌻', big: true }] },
    ],
  }));

  // 10. Sắp xếp thứ tự hình ảnh
  R(E.sortOrder({
    id: 'td-sap-xep-hinh', island: 'tuduy', title: 'Sắp xếp thứ tự hình ảnh', icon: '🎞️', levelHint: 'choi',
    intro: 'Bé xếp các hình theo đúng thứ tự xảy ra nha!',
    rounds: [
      { title: '🐣 Quả trứng nở thành gà:', items: [{ key: '1', emoji: '🥚', label: 'Quả trứng' }, { key: '2', emoji: '🐣', label: 'Gà mới nở' }, { key: '3', emoji: '🐥', label: 'Gà con' }, { key: '4', emoji: '🐔', label: 'Gà lớn' }] },
      { title: '🦋 Chú sâu hóa bướm:', items: [{ key: '1', emoji: '🥚', label: 'Trứng nhỏ' }, { key: '2', emoji: '🐛', label: 'Sâu béo' }, { key: '3', emoji: '🧶', label: 'Kén tằm' }, { key: '4', emoji: '🦋', label: 'Bươm bướm' }] },
      { title: '🍎 Ăn hết trái táo:', items: [{ key: '1', emoji: '🌳', label: 'Táo trên cây' }, { key: '2', emoji: '🍎', label: 'Táo nguyên' }, { key: '3', emoji: '😋', label: 'Bé ăn ngon' }] },
    ],
  }));

  // 11. Tìm bóng tương ứng
  R(E.match({
    id: 'td-tim-bong', island: 'tuduy', title: 'Tìm bóng tương ứng', icon: '👤', levelHint: 'mam',
    intro: 'Bé nối từng hình với chiếc bóng màu đen giống nó nha!',
    pairs: [
      { id: 'cat', left: '🐱', right: '🐱', rightShadow: true },
      { id: 'ele', left: '🐘', right: '🐘', rightShadow: true },
      { id: 'car', left: '🚗', right: '🚗', rightShadow: true },
      { id: 'tree', left: '🌳', right: '🌳', rightShadow: true },
      { id: 'star', left: '⭐', right: '⭐', rightShadow: true },
      { id: 'fish', left: '🐟', right: '🐟', rightShadow: true },
      { id: 'duck', left: '🦆', right: '🦆', rightShadow: true },
    ],
  }));

  // 12. Đoán hình qua bóng đen
  const SHAD = [
    { e: '🐘', n: 'Con voi' }, { e: '🦋', n: 'Con bướm' }, { e: '🚗', n: 'Xe hơi' },
    { e: '🐢', n: 'Con rùa' }, { e: '🚀', n: 'Tên lửa' }, { e: '🍎', n: 'Trái táo' }, { e: '🐰', n: 'Con thỏ' },
  ];
  R(E.quiz({
    id: 'td-doan-bong-den', island: 'tuduy', title: 'Đoán hình qua bóng đen', icon: '🌑', levelHint: 'mam',
    makeQuestions() {
      return BVH.sample(SHAD, 5).map((t) => ({
        visual: t.e, shadow: true, qText: 'Bóng đen này là hình gì ta?',
        say: 'Bóng đen này là hình gì ta? Bé đoán thử nha!',
        options: [t, ...BVH.sample(SHAD.filter((x) => x !== t), 2)].map((o) => ({ emoji: o.e, label: o.n, correct: o === t })),
      }));
    },
  }));

  // 13. Xếp khối hình học
  R(E.sceneBuilder({
    id: 'td-xep-khoi', island: 'tuduy', title: 'Xếp khối hình học', icon: '🧱', levelHint: 'mam',
    bg: 'linear-gradient(#e0f2fe 0 75%,#d9f99d 75% 100%)', rotatable: true, goal: 5,
    intro: 'Bé chọn các khối hình học bên dưới và kéo xếp thành tòa tháp thật đẹp nha!',
    parts: [
      { n: 'Khối vuông', svg: '<svg viewBox="0 0 80 80"><rect x="8" y="8" width="64" height="64" rx="8" fill="#ef4444" stroke="#4a3b2f" stroke-width="4"/></svg>' },
      { n: 'Chữ nhật', svg: '<svg viewBox="0 0 110 60"><rect x="6" y="8" width="98" height="44" rx="8" fill="#3b82f6" stroke="#4a3b2f" stroke-width="4"/></svg>' },
      { n: 'Mái tam giác', svg: '<svg viewBox="0 0 90 70"><polygon points="45,6 84,64 6,64" fill="#facc15" stroke="#4a3b2f" stroke-width="4"/></svg>' },
      { n: 'Hình tròn', svg: '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" fill="#22c55e" stroke="#4a3b2f" stroke-width="4"/></svg>' },
      { n: 'Cửa vòm', svg: '<svg viewBox="0 0 80 80"><path d="M12 72 V38 A28 28 0 0 1 68 38 V72 Z" fill="#a855f7" stroke="#4a3b2f" stroke-width="4"/></svg>' },
    ],
  }));

  // 14. Tìm vật thể không cùng nhóm
  R(E.quiz({
    id: 'td-khac-nhom', island: 'tuduy', title: 'Tìm vật thể không cùng nhóm', icon: '🤔', levelHint: 'choi',
    questions: [
      { qText: 'Hình nào KHÔNG phải trái cây?', options: [{ emoji: '🍎', big: true }, { emoji: '🍌', big: true }, { emoji: '🍇', big: true }, { emoji: '🚗', big: true, correct: true, explain: 'Xe hơi không phải trái cây!' }] },
      { qText: 'Hình nào KHÔNG phải con vật?', options: [{ emoji: '🐶', big: true }, { emoji: '🐱', big: true }, { emoji: '🐰', big: true }, { emoji: '⚽', big: true, correct: true, explain: 'Trái banh không phải con vật!' }] },
      { qText: 'Hình nào KHÔNG phải phương tiện giao thông?', options: [{ emoji: '🚗', big: true }, { emoji: '🚌', big: true }, { emoji: '✈️', big: true }, { emoji: '🍦', big: true, correct: true, explain: 'Cây kem để ăn, không phải xe cộ!' }] },
      { qText: 'Hình nào KHÔNG phải đồ dùng học tập?', options: [{ emoji: '✏️', big: true }, { emoji: '📖', big: true }, { emoji: '🎒', big: true }, { emoji: '🐟', big: true, correct: true, explain: 'Con cá sống dưới nước!' }] },
      { qText: 'Hình nào KHÔNG biết bay?', options: [{ emoji: '🐦', big: true }, { emoji: '🦋', big: true }, { emoji: '🐝', big: true }, { emoji: '🐢', big: true, correct: true, explain: 'Con rùa bò dưới đất và bơi dưới nước!' }] },
    ],
  }));

  // 15. Trò chơi ghi nhớ vị trí
  R(E.memory({ id: 'td-ghi-nho-vi-tri', island: 'tuduy', title: 'Trò chơi ghi nhớ vị trí', icon: '📍', levelHint: 'choi', mode: 'position' }));
})();
