/* Trò chơi: TÌM QUY LUẬT – 🔴 🔵 🔴 🔵 ❓ → chọn hình tiếp theo */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const THEMES = [
    ['🔴', '🔵', '🟡', '🟢'],
    ['🍎', '🍌', '🍇', '🍓'],
    ['🐶', '🐱', '🐰', '🐻'],
    ['⭐', '🌙', '☀️', '🌈'],
    ['🚗', '🚂', '✈️', '🚢'],
  ];

  BVH.registerGame({
    id: 'quy-luat',
    island: 'toan',
    title: 'Tìm quy luật',
    icon: '🔴',
    start(ctx) {
      const ROUNDS = 5;
      let round = 0, answer = '', locked = false;

      const seqRow = el('div', { class: 'pattern-row' });
      const optRow = el('div', { class: 'pattern-opts' });
      ctx.stage.append(seqRow, optRow);

      let qNode = null;

      function buildPattern() {
        const set = BVH.shuffle(BVH.pick(THEMES));
        const [A, B, C] = set;
        let full;
        if (ctx.level === 'mam') {
          full = [A, B, A, B, A];
        } else if (ctx.level === 'choi') {
          full = BVH.pick([
            [A, B, A, B, A, B],
            [A, A, B, A, A, B],
            [A, B, C, A, B, C],
          ]);
        } else {
          full = BVH.pick([
            [A, B, C, A, B, C],
            [A, A, B, B, A, A],
            [A, B, B, A, B, B],
          ]);
        }
        const ans = full[full.length - 1];
        const shown = full.slice(0, -1);
        const optCount = ctx.level === 'mam' ? 2 : 3;
        const used = [...new Set(full)];
        const pool = [...new Set([...used, ...set])];
        const opts = BVH.shuffle([ans, ...pool.filter((x) => x !== ans).slice(0, optCount - 1)]);
        return { shown, ans, opts };
      }

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        locked = false;

        const { shown, ans, opts } = buildPattern();
        answer = ans;
        seqRow.innerHTML = '';
        shown.forEach((sym, i) => {
          seqRow.append(el('div', { class: 'pattern-cell', style: `animation-delay:${i * 0.08}s`, text: sym }));
        });
        qNode = el('div', { class: 'pattern-cell missing', text: '?' });
        seqRow.append(qNode);

        optRow.innerHTML = '';
        opts.forEach((sym, i) => {
          const b = el('button', {
            class: 'pattern-btn',
            style: `--c:${BVH.COLORS[(i + round) % BVH.COLORS.length]}`,
            text: sym,
          });
          b.addEventListener('click', () => choose(b, sym));
          optRow.append(b);
        });
        ask();
      }

      function ask() {
        return ctx.speak('Hình tiếp theo là hình nào ta? Bé chọn hình đúng nha!');
      }

      async function choose(b, sym) {
        if (locked) return;
        if (sym === answer) {
          locked = true;
          b.classList.add('right');
          qNode.textContent = answer;
          qNode.classList.remove('missing');
          qNode.classList.add('solved');
          round++;
          ctx.setProgress(round, ROUNDS);
          await ctx.correct();
          next();
        } else {
          b.classList.remove('shake');
          void b.offsetWidth;
          b.classList.add('shake');
          await ctx.wrong(['Chưa đúng rồi. Bé nhìn kỹ thứ tự các hình nha!']);
        }
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
