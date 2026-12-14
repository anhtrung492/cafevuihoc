/* Trò chơi: TÔ CHỮ – dùng ngón tay / chuột tô theo nét chữ có mũi tên chỉ hướng */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  // Các nét mẫu (tọa độ 0..100 trên khung vuông) để hiện mũi tên chỉ hướng & điểm chấm
  const STROKES = {
    o: [[[50, 26], [30, 32], [24, 52], [32, 72], [50, 78], [68, 72], [76, 52], [68, 32], [50, 26]]],
    c: [[[70, 34], [52, 26], [32, 34], [26, 52], [32, 70], [52, 78], [70, 70]]],
    i: [[[50, 34], [50, 78]], [[50, 20], [50, 22]]],
    l: [[[50, 18], [50, 78]]],
    t: [[[50, 20], [50, 74], [62, 78]], [[34, 38], [66, 38]]],
    u: [[[32, 32], [32, 68], [46, 78], [66, 68]], [[68, 32], [68, 78]]],
    v: [[[28, 32], [50, 78], [72, 32]]],
    s: [[[68, 34], [50, 26], [34, 36], [50, 52], [68, 66], [50, 78], [32, 70]]],
    a: [[[64, 36], [48, 28], [30, 40], [28, 62], [44, 76], [64, 68]], [[66, 32], [66, 78]]],
    e: [[[30, 52], [72, 52], [66, 34], [48, 28], [30, 42], [30, 64], [48, 78], [68, 72]]],
    b: [[[32, 18], [32, 78]], [[34, 46], [54, 34], [70, 48], [68, 68], [50, 78], [34, 70]]],
    d: [[[66, 44], [48, 34], [30, 46], [32, 68], [50, 78], [66, 68]], [[68, 18], [68, 78]]],
    đ: [[[66, 44], [48, 34], [30, 46], [32, 68], [50, 78], [66, 68]], [[68, 18], [68, 78]], [[52, 26], [82, 26]]],
    h: [[[32, 18], [32, 78]], [[34, 48], [52, 34], [68, 46], [68, 78]]],
    n: [[[32, 34], [32, 78]], [[34, 46], [52, 34], [68, 46], [68, 78]]],
    m: [[[22, 34], [22, 78]], [[24, 44], [38, 34], [50, 46], [50, 78]], [[52, 44], [66, 34], [78, 46], [78, 78]]],
    p: [[[32, 32], [32, 88]], [[34, 42], [54, 32], [70, 46], [68, 66], [50, 76], [34, 68]]],
    ô: [[[50, 32], [30, 38], [26, 56], [34, 74], [50, 78], [68, 74], [74, 56], [68, 38], [50, 32]], [[38, 22], [50, 12], [62, 22]]],
    ơ: [[[50, 32], [30, 38], [26, 56], [34, 74], [50, 78], [68, 74], [74, 56], [68, 38], [50, 32]], [[72, 24], [80, 34], [72, 44]]],
    ư: [[[30, 34], [30, 68], [44, 78], [64, 68]], [[66, 34], [66, 78]], [[72, 24], [80, 34], [72, 44]]],
    ă: [[[64, 40], [48, 32], [30, 44], [30, 64], [46, 78], [64, 68]], [[66, 36], [66, 78]], [[38, 16], [50, 24], [62, 16]]],
    â: [[[64, 40], [48, 32], [30, 44], [30, 64], [46, 78], [64, 68]], [[66, 36], [66, 78]], [[38, 22], [50, 12], [62, 22]]],
    ê: [[[30, 56], [70, 56], [64, 38], [48, 32], [30, 46], [30, 66], [48, 78], [68, 72]], [[38, 22], [50, 12], [62, 22]]],
    g: [[[64, 40], [48, 30], [30, 44], [32, 64], [48, 74], [64, 64]], [[66, 34], [66, 80], [50, 90], [34, 86]]],
    k: [[[32, 18], [32, 78]], [[68, 34], [34, 56], [68, 78]]],
    q: [[[64, 40], [48, 30], [30, 44], [32, 64], [48, 74], [64, 64]], [[66, 34], [66, 88]]],
    r: [[[36, 34], [36, 78]], [[38, 48], [52, 34], [68, 38]]],
    x: [[[30, 34], [70, 78]], [[70, 34], [30, 78]]],
    y: [[[30, 34], [50, 74]], [[70, 34], [42, 90]]],
  };

  function samplePolyline(pts, step) {
    const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const [x1, y1] = pts[i - 1], [x2, y2] = pts[i];
      const dist = Math.hypot(x2 - x1, y2 - y1);
      const n = Math.max(1, Math.ceil(dist / step));
      for (let k = 1; k <= n; k++) {
        out.push([x1 + ((x2 - x1) * k) / n, y1 + ((y2 - y1) * k) / n]);
      }
    }
    return out;
  }

  BVH.registerGame({
    id: 'to-chu',
    island: 'chu',
    title: 'Tô chữ',
    icon: '✏️',
    start(ctx) {
      const ROUNDS = 4;
      const pools = {
        mam: ['o', 'c', 'i', 'l', 'u', 'v', 't', 'a'],
        choi: ['a', 'b', 'c', 'd', 'đ', 'e', 'h', 'm', 'n', 'o', 'ô', 'ơ', 'u', 'ư'],
        la: Object.keys(STROKES),
      };
      const order = BVH.sample(pools[ctx.level], ROUNDS);
      let round = 0, ch = '', strokes = [], curStroke = 0, pts = [], hitIdx = 0;
      let drawing = false, doneRound = false, color = '#ff8fab';

      const SIZE = 360;
      const canvas = el('canvas', { class: 'trace-canvas', width: SIZE, height: SIZE });
      const g = canvas.getContext('2d');
      const paint = document.createElement('canvas');
      paint.width = SIZE; paint.height = SIZE;
      const pg = paint.getContext('2d');

      const preview = el('div', { class: 'trace-side' });
      const clearBtn = el('button', { class: 'big-btn yellow trace-tool', text: '🔄 Tô lại' });
      const demoBtn = el('button', { class: 'big-btn blue trace-tool', text: '✏️ Xem mẫu' });
      const wrap = el('div', { class: 'trace-layout' }, [
        el('div', { class: 'trace-board' }, [canvas]),
        el('div', { class: 'trace-panel' }, [preview, demoBtn, clearBtn]),
      ]);
      ctx.stage.append(wrap);

      let demoT = -1;
      function px(v) { return (v / 100) * SIZE; }

      function loadStroke(si) {
        curStroke = si;
        pts = samplePolyline(strokes[si], 7);
        hitIdx = 0;
      }

      function render() {
        g.clearRect(0, 0, SIZE, SIZE);
        // Đường kẻ tập viết
        g.strokeStyle = '#d7ecff';
        g.lineWidth = 2;
        [0.25, 0.5, 0.78].forEach((r) => {
          g.beginPath(); g.moveTo(16, SIZE * r); g.lineTo(SIZE - 16, SIZE * r); g.stroke();
        });

        // Vẽ các nét mẫu mờ + nét chấm đứt
        strokes.forEach((st, idx) => {
          g.save();
          g.lineCap = 'round'; g.lineJoin = 'round';
          g.strokeStyle = idx < curStroke ? color : '#e3e8f0';
          g.lineWidth = 28;
          g.beginPath();
          st.forEach(([x, y], i) => (i ? g.lineTo(px(x), px(y)) : g.moveTo(px(x), px(y))));
          g.stroke();

          if (idx === curStroke && !doneRound) {
            g.setLineDash([8, 10]);
            g.strokeStyle = '#ff8fab';
            g.lineWidth = 4;
            g.stroke();
          }
          g.restore();
        });

        // Lớp nét bé đã tô
        g.drawImage(paint, 0, 0);

        // Điểm mục tiêu & mũi tên hướng dẫn nét hiện tại
        if (!doneRound && pts.length) {
          const cur = pts[Math.min(hitIdx, pts.length - 1)];
          const nxt = pts[Math.min(hitIdx + 2, pts.length - 1)];
          // Điểm bắt đầu / kế tiếp
          const pulse = 1 + 0.15 * Math.sin(performance.now() / 180);
          g.save();
          g.fillStyle = '#ffc93c';
          g.strokeStyle = '#fff';
          g.lineWidth = 4;
          g.beginPath();
          g.arc(px(cur[0]), px(cur[1]), 14 * pulse, 0, Math.PI * 2);
          g.fill(); g.stroke();

          // Mũi tên chỉ hướng
          const ang = Math.atan2(nxt[1] - cur[1], nxt[0] - cur[0]);
          if (Math.hypot(nxt[0] - cur[0], nxt[1] - cur[1]) > 0.5) {
            const ax = px(cur[0]) + Math.cos(ang) * 28;
            const ay = px(cur[1]) + Math.sin(ang) * 28;
            g.translate(ax, ay);
            g.rotate(ang);
            g.fillStyle = '#ff6b8b';
            g.beginPath();
            g.moveTo(10, 0); g.lineTo(-8, -8); g.lineTo(-4, 0); g.lineTo(-8, 8);
            g.closePath(); g.fill();
          }
          g.restore();
        }

        // Bút chì minh họa khi bấm "Xem mẫu"
        if (demoT >= 0 && pts.length) {
          const idx = Math.min(pts.length - 1, Math.floor(demoT));
          const [dx, dy] = pts[idx];
          g.font = '38px serif';
          g.fillText('✏️', px(dx) - 6, px(dy) + 8);
          demoT += 0.35;
          if (demoT >= pts.length) demoT = -1;
        }
      }

      function loop() {
        render();
        ctx.raf(loop);
      }

      function canvasPos(e) {
        const r = canvas.getBoundingClientRect();
        return {
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        };
      }

      let lastP = null;
      function onMovePoint(p) {
        if (doneRound) return;
        const tol = ctx.level === 'mam' ? 17 : 14;
        // Kiểm tra xem bé chạm gần đoạn kế tiếp không
        let advanced = false;
        for (let look = 0; look <= 4 && hitIdx + look < pts.length; look++) {
          const [tx, ty] = pts[hitIdx + look];
          if (Math.hypot(p.x - tx, p.y - ty) <= tol) {
            hitIdx = hitIdx + look + 1;
            advanced = true;
            break;
          }
        }
        if (lastP) {
          pg.strokeStyle = color;
          pg.lineWidth = 26;
          pg.lineCap = 'round';
          pg.lineJoin = 'round';
          pg.beginPath();
          pg.moveTo(px(lastP.x), px(lastP.y));
          pg.lineTo(px(p.x), px(p.y));
          pg.stroke();
        }
        lastP = p;
        if (advanced) BVH.sfx.note(hitIdx);

        if (hitIdx >= pts.length) {
          // Xong 1 nét
          pg.save();
          pg.strokeStyle = color; pg.lineWidth = 28; pg.lineCap = 'round'; pg.lineJoin = 'round';
          pg.beginPath();
          strokes[curStroke].forEach(([x, y], i) => (i ? pg.lineTo(px(x), px(y)) : pg.moveTo(px(x), px(y))));
          pg.stroke();
          pg.restore();
          BVH.sfx.sparkle();
          if (curStroke + 1 < strokes.length) {
            loadStroke(curStroke + 1);
            lastP = null;
          } else {
            finishLetter();
          }
        }
      }

      async function finishLetter() {
        doneRound = true;
        drawing = false;
        BVH.store.recordLetter(ch, true);
        round++;
        ctx.setProgress(round, ROUNDS);
        const L = BVH.letter(ch);
        await ctx.correct(['Bé tô xong chữ', L.say, 'rồi!']);
        next();
      }

      canvas.addEventListener('pointerdown', (e) => {
        if (doneRound) return;
        e.preventDefault();
        drawing = true;
        try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* bỏ qua */ }
        const p = canvasPos(e);
        lastP = p;
        onMovePoint(p);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!drawing || doneRound) return;
        onMovePoint(canvasPos(e));
      });
      const stopDraw = () => { drawing = false; lastP = null; };
      canvas.addEventListener('pointerup', stopDraw);
      canvas.addEventListener('pointercancel', stopDraw);

      clearBtn.addEventListener('click', () => {
        BVH.sfx.tap();
        pg.clearRect(0, 0, SIZE, SIZE);
        doneRound = false;
        loadStroke(0);
      });
      demoBtn.addEventListener('click', () => {
        BVH.sfx.tap();
        demoT = 0;
      });

      function next() {
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        ch = order[round];
        strokes = STROKES[ch] || STROKES.o;
        color = BVH.COLORS[round % BVH.COLORS.length];
        doneRound = false;
        demoT = 0;
        pg.clearRect(0, 0, SIZE, SIZE);
        loadStroke(0);
        const L = BVH.letter(ch);
        preview.innerHTML = '';
        preview.append(
          el('div', { class: 'trace-sample', style: `color:${color}`, text: ch }),
          el('div', { class: 'trace-emoji', text: L.emoji }),
          el('div', { class: 'trace-word', text: L.word })
        );
        ask();
      }

      function ask() {
        const L = BVH.letter(ch);
        return ctx.speak(['Bé tô chữ', L.say, 'theo mũi tên nha!']);
      }

      ctx.onRepeat = ask;
      next();
      ctx.raf(loop);
    },
  });
})();
