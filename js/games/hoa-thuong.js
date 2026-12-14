/* Trò chơi: CHỮ HOA – CHỮ THƯỜNG – nối cặp A–a, B–b, Đ–đ... */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const DISTINCT = ['a', 'ă', 'â', 'b', 'd', 'đ', 'e', 'ê', 'g', 'h', 'm', 'n', 'q', 'r', 't'];

  BVH.registerGame({
    id: 'hoa-thuong',
    island: 'chu',
    title: 'Chữ hoa – chữ thường',
    icon: '🔠',
    start(ctx) {
      const ROUNDS = 3;
      const pairsCount = { mam: 3, choi: 4, la: 5 }[ctx.level];
      let round = 0, selectedLeft = null, matched = 0, locked = false;

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'match-lines');
      const colL = el('div', { class: 'match-col' });
      const colR = el('div', { class: 'match-col' });
      const board = el('div', { class: 'match-board' }, [svg, colL, colR]);
      ctx.stage.append(board);

      const pairs = []; // { leftBtn, rightBtn, color }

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

        const chosen = BVH.sample(DISTINCT, pairsCount);
        const rightOrder = BVH.shuffle(chosen);

        chosen.forEach((ch, i) => {
          const color = BVH.COLORS[i % BVH.COLORS.length];
          const b = el('button', {
            class: 'match-card',
            style: `--c:${color}`,
            text: ch.toUpperCase(),
            'data-ch': ch,
          });
          b.addEventListener('click', () => pickLeft(b));
          colL.append(b);
        });

        rightOrder.forEach((ch) => {
          const b = el('button', {
            class: 'match-card lower',
            style: '--c:#6ec6ff',
            text: ch,
            'data-ch': ch,
          });
          b.addEventListener('click', () => pickRight(b));
          colR.append(b);
        });

        ask();
      }

      function ask() {
        return ctx.speak('Bé nối chữ hoa với chữ thường giống nhau nha!');
      }

      function pickLeft(b) {
        if (locked || b.classList.contains('done')) return;
        BVH.sfx.tap();
        colL.querySelectorAll('.match-card').forEach((n) => n.classList.remove('selected'));
        b.classList.add('selected');
        selectedLeft = b;
        const L = BVH.letter(b.dataset.ch);
        if (L) BVH.speak(['Chữ', L.say]);
      }

      async function pickRight(b) {
        if (locked || b.classList.contains('done')) return;
        if (!selectedLeft) {
          BVH.sfx.tap();
          BVH.speak('Bé chọn chữ in hoa bên trái trước nha!');
          return;
        }
        const chL = selectedLeft.dataset.ch;
        const chR = b.dataset.ch;
        if (chL === chR) {
          const color = selectedLeft.style.getPropertyValue('--c') || '#5cc46f';
          selectedLeft.classList.remove('selected');
          selectedLeft.classList.add('done');
          b.classList.add('done');
          b.style.setProperty('--c', color);
          pairs.push({ leftBtn: selectedLeft, rightBtn: b, color });
          redrawLines();
          selectedLeft = null;
          matched++;
          BVH.store.recordLetter(chL, true);
          BVH.sfx.correct();
          if (matched >= pairsCount) {
            locked = true;
            round++;
            ctx.setProgress(round, ROUNDS);
            await ctx.correct();
            next();
          } else {
            BVH.speak(BVH.pick(BVH.PRAISE));
          }
        } else {
          BVH.store.recordLetter(chL, false);
          b.classList.remove('shake');
          void b.offsetWidth;
          b.classList.add('shake');
          await ctx.wrong();
        }
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
