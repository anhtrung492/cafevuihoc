/* Trò chơi: BẮT BƯỚM – tập di chuột (hoặc lướt ngón tay) chạm vào con bướm */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  BVH.registerGame({
    id: 'bat-buom',
    island: 'maytinh',
    title: 'Bắt bướm',
    icon: '🦋',
    start(ctx) {
      const cfg = {
        mam: { goal: 8, size: 120, speed: 0.7 },
        choi: { goal: 10, size: 96, speed: 1.15 },
        la: { goal: 12, size: 80, speed: 1.6 },
      }[ctx.level];
      let caught = 0, cooldown = false;
      let bx = 50, by = 50, tx = 70, ty = 40;

      const meadow = el('div', { class: 'butterfly-field' });
      const bfly = el('div', {
        class: 'butterfly',
        style: `--sz:${cfg.size}px; left:50%; top:50%`,
      }, [el('span', { class: 'butterfly-emoji', text: '🦋' })]);
      meadow.append(bfly);
      ctx.stage.append(meadow);
      ctx.setProgress(0, cfg.goal);

      function sparkleAt(xPct, yPct, sym) {
        const sp = el('span', { class: 'spark', text: sym || '✨', style: `left:${xPct}%; top:${yPct}%` });
        meadow.append(sp);
        setTimeout(() => sp.remove(), 700);
      }

      function pickTarget() {
        tx = BVH.rand(12, 88);
        ty = BVH.rand(16, 84);
      }
      pickTarget();

      function catchButterfly() {
        if (cooldown || caught >= cfg.goal) return;
        cooldown = true;
        caught++;
        ctx.setProgress(caught, cfg.goal);
        BVH.sfx.sparkle();
        bfly.classList.add('glow');
        sparkleAt(bx, by, '🌟');
        sparkleAt(bx - 4, by - 4, '✨');
        sparkleAt(bx + 4, by + 3, '💖');
        BVH.speak(BVH.num(caught));

        ctx.timeout(() => {
          bfly.classList.remove('glow');
          if (caught >= cfg.goal) {
            ctx.finish(3);
          } else {
            // Bay tới chỗ mới cách xa một chút
            bx = BVH.rand(14, 86);
            by = BVH.rand(18, 82);
            pickTarget();
            cooldown = false;
          }
        }, 550);
      }

      let lastTrail = 0;
      meadow.addEventListener('pointermove', (e) => {
        const r = meadow.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * 100;
        const py = ((e.clientY - r.top) / r.height) * 100;
        const now = performance.now();
        if (now - lastTrail > 90) {
          lastTrail = now;
          sparkleAt(px, py, '✨');
        }
        const br = bfly.getBoundingClientRect();
        const cx = br.left + br.width / 2;
        const cy = br.top + br.height / 2;
        if (Math.hypot(e.clientX - cx, e.clientY - cy) < br.width * 0.58) {
          catchButterfly();
        }
      });
      bfly.addEventListener('pointerdown', (e) => { e.preventDefault(); catchButterfly(); });

      function step() {
        if (!cooldown) {
          const dx = tx - bx, dy = ty - by;
          const dist = Math.hypot(dx, dy);
          if (dist < 4) pickTarget();
          else {
            bx += (dx / dist) * cfg.speed * 0.35;
            by += (dy / dist) * cfg.speed * 0.35;
          }
          bfly.style.left = bx + '%';
          bfly.style.top = by + '%';
          bfly.style.transform = `translate(-50%,-50%) scaleX(${dx < 0 ? -1 : 1})`;
        }
        ctx.raf(step);
      }
      ctx.raf(step);

      const say = BVH.isTouch()
        ? 'Bé chạm vào con bướm đang bay nha!'
        : 'Bé di chuột chạm vào con bướm đang bay nha!';
      ctx.onRepeat = () => ctx.speak(say);
      ctx.speak(say);
    },
  });
})();
