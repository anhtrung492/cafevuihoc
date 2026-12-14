/* Trò chơi: MƯA CHỮ CÁI – chữ rơi từ trên xuống, gõ đúng phím để hứng chữ */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const POOLS = {
    mam: ['a', 'b', 'c', 'e', 'm', 'o'],
    choi: ['a', 'b', 'c', 'd', 'e', 'g', 'h', 'i', 'l', 'm', 'n', 'o'],
    la: ['a', 'b', 'c', 'd', 'e', 'g', 'h', 'i', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'x', 'y'],
  };

  BVH.registerGame({
    id: 'mua-chu',
    island: 'maytinh',
    title: 'Mưa chữ cái',
    icon: '🌧️',
    start(ctx) {
      const cfg = {
        mam: { goal: 8, maxDrops: 1, speed: 0.14, spawnMs: 2600 },
        choi: { goal: 10, maxDrops: 2, speed: 0.2, spawnMs: 2200 },
        la: { goal: 12, maxDrops: 2, speed: 0.28, spawnMs: 1800 },
      }[ctx.level];
      const pool = POOLS[ctx.level];
      let caught = 0;
      const drops = []; // { ch, x, y, node, caught }

      const sky = el('div', { class: 'rain-sky' });
      const kbBar = el('div', { class: 'mini-kb' });
      pool.forEach((ch) => {
        const b = el('button', {
          class: 'mini-key',
          text: ch.toUpperCase(),
          'data-k': ch,
          on: { pointerdown: (e) => { e.preventDefault(); handleLetter(ch); } },
        });
        kbBar.append(b);
      });
      ctx.stage.append(sky, kbBar);
      ctx.setProgress(0, cfg.goal);

      function updateHintKey() {
        kbBar.querySelectorAll('.mini-key').forEach((b) => b.classList.remove('hint'));
        if (ctx.level === 'mam' && drops.length) {
          const target = drops[0].ch;
          const btn = kbBar.querySelector(`[data-k="${target}"]`);
          if (btn) btn.classList.add('hint');
        }
      }

      function spawn() {
        if (caught >= cfg.goal || drops.length >= cfg.maxDrops) return;
        const activeChars = drops.map((d) => d.ch);
        const avail = pool.filter((c) => !activeChars.includes(c));
        const ch = BVH.pick(avail.length ? avail : pool);
        const x = BVH.rand(12, 86);
        const color = BVH.pick(BVH.COLORS);
        const node = el('div', {
          class: 'rain-drop',
          style: `--c:${color}; left:${x}%; top:-12%`,
        }, [el('span', { text: ch.toUpperCase() })]);
        // Cho phép chạm thẳng vào giọt chữ trên máy tính bảng nếu muốn
        node.addEventListener('pointerdown', (e) => { e.preventDefault(); handleLetter(ch); });
        sky.append(node);
        drops.push({ ch, x, y: -8, node });
        updateHintKey();
      }

      function handleLetter(k) {
        if (caught >= cfg.goal) return;
        const idx = drops.findIndex((d) => d.ch === k);
        const keyBtn = kbBar.querySelector(`[data-k="${k}"]`);
        if (keyBtn) {
          keyBtn.classList.add('pressed');
          setTimeout(() => keyBtn.classList.remove('pressed'), 200);
        }
        if (idx >= 0) {
          const d = drops[idx];
          drops.splice(idx, 1);
          d.node.classList.add('caught');
          setTimeout(() => d.node.remove(), 300);
          caught++;
          ctx.setProgress(caught, cfg.goal);
          BVH.store.recordLetter(k, true);
          BVH.sfx.pop();
          const L = BVH.letter(k);
          if (L) BVH.speak(L.say);
          updateHintKey();
          if (caught >= cfg.goal) {
            ctx.timeout(() => ctx.finish(3), 800);
          } else if (drops.length === 0) {
            ctx.timeout(spawn, 500);
          }
        } else {
          BVH.sfx.tap();
        }
      }

      ctx.listen(window, 'keydown', (e) => {
        if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
        const k = e.key.toLowerCase();
        if (/^[a-z]$/.test(k)) {
          e.preventDefault();
          handleLetter(k);
        }
      });

      function step() {
        for (let i = drops.length - 1; i >= 0; i--) {
          const d = drops[i];
          d.y += cfg.speed;
          d.node.style.top = d.y + '%';
          if (d.y > 96) {
            d.node.remove();
            drops.splice(i, 1);
            updateHintKey();
          }
        }
        ctx.raf(step);
      }

      const say = 'Chữ cái đang rơi kìa! Bé gõ đúng phím chữ để hứng nha!';
      ctx.onRepeat = () => ctx.speak(say);
      ctx.speak(say);
      spawn();
      ctx.interval(spawn, cfg.spawnMs);
      ctx.raf(step);
    },
  });
})();
