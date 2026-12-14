/* Trò chơi: NỐI SỐ VỚI NHÓM – nối số 3 với nhóm 3 trái táo... */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const ITEMS = ['🍎', '⭐', '🍓', '🐥', '🌸', '🎈', '🍊', '🦋'];

  BVH.registerGame({
    id: 'noi-so',
    island: 'dem',
    title: 'Nối số với nhóm',
    icon: '🔗',
    start(ctx) {
      const ROUNDS = 3;
      const cfg = {
        mam: { pairs: 3, min: 1, max: 5 },
        choi: { pairs: 4, min: 1, max: 9 },
        la: { pairs: 4, min: 3, max: 12 },
      }[ctx.level];
      let round = 0, selectedLeft = null, matched = 0, locked = false;

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'match-lines');
      const colL = el('div', { class: 'match-col' });
      const colR = el('div', { class: 'match-col match-col-wide' });
      const board = el('div', { class: 'match-board' }, [svg, colL, colR]);
      ctx.stage.append(board);

      const pairs = [];
      function redrawLines() {
        const br = board.getBoundingClientRect();
        svg.setAttribute('viewBox', `0 0 ${br.width} ${br.height}`);
        svg.innerHTML = '';
        pairs.forEach(({ leftBtn, rightBtn, color }) => {
          const lr = leftBtn.getBoundingClientRect();
          const rr = rightBtn.getBoundingClientRect();
          const x1 = lr.right - br.left;
          const y1 = lr.top + lr.height / 2 - br.top;
          const x2 = rr.left - br.left;
          const y2 = rr.top + rr.height / 2 - br.top;
          const mx = (x1 + x2) / 2;
          const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('d', `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`);
          path.setAttribute('stroke', color);
          path.setAttribute('stroke-width', '8');
          path.setAttribute('stroke-linecap', 'round');
          path.setAttribute('fill', 'none');
          svg.appendChild(path);
        });
      }
      ctx.listen(window, 'resize', redrawLines);

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        selectedLeft = null;
        matched = 0;
        locked = false;
        pairs.length = 0;
        svg.innerHTML = '';
        colL.innerHTML = '';
        colR.innerHTML = '';

        const pool = [];
        for (let k = cfg.min; k <= cfg.max; k++) pool.push(k);
        const nums = BVH.sample(pool, cfg.pairs);
        const rightOrder = BVH.shuffle(nums);
        const emojis = BVH.sample(ITEMS, cfg.pairs);

        nums.forEach((n, i) => {
          const color = BVH.COLORS[i % BVH.COLORS.length];
          const b = el('button', {
            class: 'match-card',
            style: `--c:${color}`,
            text: String(n),
            'data-n': String(n),
          });
          b.addEventListener('click', () => pickLeft(b));
          colL.append(b);
        });

        rightOrder.forEach((n, i) => {
          const em = emojis[i];
          const dots = el('div', { class: 'group-emojis' });
          for (let k = 0; k < n; k++) dots.append(el('span', { text: em }));
          const b = el('button', {
            class: 'match-card group-card',
            style: '--c:#ffb703',
            'data-n': String(n),
          }, [dots]);
          b.addEventListener('click', () => pickRight(b));
          colR.append(b);
        });

        ask();
      }

      function ask() {
        return ctx.speak('Bé nối số với nhóm có đúng số lượng nha!');
      }

      function pickLeft(b) {
        if (locked || b.classList.contains('done')) return;
        BVH.sfx.tap();
        colL.querySelectorAll('.match-card').forEach((n) => n.classList.remove('selected'));
        b.classList.add('selected');
        selectedLeft = b;
        BVH.speak(['Số', BVH.num(parseInt(b.dataset.n, 10))]);
      }

      async function pickRight(b) {
        if (locked || b.classList.contains('done')) return;
        if (!selectedLeft) {
          BVH.sfx.tap();
          BVH.speak('Bé chọn con số bên trái trước nha!');
          return;
        }
        const nL = parseInt(selectedLeft.dataset.n, 10);
        const nR = parseInt(b.dataset.n, 10);
        if (nL === nR) {
          const color = selectedLeft.style.getPropertyValue('--c') || '#5cc46f';
          selectedLeft.classList.remove('selected');
          selectedLeft.classList.add('done');
          b.classList.add('done');
          b.style.setProperty('--c', color);
          pairs.push({ leftBtn: selectedLeft, rightBtn: b, color });
          redrawLines();
          selectedLeft = null;
          matched++;
          BVH.store.recordNumber(nL, true);
          BVH.sfx.correct();
          if (matched >= cfg.pairs) {
            locked = true;
            round++;
            ctx.setProgress(round, ROUNDS);
            await ctx.correct();
            next();
          } else {
            BVH.speak(BVH.pick(BVH.PRAISE));
          }
        } else {
          BVH.store.recordNumber(nL, false);
          b.classList.remove('shake');
          void b.offsetWidth;
          b.classList.add('shake');
          await ctx.wrong(['Chưa đúng rồi. Bé đếm lại thử nha!']);
        }
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
