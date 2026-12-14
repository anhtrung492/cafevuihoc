/* Trò chơi: BONG BÓNG CHỮ CÁI – nghe tên chữ, chạm đúng bong bóng */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  // Các nhóm chữ dễ nhầm (dùng cho lớp Lá)
  const LOOKALIKE = [['b', 'd', 'p', 'q'], ['a', 'ă', 'â'], ['o', 'ô', 'ơ'], ['u', 'ư'], ['e', 'ê'], ['d', 'đ'], ['m', 'n'], ['i', 'l', 'k'], ['x', 's'], ['g', 'y']];

  BVH.registerGame({
    id: 'bong-bay-chu',
    island: 'chu',
    title: 'Bong bóng chữ cái',
    icon: '🎈',
    start(ctx) {
      const ROUNDS = 5;
      const pool = ctx.level === 'mam'
        ? ['a', 'o', 'e', 'i', 'u', 'b', 'c', 'm']
        : BVH.LETTERS.map((l) => l.ch);
      const count = { mam: 3, choi: 4, la: 5 }[ctx.level];
      let round = 0;
      let target = null;
      let locked = false;
      let last = null;

      const row = el('div', { class: 'balloon-row' });
      ctx.stage.append(row);

      function options(t) {
        let distract = [];
        if (ctx.level === 'la') {
          const group = LOOKALIKE.find((g) => g.includes(t));
          if (group) distract = BVH.shuffle(group.filter((c) => c !== t));
        }
        const rest = BVH.shuffle(pool.filter((c) => c !== t && !distract.includes(c)));
        return BVH.shuffle([t, ...distract.concat(rest).slice(0, count - 1)]);
      }

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        locked = false;
        do { target = BVH.pick(pool); } while (target === last && pool.length > 1);
        last = target;
        const upper = ctx.level === 'choi' && Math.random() < 0.5;
        row.innerHTML = '';
        options(target).forEach((ch, i) => {
          const b = el('button', {
            class: 'balloon',
            style: `--c:${BVH.COLORS[(i + round) % BVH.COLORS.length]}; animation-delay:${(Math.random() * 1.5).toFixed(2)}s`,
          }, [el('span', { text: upper ? ch.toUpperCase() : ch })]);
          b.addEventListener('click', () => choose(b, ch));
          row.append(b);
        });
        ask();
      }

      function ask() {
        const L = BVH.letter(target);
        return ctx.speak(['Chữ', L.say, 'đâu ta? Bé chạm vào chữ', L.say, 'nha!']);
      }

      async function choose(b, ch) {
        if (locked) return;
        if (ch === target) {
          locked = true;
          BVH.store.recordLetter(target, true);
          BVH.sfx.pop();
          b.classList.add('popped');
          round++;
          ctx.setProgress(round, ROUNDS);
          await ctx.correct();
          next();
        } else {
          BVH.store.recordLetter(target, false);
          b.classList.remove('shake');
          void b.offsetWidth;
          b.classList.add('shake');
          await ctx.wrong(['Đây là chữ', BVH.letter(ch).say + '.', 'Bé tìm chữ', BVH.letter(target).say, 'nha!']);
        }
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
