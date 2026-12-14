/* =========================================================
   1. TRÒ CHƠI TOÁN HỌC – 15 trò (island: 'toanhoc')
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const E = BVH.E;
  const R = BVH.registerGame;

  function numOpts(ans, min, max, count) {
    const s = new Set([ans]);
    while (s.size < (count || 3)) s.add(BVH.rand(Math.max(min, ans - 4), Math.min(max, ans + 4)));
    return [...s].map((v) => ({ label: String(v), value: v, correct: v === ans }));
  }

  // 1. Bé tập đếm số
  R(E.flashcard({
    id: 'toan-tap-dem', island: 'toanhoc', title: 'Bé tập đếm số', icon: '1️⃣', levelHint: 'mam',
    goal: 6, intro: 'Bé chạm vào từng con số để tập đếm từ một đến mười nha!',
    items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
      emoji: '⭐'.repeat(n), title: String(n), sub: BVH.num(n),
      say: 'Số ' + BVH.num(n),
    })),
  }));

  // 2. Đếm số lượng đồ vật
  R(E.quiz({
    id: 'toan-dem-do-vat', island: 'toanhoc', title: 'Đếm số lượng đồ vật', icon: '🍎', levelHint: 'mam',
    makeQuestions(ctx) {
      const items = ['🍎', '🚗', '🎈', '⭐', '🐥', '🧁'];
      const max = { mam: 5, choi: 8, la: 12 }[ctx.level];
      return Array.from({ length: 5 }, () => {
        const n = BVH.rand(2, max), em = BVH.pick(items);
        return {
          visual: em.repeat(n), qText: 'Có bao nhiêu hình ở trên?',
          say: 'Bé đếm xem có bao nhiêu hình rồi chọn số đúng nha!',
          options: numOpts(n, 1, max + 2, 3), recordNum: n,
        };
      });
    },
  }));

  // 3. Tìm số còn thiếu
  R(E.quiz({
    id: 'toan-so-con-thieu', island: 'toanhoc', title: 'Tìm số còn thiếu', icon: '❓', levelHint: 'choi',
    makeQuestions(ctx) {
      const max = { mam: 6, choi: 12, la: 20 }[ctx.level];
      return Array.from({ length: 5 }, () => {
        const st = BVH.rand(1, max - 4), hi = BVH.rand(1, 3), ans = st + hi;
        const seq = [0, 1, 2, 3, 4].map((i) => (i === hi ? '❓' : st + i)).join('  •  ');
        return {
          qText: seq, say: 'Số nào còn thiếu ở chỗ dấu chấm hỏi ta?',
          options: numOpts(ans, 1, max, 3), recordNum: ans,
        };
      });
    },
  }));

  // 4. Nối số với hình
  R(E.match({
    id: 'toan-noi-so-hinh', island: 'toanhoc', title: 'Nối số với hình', icon: '🔗', levelHint: 'mam',
    intro: 'Bé nối con số bên trái với nhóm hình đúng số lượng nha!',
    makePairs(count, ctx) {
      const ems = ['🍓', '🌟', '🎈', '🐥', '🌸', '🍪'];
      const max = ctx.level === 'mam' ? 5 : 9;
      return BVH.sample(Array.from({ length: max }, (_, i) => i + 1), count).map((n, i) => ({
        id: String(n), left: String(n), right: ems[i % ems.length].repeat(n),
        rightClass: 'group-card', sayLeft: 'Số ' + BVH.num(n),
      }));
    },
  }));

  // 5. So sánh lớn hơn – nhỏ hơn
  R(E.quiz({
    id: 'toan-lon-nho', island: 'toanhoc', title: 'So sánh lớn hơn – nhỏ hơn', icon: '⚖️', levelHint: 'choi',
    makeQuestions(ctx) {
      const max = { mam: 5, choi: 10, la: 20 }[ctx.level];
      return Array.from({ length: 5 }, () => {
        const a = BVH.rand(1, max), b = BVH.rand(1, max);
        const ans = a > b ? '>' : (a < b ? '<' : '=');
        return {
          qText: `${a}   ⬜   ${b}`,
          say: `So sánh số ${BVH.num(a)} và số ${BVH.num(b)}. Bé chọn dấu lớn hơn, nhỏ hơn hay bằng nhau nha!`,
          keepOrder: true,
          options: [
            { label: '> Lớn hơn', value: '>', correct: ans === '>' },
            { label: '= Bằng nhau', value: '=', correct: ans === '=' },
            { label: '< Nhỏ hơn', value: '<', correct: ans === '<' },
          ],
        };
      });
    },
  }));

  // 6. Cộng trong phạm vi 10
  R(E.quiz({
    id: 'toan-cong-10', island: 'toanhoc', title: 'Cộng trong phạm vi 10', icon: '➕', levelHint: 'choi',
    makeQuestions(ctx) {
      const cap = ctx.level === 'mam' ? 6 : 10;
      return Array.from({ length: 5 }, () => {
        const a = BVH.rand(1, cap - 1), b = BVH.rand(1, cap - a), ans = a + b;
        return {
          visual: '🍎'.repeat(a) + ' + ' + '🍎'.repeat(b),
          qText: `${a} + ${b} = ?`,
          say: `${BVH.num(a)} cộng ${BVH.num(b)} bằng mấy?`,
          options: numOpts(ans, 1, 10, 3), recordNum: ans,
        };
      });
    },
  }));

  // 7. Trừ trong phạm vi 10
  R(E.quiz({
    id: 'toan-tru-10', island: 'toanhoc', title: 'Trừ trong phạm vi 10', icon: '➖', levelHint: 'choi',
    makeQuestions(ctx) {
      const cap = ctx.level === 'mam' ? 6 : 10;
      return Array.from({ length: 5 }, () => {
        const a = BVH.rand(2, cap), b = BVH.rand(1, a - 1), ans = a - b;
        return {
          visual: '⭐'.repeat(ans) + '✖️'.repeat(b),
          qText: `${a} − ${b} = ?`,
          say: `${BVH.num(a)} trừ ${BVH.num(b)} còn mấy?`,
          options: numOpts(ans, 0, 10, 3), recordNum: ans,
        };
      });
    },
  }));

  // 8. Phép tính cộng trừ tổng hợp
  R(E.quiz({
    id: 'toan-cong-tru-tong-hop', island: 'toanhoc', title: 'Phép tính cộng trừ tổng hợp', icon: '🧮', levelHint: 'la',
    makeQuestions() {
      return Array.from({ length: 6 }, (_, i) => {
        if (i % 2 === 0) {
          const a = BVH.rand(2, 6), b = BVH.rand(1, 10 - a), ans = a + b;
          return { qText: `${a} + ${b} = ?`, say: `${BVH.num(a)} cộng ${BVH.num(b)} bằng mấy?`, options: numOpts(ans, 1, 10, 4), recordNum: ans };
        }
        const a = BVH.rand(4, 10), b = BVH.rand(1, a - 1), ans = a - b;
        return { qText: `${a} − ${b} = ?`, say: `${BVH.num(a)} trừ ${BVH.num(b)} còn mấy?`, options: numOpts(ans, 0, 10, 4), recordNum: ans };
      });
    },
  }));

  // 9. Bảng cửu chương (có lưới nhóm chấm trực quan)
  R(E.quiz({
    id: 'toan-bang-cuu-chuong', island: 'toanhoc', title: 'Bảng cửu chương', icon: '✖️', levelHint: 'la',
    makeQuestions(ctx) {
      const maxA = { mam: 2, choi: 3, la: 5 }[ctx.level];
      const maxB = { mam: 3, choi: 4, la: 5 }[ctx.level];
      return Array.from({ length: 5 }, () => {
        const a = BVH.rand(2, maxA), b = BVH.rand(1, maxB), ans = a * b;
        const groups = Array.from({ length: a }, () => '<span class="mul-grp">' + '🟡'.repeat(b) + '</span>').join(' ');
        return {
          visualHtml: `<div class="mul-grid">${groups}</div>`,
          qText: `${a} × ${b} = ?`,
          say: `${BVH.num(a)} nhân ${BVH.num(b)} bằng mấy?`,
          options: numOpts(ans, 2, 25, 3),
        };
      });
    },
  }));

  // 10. Tìm kết quả đúng (chọn phép tính cho ra số mục tiêu)
  R(E.quiz({
    id: 'toan-ket-qua-dung', island: 'toanhoc', title: 'Tìm kết quả đúng', icon: '🎯', levelHint: 'la',
    makeQuestions() {
      return Array.from({ length: 5 }, () => {
        const target = BVH.rand(4, 9);
        const a = BVH.rand(1, target - 1), b = target - a;
        const w1a = BVH.rand(1, 5), w1b = Math.max(1, target - w1a + 2);
        const w2a = BVH.rand(1, 4), w2b = Math.max(1, target - w2a - 1);
        return {
          qText: `Phép tính nào bằng ${target}?`,
          say: `Phép tính nào có kết quả bằng ${BVH.num(target)}?`,
          options: [
            { label: `${a} + ${b}`, correct: true },
            { label: `${w1a} + ${w1b}`, correct: w1a + w1b === target },
            { label: `${w2a} + ${w2b}`, correct: w2a + w2b === target },
          ],
        };
      });
    },
  }));

  // 11. Điền số vào ô trống
  R(E.quiz({
    id: 'toan-dien-o-trong', island: 'toanhoc', title: 'Điền số vào ô trống', icon: '🔲', levelHint: 'la',
    makeQuestions() {
      return Array.from({ length: 5 }, () => {
        const a = BVH.rand(1, 5), ans = BVH.rand(1, 5), sum = a + ans;
        return {
          qText: `${a} + ⬜ = ${sum}`,
          say: `${BVH.num(a)} cộng mấy để bằng ${BVH.num(sum)}?`,
          options: numOpts(ans, 1, 9, 3), recordNum: ans,
        };
      });
    },
  }));

  // 12. Sắp xếp số từ bé đến lớn
  R(E.sortOrder({
    id: 'toan-sap-xep', island: 'toanhoc', title: 'Sắp xếp số từ bé đến lớn', icon: '📶', levelHint: 'choi',
    intro: 'Bé xếp các con số từ bé đến lớn nha!',
    makeRounds(ctx) {
      const max = { mam: 6, choi: 10, la: 20 }[ctx.level];
      const len = ctx.level === 'mam' ? 4 : 5;
      return Array.from({ length: 3 }, () => {
        const nums = BVH.sample(Array.from({ length: max }, (_, i) => i + 1), len).sort((a, b) => a - b);
        return {
          title: 'Xếp từ số bé nhất đến số lớn nhất:',
          items: nums.map((n) => ({ key: String(n), label: String(n) })),
        };
      });
    },
  }));

  // 13. Tìm quy luật dãy số
  R(E.quiz({
    id: 'toan-quy-luat-so', island: 'toanhoc', title: 'Tìm quy luật dãy số', icon: '🔢', levelHint: 'la',
    questions: [
      { qText: '2 • 4 • 6 • ❓', say: 'Hai, bốn, sáu, tiếp theo là số mấy?', options: numOpts(8, 2, 12, 3) },
      { qText: '1 • 3 • 5 • ❓', say: 'Một, ba, năm, tiếp theo là số mấy?', options: numOpts(7, 1, 10, 3) },
      { qText: '5 • 4 • 3 • ❓', say: 'Năm, bốn, ba, tiếp theo là số mấy?', options: numOpts(2, 1, 6, 3) },
      { qText: '1 • 2 • 1 • 2 • ❓', say: 'Một, hai, một, hai, tiếp theo là số mấy?', options: numOpts(1, 1, 4, 3) },
      { qText: '10 • 8 • 6 • ❓', say: 'Mười, tám, sáu, tiếp theo là số mấy?', options: numOpts(4, 2, 10, 3) },
    ],
  }));

  // 14. Nhận biết hình học
  const GEOM = [
    { n: 'hình tròn', svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#ff8fab" stroke="#4a3b2f" stroke-width="4"/></svg>' },
    { n: 'hình vuông', svg: '<svg viewBox="0 0 100 100"><rect x="12" y="12" width="76" height="76" rx="6" fill="#6ec6ff" stroke="#4a3b2f" stroke-width="4"/></svg>' },
    { n: 'hình tam giác', svg: '<svg viewBox="0 0 100 100"><polygon points="50,10 92,88 8,88" fill="#ffc93c" stroke="#4a3b2f" stroke-width="4"/></svg>' },
    { n: 'hình chữ nhật', svg: '<svg viewBox="0 0 100 100"><rect x="6" y="25" width="88" height="50" rx="6" fill="#7bd389" stroke="#4a3b2f" stroke-width="4"/></svg>' },
    { n: 'hình thoi', svg: '<svg viewBox="0 0 100 100"><polygon points="50,8 90,50 50,92 10,50" fill="#b79cff" stroke="#4a3b2f" stroke-width="4"/></svg>' },
    { n: 'ngôi sao', svg: '<svg viewBox="0 0 100 100"><polygon points="50,6 61,38 95,38 68,58 78,92 50,72 22,92 32,58 5,38 39,38" fill="#ffa45b" stroke="#4a3b2f" stroke-width="4"/></svg>' },
  ];
  R(E.quiz({
    id: 'toan-hinh-hoc', island: 'toanhoc', title: 'Nhận biết hình học', icon: '🔷', levelHint: 'mam',
    makeQuestions() {
      return BVH.sample(GEOM, 5).map((t) => ({
        qText: 'Bé chạm vào ' + t.n + ' nha!',
        say: 'Bé chạm vào ' + t.n + ' nha!',
        options: [t, ...BVH.sample(GEOM.filter((x) => x !== t), 2)].map((g) => ({ svg: g.svg, correct: g === t })),
      }));
    },
  }));

  // 15. Toán đố vui
  R(E.quiz({
    id: 'toan-do-vui', island: 'toanhoc', title: 'Toán đố vui', icon: '💡', levelHint: 'choi',
    questions: [
      { visual: '🐦🐦 + 🐦', qText: 'Trên cành có 2 con chim, bay tới thêm 1 con. Có tất cả mấy con chim?', options: numOpts(3, 1, 6, 3) },
      { visual: '🍎🍎🍎🍎 ➖ 🍎', qText: 'Bé có 4 trái táo, ăn hết 1 trái. Còn lại mấy trái táo?', options: numOpts(3, 1, 6, 3) },
      { visual: '🚗', qText: 'Một chiếc xe hơi có mấy bánh xe?', options: numOpts(4, 2, 6, 3) },
      { visual: '🐰🐰', qText: 'Hai chú thỏ có tất cả mấy cái tai dài?', options: numOpts(4, 2, 6, 3) },
      { visual: '🎈🎈🎈 + 🎈🎈', qText: 'Lan có 3 bong bóng, mua thêm 2 bong bóng. Lan có mấy bong bóng?', options: numOpts(5, 2, 8, 3) },
    ],
  }));
})();
