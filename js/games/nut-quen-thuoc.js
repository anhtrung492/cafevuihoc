/* Trò chơi: NÚT QUEN THUỘC – nhấn Space để thỏ nhảy, nhấn Enter để mở hộp quà */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const GIFTS = ['🧸', '🎈', '🍦', '🚀', '🦄', '🎂', '🚂', '🌻'];

  BVH.registerGame({
    id: 'nut-quen-thuoc',
    island: 'maytinh',
    title: 'Nút quen thuộc',
    icon: '🎁',
    start(ctx) {
      const ROUNDS = ctx.level === 'mam' ? 6 : 8;
      let round = 0, mode = 'space', locked = false;

      const bunny = el('div', { class: 'hero-bunny', text: '🐰' });
      const prop = el('div', { class: 'hero-prop' });
      const promptKey = el('div', { class: 'key-prompt' });
      const scene = el('div', { class: 'key-scene' }, [promptKey, bunny, prop, el('div', { class: 'key-ground' })]);

      const spaceBtn = el('button', {
        class: 'big-btn blue key-pad-btn',
        on: { pointerdown: (e) => { e.preventDefault(); press('space'); } },
      }, ['⎵ Phím cách (Space)']);
      const enterBtn = el('button', {
        class: 'big-btn green key-pad-btn',
        on: { pointerdown: (e) => { e.preventDefault(); press('enter'); } },
      }, ['↵ Phím Enter']);

      ctx.stage.append(scene, el('div', { class: 'key-pad-row' }, [spaceBtn, enterBtn]));

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        locked = false;
        mode = round % 2 === 0 ? 'space' : 'enter';
        bunny.classList.remove('jump-over');
        prop.className = 'hero-prop';
        spaceBtn.classList.toggle('hint', mode === 'space');
        enterBtn.classList.toggle('hint', mode === 'enter');

        if (mode === 'space') {
          prop.textContent = round % 4 === 0 ? '🪵' : '💧';
          promptKey.textContent = 'Nhấn SPACE ⎵ để thỏ nhảy!';
        } else {
          prop.textContent = '🎁';
          promptKey.textContent = 'Nhấn ENTER ↵ để mở quà!';
        }
        ask();
      }

      function ask() {
        if (mode === 'space') return ctx.speak('Bé nhấn phím cách để thỏ nhảy qua nha!');
        return ctx.speak('Bé nhấn phím Enter để mở hộp quà nha!');
      }

      async function press(k) {
        if (locked) return;
        if (k === mode) {
          locked = true;
          round++;
          ctx.setProgress(round, ROUNDS);
          if (mode === 'space') {
            BVH.sfx.jump();
            bunny.classList.add('jump-over');
            await ctx.correct(['Thỏ nhảy cao quá!']);
          } else {
            BVH.sfx.gift();
            prop.textContent = BVH.pick(GIFTS);
            prop.classList.add('gift-open');
            await ctx.correct(['Quà đẹp quá!']);
          }
          next();
        } else {
          BVH.sfx.wrong();
          if (mode === 'space') ctx.speak('Nhấn phím cách dài dài ở dưới nha bé!');
          else ctx.speak('Nhấn phím Enter nha bé!');
        }
      }

      ctx.listen(window, 'keydown', (e) => {
        if (e.repeat) return;
        if (e.code === 'Space' || e.key === ' ') {
          e.preventDefault();
          press('space');
        } else if (e.key === 'Enter') {
          e.preventDefault();
          press('enter');
        }
      });

      ctx.onRepeat = ask;
      next();
    },
  });
})();
