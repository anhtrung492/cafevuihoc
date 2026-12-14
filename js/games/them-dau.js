/* Trò chơi: THÊM DẤU – nghe từ, chọn dấu thanh đúng (ca → cá, bo → bò...) */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  const TONES = [
    { id: 'sac', mark: '´', name: 'dấu sắc', color: '#ff8fab' },
    { id: 'huyen', mark: '`', name: 'dấu huyền', color: '#6ec6ff' },
    { id: 'hoi', mark: '̉', label: '?', name: 'dấu hỏi', color: '#ffc93c' },
    { id: 'nga', mark: '~', name: 'dấu ngã', color: '#b79cff' },
    { id: 'nang', mark: '•', name: 'dấu nặng', color: '#7bd389' },
  ];

  const ITEMS = [
    { base: 'ca', word: 'cá', tone: 'sac', phrase: 'con cá', emoji: '🐟' },
    { base: 'ca', word: 'cà', tone: 'huyen', phrase: 'trái cà', emoji: '🍆' },
    { base: 'bo', word: 'bò', tone: 'huyen', phrase: 'con bò', emoji: '🐄' },
    { base: 'ga', word: 'gà', tone: 'huyen', phrase: 'con gà', emoji: '🐔' },
    { base: 'la', word: 'lá', tone: 'sac', phrase: 'chiếc lá', emoji: '🍃' },
    { base: 'tho', word: 'thỏ', tone: 'hoi', phrase: 'con thỏ', emoji: '🐰' },
    { base: 'meo', word: 'mèo', tone: 'huyen', phrase: 'con mèo', emoji: '🐱' },
    { base: 'cho', word: 'chó', tone: 'sac', phrase: 'con chó', emoji: '🐶' },
    { base: 'tao', word: 'táo', tone: 'sac', phrase: 'trái táo', emoji: '🍎' },
    { base: 'rua', word: 'rùa', tone: 'huyen', phrase: 'con rùa', emoji: '🐢' },
    { base: 'khi', word: 'khỉ', tone: 'hoi', phrase: 'con khỉ', emoji: '🐒' },
    { base: 'vit', word: 'vịt', tone: 'nang', phrase: 'con vịt', emoji: '🦆' },
    { base: 'ngua', word: 'ngựa', tone: 'nang', phrase: 'con ngựa', emoji: '🐴' },
    { base: 'mu', word: 'mũ', tone: 'nga', phrase: 'cái mũ', emoji: '👒' },
    { base: 'sua', word: 'sữa', tone: 'nga', phrase: 'hộp sữa', emoji: '🥛' },
  ];

  BVH.registerGame({
    id: 'them-dau',
    island: 'chu',
    title: 'Thêm dấu',
    icon: '✍️',
    start(ctx) {
      const ROUNDS = 5;
      const choiceCount = { mam: 2, choi: 3, la: 5 }[ctx.level];
      const list = BVH.sample(ITEMS, ROUNDS);
      let round = 0, item = null, locked = false;

      const card = el('div', { class: 'tone-card' });
      const row = el('div', { class: 'tone-row' });
      ctx.stage.append(card, row);

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        item = list[round];
        locked = false;

        card.innerHTML = '';
        card.append(
          el('div', { class: 'tone-emoji', text: item.emoji }),
          el('div', { class: 'tone-word', text: item.base })
        );

        const rightTone = TONES.find((t) => t.id === item.tone);
        const others = BVH.sample(TONES.filter((t) => t.id !== item.tone), choiceCount - 1);
        const opts = choiceCount === 5 ? TONES : BVH.shuffle([rightTone, ...others]);

        row.innerHTML = '';
        opts.forEach((t) => {
          const b = el('button', { class: 'tone-btn', style: `--c:${t.color}` }, [
            el('span', { class: 'tone-sym', text: t.label || t.mark }),
            el('span', { class: 'tone-name', text: t.name }),
          ]);
          b.addEventListener('click', () => choose(b, t));
          row.append(b);
        });
        ask();
      }

      function ask() {
        return ctx.speak(['Bé thêm dấu cho từ', item.word, 'nha!', item.phrase + '.']);
      }

      async function choose(b, t) {
        if (locked) return;
        if (t.id === item.tone) {
          locked = true;
          b.classList.add('right');
          const w = card.querySelector('.tone-word');
          w.textContent = item.word;
          w.classList.add('tone-done');
          round++;
          ctx.setProgress(round, ROUNDS);
          await ctx.correct([item.word, 'có', t.name + '.']);
          next();
        } else {
          b.classList.remove('shake');
          void b.offsetWidth;
          b.classList.add('shake');
          await ctx.wrong(['Đó là', t.name + '.', 'Bé thử lại nha!']);
        }
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
