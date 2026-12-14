/* =========================================================
   Bé Vui Học – BỘ KHUNG SÁNG TẠO, PHẢN XẠ & KỸ NĂNG (engines-art.js)
   Gồm: coloring, freeDraw, colorByNumber, connectDots, sceneBuilder,
   dressUp, characterMaker, storyMaker, miniGameMaker, whackMole,
   catchFruit, simonSays, schulte, runner, trafficCross, scienceLab,
   shopMoney, tidyRoom
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;
  const E = BVH.E;

  const PALETTE = ['#ff595e', '#ff924c', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ff8fab', '#4dd4c6', '#8d5524', '#ffffff'];

  /* 14. COLORING – Bé tập tô màu (chạm vùng SVG để tô) & Tô màu theo số */
  E.coloring = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'mam',
      start(ctx) {
        const pics = cfg.pics;
        let pIdx = 0, curColor = PALETTE[0], curNum = 1;
        const svgWrap = el('div', { class: 'paint-svg-wrap' });
        const palEl = el('div', { class: 'paint-palette' });
        const doneBtn = el('button', { class: 'big-btn green', text: '✨ Xong tranh này!' });
        ctx.stage.append(el('div', { class: 'paint-layout' }, [svgWrap, el('div', { class: 'paint-tools' }, [palEl, doneBtn])]));

        function renderPalette(pic) {
          palEl.innerHTML = '';
          const cols = cfg.byNumber ? pic.legend : PALETTE.map((c, i) => ({ n: i + 1, color: c }));
          curColor = cols[0].color; curNum = cols[0].n;
          cols.forEach((item, i) => {
            const b = el('button', {
              class: 'swatch' + (i === 0 ? ' active' : ''),
              style: `background:${item.color}`,
              text: cfg.byNumber ? String(item.n) : '',
              on: {
                click: () => {
                  BVH.sfx.tap();
                  curColor = item.color; curNum = item.n;
                  palEl.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
                  b.classList.add('active');
                },
              },
            });
            palEl.append(b);
          });
        }

        function loadPic() {
          if (pIdx >= pics.length) return ctx.finish(3);
          ctx.setProgress(pIdx, pics.length);
          const pic = pics[pIdx];
          renderPalette(pic);
          svgWrap.innerHTML = pic.svg;
          svgWrap.querySelectorAll('[data-paint]').forEach((region) => {
            region.style.cursor = 'pointer';
            region.addEventListener('click', () => {
              if (cfg.byNumber) {
                const need = parseInt(region.getAttribute('data-num'), 10);
                if (need !== curNum) {
                  BVH.sfx.wrong();
                  BVH.speak('Ô này là số ' + BVH.num(need) + '. Bé chọn màu số ' + BVH.num(need) + ' nha!');
                  return;
                }
              }
              region.setAttribute('fill', curColor);
              BVH.sfx.pop();
            });
          });
          ctx.speak(cfg.byNumber ? 'Bé chọn đúng màu theo số rồi chạm vào hình để tô nha!' : 'Bé chọn màu bên phải rồi chạm vào hình để tô màu nha!');
        }

        doneBtn.addEventListener('click', async () => {
          pIdx++; ctx.setProgress(pIdx, pics.length);
          await ctx.correct(['Tranh bé tô đẹp quá!']);
          loadPic();
        });
        ctx.onRepeat = () => ctx.speak(cfg.byNumber ? 'Bé chọn màu theo số để tô nha!' : 'Bé chọn màu rồi chạm vào hình để tô nha!');
        loadPic();
      },
    };
  };

  /* 15. FREE DRAW – Vẽ tranh tự do trên HTML5 Canvas */
  E.freeDraw = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'mam',
      start(ctx) {
        let color = PALETTE[0], size = 14, stamp = '', drawing = false, strokes = 0;
        const cv = el('canvas', { class: 'draw-canvas', width: 640, height: 420 });
        const g = cv.getContext('2d');
        g.fillStyle = '#ffffff'; g.fillRect(0, 0, 640, 420);

        const pal = el('div', { class: 'paint-palette' });
        PALETTE.forEach((c, i) => {
          const b = el('button', {
            class: 'swatch' + (i === 0 ? ' active' : ''),
            style: `background:${c}`,
            on: { click: () => { stamp = ''; color = c; pal.querySelectorAll('.swatch').forEach((x) => x.classList.remove('active')); b.classList.add('active'); BVH.sfx.tap(); } },
          });
          pal.append(b);
        });

        const stamps = el('div', { class: 'stamp-row' }, ['⭐', '🌸', '🌈', '🦋', '☀️', '❤️'].map((em) =>
          el('button', {
            class: 'small-btn',
            text: em,
            on: { click: () => { stamp = em; BVH.sfx.tap(); } },
          })
        ));
        const clearBtn = el('button', { class: 'small-btn', text: '🧹 Xóa bảng', on: { click: () => { g.fillStyle = '#fff'; g.fillRect(0, 0, 640, 420); BVH.sfx.whoosh(); } } });
        const doneBtn = el('button', { class: 'big-btn green', text: '🎉 Khoe tranh!', on: () => {} });
        doneBtn.addEventListener('click', () => ctx.finish(3));

        ctx.stage.append(el('div', { class: 'paint-layout' }, [cv, el('div', { class: 'paint-tools' }, [pal, stamps, clearBtn, doneBtn])]));
        ctx.setProgress(0, 5);

        function pos(e) {
          const r = cv.getBoundingClientRect();
          return { x: ((e.clientX - r.left) / r.width) * 640, y: ((e.clientY - r.top) / r.height) * 420 };
        }
        cv.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          const p = pos(e);
          if (stamp) {
            g.font = '48px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
            g.fillText(stamp, p.x, p.y);
            BVH.sfx.pop();
            strokes++; ctx.setProgress(Math.min(strokes, 5), 5);
            return;
          }
          drawing = true;
          try { cv.setPointerCapture(e.pointerId); } catch (err) {}
          g.beginPath(); g.moveTo(p.x, p.y);
          g.strokeStyle = color; g.lineWidth = size; g.lineCap = 'round'; g.lineJoin = 'round';
        });
        cv.addEventListener('pointermove', (e) => {
          if (!drawing) return;
          const p = pos(e);
          g.lineTo(p.x, p.y); g.stroke();
        });
        const end = () => { if (drawing) { drawing = false; strokes++; ctx.setProgress(Math.min(strokes, 5), 5); } };
        cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
        ctx.onRepeat = () => ctx.speak('Bé chọn màu hoặc hình dán rồi vẽ bức tranh thật đẹp nha!');
        ctx.speak('Bé chọn màu hoặc hình dán rồi vẽ bức tranh thật đẹp nha!');
      },
    };
  };

  /* 16. CONNECT DOTS – Vẽ hình bằng nét chấm 1 → 2 → 3 ... */
  E.connectDots = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'choi',
      start(ctx) {
        const shapes = cfg.shapes;
        let sIdx = 0, cur = 0;
        const cv = el('canvas', { class: 'dots-canvas', width: 420, height: 360 });
        const g = cv.getContext('2d');
        ctx.stage.append(cv);

        function draw(done) {
          const sh = shapes[sIdx];
          g.clearRect(0, 0, 420, 360);
          g.fillStyle = '#ffffff'; g.fillRect(0, 0, 420, 360);
          if (done) {
            g.fillStyle = sh.fill || '#ffe599';
            g.beginPath();
            sh.pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
            g.closePath(); g.fill();
          }
          if (cur > 0) {
            g.strokeStyle = '#ff6b8b'; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round';
            g.beginPath();
            for (let i = 0; i <= Math.min(cur, sh.pts.length - 1); i++) {
              const [x, y] = sh.pts[i];
              if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
            }
            if (done) g.closePath();
            g.stroke();
          }
          sh.pts.forEach(([x, y], i) => {
            const isNext = !done && i === cur;
            g.fillStyle = i < cur ? '#5cc46f' : (isNext ? '#ffc93c' : '#6ec6ff');
            g.beginPath(); g.arc(x, y, isNext ? 22 : 17, 0, Math.PI * 2); g.fill();
            g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
            g.fillStyle = '#333'; g.font = 'bold 18px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
            g.fillText(String(i + 1), x, y);
          });
        }

        cv.addEventListener('pointerdown', async (e) => {
          const sh = shapes[sIdx];
          if (!sh || cur >= sh.pts.length) return;
          const r = cv.getBoundingClientRect();
          const x = ((e.clientX - r.left) / r.width) * 420;
          const y = ((e.clientY - r.top) / r.height) * 360;
          const [tx, ty] = sh.pts[cur];
          if (Math.hypot(x - tx, y - ty) < 38) {
            BVH.sfx.note(cur);
            BVH.speak(BVH.num(cur + 1));
            cur++;
            if (cur >= sh.pts.length) {
              draw(true);
              sIdx++; ctx.setProgress(sIdx, shapes.length);
              await ctx.correct(['Hiện ra ' + sh.name + ' rồi!']);
              if (sIdx >= shapes.length) ctx.finish(3);
              else { cur = 0; draw(false); }
            } else draw(false);
          }
        });

        ctx.setProgress(0, shapes.length);
        draw(false);
        ctx.onRepeat = () => ctx.speak('Bé chạm lần lượt các chấm tròn từ số một để vẽ hình nha!');
        ctx.speak('Bé chạm lần lượt các chấm tròn từ số một để vẽ hình nha!');
      },
    };
  };

  /* 17. SCENE BUILDER – Thiết kế nhà / khu vườn / thành phố / trang trí / Tangram / Xếp khối / Phối đồ / Nhân vật */
  E.sceneBuilder = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: cfg.levelHint || 'mam',
      start(ctx) {
        let count = 0;
        const goal = cfg.goal || 5;
        const board = el('div', { class: 'builder-canvas', style: `background:${cfg.bg}` });
        if (cfg.baseEmoji) board.append(el('div', { class: 'builder-base', text: cfg.baseEmoji }));
        if (cfg.guideSvg) board.append(el('div', { class: 'builder-guide', html: cfg.guideSvg }));

        const tray = el('div', { class: 'builder-tray' });
        cfg.parts.forEach((pt) => {
          const b = el('button', { class: 'builder-part' }, [
            pt.svg ? el('span', { class: 'part-svg', html: pt.svg }) : el('span', { class: 'part-em', text: pt.e }),
            pt.n ? el('span', { class: 'part-nm', text: pt.n }) : null,
          ]);
          b.addEventListener('click', () => {
            BVH.sfx.pop();
            const item = el('div', {
              class: 'placed-sticker builder-item',
              style: `left:${BVH.rand(20, 80)}%; top:${BVH.rand(25, 78)}%; transform:translate(-50%,-50%)`,
            }, [pt.svg ? el('span', { class: 'placed-svg', html: pt.svg }) : document.createTextNode(pt.e)]);
            let sl = parseFloat(item.style.left), st = parseFloat(item.style.top), rot = 0;
            BVH.draggable(item, {
              customMove: true,
              onStart() { sl = parseFloat(item.style.left); st = parseFloat(item.style.top); BVH.sfx.tap(); },
              onMove(cx, cy, dx, dy) {
                const r = board.getBoundingClientRect();
                item.style.left = Math.max(6, Math.min(94, sl + (dx / r.width) * 100)) + '%';
                item.style.top = Math.max(8, Math.min(92, st + (dy / r.height) * 100)) + '%';
              },
              onTap() {
                if (cfg.rotatable) { rot = (rot + 45) % 360; item.style.transform = `translate(-50%,-50%) rotate(${rot}deg)`; BVH.sfx.tap(); }
              },
            });
            board.append(item);
            count++;
            ctx.setProgress(Math.min(count, goal), goal);
          });
          tray.append(b);
        });

        const clearBtn = el('button', { class: 'small-btn', text: '🧹 Xếp lại', on: { click: () => { board.querySelectorAll('.builder-item').forEach((n) => n.remove()); count = 0; ctx.setProgress(0, goal); } } });
        const doneBtn = el('button', { class: 'big-btn green', text: '✨ Hoàn thành!' });
        doneBtn.addEventListener('click', () => {
          if (count === 0) { BVH.speak('Bé chọn vài món dán lên tranh trước nha!'); return; }
          ctx.finish(3);
        });

        ctx.stage.append(board, tray, el('div', { class: 'builder-actions' }, [clearBtn, doneBtn]));
        ctx.setProgress(0, goal);
        ctx.onRepeat = () => ctx.speak(cfg.intro);
        ctx.speak(cfg.intro);
      },
    };
  };

  /* 18. DRESS UP / CHARACTER MAKER – Phối quần áo & Tạo nhân vật hoạt hình */
  E.customizer = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'mam',
      start(ctx) {
        const chosen = cfg.slots.map((s) => 0);
        let changes = 0;
        const preview = el('div', { class: 'custom-preview' });
        const controls = el('div', { class: 'custom-controls' });
        const doneBtn = el('button', { class: 'big-btn green', text: '🎉 Đẹp quá, xong rồi!' });
        doneBtn.addEventListener('click', () => ctx.finish(3));
        ctx.stage.append(el('div', { class: 'custom-layout' }, [preview, el('div', { class: 'custom-right' }, [controls, doneBtn])]));
        ctx.setProgress(0, cfg.slots.length);

        function renderPreview() {
          preview.innerHTML = cfg.render(chosen.map((idx, s) => cfg.slots[s].options[idx]));
        }

        cfg.slots.forEach((slot, sIdx) => {
          const row = el('div', { class: 'custom-row' }, [
            el('span', { class: 'custom-lbl', text: slot.name }),
            ...slot.options.map((opt, oIdx) =>
              el('button', {
                class: 'custom-opt' + (oIdx === 0 ? ' active' : ''),
                style: opt.color ? `background:${opt.color}` : '',
                text: opt.label || opt.e || '',
                on: {
                  click: (e) => {
                    BVH.sfx.pop();
                    chosen[sIdx] = oIdx;
                    row.querySelectorAll('.custom-opt').forEach((b) => b.classList.remove('active'));
                    e.currentTarget.classList.add('active');
                    changes++;
                    ctx.setProgress(Math.min(changes, cfg.slots.length), cfg.slots.length);
                    renderPreview();
                  },
                },
              })
            ),
          ]);
          controls.append(row);
        });
        renderPreview();
        ctx.onRepeat = () => ctx.speak(cfg.intro);
        ctx.speak(cfg.intro);
      },
    };
  };

  /* 19. STORY MAKER – Tạo câu chuyện tương tác */
  E.storyMaker = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'choi',
      start(ctx) {
        const steps = [
          { q: 'Chọn nhân vật chính:', opts: [{ e: '🐰', t: 'Thỏ Trắng' }, { e: '🤖', t: 'Robot Nhỏ' }, { e: '🦖', t: 'Khủng Long' }] },
          { q: 'Chọn nơi phiêu lưu:', opts: [{ e: '🌳', t: 'khu rừng xanh' }, { e: '🌊', t: 'đại dương bao la' }, { e: '🚀', t: 'vũ trụ đầy sao' }] },
          { q: 'Chọn bạn đồng hành:', opts: [{ e: '🐱', t: 'Mèo Mướp' }, { e: '🦋', t: 'Bướm Xinh' }, { e: '🐶', t: 'Cún Con' }] },
          { q: 'Chọn điều kỳ diệu xảy ra:', opts: [{ e: '🌈', t: 'tìm thấy cầu vồng phát sáng' }, { e: '🎂', t: 'mở tiệc bánh kem thật vui' }, { e: '🎁', t: 'tìm thấy kho báu ngôi sao' }] },
        ];
        const picked = [];
        let idx = 0;
        const wrap = el('div', { class: 'story-wrap' });
        ctx.stage.append(wrap);

        function renderStep() {
          ctx.setProgress(idx, steps.length);
          wrap.innerHTML = '';
          if (idx >= steps.length) {
            const [hero, place, friend, event] = picked;
            const story = `Ngày xửa ngày xưa, ${hero.t} đi đến ${place.t} cùng với ${friend.t}. Hai bạn cùng nhau ${event.t} và cười thật tươi!`;
            wrap.append(
              el('div', { class: 'story-stage' }, [
                el('div', { class: 'story-emojis', text: `${hero.e} ${friend.e} ${place.e} ${event.e}` }),
                el('p', { class: 'story-text', text: story }),
                el('button', { class: 'big-btn green', text: '⭐ Tuyệt quá!', on: { click: () => ctx.finish(3) } }),
              ])
            );
            ctx.speak(story);
            return;
          }
          const st = steps[idx];
          wrap.append(
            el('div', { class: 'eq-qtext', text: st.q }),
            el('div', { class: 'eq-grid' }, st.opts.map((o, i) =>
              el('button', {
                class: 'eq-opt',
                style: `--c:${BVH.COLORS[i * 2]}`,
                on: { click: () => { BVH.sfx.pop(); picked.push(o); idx++; renderStep(); } },
              }, [el('span', { class: 'eq-opt-emoji', text: o.e }), el('span', { class: 'eq-opt-lbl', text: o.t })])
            ))
          );
          ctx.speak(st.q);
        }
        ctx.onRepeat = () => ctx.speak(steps[idx] ? steps[idx].q : 'Câu chuyện của bé hay quá!');
        renderStep();
      },
    };
  };

  /* 20. MINI GAME MAKER – Xây dựng trò chơi đơn giản rồi CHƠI LUÔN! */
  E.miniGameMaker = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'la',
      start(ctx) {
        let hero = '🐱', target = '⭐', bg = 'linear-gradient(#bde7ff,#d7f9c4)';
        const wrap = el('div', { class: 'story-wrap' });
        ctx.stage.append(wrap);
        ctx.setProgress(0, 2);

        function showBuilder() {
          wrap.innerHTML = '';
          const hRow = el('div', { class: 'custom-row' }, [
            el('span', { class: 'custom-lbl', text: 'Nhân vật:' }),
            ...['🐱', '🤖', '🚀', '🦄'].map((e) => el('button', { class: 'custom-opt' + (e === hero ? ' active' : ''), text: e, on: { click: () => { hero = e; BVH.sfx.tap(); showBuilder(); } } })),
          ]);
          const tRow = el('div', { class: 'custom-row' }, [
            el('span', { class: 'custom-lbl', text: 'Vật cần bắt:' }),
            ...['⭐', '🍎', '💎', '🍩'].map((e) => el('button', { class: 'custom-opt' + (e === target ? ' active' : ''), text: e, on: { click: () => { target = e; BVH.sfx.tap(); showBuilder(); } } })),
          ]);
          const bRow = el('div', { class: 'custom-row' }, [
            el('span', { class: 'custom-lbl', text: 'Nền:' }),
            ...[['🌻 Đồng cỏ', 'linear-gradient(#bde7ff,#b9f1b0)'], ['🌊 Biển', 'linear-gradient(#7dd3fc,#2563eb)'], ['🚀 Vũ trụ', 'linear-gradient(#312e81,#1e1b4b)']].map(([n, v]) =>
              el('button', { class: 'small-btn' + (v === bg ? ' primary' : ''), text: n, on: { click: () => { bg = v; BVH.sfx.tap(); showBuilder(); } } })
            ),
          ]);
          const playBtn = el('button', { class: 'big-btn green', text: '▶ Chơi thử trò chơi của bé!', on: { click: startPlay } });
          wrap.append(el('div', { class: 'eq-qtext', text: 'Thiết kế trò chơi của riêng bé:' }), hRow, tRow, bRow, playBtn);
        }

        function startPlay() {
          ctx.setProgress(1, 2);
          wrap.innerHTML = '';
          let score = 0, hx = 50;
          const goal = 6;
          const arena = el('div', { class: 'catch-arena', style: `background:${bg}` });
          const player = el('div', { class: 'catch-player', style: 'left:50%', text: hero });
          arena.append(player);
          wrap.append(arena);
          ctx.setProgress(0, goal);
          ctx.speak('Bé di chuyển nhân vật để bắt đồ vật nha!');

          const drops = [];
          arena.addEventListener('pointermove', (e) => {
            const r = arena.getBoundingClientRect();
            hx = Math.max(8, Math.min(92, ((e.clientX - r.left) / r.width) * 100));
            player.style.left = hx + '%';
          });
          ctx.listen(window, 'keydown', (e) => {
            if (e.key === 'ArrowLeft') hx = Math.max(8, hx - 7);
            if (e.key === 'ArrowRight') hx = Math.min(92, hx + 7);
            player.style.left = hx + '%';
          });

          ctx.interval(() => {
            if (score >= goal || drops.length >= 4) return;
            const x = BVH.rand(10, 90);
            const node = el('div', { class: 'catch-drop', style: `left:${x}%; top:-8%`, text: target });
            arena.append(node);
            drops.push({ x, y: -6, node });
          }, 1100);

          function tick() {
            for (let i = drops.length - 1; i >= 0; i--) {
              const d = drops[i];
              d.y += 0.9;
              d.node.style.top = d.y + '%';
              if (d.y > 76 && d.y < 92 && Math.abs(d.x - hx) < 12) {
                d.node.remove(); drops.splice(i, 1);
                score++; BVH.sfx.sparkle(); ctx.setProgress(score, goal);
                if (score >= goal) { ctx.finish(3); return; }
              } else if (d.y > 98) { d.node.remove(); drops.splice(i, 1); }
            }
            ctx.raf(tick);
          }
          ctx.raf(tick);
        }

        showBuilder();
        ctx.onRepeat = () => ctx.speak('Bé chọn nhân vật, vật phẩm và nền rồi bấm Chơi thử nha!');
        ctx.speak('Bé chọn nhân vật, vật phẩm và nền rồi bấm Chơi thử nha!');
      },
    };
  };

  /* 21. WHACK A MOLE – Đập chuột nhanh */
  E.whackMole = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'mam',
      start(ctx) {
        const goal = { mam: 8, choi: 10, la: 12 }[ctx.level];
        const showMs = { mam: 1700, choi: 1300, la: 950 }[ctx.level];
        let hits = 0;
        const grid = el('div', { class: 'mole-grid' });
        const holes = [];
        for (let i = 0; i < 9; i++) {
          const mole = el('span', { class: 'mole-face', text: '🐹' });
          const hole = el('button', { class: 'mole-hole' }, [mole]);
          hole.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            if (!hole.classList.contains('up') || hits >= goal) return;
            hole.classList.remove('up');
            hole.classList.add('bonked');
            setTimeout(() => hole.classList.remove('bonked'), 300);
            hits++; BVH.sfx.pop(); ctx.setProgress(hits, goal);
            if (hits >= goal) ctx.timeout(() => ctx.finish(3), 500);
          });
          holes.push(hole);
          grid.append(hole);
        }
        ctx.stage.append(grid);
        ctx.setProgress(0, goal);

        ctx.interval(() => {
          if (hits >= goal) return;
          const h = BVH.pick(holes);
          h.classList.add('up');
          ctx.timeout(() => h.classList.remove('up'), showMs);
        }, Math.round(showMs * 0.72));
        ctx.onRepeat = () => ctx.speak('Bé chạm thật nhanh vào bạn chuột nhô lên nha!');
        ctx.speak('Bé chạm thật nhanh vào bạn chuột nhô lên nha!');
      },
    };
  };

  /* 22. CATCH FRUIT – Bắt trái cây rơi */
  E.catchFruit = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'mam',
      start(ctx) {
        const goal = { mam: 8, choi: 10, la: 12 }[ctx.level];
        const speed = { mam: 0.65, choi: 0.9, la: 1.2 }[ctx.level];
        let caught = 0, bx = 50;
        const fruits = ['🍎', '🍊', '🍌', '🍓', '🍇', '🥭'];
        const arena = el('div', { class: 'catch-arena', style: 'background:linear-gradient(#bde7ff 0 80%,#9ce38a 80% 100%)' });
        const basket = el('div', { class: 'catch-player', style: 'left:50%', text: '🧺' });
        arena.append(basket);
        ctx.stage.append(arena);
        ctx.setProgress(0, goal);

        const moveTo = (x) => { bx = Math.max(8, Math.min(92, x)); basket.style.left = bx + '%'; };
        arena.addEventListener('pointermove', (e) => {
          const r = arena.getBoundingClientRect();
          moveTo(((e.clientX - r.left) / r.width) * 100);
        });
        arena.addEventListener('pointerdown', (e) => {
          const r = arena.getBoundingClientRect();
          moveTo(((e.clientX - r.left) / r.width) * 100);
        });
        ctx.listen(window, 'keydown', (e) => {
          if (e.key === 'ArrowLeft') moveTo(bx - 8);
          if (e.key === 'ArrowRight') moveTo(bx + 8);
        });

        const drops = [];
        ctx.interval(() => {
          if (caught >= goal || drops.length >= 4) return;
          const x = BVH.rand(10, 90);
          const node = el('div', { class: 'catch-drop', style: `left:${x}%; top:-8%`, text: BVH.pick(fruits) });
          arena.append(node);
          drops.push({ x, y: -6, node });
        }, 1150);

        function tick() {
          for (let i = drops.length - 1; i >= 0; i--) {
            const d = drops[i];
            d.y += speed;
            d.node.style.top = d.y + '%';
            if (d.y > 75 && d.y < 92 && Math.abs(d.x - bx) < 13) {
              d.node.remove(); drops.splice(i, 1);
              caught++; BVH.sfx.pop(); ctx.setProgress(caught, goal);
              if (caught >= goal) { ctx.finish(3); return; }
            } else if (d.y > 98) { d.node.remove(); drops.splice(i, 1); }
          }
          ctx.raf(tick);
        }
        ctx.raf(tick);
        ctx.onRepeat = () => ctx.speak('Bé di chuyển giỏ hứng trái cây rơi xuống nha!');
        ctx.speak('Bé di chuyển giỏ hứng trái cây rơi xuống nha!');
      },
    };
  };

  /* 23. SIMON SAYS – Ghi nhớ chuỗi màu & Phản xạ theo âm thanh */
  E.simonSays = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'choi',
      start(ctx) {
        const pads = cfg.pads || [
          { id: 0, color: '#ff595e', emoji: '🔴', label: 'Đỏ', note: 0 },
          { id: 1, color: '#ffca3a', emoji: '🟡', label: 'Vàng', note: 2 },
          { id: 2, color: '#1982c4', emoji: '🔵', label: 'Xanh dương', note: 4 },
          { id: 3, color: '#5cc46f', emoji: '🟢', label: 'Xanh lá', note: 7 },
        ];
        const maxLen = { mam: 3, choi: 4, la: 5 }[ctx.level];
        let seq = [], step = 0, showing = true;

        const grid = el('div', { class: 'simon-grid' });
        const btns = pads.map((p) => {
          const b = el('button', { class: 'simon-pad', style: `--c:${p.color}` }, [
            el('span', { class: 'simon-em', text: p.emoji }),
            el('span', { class: 'simon-lb', text: p.label }),
          ]);
          b.addEventListener('click', () => press(p.id));
          grid.append(b);
          return b;
        });
        ctx.stage.append(grid);
        ctx.setProgress(0, maxLen);

        async function flash(id) {
          btns[id].classList.add('lit');
          BVH.sfx.note(pads[id].note);
          if (cfg.audioCue) BVH.speak(pads[id].label);
          await ctx.wait(500);
          btns[id].classList.remove('lit');
          await ctx.wait(220);
        }

        async function playSeq() {
          showing = true;
          await ctx.wait(450);
          for (const id of seq) { if (!ctx.alive) return; await flash(id); }
          step = 0; showing = false;
        }

        async function press(id) {
          if (showing) return;
          btns[id].classList.add('lit');
          BVH.sfx.note(pads[id].note);
          ctx.timeout(() => btns[id].classList.remove('lit'), 240);
          if (id === seq[step]) {
            step++;
            if (step >= seq.length) {
              ctx.setProgress(seq.length, maxLen);
              if (seq.length >= maxLen) { ctx.timeout(() => ctx.finish(3), 500); return; }
              BVH.sfx.correct();
              seq.push(BVH.rand(0, pads.length - 1));
              playSeq();
            }
          } else {
            BVH.sfx.wrong();
            await ctx.wrong('Chưa đúng thứ tự rồi. Bé xem lại chuỗi màu nha!');
            playSeq();
          }
        }

        seq = [BVH.rand(0, pads.length - 1)];
        ctx.onRepeat = playSeq;
        ctx.speak(cfg.intro || 'Bé xem kỹ đèn sáng theo thứ tự rồi bấm lại cho đúng nha!').then(() => playSeq());
      },
    };
  };

  /* 24. SCHULTE – Nhấn số theo thứ tự 1 → 9 / 12 */
  E.schulte = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'choi',
      start(ctx) {
        const total = { mam: 6, choi: 9, la: 12 }[ctx.level];
        let nextNum = 1;
        const nums = BVH.shuffle(Array.from({ length: total }, (_, i) => i + 1));
        const grid = el('div', { class: 'schulte-grid', style: `grid-template-columns:repeat(${total <= 6 ? 3 : (total === 9 ? 3 : 4)}, 1fr)` });
        ctx.stage.append(grid);
        ctx.setProgress(0, total);

        nums.forEach((n, i) => {
          const b = el('button', { class: 'number-btn schulte-btn', style: `--c:${BVH.COLORS[i % BVH.COLORS.length]}`, text: String(n) });
          b.addEventListener('click', () => {
            if (n === nextNum) {
              b.classList.add('used');
              BVH.sfx.note(n - 1);
              BVH.speak(BVH.num(n));
              ctx.setProgress(n, total);
              nextNum++;
              if (nextNum > total) ctx.timeout(() => ctx.finish(3), 700);
            } else {
              b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
              BVH.sfx.wrong();
            }
          });
          grid.append(b);
        });
        ctx.onRepeat = () => ctx.speak('Bé bấm các số theo thứ tự từ một đến ' + BVH.num(total) + ' nha!');
        ctx.speak('Bé bấm các số theo thứ tự từ một đến ' + BVH.num(total) + ' nha!');
      },
    };
  };

  /* 25. RUNNER – Tránh chướng ngại vật (nhảy qua chướng ngại vật) */
  E.runner = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'choi',
      start(ctx) {
        const goal = { mam: 5, choi: 7, la: 9 }[ctx.level];
        let cleared = 0, jumping = false, obsX = 105, scored = false;
        const scene = el('div', { class: 'key-scene' });
        const hero = el('div', { class: 'runner-hero', text: '🐰' });
        const obs = el('div', { class: 'runner-obs', style: 'left:105%', text: '🪨' });
        scene.append(hero, obs, el('div', { class: 'key-ground' }));
        const jumpBtn = el('button', { class: 'big-btn blue', text: '⬆️ Nhảy lên! (Space)' });
        ctx.stage.append(scene, jumpBtn);
        ctx.setProgress(0, goal);

        function jump() {
          if (jumping) return;
          jumping = true;
          BVH.sfx.jump();
          hero.classList.add('jumping');
          ctx.timeout(() => { hero.classList.remove('jumping'); jumping = false; }, 680);
        }
        jumpBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); jump(); });
        scene.addEventListener('pointerdown', (e) => { e.preventDefault(); jump(); });
        ctx.listen(window, 'keydown', (e) => { if (e.code === 'Space' || e.key === 'ArrowUp') { e.preventDefault(); jump(); } });

        const speed = { mam: 0.65, choi: 0.85, la: 1.05 }[ctx.level];
        function tick() {
          obsX -= speed;
          obs.style.left = obsX + '%';
          if (obsX < 28 && obsX > 16 && !jumping) {
            BVH.sfx.wrong();
            obsX = 108; scored = false;
          }
          if (obsX < 14 && !scored) {
            scored = true; cleared++;
            BVH.sfx.sparkle();
            ctx.setProgress(cleared, goal);
            if (cleared >= goal) { ctx.finish(3); return; }
          }
          if (obsX < -10) { obsX = 108; scored = false; obs.textContent = BVH.pick(['🪨', '🪵', '🌵']); }
          ctx.raf(tick);
        }
        ctx.raf(tick);
        ctx.onRepeat = () => ctx.speak('Bé bấm nút nhảy để thỏ tránh cục đá nha!');
        ctx.speak('Bé bấm nút nhảy để thỏ tránh cục đá nha!');
      },
    };
  };

  /* 26. TRAFFIC CROSS – Qua đường an toàn theo đèn giao thông */
  E.trafficCross = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'mam',
      start(ctx) {
        const rounds = 4;
        let round = 0, light = 'red', locked = false;
        const lamp = el('div', { class: 'traffic-lamp' }, [
          el('span', { class: 't-bulb red on' }),
          el('span', { class: 't-bulb yellow' }),
          el('span', { class: 't-bulb green' }),
        ]);
        const road = el('div', { class: 'cross-road' }, [
          el('div', { class: 'cross-kid', text: '🧒' }),
          el('div', { class: 'cross-car', text: '🚗' }),
        ]);
        const walkBtn = el('button', { class: 'big-btn green', text: '🚶 Bước qua đường' });
        const waitBtn = el('button', { class: 'big-btn yellow', text: '✋ Đứng chờ' });
        ctx.stage.append(el('div', { class: 'cross-top' }, [lamp, road]), el('div', { class: 'key-pad-row' }, [waitBtn, walkBtn]));

        function setLight(l) {
          light = l;
          lamp.querySelectorAll('.t-bulb').forEach((b) => b.classList.remove('on'));
          lamp.querySelector('.t-bulb.' + l).classList.add('on');
          road.classList.toggle('cars-stop', l === 'green');
        }

        function next() {
          if (round >= rounds) return ctx.finish(3);
          ctx.setProgress(round, rounds);
          locked = false;
          road.querySelector('.cross-kid').classList.remove('crossed');
          setLight(round % 2 === 0 ? 'red' : 'green');
          ctx.speak(light === 'red' ? 'Đèn đang màu đỏ! Bé nên đứng chờ hay đi qua đường?' : 'Đèn người đi bộ màu xanh rồi! Xe đã dừng, bé qua đường hay đứng chờ?');
        }

        async function decide(action) {
          if (locked) return;
          const ok = (light === 'green' && action === 'walk') || (light === 'red' && action === 'wait');
          if (ok) {
            locked = true;
            if (action === 'walk') road.querySelector('.cross-kid').classList.add('crossed');
            round++; ctx.setProgress(round, rounds);
            await ctx.correct(light === 'green' ? 'Đèn xanh mới qua đường nha!' : 'Đèn đỏ mình đứng chờ cho an toàn!');
            next();
          } else {
            await ctx.wrong(light === 'red' ? 'Đèn đỏ có xe chạy nguy hiểm lắm, bé đứng chờ nha!' : 'Đèn xanh rồi, bé bước qua đường đi nào!');
          }
        }
        walkBtn.addEventListener('click', () => decide('walk'));
        waitBtn.addEventListener('click', () => decide('wait'));
        ctx.onRepeat = () => ctx.speak('Bé nhìn màu đèn giao thông để chọn đứng chờ hoặc qua đường nha!');
        next();
      },
    };
  };

  /* 27. SCIENCE LAB – Thí nghiệm khoa học đơn giản (Pha màu · Chìm nổi · Nam châm) */
  E.scienceLab = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'choi',
      start(ctx) {
        const exps = [
          { q: 'Pha màu Đỏ 🔴 + Vàng 🟡 ra màu gì ta?', vis: '🔴 + 🟡 = ❓', opts: [{ emoji: '🟠', label: 'Cam', correct: true }, { emoji: '🟢', label: 'Xanh lá' }, { emoji: '🟣', label: 'Tím' }], ok: 'Đỏ trộn vàng ra màu cam!' },
          { q: 'Pha màu Xanh dương 🔵 + Vàng 🟡 ra màu gì?', vis: '🔵 + 🟡 = ❓', opts: [{ emoji: '🟢', label: 'Xanh lá', correct: true }, { emoji: '🟠', label: 'Cam' }, { emoji: '🔴', label: 'Đỏ' }], ok: 'Xanh dương trộn vàng ra màu xanh lá!' },
          { q: 'Thả cục đá 🪨 vào nước: đá chìm hay nổi?', vis: '💧 🪨 💧', opts: [{ emoji: '⬇️', label: 'Chìm xuống', correct: true }, { emoji: '⬆️', label: 'Nổi lên' }], ok: 'Cục đá nặng nên chìm xuống đáy nước!' },
          { q: 'Thả chiếc lá 🍃 vào nước: lá chìm hay nổi?', vis: '💧 🍃 💧', opts: [{ emoji: '⬆️', label: 'Nổi lên', correct: true }, { emoji: '⬇️', label: 'Chìm xuống' }], ok: 'Chiếc lá nhẹ nên nổi trên mặt nước!' },
          { q: 'Nam châm 🧲 hút được vật nào?', vis: '🧲 ❓', opts: [{ emoji: '📎', label: 'Kẹp sắt', correct: true }, { emoji: '🪵', label: 'Khúc gỗ' }, { emoji: '🧻', label: 'Giấy' }], ok: 'Nam châm hút được đồ bằng sắt!' },
        ];
        const inner = E.quiz({
          id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon,
          questions: exps.map((e) => ({ visual: e.vis, qText: e.q, say: e.q, options: e.opts, explain: e.ok })),
        });
        inner.start(ctx);
      },
    };
  };

  /* 28. SHOP MONEY – Phân loại tiền / Tập đi siêu thị (chọn món & trả tiền xu) */
  E.shopMoney = function (cfg) {
    return {
      id: cfg.id, island: cfg.island, title: cfg.title, icon: cfg.icon, levelHint: 'la',
      start(ctx) {
        const rounds = 4;
        const catalog = [
          { e: '🍎', n: 'Trái táo', price: 2 },
          { e: '🥛', n: 'Hộp sữa', price: 3 },
          { e: '🍞', n: 'Bánh mì', price: 4 },
          { e: '🍦', n: 'Cây kem', price: 5 },
          { e: '🧸', n: 'Gấu bông', price: 6 },
          { e: '🍌', n: 'Trái chuối', price: 2 },
        ];
        let round = 0, item = null, paid = 0, locked = false;

        const shelf = el('div', { class: 'shop-shelf' });
        const tray = el('div', { class: 'shop-paid' });
        const coins = el('div', { class: 'shop-coins' });
        const payBtn = el('button', { class: 'big-btn green', text: '✔ Trả tiền!' });
        const resetBtn = el('button', { class: 'small-btn', text: '🔄 Lấy lại xu' });
        ctx.stage.append(shelf, tray, coins, el('div', { class: 'builder-actions' }, [resetBtn, payBtn]));

        [1, 2, 5].forEach((v, i) => {
          coins.append(el('button', {
            class: 'coin-btn',
            style: `--c:${BVH.COLORS[i * 2]}`,
            text: `🪙 ${v} xu`,
            on: { click: () => { if (locked) return; paid += v; BVH.sfx.pop(); renderPaid(); } },
          }));
        });
        resetBtn.addEventListener('click', () => { paid = 0; BVH.sfx.tap(); renderPaid(); });

        function renderPaid() {
          tray.textContent = `Tiền bé đã bỏ: ${paid} xu (Cần: ${item.price} xu)`;
        }

        function next() {
          if (round >= rounds) return ctx.finish(3);
          ctx.setProgress(round, rounds);
          locked = false; paid = 0;
          item = catalog[round % catalog.length];
          shelf.innerHTML = '';
          shelf.append(
            el('div', { class: 'shop-em', text: item.e }),
            el('div', { class: 'shop-tag', text: `${item.n} · Giá ${item.price} xu` })
          );
          renderPaid();
          ctx.speak(`${item.n} giá ${BVH.num(item.price)} xu. Bé bỏ đúng ${BVH.num(item.price)} xu để mua nha!`);
        }

        payBtn.addEventListener('click', async () => {
          if (locked) return;
          if (paid === item.price) {
            locked = true; round++; ctx.setProgress(round, rounds);
            await ctx.correct(['Cảm ơn bé đã trả đúng tiền!']);
            next();
          } else if (paid < item.price) {
            await ctx.wrong('Chưa đủ xu rồi. Bé bỏ thêm xu nha!');
          } else {
            paid = 0; renderPaid();
            await ctx.wrong('Nhiều xu quá rồi. Bé bỏ lại cho đúng nha!');
          }
        });
        ctx.onRepeat = () => ctx.speak(`Món này giá ${BVH.num(item.price)} xu. Bé bỏ đủ số xu nha!`);
        next();
      },
    };
  };
})();
