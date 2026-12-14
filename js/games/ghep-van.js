/* Trò chơi: GHÉP VẦN – kéo hoặc chạm chữ ghép thành từ đơn giản (c + á = cá) */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const WORDS = [
    { a: 'c', b: 'á', word: 'cá', phrase: 'con cá', emoji: '🐟' },
    { a: 'b', b: 'ò', word: 'bò', phrase: 'con bò', emoji: '🐄' },
    { a: 'g', b: 'à', word: 'gà', phrase: 'con gà', emoji: '🐔' },
    { a: 'l', b: 'á', word: 'lá', phrase: 'chiếc lá', emoji: '🍃' },
    { a: 'x', b: 'e', word: 'xe', phrase: 'chiếc xe', emoji: '🚗' },
    { a: 'm', b: 'ẹ', word: 'mẹ', phrase: 'mẹ yêu', emoji: '👩' },
    { a: 'b', b: 'a', word: 'ba', phrase: 'ba yêu', emoji: '👨' },
    { a: 'c', b: 'ú', word: 'cú', phrase: 'con cú', emoji: '🦉' },
    { a: 't', b: 'ô', word: 'tô', phrase: 'cái tô', emoji: '🥣' },
    { a: 'l', b: 'y', word: 'ly', phrase: 'cái ly', emoji: '🥛' },
    { a: 'm', b: 'èo', word: 'mèo', phrase: 'con mèo', emoji: '🐱' },
    { a: 'h', b: 'oa', word: 'hoa', phrase: 'bông hoa', emoji: '🌸' },
    { a: 'v', b: 'oi', word: 'voi', phrase: 'con voi', emoji: '🐘' },
    { a: 'r', b: 'ùa', word: 'rùa', phrase: 'con rùa', emoji: '🐢' },
  ];
  const DISTRACTORS = ['m', 't', 's', 'n', 'đ', 'ó', 'à', 'ê', 'ô', 'ư', 'i'];

  BVH.registerGame({
    id: 'ghep-van',
    island: 'chu',
    title: 'Ghép vần',
    icon: '🧩',
    start(ctx) {
      const ROUNDS = 5;
      const extraCount = { mam: 0, choi: 1, la: 2 }[ctx.level];
      const list = BVH.sample(WORDS, ROUNDS);
      let round = 0, item = null, filled = [null, null], locked = false;

      const pic = el('div', { class: 'spell-pic' });
      const slot0 = el('div', { class: 'spell-slot', 'data-idx': '0' });
      const slot1 = el('div', { class: 'spell-slot', 'data-idx': '1' });
      const result = el('div', { class: 'spell-result hidden' });
      const eqRow = el('div', { class: 'spell-eq' }, [slot0, el('span', { class: 'spell-plus', text: '+' }), slot1]);
      const tiles = el('div', { class: 'spell-tiles' });
      ctx.stage.append(pic, eqRow, result, tiles);

      function renderSlots() {
        [slot0, slot1].forEach((s, i) => {
          s.innerHTML = '';
          s.classList.toggle('filled', !!filled[i]);
          if (filled[i]) {
            s.append(el('span', { text: filled[i] }));
          } else if (ctx.level === 'mam') {
            s.append(el('span', { class: 'slot-ghost', text: i === 0 ? item.a : item.b }));
          } else {
            s.append(el('span', { class: 'slot-ghost', text: '?' }));
          }
        });
      }

      async function tryPlace(text, slotIdx, tileBtn) {
        if (locked || filled[slotIdx]) return;
        const expected = slotIdx === 0 ? item.a : item.b;
        if (text === expected) {
          filled[slotIdx] = text;
          tileBtn.classList.add('used');
          BVH.sfx.pop();
          renderSlots();
          if (filled[0] && filled[1]) {
            locked = true;
            result.textContent = item.word;
            result.classList.remove('hidden');
            round++;
            ctx.setProgress(round, ROUNDS);
            await ctx.correct([item.word + '!', item.phrase + '.']);
            next();
          }
        } else {
          tileBtn.classList.remove('shake');
          void tileBtn.offsetWidth;
          tileBtn.classList.add('shake');
          await ctx.wrong();
        }
      }

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        item = list[round];
        filled = [null, null];
        locked = false;
        result.classList.add('hidden');
        pic.innerHTML = '';
        pic.append(el('span', { class: 'spell-emoji', text: item.emoji }));
        renderSlots();

        const distract = BVH.sample(DISTRACTORS.filter((d) => d !== item.a && d !== item.b), extraCount);
        const all = BVH.shuffle([item.a, item.b, ...distract]);
        tiles.innerHTML = '';
        all.forEach((t, i) => {
          const btn = el('div', {
            class: 'spell-tile',
            style: `--c:${BVH.COLORS[(i + round) % BVH.COLORS.length]}`,
            text: t,
          });
          BVH.draggable(btn, {
            onTap() {
              if (btn.classList.contains('used')) return;
              const targetIdx = !filled[0] ? 0 : 1;
              tryPlace(t, targetIdx, btn);
            },
            onDrop(x, y) {
              if (btn.classList.contains('used')) return;
              if (BVH.inside(x, y, slot0)) tryPlace(t, 0, btn);
              else if (BVH.inside(x, y, slot1)) tryPlace(t, 1, btn);
            },
          });
          tiles.append(btn);
        });
        ask();
      }

      function ask() {
        return ctx.speak(['Bé ghép thành từ', item.word, 'nha!', item.phrase + '.']);
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
