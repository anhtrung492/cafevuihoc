/* Trò chơi: SỐ CÒN THIẾU – 1, 2, ?, 4, 5 → chọn số đúng */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  BVH.registerGame({
    id: 'so-con-thieu',
    island: 'dem',
    title: 'Số còn thiếu',
    icon: '❓',
    start(ctx) {
      const ROUNDS = 5;
      const cfg = {
        mam: { minStart: 1, maxEnd: 5, len: 4, choices: 3 },
        choi: { minStart: 1, maxEnd: 10, len: 5, choices: 3 },
        la: { minStart: 1, maxEnd: 20, len: 5, choices: 4 },
      }[ctx.level];
      let round = 0, missing = 0, locked = false, lastMissing = -1;

      const seqRow = el('div', { class: 'seq-row' });
      const ansRow = el('div', { class: 'answer-row' });
      ctx.stage.append(seqRow, ansRow);

      let missingNode = null;

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        locked = false;

        let start, hideIdx;
        do {
          start = BVH.rand(cfg.minStart, cfg.maxEnd - cfg.len + 1);
          hideIdx = BVH.rand(1, cfg.len - 2);
          missing = start + hideIdx;
        } while (missing === lastMissing);
        lastMissing = missing;

        seqRow.innerHTML = '';
        for (let i = 0; i < cfg.len; i++) {
          const val = start + i;
          const isMiss = i === hideIdx;
          const node = el('div', {
            class: 'seq-stone' + (isMiss ? ' missing' : ''),
            style: `--c:${BVH.COLORS[i % BVH.COLORS.length]}`,
            text: isMiss ? '?' : String(val),
          });
          if (isMiss) missingNode = node;
          seqRow.append(node);
        }

        const opts = new Set([missing]);
        while (opts.size < cfg.choices) {
          const d = BVH.rand(Math.max(1, missing - 3), Math.min(20, missing + 3));
          opts.add(d);
        }
        ansRow.innerHTML = '';
        BVH.shuffle([...opts]).forEach((v, i) => {
          const b = el('button', {
            class: 'number-btn',
            style: `--c:${BVH.COLORS[(i + round) % BVH.COLORS.length]}`,
            text: String(v),
          });
          b.addEventListener('click', () => choose(b, v));
          ansRow.append(b);
        });
        ask();
      }

      function ask() {
        return ctx.speak('Số nào còn thiếu ở chỗ dấu chấm hỏi ta? Bé chọn số đúng nha!');
      }

      async function choose(b, v) {
        if (locked) return;
        if (v === missing) {
          locked = true;
          BVH.store.recordNumber(missing, true);
          b.classList.add('right');
          missingNode.textContent = String(missing);
          missingNode.classList.remove('missing');
          missingNode.classList.add('solved');
          round++;
          ctx.setProgress(round, ROUNDS);
          await ctx.correct(['Đó là số', BVH.num(missing) + '.']);
          next();
        } else {
          BVH.store.recordNumber(missing, false);
          b.classList.remove('shake');
          void b.offsetWidth;
          b.classList.add('shake');
          await ctx.wrong(['Chưa đúng rồi. Bé đếm lại dãy số nha!']);
        }
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
