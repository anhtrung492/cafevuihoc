/* Trò chơi: CHO THỎ ĂN – kéo (hoặc chạm) đúng số cà rốt vào giỏ */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  BVH.registerGame({
    id: 'cho-tho-an',
    island: 'dem',
    title: 'Cho thỏ ăn',
    icon: '🐰',
    start(ctx) {
      const ROUNDS = 4;
      const range = { mam: [1, 3], choi: [2, 6], la: [4, 10] }[ctx.level];
      let round = 0, want = 0, lastWant = 0, busy = false;

      const bunnyNeed = el('div', { class: 'need-bubble' });
      const bunny = el('div', { class: 'bunny' }, [el('span', { class: 'bunny-emoji', text: '🐰' }), bunnyNeed]);
      const basketItems = el('div', { class: 'basket-items' });
      const basket = el('div', { class: 'basket' }, [basketItems, el('span', { class: 'basket-label', text: '🧺' })]);
      const pile = el('div', { class: 'pile' });
      const doneBtn = el('button', { class: 'big-btn green check-btn', text: '✔ Xong rồi' });
      ctx.stage.append(
        el('div', { class: 'feed-layout' }, [
          el('div', { class: 'feed-left' }, [bunny, basket]),
          el('div', { class: 'feed-right' }, [pile, doneBtn]),
        ])
      );

      const inBasket = () => basketItems.children.length;

      function makeCarrot() {
        const c = el('div', { class: 'carrot', text: '🥕' });
        BVH.draggable(c, {
          onTap: () => toggle(c),
          onDrop: (x, y) => {
            const inB = c.parentNode === basketItems;
            if (!inB && BVH.inside(x, y, basket)) toggle(c);
            else if (inB && !BVH.inside(x, y, basket)) toggle(c);
          },
        });
        return c;
      }

      function toggle(c) {
        if (busy) return;
        if (c.parentNode === basketItems) {
          pile.append(c);
          BVH.sfx.whoosh();
          BVH.speak(BVH.num(inBasket()));
        } else {
          basketItems.append(c);
          BVH.sfx.note(inBasket() - 1);
          BVH.speak(BVH.num(inBasket()));
        }
        c.classList.remove('bounce-in');
        void c.offsetWidth;
        c.classList.add('bounce-in');
      }

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        busy = false;
        do { want = BVH.rand(range[0], range[1]); } while (want === lastWant);
        lastWant = want;
        bunnyNeed.innerHTML = '';
        bunnyNeed.append(el('b', { text: String(want) }));
        if (ctx.level === 'mam') bunnyNeed.append(el('span', { class: 'need-hint', text: '🥕'.repeat(want) }));
        else bunnyNeed.append(el('span', { text: ' 🥕' }));
        basketItems.innerHTML = '';
        pile.innerHTML = '';
        const total = Math.min(12, want + BVH.rand(2, 4));
        for (let i = 0; i < total; i++) pile.append(makeCarrot());
        instruct();
      }

      function instruct() {
        return ctx.speak(['Thỏ muốn ăn', BVH.num(want), 'củ cà rốt. Bé cho thỏ ăn nha!']);
      }

      doneBtn.addEventListener('click', async () => {
        if (busy) return;
        const have = inBasket();
        if (have === want) {
          busy = true;
          BVH.store.recordNumber(want, true);
          bunny.classList.add('eating');
          round++;
          ctx.setProgress(round, ROUNDS);
          await ctx.correct(['Thỏ ăn no rồi. Cảm ơn bé nha!']);
          bunny.classList.remove('eating');
          next();
        } else if (have === 0) {
          await ctx.wrong(['Bé chưa cho thỏ củ nào hết. Bé kéo cà rốt vào giỏ nha!']);
        } else if (have < want) {
          BVH.store.recordNumber(want, false);
          await ctx.wrong(['Bé mới cho thỏ', BVH.num(have), 'củ. Thỏ muốn', BVH.num(want), 'củ lận. Bé cho thêm nha!']);
        } else {
          BVH.store.recordNumber(want, false);
          await ctx.wrong(['Nhiều quá rồi! Thỏ chỉ muốn', BVH.num(want), 'củ thôi. Bé lấy bớt ra nha!']);
        }
      });

      ctx.onRepeat = instruct;
      next();
    },
  });
})();
