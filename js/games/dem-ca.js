/* Trò chơi: ĐẾM CÁ – chạm từng con vật để đếm, rồi chọn số đúng */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const CREATURES = [
    { e: '🐟', n: 'con cá' },
    { e: '🐠', n: 'con cá' },
    { e: '🦆', n: 'con vịt' },
    { e: '🐢', n: 'con rùa' },
    { e: '🐸', n: 'con ếch' },
  ];

  BVH.registerGame({
    id: 'dem-ca',
    island: 'dem',
    title: 'Đếm cá',
    icon: '🐟',
    start(ctx) {
      const ROUNDS = 4;
      const range = { mam: [1, 5], choi: [3, 8], la: [5, 10] }[ctx.level];
      let round = 0, n = 0, counted = 0, item = null, lastN = 0;
      let phase = 'count';

      const pond = el('div', { class: 'pond' });
      const answers = el('div', { class: 'answer-row' });
      ctx.stage.append(pond, answers);

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        do { n = BVH.rand(range[0], range[1]); } while (n === lastN);
        lastN = n;
        counted = 0;
        phase = 'count';
        item = BVH.pick(CREATURES);
        pond.innerHTML = '';
        answers.innerHTML = '';
        // Đặt con vật vào các ô lưới 5x3 (không chồng lên nhau)
        const cells = BVH.sample([...Array(15).keys()], n);
        cells.forEach((c, i) => {
          const col = c % 5, rowI = Math.floor(c / 5);
          const f = el('button', {
            class: 'critter',
            style: `left:${4 + col * 19 + Math.random() * 6}%; top:${6 + rowI * 31 + Math.random() * 8}%; animation-delay:${(Math.random() * 2).toFixed(2)}s`,
          }, [el('span', { class: 'critter-emoji', text: item.e })]);
          f.addEventListener('click', () => tapCritter(f));
          pond.append(f);
        });
        instruct();
      }

      function instruct() {
        if (phase === 'count') return ctx.speak(['Bé chạm vào từng', item.n, 'để đếm nha!']);
        return ctx.speak(['Vậy có tất cả mấy', item.n + '?']);
      }

      function tapCritter(f) {
        if (phase !== 'count' || f.classList.contains('counted')) return;
        counted++;
        f.classList.add('counted');
        f.append(el('span', { class: 'count-badge', text: String(counted) }));
        BVH.sfx.note(counted - 1);
        if (counted < n) {
          BVH.speak(BVH.num(counted));
        } else {
          phase = 'answer';
          BVH.speak(BVH.num(counted)).then(() => ctx.alive && showAnswers());
        }
      }

      function showAnswers() {
        const opts = new Set([n]);
        while (opts.size < 3) {
          const d = BVH.rand(Math.max(1, n - 3), n + 3);
          opts.add(d);
        }
        BVH.shuffle([...opts]).forEach((v, i) => {
          const b = el('button', { class: 'number-btn', style: `--c:${BVH.COLORS[i * 2]}`, text: String(v) });
          b.addEventListener('click', () => answer(b, v));
          answers.append(b);
        });
        instruct();
      }

      async function answer(b, v) {
        if (phase !== 'answer') return;
        if (v === n) {
          phase = 'done';
          BVH.store.recordNumber(n, true);
          b.classList.add('right');
          round++;
          ctx.setProgress(round, ROUNDS);
          await ctx.correct(['Có', BVH.num(n), item.n + '.']);
          next();
        } else {
          BVH.store.recordNumber(n, false);
          b.classList.add('shake');
          setTimeout(() => b.classList.remove('shake'), 500);
          await ctx.wrong(['Chưa đúng rồi. Bé đếm lại thử nha!']);
        }
      }

      ctx.onRepeat = instruct;
      next();
    },
  });
})();
