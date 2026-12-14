/* Trò chơi: ĐOÀN TÀU SỐ – xếp các toa tàu theo thứ tự tăng dần */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  BVH.registerGame({
    id: 'doan-tau-so',
    island: 'dem',
    title: 'Đoàn tàu số',
    icon: '🚂',
    start(ctx) {
      const sequences = {
        mam: [[1, 2, 3, 4], [1, 2, 3, 4, 5]],
        choi: [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10]],
        la: [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10], [11, 12, 13, 14, 15]],
      }[ctx.level];
      const ROUNDS = sequences.length;
      let round = 0, seq = [], placed = [], locked = false;

      const train = el('div', { class: 'train-row' });
      const track = el('div', { class: 'train-track' }, [train]);
      const yard = el('div', { class: 'train-yard' });
      ctx.stage.append(track, yard);

      let slotNodes = [];

      function renderTrain() {
        train.innerHTML = '';
        train.classList.remove('train-go');
        slotNodes = [];
        train.append(el('div', { class: 'train-engine', text: '🚂' }));
        seq.forEach((n, i) => {
          const filled = placed[i] != null;
          const slot = el('div', {
            class: 'train-slot' + (filled ? ' filled' : ''),
            style: filled ? `--c:${BVH.COLORS[i % BVH.COLORS.length]}` : '',
          }, [
            el('span', { class: filled ? 'car-num' : 'car-ghost', text: filled ? String(placed[i]) : (ctx.level === 'mam' ? String(n) : '?') }),
            el('span', { class: 'car-wheels', text: '● ●' }),
          ]);
          slotNodes.push(slot);
          train.append(slot);
        });
      }

      async function tryPlace(num, slotIdx, carNode) {
        if (locked || placed[slotIdx] != null) return;
        if (num === seq[slotIdx]) {
          placed[slotIdx] = num;
          carNode.classList.add('used');
          BVH.store.recordNumber(num, true);
          BVH.sfx.note(slotIdx);
          renderTrain();
          if (placed.every((v) => v != null)) {
            locked = true;
            BVH.sfx.horn();
            train.classList.add('train-go');
            round++;
            ctx.setProgress(round, ROUNDS);
            await ctx.correct(['Đoàn tàu chạy rồi!']);
            next();
          } else {
            BVH.speak(BVH.num(num));
          }
        } else {
          BVH.store.recordNumber(seq[slotIdx], false);
          carNode.classList.remove('shake');
          void carNode.offsetWidth;
          carNode.classList.add('shake');
          await ctx.wrong(['Chưa đúng thứ tự rồi, bé thử lại nha!']);
        }
      }

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        seq = sequences[round];
        placed = seq.map(() => null);
        locked = false;
        renderTrain();
        yard.innerHTML = '';

        BVH.shuffle(seq).forEach((n, i) => {
          const car = el('div', {
            class: 'train-car',
            style: `--c:${BVH.COLORS[(i + round) % BVH.COLORS.length]}`,
          }, [el('span', { class: 'car-num', text: String(n) }), el('span', { class: 'car-wheels', text: '● ●' })]);
          BVH.draggable(car, {
            onTap() {
              if (car.classList.contains('used')) return;
              const nextEmpty = placed.findIndex((v) => v == null);
              if (nextEmpty >= 0) tryPlace(n, nextEmpty, car);
            },
            onDrop(x, y) {
              if (car.classList.contains('used')) return;
              for (let k = 0; k < slotNodes.length; k++) {
                if (BVH.inside(x, y, slotNodes[k])) {
                  tryPlace(n, k, car);
                  return;
                }
              }
            },
          });
          yard.append(car);
        });
        ask();
      }

      function ask() {
        return ctx.speak(['Bé xếp các toa tàu từ', BVH.num(seq[0]), 'đến', BVH.num(seq[seq.length - 1]), 'nha!']);
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
