/* Trò chơi: ĐƯA THÚ VỀ CHUỒNG – luyện kéo thả chuột / ngón tay */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const ANIMALS = [
    { id: 'pig', emoji: '🐷', name: 'con heo', color: '#ff9eb5' },
    { id: 'cow', emoji: '🐄', name: 'con bò', color: '#8fd3ff' },
    { id: 'chicken', emoji: '🐔', name: 'con gà', color: '#ffd166' },
    { id: 'duck', emoji: '🦆', name: 'con vịt', color: '#7bd389' },
    { id: 'cat', emoji: '🐱', name: 'con mèo', color: '#c4a7ff' },
    { id: 'dog', emoji: '🐶', name: 'con chó', color: '#ffa45b' },
    { id: 'sheep', emoji: '🐑', name: 'con cừu', color: '#4dd4c6' },
    { id: 'bunny', emoji: '🐰', name: 'con thỏ', color: '#ff8fab' },
  ];

  BVH.registerGame({
    id: 'dua-thu',
    island: 'maytinh',
    title: 'Đưa thú về chuồng',
    icon: '🐷',
    start(ctx) {
      const ROUNDS = 3;
      const count = ctx.level === 'mam' ? 3 : 4;
      let round = 0, homeCount = 0, selectedAnimal = null, locked = false;

      const barnsRow = el('div', { class: 'barn-row' });
      const fieldRow = el('div', { class: 'animal-field' });
      ctx.stage.append(barnsRow, fieldRow);

      let barnNodes = [];

      async function placeInBarn(anNode, an, barn) {
        if (locked || barn.classList.contains('filled') || anNode.classList.contains('used')) return;
        if (barn.dataset.id === an.id) {
          barn.classList.add('filled');
          barn.querySelector('.barn-inside').textContent = an.emoji;
          anNode.classList.add('used');
          anNode.classList.remove('selected');
          selectedAnimal = null;
          homeCount++;
          BVH.sfx.correct();
          if (homeCount >= count) {
            locked = true;
            round++;
            ctx.setProgress(round, ROUNDS);
            await ctx.correct(['Các bạn thú về chuồng hết rồi!']);
            next();
          } else {
            BVH.speak(BVH.pick(BVH.PRAISE));
          }
        } else {
          barn.classList.remove('shake');
          void barn.offsetWidth;
          barn.classList.add('shake');
          await ctx.wrong(['Chuồng này không phải của bạn ấy. Bé thử chuồng khác nha!']);
        }
      }

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        homeCount = 0;
        selectedAnimal = null;
        locked = false;
        barnsRow.innerHTML = '';
        fieldRow.innerHTML = '';
        barnNodes = [];

        const picked = BVH.sample(ANIMALS, count);
        const barnOrder = BVH.shuffle(picked);

        barnOrder.forEach((an) => {
          const b = el('div', { class: 'barn', style: `--c:${an.color}`, 'data-id': an.id }, [
            el('div', { class: 'barn-roof' }),
            el('div', { class: 'barn-body' }, [
              el('span', { class: 'barn-ghost', text: an.emoji }),
              el('span', { class: 'barn-inside' }),
            ]),
            el('div', { class: 'barn-label', text: an.name }),
          ]);
          b.addEventListener('click', () => {
            if (selectedAnimal) placeInBarn(selectedAnimal.node, selectedAnimal.an, b);
          });
          barnNodes.push(b);
          barnsRow.append(b);
        });

        picked.forEach((an) => {
          const node = el('div', { class: 'drag-animal', text: an.emoji });
          BVH.draggable(node, {
            onStart() { BVH.sfx.tap(); },
            onTap() {
              if (node.classList.contains('used')) return;
              BVH.sfx.tap();
              fieldRow.querySelectorAll('.drag-animal').forEach((n) => n.classList.remove('selected'));
              node.classList.add('selected');
              selectedAnimal = { node, an };
              BVH.speak(an.name);
            },
            onDrop(x, y) {
              if (node.classList.contains('used')) return;
              for (const b of barnNodes) {
                if (BVH.inside(x, y, b)) {
                  placeInBarn(node, an, b);
                  return;
                }
              }
            },
          });
          fieldRow.append(node);
        });
        ask();
      }

      function ask() {
        const s = BVH.isTouch()
          ? 'Bé kéo từng con vật vào đúng chuồng nha!'
          : 'Bé giữ chuột kéo từng con vật vào đúng chuồng nha!';
        return ctx.speak(s);
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
