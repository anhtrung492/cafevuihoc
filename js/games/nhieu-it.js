/* Trò chơi: NHIỀU HƠN – ÍT HƠN – so sánh hai giỏ trái cây */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const FRUITS = [
    { e: '🍎', n: 'trái táo' },
    { e: '🍊', n: 'trái cam' },
    { e: '🍌', n: 'trái chuối' },
    { e: '🍓', n: 'trái dâu' },
    { e: '🥭', n: 'trái xoài' },
    { e: '🍐', n: 'trái lê' },
  ];

  BVH.registerGame({
    id: 'nhieu-it',
    island: 'toan',
    title: 'Nhiều hơn – ít hơn',
    icon: '⚖️',
    start(ctx) {
      const ROUNDS = 5;
      let round = 0, a = 0, b = 0, ask = 'nhieu', locked = false;
      const lv = ctx.level;

      const boxA = el('button', { class: 'fruit-box', style: '--c:#ff8fab' });
      const boxB = el('button', { class: 'fruit-box', style: '--c:#6ec6ff' });
      const equalBtn = el('button', { class: 'big-btn yellow equal-btn', text: '🟰 Bằng nhau' });
      ctx.stage.append(
        el('div', { class: 'compare-layout' }, [boxA, lv === 'la' ? equalBtn : null, boxB])
      );

      function makeNumbers() {
        if (lv === 'mam') {
          const small = BVH.rand(1, 3), big = small + BVH.rand(3, 5);
          return Math.random() < 0.5 ? [small, big] : [big, small];
        }
        const max = lv === 'choi' ? 8 : 10;
        if (lv === 'la' && Math.random() < 0.25) { const x = BVH.rand(2, max); return [x, x]; }
        let x, y;
        do { x = BVH.rand(1, max); y = BVH.rand(1, max); } while (x === y);
        return [x, y];
      }

      function fill(box, n, fruit) {
        box.innerHTML = '';
        const inner = el('div', { class: 'fruit-grid' });
        for (let i = 0; i < n; i++) inner.append(el('span', { class: 'fruit', text: fruit.e, style: `animation-delay:${i * 0.05}s` }));
        box.append(inner);
        box.classList.remove('right', 'shake');
      }

      let fruit = null;
      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        locked = false;
        [a, b] = makeNumbers();
        fruit = BVH.pick(FRUITS);
        ask = lv === 'mam' ? 'nhieu' : BVH.pick(['nhieu', 'it']);
        fill(boxA, a, fruit);
        fill(boxB, b, fruit);
        question();
      }

      function question() {
        const word = ask === 'nhieu' ? 'nhiều hơn' : 'ít hơn';
        if (lv === 'la') return ctx.speak(['Bên nào có', word + ',', 'hay hai bên bằng nhau?']);
        return ctx.speak(['Bên nào có', fruit.n, word + '?', 'Bé chạm vào giỏ đó nha!']);
      }

      function correctSide() {
        if (a === b) return 'equal';
        if (ask === 'nhieu') return a > b ? 'A' : 'B';
        return a < b ? 'A' : 'B';
      }

      async function choose(side, btn) {
        if (locked) return;
        if (side === correctSide()) {
          locked = true;
          btn.classList.add('right');
          round++;
          ctx.setProgress(round, ROUNDS);
          const msg = side === 'equal'
            ? ['Hai bên đều có', BVH.num(a), fruit.n + '.']
            : ['Bên này có', BVH.num(side === 'A' ? a : b), fruit.n + ',', ask === 'nhieu' ? 'nhiều hơn.' : 'ít hơn.'];
          await ctx.correct(msg);
          next();
        } else {
          btn.classList.remove('shake');
          void btn.offsetWidth;
          btn.classList.add('shake');
          await ctx.wrong(['Chưa đúng rồi. Bé đếm thử từng bên nha!']);
        }
      }

      boxA.addEventListener('click', () => choose('A', boxA));
      boxB.addEventListener('click', () => choose('B', boxB));
      equalBtn.addEventListener('click', () => choose('equal', equalBtn));

      ctx.onRepeat = question;
      next();
    },
  });
})();
