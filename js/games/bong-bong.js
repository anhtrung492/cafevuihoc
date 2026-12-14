/* Trò chơi: BÓP BONG BÓNG – tập bấm chuột / chạm màn hình */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  BVH.registerGame({
    id: 'bong-bong',
    island: 'maytinh',
    title: 'Bóp bong bóng',
    icon: '🎈',
    start(ctx) {
      const GOAL = 10;
      const cfg = {
        mam: { size: 140, dur: 9, every: 1500, max: 4 },
        choi: { size: 110, dur: 7, every: 1100, max: 5 },
        la: { size: 80, dur: 5, every: 800, max: 6 },
      }[ctx.level];
      let popped = 0;

      const sky = el('div', { class: 'sky-field' });
      ctx.stage.append(sky);
      ctx.setProgress(0, GOAL);

      function spawn() {
        if (popped >= GOAL || sky.querySelectorAll('.float-balloon:not(.popped)').length >= cfg.max) return;
        const color = BVH.pick(BVH.COLORS);
        const b = el('div', {
          class: 'float-balloon',
          style: `--c:${color}; --size:${cfg.size}px; left:${BVH.rand(5, 85)}%; animation-duration:${cfg.dur + Math.random() * 2}s`,
        });
        b.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          if (b.classList.contains('popped')) return;
          b.classList.add('popped');
          BVH.sfx.pop();
          popped++;
          ctx.setProgress(popped, GOAL);
          // Hiệu ứng nổ tại chỗ
          const r = b.getBoundingClientRect(), s = sky.getBoundingClientRect();
          const boom = el('span', { class: 'boom', text: '💥', style: `left:${r.left - s.left + r.width / 2}px; top:${r.top - s.top + r.height / 2}px` });
          sky.append(boom);
          setTimeout(() => boom.remove(), 600);
          setTimeout(() => b.remove(), 250);
          BVH.speak(BVH.num(popped));
          if (popped >= GOAL) ctx.timeout(() => ctx.finish(3), 900);
        });
        b.addEventListener('animationend', (e) => { if (e.animationName === 'rise') b.remove(); });
        sky.append(b);
      }

      const say = BVH.isTouch() ? 'Bé chạm vào bong bóng để bóp nha!' : 'Bé bấm chuột vào bong bóng để bóp nha!';
      ctx.onRepeat = () => ctx.speak(say);
      ctx.speak(say);
      spawn();
      ctx.interval(spawn, cfg.every);
    },
  });
})();
