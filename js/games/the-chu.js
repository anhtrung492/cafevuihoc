/* Trò chơi: THẺ CHỮ VUI – chạm chữ để nghe đọc và xem hình */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  /** Tô màu chữ cái trong từ: "gấu" + "â" -> g<b>ấ</b>u */
  function highlightWord(word, ch) {
    const wrap = el('span', { class: 'word' });
    let done = false;
    [...word].forEach((c) => {
      if (!done && BVH.stripTone(c.toLowerCase()) === ch) {
        wrap.append(el('b', { text: c }));
        done = true;
      } else wrap.append(document.createTextNode(c));
    });
    return wrap;
  }

  BVH.registerGame({
    id: 'the-chu',
    island: 'chu',
    title: 'Thẻ chữ vui',
    icon: '🃏',
    start(ctx) {
      const letters = BVH.LETTERS;
      const GOAL = ctx.level === 'mam' ? 6 : 10;
      const viewed = new Set();
      let current = -1;

      const grid = el('div', { class: 'letter-grid' });
      letters.forEach((L, i) => {
        grid.append(
          el('button', {
            class: 'letter-tile',
            style: `--c:${BVH.COLORS[i % BVH.COLORS.length]}`,
            text: L.ch,
            on: { click: () => { BVH.sfx.tap(); open(i); } },
          })
        );
      });

      const card = el('div', { class: 'letter-card' });
      const big = el('div', { class: 'overlay letter-overlay hidden' }, [
        el('button', { class: 'nav-btn', text: '◀', on: { click: () => open((current + letters.length - 1) % letters.length) } }),
        card,
        el('button', { class: 'nav-btn', text: '▶', on: { click: () => open((current + 1) % letters.length) } }),
        el('button', { class: 'close-btn', text: '✖', on: { click: close } }),
      ]);
      big.addEventListener('click', (e) => { if (e.target === big) close(); });

      ctx.stage.append(grid, big);
      ctx.setProgress(0, GOAL);

      function open(i) {
        current = i;
        const L = letters[i];
        card.innerHTML = '';
        card.style.setProperty('--c', BVH.COLORS[i % BVH.COLORS.length]);
        card.append(
          el('div', { class: 'big-letter' }, [L.ch.toUpperCase() + ' ' + L.ch]),
          el('div', { class: 'big-emoji', text: L.emoji }),
          highlightWord(L.word, L.ch)
        );
        card.classList.remove('flip-in');
        void card.offsetWidth;
        card.classList.add('flip-in');
        big.classList.remove('hidden');
        BVH.store.seeLetter(L.ch);
        viewed.add(i);
        ctx.setProgress(Math.min(viewed.size, GOAL), GOAL);
        ctx.speak([L.say + '.', L.say + ',', L.phrase + '.']).then(() => {
          if (viewed.size >= GOAL && !ctx.finished) {
            close();
            ctx.finish(3);
          }
        });
      }
      function close() {
        big.classList.add('hidden');
        BVH.stopSpeech();
      }

      ctx.onRepeat = () => {
        if (current >= 0 && !big.classList.contains('hidden')) open(current);
        else ctx.speak('Bé chạm vào chữ cái để nghe đọc nha!');
      };
      ctx.speak('Bé chạm vào chữ cái để nghe đọc nha!');
    },
  });
})();
