/* =========================================================
   6. TRÒ CHƠI PHẢN XẠ & QUAN SÁT – 10 trò (island: 'phanxa')
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const E = BVH.E;
  const R = BVH.registerGame;

  // 1. Đập chuột nhanh
  R(E.whackMole({ id: 'px-dap-chuot', island: 'phanxa', title: 'Đập chuột nhanh', icon: '🐹' }));

  // 2. Bắt trái cây
  R(E.catchFruit({ id: 'px-bat-trai-cay', island: 'phanxa', title: 'Bắt trái cây', icon: '🧺' }));

  // 3. Nhấn đúng màu sắc
  const COLS = [
    { e: '🔴', n: 'màu đỏ', c: '#ef4444' }, { e: '🔵', n: 'màu xanh dương', c: '#3b82f6' },
    { e: '🟡', n: 'màu vàng', c: '#eab308' }, { e: '🟢', n: 'màu xanh lá', c: '#22c55e' },
    { e: '🟠', n: 'màu cam', c: '#f97316' }, { e: '🟣', n: 'màu tím', c: '#8b5cf6' },
  ];
  R(E.quiz({
    id: 'px-nhan-mau', island: 'phanxa', title: 'Nhấn đúng màu sắc', icon: '🎨', levelHint: 'mam',
    makeQuestions() {
      return BVH.sample(COLS, 6).map((t) => ({
        qText: 'Bấm thật nhanh vào ' + t.n + '!',
        say: 'Bé bấm thật nhanh vào ' + t.n + ' nha!',
        options: [t, ...BVH.sample(COLS.filter((x) => x !== t), 3)].map((o) => ({ emoji: o.e, label: o.n, color: o.c, correct: o === t })),
      }));
    },
  }));

  // 4. Tìm hình xuất hiện nhanh
  const FLASH_ITEMS = [
    { e: '🦋', n: 'Con bướm' }, { e: '🚀', n: 'Tên lửa' }, { e: '🍓', n: 'Trái dâu' },
    { e: '🐢', n: 'Con rùa' }, { e: '🎂', n: 'Bánh kem' }, { e: '🌈', n: 'Cầu vồng' }, { e: '🐙', n: 'Bạch tuộc' },
  ];
  R(E.quiz({
    id: 'px-hinh-nhanh', island: 'phanxa', title: 'Tìm hình xuất hiện nhanh', icon: '⚡', levelHint: 'choi',
    makeQuestions(ctx) {
      const ms = { mam: 2000, choi: 1400, la: 950 }[ctx.level];
      return BVH.sample(FLASH_ITEMS, 5).map((t) => ({
        visual: t.e, flash: true, flashMs: ms,
        qText: 'Hình vừa lóe lên là hình nào ta?',
        say: 'Nhìn thật kỹ nha! Hình vừa xuất hiện là hình nào?',
        options: [t, ...BVH.sample(FLASH_ITEMS.filter((x) => x !== t), 2)].map((o) => ({ emoji: o.e, label: o.n, correct: o === t })),
      }));
    },
  }));

  // 5. Ghi nhớ chuỗi màu
  R(E.simonSays({ id: 'px-chuoi-mau', island: 'phanxa', title: 'Ghi nhớ chuỗi màu', icon: '🌈' }));

  // 6. Phản xạ theo âm thanh
  R(E.simonSays({
    id: 'px-phan-xa-am-thanh', island: 'phanxa', title: 'Phản xạ theo âm thanh', icon: '🔔',
    audioCue: true,
    intro: 'Bé lắng nghe thật kỹ rồi bấm đúng nút theo thứ tự âm thanh nha!',
    pads: [
      { id: 0, color: '#ff8fab', emoji: '🐱', label: 'Mèo', note: 0 },
      { id: 1, color: '#6ec6ff', emoji: '🐶', label: 'Chó', note: 3 },
      { id: 2, color: '#ffc93c', emoji: '🦆', label: 'Vịt', note: 5 },
      { id: 3, color: '#7bd389', emoji: '🐸', label: 'Ếch', note: 7 },
    ],
  }));

  // 7. Tìm vật thể theo yêu cầu
  R(E.hiddenObj({
    id: 'px-tim-vat-yeu-cau', island: 'phanxa', title: 'Tìm vật thể theo yêu cầu', icon: '👀', levelHint: 'mam',
    bg: 'linear-gradient(#fef3c7,#fde68a)',
    intro: 'Bé tinh mắt tìm thật nhanh các đồ vật theo yêu cầu nha!',
    targets: [
      { e: '⚽', n: 'Trái banh' }, { e: '🍦', n: 'Cây kem' }, { e: '🚗', n: 'Xe hơi' },
      { e: '🎸', n: 'Đàn ghi-ta' }, { e: '⏰', n: 'Đồng hồ' }, { e: '🎈', n: 'Bóng bay' }, { e: '🧸', n: 'Gấu bông' },
    ],
  }));

  // 8. Nhấn số theo thứ tự
  R(E.schulte({ id: 'px-nhan-so-thu-tu', island: 'phanxa', title: 'Nhấn số theo thứ tự', icon: '🔢' }));

  // 9. Tránh chướng ngại vật
  R(E.runner({ id: 'px-tranh-chuong-ngai', island: 'phanxa', title: 'Tránh chướng ngại vật', icon: '🏃' }));

  // 10. Phân loại đồ vật thật nhanh
  R(E.classify({
    id: 'px-phan-loai-nhanh', island: 'phanxa', title: 'Phản xạ phân loại nhanh', icon: '⚡', levelHint: 'choi',
    fast: true, count: 10,
    intro: 'Bé phân loại thật nhanh xem hình nào là Đồ ăn, hình nào là Xe cộ nha!',
    bins: [
      { id: 'food', emoji: '🍽️', name: 'Đồ ăn', color: '#f97316' },
      { id: 'veh', emoji: '🚦', name: 'Xe cộ', color: '#3b82f6' },
    ],
    items: [
      { emoji: '🍎', name: 'Táo', bin: 'food' }, { emoji: '🍕', name: 'Bánh pizza', bin: 'food' },
      { emoji: '🍦', name: 'Kem', bin: 'food' }, { emoji: '🍌', name: 'Chuối', bin: 'food' },
      { emoji: '🍔', name: 'Bánh mì kẹp', bin: 'food' }, { emoji: '🚗', name: 'Xe hơi', bin: 'veh' },
      { emoji: '🚌', name: 'Xe buýt', bin: 'veh' }, { emoji: '🚂', name: 'Xe lửa', bin: 'veh' },
      { emoji: '✈️', name: 'Máy bay', bin: 'veh' }, { emoji: '🚲', name: 'Xe đạp', bin: 'veh' },
    ],
  }));
})();
