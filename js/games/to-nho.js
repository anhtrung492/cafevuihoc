/* Trò chơi: TO – NHỎ, DÀI – NGẮN – so sánh kích thước, chiều dài, chiều cao */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const SIZE_PAIRS = [
    { big: '🐘', small: '🐭', qBig: 'Con nào to hơn?', qSmall: 'Con nào nhỏ hơn?' },
    { big: '🐻', small: '🐥', qBig: 'Con nào to hơn?', qSmall: 'Con nào nhỏ hơn?' },
    { big: '🐳', small: '🐟', qBig: 'Con nào to hơn?', qSmall: 'Con nào nhỏ hơn?' },
    { big: '🍎', small: '🍎', qBig: 'Trái táo nào to hơn?', qSmall: 'Trái táo nào nhỏ hơn?' },
    { big: '⚽', small: '⚽', qBig: 'Trái banh nào to hơn?', qSmall: 'Trái banh nào nhỏ hơn?' },
    { big: '🌻', small: '🌻', qBig: 'Bông hoa nào to hơn?', qSmall: 'Bông hoa nào nhỏ hơn?' },
  ];

  function pencilSvg(len, color) {
    const w = len;
    return `<svg viewBox="0 0 260 64" class="len-svg">
      <rect x="12" y="16" width="${w}" height="32" rx="8" fill="${color}" stroke="#5a4636" stroke-width="4"/>
      <polygon points="${12 + w},16 ${42 + w},32 ${12 + w},48" fill="#ffe2b5" stroke="#5a4636" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="${32 + w},27 ${42 + w},32 ${32 + w},37" fill="#5a4636"/>
      <rect x="4" y="16" width="16" height="32" rx="6" fill="#ff9eb5" stroke="#5a4636" stroke-width="4"/>
    </svg>`;
  }

  function towerSvg(h, color) {
    const y = 180 - h;
    return `<svg viewBox="0 0 120 190" class="tall-svg">
      <rect x="24" y="${y}" width="72" height="${h}" rx="12" fill="${color}" stroke="#5a4636" stroke-width="4"/>
      <polygon points="16,${y + 4} 60,${y - 26} 104,${y + 4}" fill="#ffc93c" stroke="#5a4636" stroke-width="4" stroke-linejoin="round"/>
      <rect x="48" y="144" width="24" height="36" rx="6" fill="#fff5d6" stroke="#5a4636" stroke-width="3"/>
    </svg>`;
  }

  BVH.registerGame({
    id: 'to-nho',
    island: 'toan',
    title: 'To – nhỏ, dài – ngắn',
    icon: '📏',
    start(ctx) {
      const ROUNDS = 6;
      const modes = ctx.level === 'mam' ? ['size', 'length'] : ['size', 'length', 'height'];
      let round = 0, answerIdx = 0, questionText = '', locked = false;

      const wrap = el('div', { class: 'compare-size-wrap' });
      ctx.stage.append(wrap);

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        locked = false;
        wrap.innerHTML = '';

        const mode = modes[round % modes.length];
        const askBigger = Math.random() < 0.5;
        const bigOnLeft = Math.random() < 0.5;
        answerIdx = askBigger ? (bigOnLeft ? 0 : 1) : (bigOnLeft ? 1 : 0);

        let leftContent, rightContent;
        if (mode === 'size') {
          const p = BVH.pick(SIZE_PAIRS);
          questionText = askBigger ? p.qBig : p.qSmall;
          const bigEl = el('span', { class: 'sz-big', text: p.big });
          const smallEl = el('span', { class: 'sz-small', text: p.small });
          leftContent = bigOnLeft ? bigEl : smallEl;
          rightContent = bigOnLeft ? smallEl : bigEl;
          wrap.className = 'compare-size-wrap row-mode';
        } else if (mode === 'length') {
          questionText = askBigger ? 'Cây bút nào dài hơn?' : 'Cây bút nào ngắn hơn?';
          const c1 = BVH.COLORS[round % BVH.COLORS.length];
          const c2 = BVH.COLORS[(round + 2) % BVH.COLORS.length];
          const longEl = el('div', { class: 'len-wrap', html: pencilSvg(195, c1) });
          const shortEl = el('div', { class: 'len-wrap', html: pencilSvg(95, c2) });
          leftContent = bigOnLeft ? longEl : shortEl;
          rightContent = bigOnLeft ? shortEl : longEl;
          wrap.className = 'compare-size-wrap col-mode';
        } else {
          questionText = askBigger ? 'Ngôi nhà nào cao hơn?' : 'Ngôi nhà nào thấp hơn?';
          const c1 = BVH.COLORS[round % BVH.COLORS.length];
          const c2 = BVH.COLORS[(round + 3) % BVH.COLORS.length];
          const tallEl = el('div', { class: 'tall-wrap', html: towerSvg(138, c1) });
          const lowEl = el('div', { class: 'tall-wrap', html: towerSvg(72, c2) });
          leftContent = bigOnLeft ? tallEl : lowEl;
          rightContent = bigOnLeft ? lowEl : tallEl;
          wrap.className = 'compare-size-wrap row-mode';
        }

        [leftContent, rightContent].forEach((content, idx) => {
          const card = el('button', {
            class: 'size-card',
            style: `--c:${BVH.COLORS[(idx * 2 + round) % BVH.COLORS.length]}`,
          }, [content]);
          card.addEventListener('click', () => choose(card, idx));
          wrap.append(card);
        });
        ask();
      }

      function ask() {
        return ctx.speak([questionText, 'Bé chạm vào hình đúng nha!']);
      }

      async function choose(card, idx) {
        if (locked) return;
        if (idx === answerIdx) {
          locked = true;
          card.classList.add('right');
          round++;
          ctx.setProgress(round, ROUNDS);
          await ctx.correct();
          next();
        } else {
          card.classList.remove('shake');
          void card.offsetWidth;
          card.classList.add('shake');
          await ctx.wrong();
        }
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
