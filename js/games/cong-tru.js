/* Trò chơi: CỘNG TRỪ BẰNG HÌNH – phép cộng và phép trừ phạm vi 10 có hình minh họa */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const ITEMS = [
    { e: '🍎', n: 'trái táo' },
    { e: '🍊', n: 'trái cam' },
    { e: '🍓', n: 'trái dâu' },
    { e: '⭐', n: 'ngôi sao' },
    { e: '🎈', n: 'bong bóng' },
    { e: '🍪', n: 'cái bánh' },
  ];

  BVH.registerGame({
    id: 'cong-tru',
    island: 'toan',
    title: 'Cộng trừ bằng hình',
    icon: '➕',
    start(ctx) {
      const ROUNDS = 5;
      let round = 0, op = '+', a = 1, b = 1, ans = 2, item = ITEMS[0], locked = false;

      const board = el('div', { class: 'math-board' });
      const ansRow = el('div', { class: 'answer-row' });
      ctx.stage.append(board, ansRow);

      function makeProblem() {
        item = BVH.pick(ITEMS);
        if (ctx.level === 'mam') {
          op = '+';
          a = BVH.rand(1, 3);
          b = BVH.rand(1, 5 - a);
          ans = a + b;
        } else if (ctx.level === 'choi') {
          op = round % 2 === 0 ? '+' : '-';
          if (op === '+') {
            a = BVH.rand(1, 5);
            b = BVH.rand(1, Math.min(4, 8 - a));
            ans = a + b;
          } else {
            a = BVH.rand(3, 6);
            b = BVH.rand(1, a - 1);
            ans = a - b;
          }
        } else {
          op = Math.random() < 0.5 ? '+' : '-';
          if (op === '+') {
            a = BVH.rand(2, 6);
            b = BVH.rand(1, 10 - a);
            ans = a + b;
          } else {
            a = BVH.rand(4, 10);
            b = BVH.rand(1, a - 1);
            ans = a - b;
          }
        }
      }

      function renderBoard(solved) {
        board.innerHTML = '';
        if (op === '+') {
          const g1 = el('div', { class: 'math-group' }, Array.from({ length: a }, () => el('span', { text: item.e })));
          const g2 = el('div', { class: 'math-group' }, Array.from({ length: b }, () => el('span', { text: item.e })));
          board.append(
            el('div', { class: 'math-visual' }, [
              el('div', { class: 'math-box' }, [g1, el('div', { class: 'math-num', text: String(a) })]),
              el('div', { class: 'math-op', text: '+' }),
              el('div', { class: 'math-box' }, [g2, el('div', { class: 'math-num', text: String(b) })]),
              el('div', { class: 'math-op', text: '=' }),
              el('div', { class: 'math-box result-box' + (solved ? ' solved' : '') }, [
                el('div', { class: 'math-num big', text: solved ? String(ans) : '?' }),
              ]),
            ])
          );
        } else {
          // Phép trừ: hiện đủ a hình, b hình cuối bị gạch mờ để bé dễ đếm số còn lại
          const gAll = el('div', { class: 'math-group sub-group' });
          for (let i = 0; i < a; i++) {
            gAll.append(el('span', { class: i >= ans ? 'crossed' : '', text: item.e }));
          }
          board.append(
            el('div', { class: 'math-visual' }, [
              el('div', { class: 'math-box wide' }, [gAll, el('div', { class: 'math-num', text: `${a} − ${b}` })]),
              el('div', { class: 'math-op', text: '=' }),
              el('div', { class: 'math-box result-box' + (solved ? ' solved' : '') }, [
                el('div', { class: 'math-num big', text: solved ? String(ans) : '?' }),
              ]),
            ])
          );
        }
      }

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        locked = false;
        makeProblem();
        renderBoard(false);

        const maxVal = ctx.level === 'mam' ? 6 : 10;
        const opts = new Set([ans]);
        while (opts.size < 3) {
          const cand = BVH.rand(Math.max(1, ans - 3), Math.min(maxVal, ans + 3));
          opts.add(cand);
        }
        ansRow.innerHTML = '';
        BVH.shuffle([...opts]).forEach((v, i) => {
          const btn = el('button', {
            class: 'number-btn',
            style: `--c:${BVH.COLORS[(i + round) % BVH.COLORS.length]}`,
            text: String(v),
          });
          btn.addEventListener('click', () => choose(btn, v));
          ansRow.append(btn);
        });
        ask();
      }

      function ask() {
        if (op === '+') {
          return ctx.speak([BVH.num(a), item.n, 'cộng', BVH.num(b), item.n, 'bằng mấy?']);
        }
        return ctx.speak([BVH.num(a), item.n, 'trừ', BVH.num(b), item.n, 'còn mấy?']);
      }

      async function choose(btn, v) {
        if (locked) return;
        if (v === ans) {
          locked = true;
          BVH.store.recordNumber(ans, true);
          btn.classList.add('right');
          renderBoard(true);
          round++;
          ctx.setProgress(round, ROUNDS);
          await ctx.correct(['Bằng', BVH.num(ans), item.n + '.']);
          next();
        } else {
          BVH.store.recordNumber(ans, false);
          btn.classList.remove('shake');
          void btn.offsetWidth;
          btn.classList.add('shake');
          await ctx.wrong(['Chưa đúng rồi. Bé đếm lại hình thử nha!']);
        }
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
