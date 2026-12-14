/* Trò chơi: LÁI XE VỀ NHÀ – dùng phím mũi tên ← ↑ → ↓ (hoặc nút mũi tên trên màn hình) */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  // 0: đường đi, 1: cây/đá chắn, 2: sao thưởng, 3: nhà đích, 9: xuất phát
  const MAPS = {
    mam: [
      [
        [9, 0, 2, 0, 3],
        [1, 1, 1, 1, 1],
      ],
      [
        [9, 0, 2, 1, 1],
        [1, 1, 0, 1, 1],
        [1, 1, 0, 2, 3],
      ],
      [
        [1, 1, 2, 0, 3],
        [1, 1, 0, 1, 1],
        [9, 0, 0, 1, 1],
      ],
    ],
    choi: [
      [
        [9, 0, 2, 1, 1, 1],
        [1, 1, 0, 0, 2, 1],
        [1, 1, 1, 1, 0, 0],
        [1, 1, 1, 1, 1, 3],
      ],
      [
        [1, 1, 1, 2, 0, 3],
        [9, 0, 0, 0, 1, 1],
        [1, 1, 1, 1, 1, 1],
      ],
      [
        [9, 0, 0, 1, 2, 3],
        [1, 1, 0, 1, 0, 1],
        [1, 1, 0, 2, 0, 1],
        [1, 1, 1, 1, 1, 1],
      ],
    ],
    la: [
      [
        [9, 0, 1, 2, 0, 0, 3],
        [1, 0, 1, 0, 1, 1, 1],
        [1, 0, 2, 0, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
      ],
      [
        [9, 0, 2, 0, 0, 1, 1],
        [1, 1, 1, 1, 0, 1, 1],
        [1, 2, 0, 0, 0, 1, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 0, 0, 2, 0, 0, 3],
      ],
      [
        [1, 1, 0, 2, 0, 1, 1],
        [9, 0, 0, 1, 0, 0, 1],
        [1, 1, 1, 1, 1, 0, 1],
        [1, 1, 3, 0, 2, 0, 1],
      ],
    ],
  };

  BVH.registerGame({
    id: 'lai-xe',
    island: 'maytinh',
    title: 'Lái xe về nhà',
    icon: '🚗',
    start(ctx) {
      const maps = MAPS[ctx.level];
      const ROUNDS = maps.length;
      let round = 0, grid = [], rows = 0, cols = 0, cx = 0, cy = 0, facing = 1, locked = false;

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
            const isCar = r === cy && c === cx;
            const cell = el('div', { class: 'road-cell ' + (v === 1 ? 'grass' : 'road') });
            if (v === 1) cell.textContent = (r + c) % 3 === 0 ? '🌳' : ((r + c) % 3 === 1 ? '🌲' : '🌸');
            else if (v === 2) cell.textContent = '⭐';
            else if (v === 3) cell.textContent = '🏠';
            if (isCar) {
              cell.append(el('span', { class: 'car-sprite', style: `transform:scaleX(${facing})`, text: '🚗' }));
            }
            mapEl.append(cell);
          }
        }
      }

      async function move(dx, dy) {
        if (locked) return;
        const nx = cx + dx, ny = cy + dy;
        if (dx < 0) facing = 1; // emoji 🚗 mặc định quay sang trái
        if (dx > 0) facing = -1;
        if (ny < 0 || ny >= rows || nx < 0 || nx >= cols || grid[ny][nx] === 1) {
          BVH.sfx.wrong();
          render();
          return;
        }
        cx = nx; cy = ny;
        if (grid[cy][cx] === 2) {
          grid[cy][cx] = 0;
          BVH.sfx.sparkle();
        } else {
          BVH.sfx.tap();
        }
        render();

        if (grid[cy][cx] === 3) {
          locked = true;
          BVH.sfx.horn();
          round++;
          ctx.setProgress(round, ROUNDS);
          await ctx.correct(['Xe đã về tới nhà rồi!']);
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
        if (round >= ROUNDS) return ctx.finish(3);
        ctx.setProgress(round, ROUNDS);
        locked = false;
        grid = maps[round].map((row) => row.slice());
        rows = grid.length;
        cols = grid[0].length;
        facing = -1;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (grid[r][c] === 9) { cx = c; cy = r; grid[r][c] = 0; }
          }
        }
        render();
        ask();
      }

      function ask() {
        return ctx.speak('Bé bấm phím mũi tên để lái xe về nhà nha!');
      }

      ctx.onRepeat = ask;
      next();
    },
  });
})();
