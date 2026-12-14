/* =========================================================
   Bé Vui Học – BỘ KHUNG TRÒ CHƠI TƯƠNG TÁC (engines.js)
   Chứa các cơ chế chơi thực thụ:
   quiz, flashcard, match, sortOrder, wordBuild, memory,
   spotDiff, puzzle, sudoku, maze, hiddenObj, classify, coding
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;
  const E = (BVH.E = {});

  /* 1. QUIZ – Trắc nghiệm hình ảnh / nghe đọc / bóng đen / lóe nhanh / chọn khác nhóm */
  E.quiz = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'mam',
      start(ctx) {
        const rounds = cfg.rounds || 5;
        const pool = typeof cfg.makeQuestions === 'function' ? cfg.makeQuestions(ctx) : BVH.sample(cfg.questions, Math.min(rounds, cfg.questions.length));
        let idx = 0, locked = false, cur = null;

        const promptBox = el('div', { class: 'eq-prompt' });
        const grid = el('div', { class: 'eq-grid' });
        ctx.stage.append(promptBox, grid);

        function next() {
          if (idx >= pool.length) return ctx.finish(3);
          ctx.setProgress(idx, pool.length);
          locked = false;
          cur = pool[idx];
          promptBox.innerHTML = '';
          grid.innerHTML = '';
          grid.className = 'eq-grid' + (cur.gridClass ? ' ' + cur.gridClass : '');

          if (cur.visualHtml) promptBox.append(el('div', { class: 'eq-vis-html', html: cur.visualHtml }));
          else if (cur.visual) promptBox.append(el('div', { class: 'eq-visual' + (cur.shadow ? ' is-shadow' : '') + (cur.flash ? ' flash-peek' : ''), text: cur.visual }));
          if (cur.qText) promptBox.append(el('div', { class: 'eq-qtext', text: cur.qText }));
          if (cur.enWord) {
            promptBox.append(el('button', {
              class: 'big-btn blue eq-listen-btn',
              text: '🔊 Nghe tiếng Anh',
              on: { click: () => BVH.speakEn(cur.enWord) },
            }));
          }

          const opts = cur.keepOrder ? cur.options : BVH.shuffle(cur.options);
          opts.forEach((opt, i) => {
            const label = typeof opt === 'object' ? opt : { label: String(opt), value: opt };
            const isRight = label.correct === true || (cur.answer != null && label.value === cur.answer);
            const btn = el('button', {
              class: 'eq-opt' + (label.big ? ' big-emoji-opt' : ''),
              style: `--c:${label.color || BVH.COLORS[(i + idx) % BVH.COLORS.length]}`,
            }, [
              label.emoji ? el('span', { class: 'eq-opt-emoji' + (label.shadow ? ' is-shadow' : ''), text: label.emoji }) : null,
              label.svg ? el('span', { class: 'eq-opt-svg', html: label.svg }) : null,
              label.label ? el('span', { class: 'eq-opt-lbl', text: label.label }) : null,
            ]);
            btn.addEventListener('click', () => choose(btn, isRight, label));
            grid.append(btn);
          });

          if (cur.flash) {
            ctx.timeout(() => {
              const v = promptBox.querySelector('.flash-peek');
              if (v) v.classList.add('hidden-peek');
            }, cur.flashMs || 1500);
          }
          ask();
        }

        function ask() {
          if (cur.enWord) {
            BVH.setBubble(cur.say || ('Nghe và chọn: ' + cur.enWord));
            return BVH.speakEn(cur.enWord);
          }
          return ctx.speak(cur.say || cur.qText || cfg.intro || 'Bé chọn đáp án đúng nha!');
        }

        async function choose(btn, ok, label) {
          if (locked) return;
          if (ok) {
            locked = true;
            btn.classList.add('right');
            if (cur.recordNum != null) BVH.store.recordNumber(cur.recordNum, true);
            if (cur.shadow) {
              const v = promptBox.querySelector('.is-shadow');
              if (v) v.classList.remove('is-shadow');
            }
            idx++;
            ctx.setProgress(idx, pool.length);
            if (cur.enCorrect) {
              BVH.sfx.correct();
              await BVH.speakEn(cur.enCorrect);
              await ctx.wait(450);
            } else {
              await ctx.correct(cur.explain || label.explain || null);
            }
            next();
          } else {
            if (cur.recordNum != null) BVH.store.recordNumber(cur.recordNum, false);
            btn.classList.remove('shake');
            void btn.offsetWidth;
            btn.classList.add('shake');
            await ctx.wrong(cur.wrongHint || null);
          }
        }

        ctx.onRepeat = ask;
        next();
      },
    };
  };

  /* 2. FLASHCARD – Thẻ khám phá (Tiếng Anh song ngữ / Khoa học / Hành tinh / Cơ thể) */
  E.flashcard = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'mam',
      start(ctx) {
        const items = cfg.items;
        const goal = Math.min(items.length, cfg.goal || (ctx.level === 'mam' ? 5 : 7));
        const seen = new Set();
        let curIdx = -1;

        const grid = el('div', { class: 'fc-grid' });
        items.forEach((it, i) => {
          const tile = el('button', {
            class: 'fc-tile',
            style: `--c:${it.color || BVH.COLORS[i % BVH.COLORS.length]}`,
            on: { click: () => { BVH.sfx.tap(); open(i); } },
          }, [
            el('span', { class: 'fc-emoji', text: it.emoji }),
            el('span', { class: 'fc-title', text: it.title }),
            it.sub ? el('span', { class: 'fc-sub', text: it.sub }) : null,
          ]);
          grid.append(tile);
        });

        const card = el('div', { class: 'letter-card fc-big-card' });
        const ov = el('div', { class: 'overlay letter-overlay hidden' }, [
          el('button', { class: 'nav-btn', text: '◀', on: { click: () => open((curIdx + items.length - 1) % items.length) } }),
          card,
          el('button', { class: 'nav-btn', text: '▶', on: { click: () => open((curIdx + 1) % items.length) } }),
          el('button', { class: 'close-btn', text: '✖', on: { click: close } }),
        ]);
        ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
        ctx.stage.append(grid, ov);
        ctx.setProgress(0, goal);

        function open(i) {
          curIdx = i;
          const it = items[i];
          const col = it.color || BVH.COLORS[i % BVH.COLORS.length];
          card.innerHTML = '';
          card.style.setProperty('--c', col);
          card.append(
            el('div', { class: 'big-emoji', text: it.emoji }),
            el('div', { class: 'fc-big-title', style: `color:${col}`, text: it.title }),
            it.sub ? el('div', { class: 'fc-big-sub', text: it.sub }) : null,
            it.fact ? el('p', { class: 'fc-fact', text: it.fact }) : null,
            it.en ? el('button', { class: 'big-btn blue', text: '🔊 Đọc lại', on: { click: () => BVH.speakEn(it.en) } }) : null
          );
          card.classList.remove('flip-in');
          void card.offsetWidth;
          card.classList.add('flip-in');
          ov.classList.remove('hidden');
          seen.add(i);
          grid.children[i].classList.add('seen');
          ctx.setProgress(Math.min(seen.size, goal), goal);
          const p = it.en ? BVH.speakEn(it.en) : ctx.speak(it.say || (it.title + '. ' + (it.fact || '')));
          p.then(() => {
            if (seen.size >= goal && !ctx.finished) {
              ctx.timeout(() => { close(); ctx.finish(3); }, 600);
            }
          });
        }
        function close() { ov.classList.add('hidden'); BVH.stopSpeech(); }

        ctx.onRepeat = () => {
          if (curIdx >= 0 && !ov.classList.contains('hidden')) open(curIdx);
          else ctx.speak(cfg.intro || 'Bé chạm vào từng thẻ để khám phá nha!');
        };
        ctx.speak(cfg.intro || 'Bé chạm vào từng thẻ để khám phá nha!');
      },
    };
  };

  /* 3. MATCH – Nối cặp 2 cột bằng dây màu SVG (từ–hình, bóng đen–hình, số–hình) */
  E.match = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'choi',
      start(ctx) {
        const rounds = cfg.rounds || 3;
        const perRound = { mam: 3, choi: 4, la: 4 }[ctx.level];
        let round = 0, selL = null, matched = 0, locked = false;

        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'match-lines');
        const colL = el('div', { class: 'match-col' });
        const colR = el('div', { class: 'match-col' });
        const board = el('div', { class: 'match-board' }, [svg, colL, colR]);
        ctx.stage.append(board);

        const lines = [];
        function redraw() {
          const br = board.getBoundingClientRect();
          svg.setAttribute('viewBox', `0 0 ${br.width} ${br.height}`);
          svg.innerHTML = '';
          lines.forEach(({ l, r, color }) => {
            const lr = l.getBoundingClientRect(), rr = r.getBoundingClientRect();
            const x1 = lr.right - br.left, y1 = lr.top + lr.height / 2 - br.top;
            const x2 = rr.left - br.left, y2 = rr.top + rr.height / 2 - br.top;
            const mx = (x1 + x2) / 2;
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.setAttribute('d', `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`);
            path.setAttribute('stroke', color);
            path.setAttribute('stroke-width', '8');
            path.setAttribute('stroke-linecap', 'round');
            path.setAttribute('fill', 'none');
            svg.appendChild(path);
          });
        }
        ctx.listen(window, 'resize', redraw);

        function next() {
          if (round >= rounds) return ctx.finish(3);
          ctx.setProgress(round, rounds);
          selL = null; matched = 0; locked = false; lines.length = 0;
          svg.innerHTML = ''; colL.innerHTML = ''; colR.innerHTML = '';

          const pool = typeof cfg.makePairs === 'function' ? cfg.makePairs(perRound, ctx) : BVH.sample(cfg.pairs, perRound);
          const rightPool = BVH.shuffle(pool);

          pool.forEach((p, i) => {
            const color = BVH.COLORS[i % BVH.COLORS.length];
            const b = el('button', { class: 'match-card' + (p.leftClass ? ' ' + p.leftClass : ''), style: `--c:${color}`, 'data-k': p.id }, [
              el('span', { class: p.leftShadow ? 'is-shadow' : '', text: p.left }),
            ]);
            b.addEventListener('click', () => {
              if (locked || b.classList.contains('done')) return;
              BVH.sfx.tap();
              colL.querySelectorAll('.match-card').forEach((n) => n.classList.remove('selected'));
              b.classList.add('selected');
              selL = { btn: b, item: p };
              if (p.en) BVH.speakEn(p.en);
              else if (p.sayLeft) BVH.speak(p.sayLeft);
            });
            colL.append(b);
          });

          rightPool.forEach((p) => {
            const b = el('button', { class: 'match-card' + (p.rightClass ? ' ' + p.rightClass : ''), style: '--c:#6ec6ff', 'data-k': p.id }, [
              el('span', { class: p.rightShadow ? 'is-shadow' : '', text: p.right }),
            ]);
            b.addEventListener('click', async () => {
              if (locked || b.classList.contains('done')) return;
              if (!selL) { BVH.sfx.tap(); BVH.speak('Bé chọn ô bên trái trước nha!'); return; }
              if (selL.item.id === p.id) {
                const color = selL.btn.style.getPropertyValue('--c') || '#5cc46f';
                selL.btn.classList.remove('selected'); selL.btn.classList.add('done');
                b.classList.add('done'); b.style.setProperty('--c', color);
                lines.push({ l: selL.btn, r: b, color });
                redraw();
                selL = null; matched++;
                BVH.sfx.correct();
                if (matched >= pool.length) {
                  locked = true; round++; ctx.setProgress(round, rounds);
                  await ctx.correct();
                  next();
                } else BVH.speak(BVH.pick(BVH.PRAISE));
              } else {
                b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
                await ctx.wrong();
              }
            });
            colR.append(b);
          });
          ask();
        }
        function ask() { return ctx.speak(cfg.intro || 'Bé nối hai ô tương ứng với nhau nha!'); }
        ctx.onRepeat = ask;
        next();
      },
    };
  };

  /* 4. SORT ORDER – Kéo/chạm xếp đúng thứ tự (số, câu tiếng Anh, vòng đời, quy trình, câu lệnh) */
  E.sortOrder = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'choi',
      start(ctx) {
        const rounds = typeof cfg.makeRounds === 'function' ? cfg.makeRounds(ctx) : cfg.rounds;
        let rIdx = 0, cur = null, placed = [], locked = false;

        const titleEl = el('div', { class: 'eq-qtext' });
        const slotRow = el('div', { class: 'sort-slots' });
        const tray = el('div', { class: 'sort-tray' });
        ctx.stage.append(titleEl, slotRow, tray);

        function renderSlots() {
          slotRow.innerHTML = '';
          cur.items.forEach((_, i) => {
            const it = placed[i];
            const s = el('div', { class: 'sort-slot' + (it ? ' filled' : '') }, [
              el('span', { class: 'sort-num', text: String(i + 1) }),
              it ? el('span', { class: 'sort-val', text: it.emoji ? it.emoji + (it.label ? ' ' + it.label : '') : it.label }) : el('span', { class: 'slot-ghost', text: '?' }),
            ]);
            slotRow.append(s);
          });
        }

        async function pickItem(item, btn) {
          if (locked || btn.classList.contains('used')) return;
          const nextSlot = placed.length;
          const expected = cur.items[nextSlot];
          if (item.key === expected.key) {
            placed.push(item);
            btn.classList.add('used');
            BVH.sfx.note(nextSlot);
            renderSlots();
            if (placed.length >= cur.items.length) {
              locked = true;
              rIdx++;
              ctx.setProgress(rIdx, rounds.length);
              if (cur.enSentence) {
                BVH.sfx.correct();
                await BVH.speakEn(cur.enSentence);
                await ctx.wait(500);
              } else {
                await ctx.correct(cur.doneSay || null);
              }
              next();
            } else if (item.en) BVH.speakEn(item.en);
          } else {
            btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
            await ctx.wrong('Chưa đúng thứ tự rồi, bé thử lại nha!');
          }
        }

        function next() {
          if (rIdx >= rounds.length) return ctx.finish(3);
          ctx.setProgress(rIdx, rounds.length);
          cur = rounds[rIdx];
          placed = []; locked = false;
          titleEl.textContent = cur.title || '';
          renderSlots();
          tray.innerHTML = '';
          let shuffled = BVH.shuffle(cur.items);
          if (shuffled.every((x, i) => x.key === cur.items[i].key) && shuffled.length > 1) shuffled.reverse();
          shuffled.forEach((it, i) => {
            const b = el('button', {
              class: 'sort-tile',
              style: `--c:${BVH.COLORS[(i + rIdx) % BVH.COLORS.length]}`,
            }, [
              it.emoji ? el('span', { class: 'sort-tile-em', text: it.emoji }) : null,
              it.label ? el('span', { class: 'sort-tile-lb', text: it.label }) : null,
            ]);
            b.addEventListener('click', () => pickItem(it, b));
            tray.append(b);
          });
          ask();
        }
        function ask() { return ctx.speak(cur.say || cfg.intro || 'Bé xếp đúng thứ tự từ 1 đến cuối nha!'); }
        ctx.onRepeat = ask;
        next();
      },
    };
  };

  /* 5. WORD BUILD – Ghép chữ cái tiếng Anh / Điền chữ thiếu / Từ bí mật */
  E.wordBuild = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'choi',
      start(ctx) {
        const list = BVH.sample(cfg.words, Math.min(cfg.rounds || 5, cfg.words.length));
        let idx = 0, cur = null, state = [], locked = false;

        const pic = el('div', { class: 'wb-pic' });
        const slots = el('div', { class: 'wb-slots' });
        const kb = el('div', { class: 'wb-kb' });
        ctx.stage.append(pic, slots, kb);

        function renderSlots() {
          slots.innerHTML = '';
          state.forEach((ch) => {
            slots.append(el('div', { class: 'wb-slot' + (ch ? ' filled' : ''), text: ch || '_' }));
          });
        }

        async function tapLetter(ch, btn) {
          if (locked) return;
          const word = cur.word.toUpperCase();
          if (cfg.mode === 'secret') {
            btn.classList.add('used');
            let hit = false;
            for (let i = 0; i < word.length; i++) {
              if (word[i] === ch) { state[i] = ch; hit = true; }
            }
            if (hit) {
              BVH.sfx.pop();
              renderSlots();
              if (!state.includes('')) {
                locked = true; idx++; ctx.setProgress(idx, list.length);
                BVH.sfx.correct();
                await BVH.speakEn(cur.word);
                await ctx.wait(500);
                next();
              }
            } else {
              BVH.sfx.wrong();
              btn.classList.add('shake');
            }
            return;
          }
          const emptyIdx = state.indexOf('');
          if (emptyIdx < 0) return;
          if (word[emptyIdx] === ch) {
            state[emptyIdx] = ch;
            if (cfg.mode !== 'missing') btn.classList.add('used');
            BVH.sfx.pop();
            renderSlots();
            if (!state.includes('')) {
              locked = true; idx++; ctx.setProgress(idx, list.length);
              BVH.sfx.correct();
              await BVH.speakEn(cur.word);
              await ctx.wait(500);
              next();
            }
          } else {
            btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
            BVH.sfx.wrong();
          }
        }

        function next() {
          if (idx >= list.length) return ctx.finish(3);
          ctx.setProgress(idx, list.length);
          cur = list[idx];
          locked = false;
          const word = cur.word.toUpperCase();

          pic.innerHTML = '';
          pic.append(
            el('span', { class: 'wb-emoji', text: cur.emoji }),
            el('div', { class: 'wb-vi', text: cur.vi }),
            el('button', { class: 'small-btn primary', text: '🔊 Nghe phát âm', on: { click: () => BVH.speakEn(cur.word) } })
          );

          if (cfg.mode === 'missing') {
            const hideIdx = BVH.rand(0, word.length - 1);
            state = word.split('').map((c, i) => (i === hideIdx ? '' : c));
            const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter((c) => c !== word[hideIdx]);
            const choices = BVH.shuffle([word[hideIdx], ...BVH.sample(alpha, 3)]);
            kb.innerHTML = '';
            choices.forEach((c, i) => {
              const b = el('button', { class: 'wb-key', style: `--c:${BVH.COLORS[i % BVH.COLORS.length]}`, text: c });
              b.addEventListener('click', () => tapLetter(c, b));
              kb.append(b);
            });
          } else if (cfg.mode === 'secret') {
            state = word.split('').map(() => '');
            const uniq = [...new Set(word.split(''))];
            const extra = BVH.sample('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter((c) => !uniq.includes(c)), Math.max(4, 10 - uniq.length));
            const choices = BVH.shuffle([...uniq, ...extra]);
            kb.innerHTML = '';
            choices.forEach((c, i) => {
              const b = el('button', { class: 'wb-key', style: `--c:${BVH.COLORS[i % BVH.COLORS.length]}`, text: c });
              b.addEventListener('click', () => tapLetter(c, b));
              kb.append(b);
            });
          } else {
            state = word.split('').map(() => '');
            const extra = ctx.level === 'mam' ? [] : BVH.sample('AEIOUBCDFGHLMNPRST'.split(''), 2);
            const choices = BVH.shuffle([...word.split(''), ...extra]);
            kb.innerHTML = '';
            choices.forEach((c, i) => {
              const b = el('button', { class: 'wb-key', style: `--c:${BVH.COLORS[i % BVH.COLORS.length]}`, text: c });
              b.addEventListener('click', () => tapLetter(c, b));
              kb.append(b);
            });
          }
          renderSlots();
          ask();
        }
        function ask() {
          BVH.setBubble(cfg.intro || ('Ghép từ tiếng Anh: ' + cur.vi));
          return BVH.speakEn(cur.word);
        }
        ctx.onRepeat = ask;
        next();
      },
    };
  };

  /* 6. MEMORY – Lật thẻ tìm cặp giống nhau & Ghi nhớ vị trí */
  E.memory = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'mam',
      start(ctx) {
        const icons = cfg.icons || ['🐶', '🐱', '🐰', '🐻', '🦊', '🐼', '🦁', '🐸', '🦋', '🍎'];
        if (cfg.mode === 'position') {
          const rounds = 4;
          const count = { mam: 4, choi: 6, la: 8 }[ctx.level];
          let round = 0, target = '', locked = true;
          const prompt = el('div', { class: 'eq-qtext' });
          const grid = el('div', { class: 'mem-grid' });
          ctx.stage.append(prompt, grid);

          function next() {
            if (round >= rounds) return ctx.finish(3);
            ctx.setProgress(round, rounds);
            locked = true;
            const picked = BVH.sample(icons, count);
            target = BVH.pick(picked);
            prompt.textContent = '👀 Bé nhớ kỹ vị trí các bạn nha!';
            grid.innerHTML = '';
            const cards = picked.map((em) => {
              const c = el('button', { class: 'mem-card flipped', 'data-em': em }, [
                el('span', { class: 'mem-front', text: em }),
                el('span', { class: 'mem-back', text: '❓' }),
              ]);
              c.addEventListener('click', async () => {
                if (locked || c.classList.contains('flipped')) return;
                c.classList.add('flipped');
                if (em === target) {
                  locked = true; round++; ctx.setProgress(round, rounds);
                  await ctx.correct();
                  next();
                } else {
                  BVH.sfx.wrong();
                  ctx.timeout(() => c.classList.remove('flipped'), 650);
                }
              });
              grid.append(c);
              return c;
            });
            ctx.speak('Bé nhớ kỹ vị trí các hình nha!');
            ctx.timeout(() => {
              cards.forEach((c) => c.classList.remove('flipped'));
              locked = false;
              prompt.textContent = 'Bạn ' + target + ' trốn ở ô nào ta?';
              ctx.speak('Bạn ấy trốn ở ô nào ta? Bé chạm vào ô đúng nha!');
            }, 2600);
          }
          ctx.onRepeat = () => ctx.speak('Bé tìm xem bạn ấy trốn ở ô nào nha!');
          next();
          return;
        }

        // Lật thẻ tìm cặp giống nhau
        const pairCount = { mam: 3, choi: 4, la: 6 }[ctx.level];
        const chosen = BVH.sample(icons, pairCount);
        const deck = BVH.shuffle([...chosen, ...chosen]);
        let openCards = [], matched = 0, busy = false;

        const grid = el('div', { class: 'mem-grid' });
        ctx.stage.append(grid);
        ctx.setProgress(0, pairCount);

        deck.forEach((em) => {
          const card = el('button', { class: 'mem-card', 'data-em': em }, [
            el('span', { class: 'mem-front', text: em }),
            el('span', { class: 'mem-back', text: '⭐' }),
          ]);
          card.addEventListener('click', () => {
            if (busy || card.classList.contains('flipped') || card.classList.contains('matched')) return;
            BVH.sfx.tap();
            card.classList.add('flipped');
            openCards.push(card);
            if (openCards.length === 2) {
              busy = true;
              const [a, b] = openCards;
              if (a.dataset.em === b.dataset.em) {
                BVH.sfx.correct();
                a.classList.add('matched'); b.classList.add('matched');
                openCards = []; busy = false; matched++;
                ctx.setProgress(matched, pairCount);
                if (matched >= pairCount) ctx.timeout(() => ctx.finish(3), 700);
              } else {
                ctx.timeout(() => {
                  a.classList.remove('flipped'); b.classList.remove('flipped');
                  openCards = []; busy = false;
                }, 850);
              }
            }
          });
          grid.append(card);
        });
        ctx.onRepeat = () => ctx.speak('Bé lật hai thẻ giống nhau để tìm cặp nha!');
        ctx.speak('Bé lật hai thẻ giống nhau để tìm cặp nha!');
      },
    };
  };

  /* 7. SPOT DIFF – Tìm điểm khác biệt giữa hai bức tranh */
  E.spotDiff = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'choi',
      start(ctx) {
        const scenes = cfg.scenes;
        let sIdx = 0;
        const wrap = el('div', { class: 'diff-wrap' });
        ctx.stage.append(wrap);

        function loadScene() {
          if (sIdx >= scenes.length) return ctx.finish(3);
          const sc = scenes[sIdx];
          const diffs = sc.items.filter((x) => x.alt);
          const found = new Set();
          ctx.setProgress(0, diffs.length);
          wrap.innerHTML = '';

          function makeBoard(isRight) {
            const b = el('div', { class: 'diff-board', style: `background:${sc.bg}` });
            sc.items.forEach((it, idx) => {
              const sym = isRight && it.alt ? it.alt : it.e;
              const node = el('button', {
                class: 'diff-item',
                style: `left:${it.x}%; top:${it.y}%; font-size:${it.sz || 52}px`,
                text: sym,
                'data-i': String(idx),
              });
              node.addEventListener('click', async () => {
                if (it.alt && !found.has(idx)) {
                  found.add(idx);
                  BVH.sfx.sparkle();
                  wrap.querySelectorAll(`[data-i="${idx}"]`).forEach((n) => n.classList.add('found'));
                  ctx.setProgress(found.size, diffs.length);
                  if (found.size >= diffs.length) {
                    sIdx++;
                    await ctx.correct(['Bé tìm ra hết điểm khác biệt rồi!']);
                    loadScene();
                  } else BVH.speak(BVH.pick(BVH.PRAISE));
                } else if (!it.alt) {
                  BVH.sfx.tap();
                }
              });
              b.append(node);
            });
            return b;
          }
          wrap.append(makeBoard(false), makeBoard(true));
          ctx.speak('Bé tìm ' + BVH.num(diffs.length) + ' điểm khác nhau giữa hai bức tranh nha!');
        }
        ctx.onRepeat = () => ctx.speak('Bé chạm vào điểm khác nhau giữa hai bức tranh nha!');
        loadScene();
      },
    };
  };

  /* 8. PUZZLE – Ghép tranh 2x2 / 3x3 bằng cách đổi vị trí mảnh ghép */
  E.puzzle = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'choi',
      start(ctx) {
        const scenes = cfg.scenes;
        const size = ctx.level === 'la' ? 3 : 2;
        let round = 0, selected = -1, order = [], locked = false;

        const ref = el('div', { class: 'puz-ref' });
        const board = el('div', { class: 'puz-board' });
        ctx.stage.append(el('div', { class: 'puz-layout' }, [board, ref]));

        function makeTileCanvas(svgDataUrl, img, r, c, n) {
          const cv = el('canvas', { width: 150, height: 150, class: 'puz-cv' });
          const g = cv.getContext('2d');
          const sw = img.width / n, sh = img.height / n;
          g.drawImage(img, c * sw, r * sh, sw, sh, 0, 0, 150, 150);
          return cv;
        }

        function loadRound() {
          if (round >= scenes.length) return ctx.finish(3);
          ctx.setProgress(round, scenes.length);
          locked = false; selected = -1;
          const sc = scenes[round];
          const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sc.svg);
          const img = new Image();
          img.onload = () => {
            ref.innerHTML = '';
            ref.append(el('div', { class: 'puz-ref-lbl', text: 'Hình mẫu' }), el('img', { src: url, class: 'puz-ref-img' }));
            const total = size * size;
            order = [...Array(total).keys()];
            do { order = BVH.shuffle(order); } while (order.every((v, i) => v === i));
            render(img, url);
          };
          img.src = url;
          ctx.speak('Bé chạm vào hai mảnh ghép để đổi chỗ cho đúng bức tranh nha!');
        }

        function render(img, url) {
          board.innerHTML = '';
          board.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
          order.forEach((pieceIdx, pos) => {
            const r = Math.floor(pieceIdx / size), c = pieceIdx % size;
            const tile = el('button', { class: 'puz-tile' + (selected === pos ? ' selected' : '') }, [
              makeTileCanvas(url, img, r, c, size),
            ]);
            tile.addEventListener('click', async () => {
              if (locked) return;
              BVH.sfx.tap();
              if (selected < 0) { selected = pos; render(img, url); }
              else if (selected === pos) { selected = -1; render(img, url); }
              else {
                [order[selected], order[pos]] = [order[pos], order[selected]];
                selected = -1;
                render(img, url);
                if (order.every((v, i) => v === i)) {
                  locked = true; round++; ctx.setProgress(round, scenes.length);
                  await ctx.correct(['Bé ghép xong bức tranh rồi!']);
                  loadRound();
                }
              }
            });
            board.append(tile);
          });
        }
        ctx.onRepeat = () => ctx.speak('Bé chạm vào hai mảnh ghép để đổi chỗ cho đúng bức tranh nha!');
        loadRound();
      },
    };
  };

  /* 9. SUDOKU TRẺ EM 4x4 – dùng 4 biểu tượng dễ thương */
  E.sudoku = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'la',
      start(ctx) {
        const syms = ['🍎', '🍌', '🍇', '🍓'];
        const base = [
          [0, 1, 2, 3],
          [2, 3, 0, 1],
          [1, 0, 3, 2],
          [3, 2, 1, 0],
        ];
        const hideCount = { mam: 4, choi: 6, la: 8 }[ctx.level];
        const cells = BVH.sample([...Array(16).keys()], hideCount);
        const gridData = base.map((r) => r.slice());
        cells.forEach((idx) => { gridData[Math.floor(idx / 4)][idx % 4] = -1; });
        let sel = null;

        const board = el('div', { class: 'sudoku-grid' });
        const picker = el('div', { class: 'sudoku-picker' });
        ctx.stage.append(board, picker);
        ctx.setProgress(0, hideCount);

        function filledCount() {
          return cells.filter((idx) => gridData[Math.floor(idx / 4)][idx % 4] >= 0).length;
        }

        function render() {
          board.innerHTML = '';
          for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
              const v = gridData[r][c];
              const isEditable = cells.includes(r * 4 + c);
              const isSel = sel && sel.r === r && sel.c === c;
              const cell = el('button', {
                class: 'sdk-cell' + (isEditable ? ' editable' : ' fixed') + (isSel ? ' selected' : '') + (c === 1 ? ' br' : '') + (r === 1 ? ' bb' : ''),
                text: v >= 0 ? syms[v] : '?',
              });
              if (isEditable) {
                cell.addEventListener('click', () => { BVH.sfx.tap(); sel = { r, c }; render(); });
              }
              board.append(cell);
            }
          }
        }

        syms.forEach((s, val) => {
          const b = el('button', { class: 'pattern-btn', style: `--c:${BVH.COLORS[val * 2]}`, text: s });
          b.addEventListener('click', async () => {
            if (!sel) { BVH.speak('Bé chạm vào ô dấu chấm hỏi trước nha!'); return; }
            const { r, c } = sel;
            if (base[r][c] === val) {
              gridData[r][c] = val;
              sel = null;
              BVH.sfx.correct();
              render();
              const done = filledCount();
              ctx.setProgress(done, hideCount);
              if (done >= hideCount) ctx.timeout(() => ctx.finish(3), 600);
            } else {
              b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
              await ctx.wrong('Hàng hoặc cột này đã có hình đó rồi. Bé chọn hình khác nha!');
            }
          });
          picker.append(b);
        });

        render();
        ctx.onRepeat = () => ctx.speak('Bé điền trái cây còn thiếu sao cho mỗi hàng và mỗi cột không trùng nhau nha!');
        ctx.speak('Bé điền trái cây còn thiếu sao cho mỗi hàng và mỗi cột không trùng nhau nha!');
      },
    };
  };

  /* 10. MAZE – Tìm đường trong mê cung (phím mũi tên + D-pad cảm ứng) */
  E.maze = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'choi',
      start(ctx) {
        const maps = cfg.maps;
        let round = 0, grid = [], rows = 0, cols = 0, cx = 0, cy = 0, locked = false;

        const mapEl = el('div', { class: 'road-grid' });
        const pad = el('div', { class: 'dpad' }, [
          el('span'),
          el('button', { class: 'dpad-btn', text: '⬆️', on: { pointerdown: (e) => { e.preventDefault(); move(0, -1); } } }),
          el('span'),
          el('button', { class: 'dpad-btn', text: '⬅️', on: { pointerdown: (e) => { e.preventDefault(); move(-1, 0); } } }),
          el('button', { class: 'dpad-btn', text: '⬇️', on: { pointerdown: (e) => { e.preventDefault(); move(0, 1); } } }),
          el('button', { class: 'dpad-btn', text: '➡️', on: { pointerdown: (e) => { e.preventDefault(); move(1, 0); } } }),
        ]);
        ctx.stage.append(el('div', { class: 'drive-layout' }, [mapEl, pad]));

        function render() {
          mapEl.innerHTML = '';
          mapEl.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const v = grid[r][c];
              const cell = el('div', { class: 'road-cell ' + (v === 1 ? 'grass' : 'road') });
              if (v === 1) cell.textContent = cfg.wall || '🌳';
              else if (v === 2) cell.textContent = '⭐';
              else if (v === 3) cell.textContent = cfg.goal || '🏁';
              if (r === cy && c === cx) cell.append(el('span', { class: 'car-sprite', text: cfg.hero || '🐰' }));
              mapEl.append(cell);
            }
          }
        }

        async function move(dx, dy) {
          if (locked) return;
          const nx = cx + dx, ny = cy + dy;
          if (ny < 0 || ny >= rows || nx < 0 || nx >= cols || grid[ny][nx] === 1) { BVH.sfx.wrong(); return; }
          cx = nx; cy = ny;
          if (grid[cy][cx] === 2) { grid[cy][cx] = 0; BVH.sfx.sparkle(); } else BVH.sfx.tap();
          render();
          if (grid[cy][cx] === 3) {
            locked = true; round++; ctx.setProgress(round, maps.length);
            await ctx.correct();
            next();
          }
        }

        ctx.listen(window, 'keydown', (e) => {
          if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1, 0); }
          else if (e.key === 'ArrowRight') { e.preventDefault(); move(1, 0); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); move(0, -1); }
          else if (e.key === 'ArrowDown') { e.preventDefault(); move(0, 1); }
        });

        function next() {
          if (round >= maps.length) return ctx.finish(3);
          ctx.setProgress(round, maps.length);
          locked = false;
          grid = maps[round].map((r) => r.slice());
          rows = grid.length; cols = grid[0].length;
          for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (grid[r][c] === 9) { cx = c; cy = r; grid[r][c] = 0; }
          render();
          ctx.speak(cfg.intro || 'Bé dùng phím mũi tên tìm đường ra khỏi mê cung nha!');
        }
        ctx.onRepeat = () => ctx.speak(cfg.intro || 'Bé dùng phím mũi tên tìm đường ra khỏi mê cung nha!');
        next();
      },
    };
  };

  /* 11. HIDDEN OBJECTS – Tìm vật thể ẩn / Tìm vật thể theo yêu cầu */
  E.hiddenObj = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'mam',
      start(ctx) {
        const targets = BVH.sample(cfg.targets, { mam: 4, choi: 5, la: 6 }[ctx.level]);
        const clutter = cfg.clutter || ['🌿', '🌸', '☁️', '🍂', '🪨', '🍄', '🌾', '🌼', '🪵', '🐚', '⭐', '🎈'];
        const found = new Set();

        const bar = el('div', { class: 'hidden-bar' });
        const scene = el('div', { class: 'hidden-scene', style: `background:${cfg.bg || 'linear-gradient(#c8f0ff,#c4f0b4)'}` });
        ctx.stage.append(bar, scene);
        ctx.setProgress(0, targets.length);

        function renderBar() {
          bar.innerHTML = '';
          bar.append(el('span', { class: 'hidden-lbl', text: 'Tìm: ' }));
          targets.forEach((t) => {
            bar.append(el('span', { class: 'hidden-chip' + (found.has(t.e) ? ' done' : ''), text: t.e + ' ' + t.n }));
          });
        }
        renderBar();

        // Đặt đồ vật ngẫu nhiên theo ô lưới không chồng lên nhau
        const totalSlots = 28;
        const slots = BVH.shuffle([...Array(totalSlots).keys()]);
        const allItems = [
          ...targets.map((t) => ({ e: t.e, isTarget: true, n: t.n })),
          ...Array.from({ length: totalSlots - targets.length }, () => ({ e: BVH.pick(clutter), isTarget: false })),
        ];
        allItems.forEach((it, idx) => {
          const sl = slots[idx];
          const col = sl % 7, row = Math.floor(sl / 7);
          const btn = el('button', {
            class: 'hidden-item',
            style: `left:${4 + col * 13.5 + Math.random() * 4}%; top:${8 + row * 22 + Math.random() * 6}%; transform:rotate(${BVH.rand(-18, 18)}deg)`,
            text: it.e,
          });
          btn.addEventListener('click', () => {
            if (it.isTarget && !found.has(it.e)) {
              found.add(it.e);
              btn.classList.add('found');
              BVH.sfx.sparkle();
              renderBar();
              ctx.setProgress(found.size, targets.length);
              if (found.size >= targets.length) ctx.timeout(() => ctx.finish(3), 700);
              else BVH.speak(BVH.pick(BVH.PRAISE));
            } else {
              BVH.sfx.tap();
            }
          });
          scene.append(btn);
        });
        ctx.onRepeat = () => ctx.speak(cfg.intro || 'Bé quan sát kỹ và chạm vào các đồ vật cần tìm nha!');
        ctx.speak(cfg.intro || 'Bé quan sát kỹ và chạm vào các đồ vật cần tìm nha!');
      },
    };
  };

  /* 12. CLASSIFY – Phân loại đồ vật vào đúng giỏ (có tùy chọn tốc độ) */
  E.classify = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'choi',
      start(ctx) {
        const items = BVH.sample(cfg.items, Math.min(cfg.count || 8, cfg.items.length));
        let idx = 0, locked = false;

        const card = el('div', { class: 'cls-card' });
        const bins = el('div', { class: 'cls-bins' });
        ctx.stage.append(card, bins);
        ctx.setProgress(0, items.length);

        cfg.bins.forEach((b) => {
          const binEl = el('button', { class: 'cls-bin', style: `--c:${b.color}` }, [
            el('span', { class: 'cls-bin-em', text: b.emoji }),
            el('span', { class: 'cls-bin-name', text: b.name }),
          ]);
          binEl.addEventListener('click', () => choose(binEl, b.id));
          bins.append(binEl);
        });

        function show() {
          if (idx >= items.length) return ctx.finish(3);
          locked = false;
          const it = items[idx];
          card.innerHTML = '';
          card.append(
            el('div', { class: 'cls-em', text: it.emoji }),
            el('div', { class: 'cls-name', text: it.name })
          );
          card.classList.remove('bounce-in'); void card.offsetWidth; card.classList.add('bounce-in');
        }

        async function choose(binEl, binId) {
          if (locked) return;
          const it = items[idx];
          if (it.bin === binId) {
            locked = true;
            binEl.classList.add('right');
            BVH.sfx.correct();
            idx++;
            ctx.setProgress(idx, items.length);
            ctx.timeout(() => { binEl.classList.remove('right'); show(); }, cfg.fast ? 350 : 650);
          } else {
            binEl.classList.remove('shake'); void binEl.offsetWidth; binEl.classList.add('shake');
            await ctx.wrong('Chưa đúng giỏ rồi, bé thử giỏ khác nha!');
          }
        }

        show();
        ctx.onRepeat = () => ctx.speak(cfg.intro || 'Bé phân loại đồ vật vào đúng giỏ nha!');
        ctx.speak(cfg.intro || 'Bé phân loại đồ vật vào đúng giỏ nha!');
      },
    };
  };

  /* 13. CODING – Lập trình khối lệnh Scratch-Jr (Điều khiển robot, tìm lỗi, giải cứu) */
  E.coding = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'choi',
      start(ctx) {
        const levels = cfg.levels;
        let lvIdx = 0, prog = [], running = false;
        let rx = 0, ry = 0, hasKey = false, grid = [];

        const mapEl = el('div', { class: 'road-grid code-grid' });
        const queueEl = el('div', { class: 'code-queue' });
        const palette = el('div', { class: 'code-palette' });
        const runBtn = el('button', { class: 'big-btn green code-run', text: '▶ Chạy chương trình' });
        const clearBtn = el('button', { class: 'big-btn yellow code-clear', text: '🔄 Xóa lệnh' });

        const DIRS = [
          { id: 'U', label: '⬆️ Lên', dx: 0, dy: -1, color: '#6ec6ff' },
          { id: 'D', label: '⬇️ Xuống', dx: 0, dy: 1, color: '#ff8fab' },
          { id: 'L', label: '⬅️ Trái', dx: -1, dy: 0, color: '#ffc93c' },
          { id: 'R', label: '➡️ Phải', dx: 1, dy: 0, color: '#7bd389' },
        ];
        DIRS.forEach((d) => {
          palette.append(el('button', {
            class: 'code-block',
            style: `--c:${d.color}`,
            text: d.label,
            on: {
              click: () => {
                if (running || prog.length >= 12) return;
                BVH.sfx.tap();
                prog.push(d.id);
                renderQueue();
              },
            },
          }));
        });

        ctx.stage.append(
          el('div', { class: 'code-layout' }, [
            mapEl,
            el('div', { class: 'code-side' }, [
              el('div', { class: 'code-sec-title', text: '1. Chạm khối lệnh để ghép:' }),
              palette,
              el('div', { class: 'code-sec-title', text: '2. Chương trình của bé (chạm khối để xóa):' }),
              queueEl,
              el('div', { class: 'code-actions' }, [runBtn, clearBtn]),
            ]),
          ])
        );

        function resetPos() {
          const lv = levels[lvIdx];
          grid = lv.map.map((r) => r.slice());
          hasKey = false;
          for (let r = 0; r < grid.length; r++) {
            for (let c = 0; c < grid[0].length; c++) {
              if (grid[r][c] === 9) { rx = c; ry = r; grid[r][c] = 0; }
            }
          }
        }

        function renderMap() {
          const rows = grid.length, cols = grid[0].length;
          mapEl.innerHTML = '';
          mapEl.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const v = grid[r][c];
              const cell = el('div', { class: 'road-cell ' + (v === 1 ? 'grass' : 'road') });
              if (v === 1) cell.textContent = cfg.wall || '🪨';
              else if (v === 2) cell.textContent = '🔑';
              else if (v === 3) cell.textContent = cfg.goal || '🏁';
              if (r === ry && c === rx) cell.append(el('span', { class: 'car-sprite', text: cfg.hero || '🤖' }));
              mapEl.append(cell);
            }
          }
        }

        function renderQueue(activeIdx) {
          queueEl.innerHTML = '';
          if (!prog.length) {
            queueEl.append(el('span', { class: 'queue-empty', text: 'Chưa có lệnh nào...' }));
            return;
          }
          prog.forEach((id, i) => {
            const d = DIRS.find((x) => x.id === id);
            const b = el('button', {
              class: 'code-chip' + (activeIdx === i ? ' running' : ''),
              style: `--c:${d.color}`,
              text: `${i + 1}. ${d.label}`,
              on: {
                click: () => {
                  if (running) return;
                  BVH.sfx.whoosh();
                  prog.splice(i, 1);
                  renderQueue();
                },
              },
            });
            queueEl.append(b);
          });
        }

        clearBtn.addEventListener('click', () => {
          if (running) return;
          BVH.sfx.tap();
          prog = [];
          resetPos();
          renderMap();
          renderQueue();
        });

        runBtn.addEventListener('click', async () => {
          if (running || !prog.length) return;
          running = true;
          resetPos();
          renderMap();
          const needKey = levels[lvIdx].needKey;

          for (let i = 0; i < prog.length; i++) {
            if (!ctx.alive) return;
            renderQueue(i);
            const d = DIRS.find((x) => x.id === prog[i]);
            const nx = rx + d.dx, ny = ry + d.dy;
            if (ny < 0 || ny >= grid.length || nx < 0 || nx >= grid[0].length || grid[ny][nx] === 1) {
              BVH.sfx.wrong();
              await ctx.wrong('Ối, robot đụng tường rồi! Bé sửa lại khối lệnh nha!');
              resetPos(); renderMap(); renderQueue(); running = false;
              return;
            }
            rx = nx; ry = ny;
            if (grid[ry][rx] === 2) { grid[ry][rx] = 0; hasKey = true; BVH.sfx.sparkle(); }
            else BVH.sfx.tap();
            renderMap();
            await ctx.wait(420);

            if (grid[ry][rx] === 3 && (!needKey || hasKey)) {
              lvIdx++;
              ctx.setProgress(lvIdx, levels.length);
              await ctx.correct(['Robot đã hoàn thành nhiệm vụ!']);
              running = false;
              loadLevel();
              return;
            }
          }
          await ctx.wrong(needKey && !hasKey ? 'Robot cần lấy chìa khóa trước rồi mới về đích nha!' : 'Chưa tới đích rồi! Bé thêm hoặc sửa lệnh nha!');
          resetPos(); renderMap(); renderQueue(); running = false;
        });

        function loadLevel() {
          if (lvIdx >= levels.length) return ctx.finish(3);
          ctx.setProgress(lvIdx, levels.length);
          const lv = levels[lvIdx];
          prog = lv.buggy ? lv.buggy.slice() : [];
          resetPos();
          renderMap();
          renderQueue();
          ctx.speak(lv.say || cfg.intro || 'Bé ghép các khối lệnh rồi bấm Chạy chương trình nha!');
        }
        ctx.onRepeat = () => ctx.speak((levels[lvIdx] && levels[lvIdx].say) || cfg.intro || 'Bé ghép các khối lệnh rồi bấm Chạy chương trình nha!');
        loadLevel();
      },
    };
  };
})();
