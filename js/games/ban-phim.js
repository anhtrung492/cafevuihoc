/* Trò chơi: BÀN PHÍM ẢO THUẬT – nhấn phím nào cũng ra hình vui (không thể sai) */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const FUN = ['🌟', '🎈', '🐶', '🐱', '🦄', '🌈', '🚀', '🐥', '🍭', '🦋', '🐳', '🌻'];
  // Phím không dấu -> chữ cái tiếng Việt tương ứng
  const KEY_TO_LETTER = { f: null, j: null, w: null, z: null };

  BVH.registerGame({
    id: 'ban-phim',
    island: 'maytinh',
    title: 'Bàn phím ảo thuật',
    icon: '⌨️',
    start(ctx) {
      const GOAL = 15;
      let presses = 0;
      const touch = BVH.isTouch();

      const hint = el('div', { class: 'kb-hint' }, [
        el('div', { class: 'kb-hint-icon', text: touch ? '👆' : '⌨️' }),
        el('div', { text: touch ? 'Chạm vào màn hình nha!' : 'Nhấn phím bất kỳ nha!' }),
      ]);
      const field = el('div', { class: 'kb-field' }, [hint]);
      ctx.stage.append(field);
      ctx.setProgress(0, GOAL);

      function show(content, sub, x, y, color) {
        hint.classList.add('faded');
        const n = el('div', {
          class: 'kb-pop',
          style: `left:${x}%; top:${y}%; color:${color}`,
        }, [el('div', { class: 'kb-main', text: content }), sub ? el('div', { class: 'kb-sub', text: sub }) : null]);
        field.append(n);
        setTimeout(() => n.remove(), 2200);
        presses++;
        ctx.setProgress(Math.min(presses, GOAL), GOAL);
        if (presses === GOAL) ctx.timeout(() => ctx.finish(3), 1500);
      }

      function onKey(e) {
        if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
        if (/^F\d+$/.test(e.key)) return;
        e.preventDefault();
        const k = e.key.toLowerCase();
        const color = BVH.pick(BVH.COLORS);
        const x = BVH.rand(15, 85), y = BVH.rand(20, 75);
        if (/^[a-z]$/.test(k) && KEY_TO_LETTER[k] !== null) {
          const L = BVH.letter(k);
          show(k.toUpperCase() + ' ' + k, L.emoji, x, y, color);
          BVH.sfx.tap();
          BVH.speak([L.say + '.', L.phrase]);
        } else if (/^[a-z]$/.test(k)) {
          show(k.toUpperCase(), BVH.pick(FUN), x, y, color);
          BVH.sfx.note(k.charCodeAt(0));
        } else if (/^[0-9]$/.test(k)) {
          const num = parseInt(k, 10);
          show(k, num > 0 ? '⭐'.repeat(Math.min(num, 9)) : '', x, y, color);
          BVH.sfx.note(num);
          BVH.speak('Số ' + BVH.num(num));
        } else if (k === ' ') {
          show('🐰', 'Phím cách', x, y, color);
          BVH.sfx.whoosh();
          BVH.speak('Phím cách');
        } else if (k === 'enter') {
          show('🎁', 'Phím Enter', x, y, color);
          BVH.sfx.correct();
          BVH.speak('Phím Enter');
        } else {
          show(BVH.pick(FUN), '', x, y, color);
          BVH.sfx.note(BVH.rand(0, 14));
        }
      }

      function onTap(e) {
        if (e.target.closest('button')) return;
        const r = field.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        show(BVH.pick(FUN), '', x, y, BVH.pick(BVH.COLORS));
        BVH.sfx.note(BVH.rand(0, 14));
      }

      ctx.listen(window, 'keydown', onKey);
      field.addEventListener('pointerdown', onTap);

      const say = touch
        ? 'Bé chạm vào màn hình xem có gì vui nha!'
        : 'Bé nhấn một phím bất kỳ trên bàn phím xem có gì vui nha!';
      ctx.onRepeat = () => ctx.speak(say);
      ctx.speak(say);
    },
  });
})();
