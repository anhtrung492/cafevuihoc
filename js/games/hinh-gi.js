/* Trò chơi: HÌNH GÌ ĐÂY? – nhận biết hình tròn, vuông, tam giác... */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const SHAPES = {
    tron: { name: 'hình tròn', svg: '<circle cx="50" cy="50" r="42"/>' },
    vuong: { name: 'hình vuông', svg: '<rect x="10" y="10" width="80" height="80" rx="6"/>' },
    tamgiac: { name: 'hình tam giác', svg: '<polygon points="50,8 94,90 6,90" stroke-linejoin="round"/>' },
    chunhat: { name: 'hình chữ nhật', svg: '<rect x="3" y="25" width="94" height="50" rx="6"/>' },
    sao: { name: 'ngôi sao', svg: '<polygon stroke-linejoin="round" points="50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38"/>' },
    tim: { name: 'trái tim', svg: '<path d="M50 88 C20 66 5 48 5 30 C5 15 17 6 29 6 C39 6 46 12 50 20 C54 12 61 6 71 6 C83 6 95 15 95 30 C95 48 80 66 50 88 Z"/>' },
    baudue: { name: 'hình bầu dục', svg: '<ellipse cx="50" cy="50" rx="46" ry="30"/>' },
  };

  BVH.registerGame({
    id: 'hinh-gi',
    island: 'toan',
    title: 'Hình gì đây?',
    icon: '🔺',
    start(ctx) {
      const ROUNDS = 6;
      const pool = {
        mam: ['tron', 'vuong', 'tamgiac'],
        choi: ['tron', 'vuong', 'tamgiac', 'chunhat'],
        la: Object.keys(SHAPES),
      }[ctx.level];
      const count = ctx.level === 'la' ? 4 : 3;
      let round = 0, target = null, last = null, locked = false;

      const row = el('div', { class: 'shape-row' });
      ctx.stage.append(row);

      function shapeSvg(key, color) {
        return `<svg viewBox="0 0 100 100" class="shape-svg"><g fill="${color}" stroke="#5a4636" stroke-width="4">${SHAPES[key].svg}</g></svg>`;
      }

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        locked = false;
        do { target = BVH.pick(pool); } while (target === last);
        last = target;
        const opts = BVH.shuffle([target, ...BVH.sample(pool.filter((k) => k !== target), count - 1)]);
        const colors = BVH.sample(BVH.COLORS, opts.length);
        row.innerHTML = '';
        opts.forEach((k, i) => {
          const b = el('button', { class: 'shape-btn', html: shapeSvg(k, colors[i]), style: `animation-delay:${i * 0.1}s` });
          b.addEventListener('click', () => choose(b, k));
          row.append(b);
        });
        ask();
      }

      function ask() {
        return ctx.speak(['Bé chạm vào', SHAPES[target].name, 'nha!']);
      }

      async function choose(b, k) {
        if (locked) return;
        if (k === target) {
          locked = true;
          b.classList.add('right');
          round++;
          ctx.setProgress(round, ROUNDS);
          await ctx.correct(['Đây là', SHAPES[k].name + '.']);
          next();
        } else {
          b.classList.remove('shake');
          void b.offsetWidth;
          b.classList.add('shake');
          await ctx.wrong(['Đây là', SHAPES[k].name + '.', 'Bé tìm', SHAPES[target].name, 'nha!']);
        }
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
