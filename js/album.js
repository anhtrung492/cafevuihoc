/* =========================================================
   Bé Vui Học – ALBUM STICKER CỦA BÉ (album.js)
   Đủ 3 sao nhận 1 hộp quà sticker → mở quà → dán & kéo sắp xếp!
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  BVH.showAlbum = function (autoPromptGift) {
    const p = BVH.store.profile();
    const stickerMap = {};
    BVH.STICKERS.forEach((s) => { stickerMap[s.id] = s; });

    const canvas = el('div', { class: 'album-canvas scene-' + p.album.scene });
    const trash = el('div', { class: 'album-trash hidden', text: '🗑️ Thả vào đây để gỡ' });
    const tray = el('div', { class: 'sticker-tray' });
    const giftArea = el('div', { class: 'album-gift-area' });

    function renderGiftBar() {
      giftArea.innerHTML = '';
      const gifts = BVH.store.availableGifts();
      const total = BVH.STICKERS.length;
      const owned = p.stickers.length;
      if (gifts > 0) {
        const btn = el('button', {
          class: 'big-btn yellow gift-pulse album-open-btn',
          on: { click: openGiftBox },
        }, [`🎁 Mở quà Sticker! (${gifts})`]);
        giftArea.append(btn);
      } else if (owned >= total) {
        giftArea.append(el('span', { class: 'album-status', text: '👑 Bé đã sưu tầm đủ ' + total + '/' + total + ' sticker!' }));
      } else {
        const need = BVH.store.starsToNextGift();
        giftArea.append(el('span', { class: 'album-status', text: `⭐ Cần thêm ${need} sao để nhận quà sticker mới (${owned}/${total})` }));
      }
    }

    function openGiftBox() {
      const s = BVH.store.unlockRandomSticker();
      if (!s) return;
      BVH.sfx.gift();
      BVH.confetti(45);
      const ov = el('div', { class: 'overlay' }, [
        el('div', { class: 'reward-card gift-reveal-card' }, [
          el('div', { class: 'gift-big-emoji', text: s.emoji }),
          el('h2', { text: 'Chúc mừng bé!' }),
          el('p', { text: 'Bé nhận được sticker: ' + s.name }),
          el('div', { class: 'reward-actions' }, [
            el('button', {
              class: 'big-btn green',
              on: {
                click: () => {
                  BVH.sfx.pop();
                  ov.remove();
                  BVH.store.placeSticker(s.id);
                  renderAll();
                },
              },
            }, ['✨ Dán lên Album luôn!']),
          ]),
        ]),
      ]);
      document.querySelector('.screen').append(ov);
      BVH.speak(['Chúc mừng bé! Bé nhận được sticker mới nha!']);
    }

    function renderPlaced() {
      canvas.className = 'album-canvas scene-' + p.album.scene;
      canvas.innerHTML = '';
      // Trang trí nền theo cảnh
      const decor = {
        meadow: ['☁️', '☀️', '🌸', '🌼', '🌿'],
        ocean: ['🫧', '🪸', '🐚', '⭐', '🌊'],
        space: ['✨', '🌙', '🪐', '⭐', '☄️'],
      }[p.album.scene] || [];
      decor.forEach((d, i) => {
        canvas.append(el('span', {
          class: 'scene-decor',
          text: d,
          style: `left:${10 + i * 20}%; top:${i % 2 === 0 ? 10 : 78}%`,
        }));
      });

      if (!p.album.placed.length) {
        canvas.append(el('div', { class: 'album-empty', text: p.stickers.length ? '👆 Chạm vào sticker bên dưới để dán lên đây nha!' : '⭐ Chơi trò chơi để kiếm sao và mở quà sticker nha!' }));
      }

      p.album.placed.forEach((item) => {
        const s = stickerMap[item.stickerId];
        if (!s) return;
        const node = el('div', {
          class: 'placed-sticker',
          text: s.emoji,
          title: s.name,
          style: `left:${item.x}%; top:${item.y}%; transform:translate(-50%,-50%) rotate(${item.rot || 0}deg)`,
        });
        let startLeft = item.x, startTop = item.y;
        BVH.draggable(node, {
          customMove: true,
          onStart() {
            startLeft = item.x;
            startTop = item.y;
            trash.classList.remove('hidden');
            BVH.sfx.tap();
          },
          onMove(cx, cy, dx, dy) {
            const r = canvas.getBoundingClientRect();
            const nx = Math.max(5, Math.min(95, startLeft + (dx / r.width) * 100));
            const ny = Math.max(7, Math.min(93, startTop + (dy / r.height) * 100));
            node.style.left = nx + '%';
            node.style.top = ny + '%';
            trash.classList.toggle('hot', BVH.inside(cx, cy, trash));
          },
          onDrop(cx, cy) {
            trash.classList.add('hidden');
            trash.classList.remove('hot');
            if (BVH.inside(cx, cy, trash)) {
              BVH.sfx.whoosh();
              BVH.store.removePlaced(item.uid);
              renderPlaced();
            } else {
              const nx = parseFloat(node.style.left);
              const ny = parseFloat(node.style.top);
              BVH.store.moveSticker(item.uid, nx, ny);
              BVH.sfx.pop();
            }
          },
          onTap() {
            BVH.sfx.sparkle();
            node.classList.remove('bounce-in');
            void node.offsetWidth;
            node.classList.add('bounce-in');
            BVH.setBubble(s.name + '!');
          },
        });
        canvas.append(node);
      });
      canvas.append(trash);
    }

    function renderTray() {
      tray.innerHTML = '';
      BVH.STICKERS.forEach((s) => {
        const owned = p.stickers.includes(s.id);
        const btn = el('button', {
          class: 'tray-sticker' + (owned ? ' owned' : ' locked'),
          title: owned ? 'Chạm để dán ' + s.name : 'Chưa mở khóa',
          on: {
            click: () => {
              if (!owned) {
                BVH.sfx.wrong();
                BVH.speak('Bé chơi thêm trò chơi để nhận sao và mở sticker này nha!');
                return;
              }
              BVH.sfx.pop();
              BVH.store.placeSticker(s.id);
              renderPlaced();
            },
          },
        }, [el('span', { class: 'tray-emoji', text: s.emoji }), !owned ? el('span', { class: 'tray-lock', text: '🔒' }) : null]);
        tray.append(btn);
      });
    }

    function renderAll() {
      renderGiftBar();
      renderPlaced();
      renderTray();
    }

    const sceneBtns = el('div', { class: 'scene-switcher' }, BVH.ALBUM_SCENES.map((sc) =>
      el('button', {
        class: 'scene-btn' + (p.album.scene === sc.id ? ' active' : ''),
        on: {
          click: (e) => {
            BVH.sfx.tap();
            BVH.store.setScene(sc.id);
            sceneBtns.querySelectorAll('.scene-btn').forEach((b) => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            renderPlaced();
          },
        },
      }, [sc.icon + ' ' + sc.name])
    ));

    const screen = el('div', { class: 'screen album-screen' }, [
      el('div', { class: 'top-bar' }, [
        el('button', { class: 'icon-btn', title: 'Về bản đồ', text: '🗺️', on: { click: () => { BVH.sfx.tap(); BVH.showMap(); } } }),
        BVH.mascotBubble('Album sticker của ' + p.name + '!', true),
        el('div', { class: 'star-badge' }, ['⭐ ', String(p.stars)]),
      ]),
      el('div', { class: 'album-controls' }, [giftArea, sceneBtns]),
      canvas,
      tray,
    ]);

    renderAll();
    BVH.mount(screen);

    if (autoPromptGift && BVH.store.availableGifts() > 0) {
      BVH.speak('Bé bấm vào hộp quà để mở sticker mới nha!');
    } else {
      BVH.speak('Đây là album sticker của bé! Bé chạm vào sticker để dán lên hình nha!');
    }
  };
})();
