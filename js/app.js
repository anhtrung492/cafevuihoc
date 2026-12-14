/* =========================================================
   Bé Vui Học – CÁC MÀN HÌNH (app.js)
   Màn chào (chọn hồ sơ bé) → Bản đồ 4 đảo → Đảo (23 trò chơi)
   Album Sticker & Khu Phụ Huynh (khóa phụ huynh, hồ sơ, thống kê)
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  function starBadge() {
    return el('div', { class: 'star-badge', title: 'Số sao bé đã có' }, ['⭐ ', String(BVH.store.profile().stars)]);
  }
  function levelBadge() {
    const p = BVH.store.profile();
    const L = BVH.LEVELS[p.level];
    return el('div', { class: 'level-badge' }, [p.avatar + ' ' + p.name + ' · ' + L.icon + ' ' + L.name]);
  }
  function musicBtn() {
    const b = el('button', {
      class: 'icon-btn music-btn',
      title: 'Bật / tắt nhạc nền',
      text: BVH.store.data.settings.bgm ? '🎵' : '🔇',
      on: {
        click: () => {
          const on = BVH.bgm.toggle();
          b.textContent = on ? '🎵' : '🔇';
          BVH.sfx.tap();
        },
      },
    });
    return b;
  }

  /* ---------------- Màn chào ---------------- */
  BVH.showWelcome = function () {
    const profiles = BVH.store.data.profiles;
    const active = BVH.store.profile();
    const notice = el('p', { class: 'voice-notice hidden' });

    const profileBar = el('div', { class: 'profile-bar' });
    profiles.forEach((p) => {
      const L = BVH.LEVELS[p.level];
      profileBar.append(
        el('button', {
          class: 'profile-pill' + (p.id === active.id ? ' active' : ''),
          on: {
            click: () => {
              BVH.unlockAudio();
              BVH.sfx.tap();
              BVH.store.setProfile(p.id);
              BVH.showWelcome();
            },
          },
        }, [
          el('span', { class: 'profile-av', text: p.avatar }),
          el('span', { class: 'profile-nm', text: p.name }),
          el('span', { class: 'profile-lv', text: L.icon }),
        ])
      );
    });

    const activeTitle = BVH.store.activeTitleObj();
    const coreIslands = BVH.ISLANDS.filter((x) => x.group === 'core');
    const previewStrip = el('div', { class: 'welcome-islands-strip' }, coreIslands.map((isl) =>
      el('button', {
        class: 'welcome-island-dot',
        style: `--c:${isl.color}`,
        title: isl.name,
        on: {
          click: () => {
            BVH.unlockAudio();
            BVH.sfx.tap();
            BVH.resetPlayTimer();
            BVH.showIsland(isl.id, true);
          },
        },
      }, [
        BVH.img(isl.img, isl.emoji, 'mini-island-thumb'),
        el('span', { class: 'mini-island-lbl', text: isl.name.replace('Đảo ', '') }),
      ])
    ));

    const screen = el('div', { class: 'screen welcome' }, [
      el('div', { class: 'welcome-card' }, [
        el('h1', { class: 'title' }, [
          ...'Bé Vui Học'.split('').map((c, i) =>
            el('span', { style: `color:${BVH.COLORS[i % BVH.COLORS.length]}; animation-delay:${i * 0.08}s`, text: c })
          ),
        ]),
        el('div', { class: 'welcome-hero' }, [
          el('span', { class: 'hero-spark s1', text: '✨' }),
          el('span', { class: 'hero-spark s2', text: '⭐' }),
          BVH.img('assets/images/mascot.jpg', '🦉', 'welcome-mascot'),
        ]),
        previewStrip,
        profileBar,
        el('div', { class: 'welcome-title-badge', text: `${activeTitle.icon} ${activeTitle.name} · ${BVH.store.petStageEmoji()} ${active.pet.name} (Lv.${active.pet.level})` }),
        el('button', {
          class: 'big-btn play-btn',
          on: {
            click: () => {
              BVH.unlockAudio();
              BVH.sfx.tap();
              BVH.resetPlayTimer();
              BVH.showMap(true);
            },
          },
        }, ['▶ Chơi nào!']),
        notice,
      ]),
      el('div', { class: 'welcome-footer' }, [
        BVH.holdButton(
          '👪 Phụ huynh (chạm hoặc giữ 3 giây)',
          () => BVH.showParent(),
          3000,
          () => BVH.openParentGate(() => BVH.showParent())
        ),
      ]),
    ]);
    BVH.mount(screen);

    setTimeout(() => {
      if (!BVH.voice.hasRecorded() && !BVH.voice.list().length) {
        notice.textContent = 'Máy này chưa có giọng đọc tiếng Việt. Nên mở bằng trình duyệt Microsoft Edge để bé được nghe đọc.';
        notice.classList.remove('hidden');
      }
    }, 1000);
  };

  /* ---------------- Bản đồ Phiêu lưu (12 đảo · 123 trò + Thanh phiêu lưu) ---------------- */
  let mapFilter = 'all';
  let mapView = 'trail'; // 'trail' (Bản đồ phiêu lưu) | 'grid' (Lưới đảo)
  BVH.showMap = function (greet) {
    const p = BVH.store.profile();
    const gifts = BVH.store.availableGifts();
    const questsReady = BVH.store.claimableQuestsCount();
    const chestsReady = BVH.store.openableChestsCount();
    const checkinReady = BVH.store.canDailyCheckin();
    const activeTitle = BVH.store.activeTitleObj();

    const totalGames = Object.keys(BVH.games).length;
    const totalDone = Object.values(BVH.games).filter((g) => p.games[g.id] && p.games[g.id].plays > 0).length;
    const advPct = totalGames ? Math.round((totalDone / totalGames) * 100) : 0;

    // Thanh tính năng phiêu lưu (Nhiệm vụ · Kho báu · Thú cưng · Danh hiệu & Quà · Album)
    const hubBar = el('div', { class: 'hub-bar' }, [
      el('button', {
        class: 'hub-btn' + (questsReady > 0 ? ' gift-pulse' : ''),
        style: '--hc:#f97316',
        on: { click: () => { BVH.sfx.tap(); BVH.showQuests(); } },
      }, ['📋 Nhiệm vụ', questsReady > 0 ? el('span', { class: 'gift-dot', text: String(questsReady) }) : null]),
      el('button', {
        class: 'hub-btn' + (chestsReady > 0 ? ' gift-pulse' : ''),
        style: '--hc:#eab308',
        on: { click: () => { BVH.sfx.tap(); BVH.showTreasureMap(); } },
      }, ['🗺️ Kho báu', chestsReady > 0 ? el('span', { class: 'gift-dot', text: '🧰 ' + chestsReady }) : null]),
      el('button', {
        class: 'hub-btn',
        style: '--hc:#22c55e',
        on: { click: () => { BVH.sfx.tap(); BVH.showPet(); } },
      }, [`${BVH.store.petStageEmoji()} ${p.pet.name}`, el('span', { class: 'hub-sub', text: 'Lv.' + p.pet.level })]),
      el('button', {
        class: 'hub-btn' + (checkinReady ? ' gift-pulse' : ''),
        style: '--hc:#8b5cf6',
        on: { click: () => { BVH.sfx.tap(); BVH.showTitlesAndGifts(); } },
      }, ['🏆 Danh hiệu & Quà', checkinReady ? el('span', { class: 'gift-dot', text: '🎁' }) : null]),
      el('button', {
        class: 'hub-btn' + (gifts > 0 ? ' gift-pulse' : ''),
        style: '--hc:#ec4899',
        on: { click: () => { BVH.sfx.tap(); BVH.showAlbum(); } },
      }, ['📘 Album', gifts > 0 ? el('span', { class: 'gift-dot', text: '🎁 ' + gifts }) : null]),
    ]);

    const grid = el('div', { class: 'island-grid multi-island' });
    const filterBar = el('div', { class: 'map-filters' }, [
      ...[['all', `🗺️ Tất cả (${totalGames})`], ['core', '🌟 Cơ bản (4 đảo)'], ['extra', '🚀 Mở rộng (8 đảo)']].map(([key, label]) =>
        el('button', {
          class: 'filter-pill' + (mapFilter === key ? ' active' : ''),
          text: label,
          on: {
            click: () => {
              BVH.sfx.tap();
              mapFilter = key;
              renderIslands();
              filterBar.querySelectorAll('.filter-pill.f-cat').forEach((b, idx) => b.classList.toggle('active', ['all', 'core', 'extra'][idx] === key));
            },
          },
        })
      ),
      el('button', {
        class: 'filter-pill view-toggle',
        text: mapView === 'trail' ? '🧭 Chặng phiêu lưu' : '🏝️ Dạng lưới',
        on: {
          click: (e) => {
            BVH.sfx.tap();
            mapView = mapView === 'trail' ? 'grid' : 'trail';
            e.currentTarget.textContent = mapView === 'trail' ? '🧭 Chặng phiêu lưu' : '🏝️ Dạng lưới';
            renderIslands();
          },
        },
      }),
    ]);
    filterBar.querySelectorAll('.filter-pill:not(.view-toggle)').forEach((b) => b.classList.add('f-cat'));

    // Thanh tiến độ hành trình phiêu lưu
    const advStrip = el('div', { class: 'adv-strip' }, [
      el('span', { class: 'adv-title-pill', text: `${activeTitle.icon} ${activeTitle.name}` }),
      el('div', { class: 'adv-bar-wrap' }, [
        el('div', { class: 'adv-bar' }, [el('div', { class: 'adv-bar-fill', style: `width:${advPct}%` })]),
        el('span', { class: 'adv-bar-txt', text: `🧭 Chinh phục: ${totalDone}/${totalGames} trò (${advPct}%)` }),
      ]),
    ]);

    function renderIslands() {
      grid.innerHTML = '';
      const list = BVH.ISLANDS.filter((isl) => mapFilter === 'all' || isl.group === mapFilter);
      grid.classList.toggle('four-grid', list.length <= 4 && mapView === 'grid');
      grid.classList.toggle('trail-mode', mapView === 'trail');
      let nextStepMarked = false;

      list.forEach((isl, i) => {
        const games = Object.values(BVH.games).filter((g) => g.island === isl.id);
        const done = games.filter((g) => p.games[g.id] && p.games[g.id].plays > 0).length;
        const allDone = games.length > 0 && done >= games.length;
        const pct = games.length ? Math.round((done / games.length) * 100) : 0;
        const isCurrent = !allDone && !nextStepMarked;
        if (isCurrent) nextStepMarked = true;

        const thumb = isl.img
          ? el('div', { class: 'island-thumb' }, [
              BVH.img(isl.img, isl.emoji, 'island-img-fill'),
              mapView === 'trail' ? el('span', { class: 'island-step', text: `${i + 1}` }) : null,
              isCurrent && mapView === 'trail' ? el('span', { class: 'island-here', text: p.avatar }) : null,
              allDone ? el('span', { class: 'island-here done', text: '👑' }) : null,
            ])
          : el('div', { class: 'island-thumb island-art', style: `background:${isl.bg || '#eaf8ff'}` }, [
              el('span', { class: 'island-big-emoji', text: isl.emoji }),
              mapView === 'trail' ? el('span', { class: 'island-step', text: `${i + 1}` }) : null,
              isCurrent && mapView === 'trail' ? el('span', { class: 'island-here', text: p.avatar }) : null,
              allDone ? el('span', { class: 'island-here done', text: '👑' }) : null,
            ]);
        grid.append(
          el('button', {
            class: 'island-card' + (isCurrent ? ' current-stop' : '') + (allDone ? ' completed-stop' : ''),
            style: `--c:${isl.color}; animation-delay:${Math.min(i, 7) * 0.04}s`,
            on: { click: () => { BVH.sfx.tap(); BVH.showIsland(isl.id, true); } },
          }, [
            thumb,
            el('span', { class: 'island-name', text: isl.name }),
            el('div', { class: 'island-foot' }, [
              el('div', { class: 'island-mini-bar' }, [el('div', { class: 'island-mini-fill', style: `width:${pct}%` })]),
              el('span', { class: 'island-count', text: `${done}/${games.length}` }),
            ]),
          ])
        );
      });
    }
    renderIslands();

    const screen = el('div', { class: 'screen map' }, [
      el('div', { class: 'top-bar' }, [
        el('button', { class: 'icon-btn', title: 'Màn hình chào', text: '🏠', on: { click: () => { BVH.sfx.tap(); BVH.showWelcome(); } } }),
        BVH.mascotBubble('Bé muốn phiêu lưu ở đảo nào?'),
        musicBtn(),
        levelBadge(),
        starBadge(),
      ]),
      hubBar,
      advStrip,
      filterBar,
      grid,
    ]);
    BVH.mount(screen);
    if (greet) BVH.speak('Chào bé! Mình là Cú Bông. Bé muốn chơi ở đảo nào?');
    else BVH.speak('Bé muốn chơi ở đảo nào?');
  };

  /* ---------------- Danh sách trò chơi của một đảo ---------------- */
  BVH.showIsland = function (id, announce) {
    const p = BVH.store.profile();
    const isl = BVH.ISLANDS.find((x) => x.id === id);
    const games = Object.values(BVH.games).filter((g) => g.island === id);
    const list = el('div', { class: 'game-grid' });

    games.forEach((g, i) => {
      const rec = p.games[g.id];
      const hintLv = BVH.GAME_LEVEL_HINT[g.id] || 'mam';
      const L = BVH.LEVELS[hintLv];
      const match = hintLv === p.level;
      list.append(
        el('button', {
          class: 'game-card' + (match ? ' match-level' : ''),
          style: `animation-delay:${i * 0.06}s`,
          on: { click: () => { BVH.sfx.tap(); BVH.runGame(g.id); } },
        }, [
          el('span', { class: 'game-lv-tag', text: L.icon + ' ' + L.name }),
          el('span', { class: 'game-icon', text: g.icon }),
          el('span', { class: 'game-title', text: g.title }),
          el('span', { class: 'game-stars', text: rec ? '⭐'.repeat(rec.stars) : '☆☆☆' }),
        ])
      );
    });

    const screen = el('div', { class: 'screen island theme-' + id, style: `--c:${isl.color}` }, [
      el('div', { class: 'top-bar' }, [
        el('button', { class: 'icon-btn', title: 'Về bản đồ', text: '🗺️', on: { click: () => { BVH.sfx.tap(); BVH.showMap(); } } }),
        BVH.mascotBubble(isl.name),
        musicBtn(),
        starBadge(),
      ]),
      el('h2', { class: 'island-title' }, [isl.emoji + ' ' + isl.name]),
      list,
    ]);
    BVH.mount(screen);
    if (announce) BVH.speak([isl.say + '!', 'Bé chọn trò chơi nha!']);
  };

  /* ---------------- Khu phụ huynh ---------------- */
  BVH.showParent = function () {
    const st = BVH.store.data;
    const p = BVH.store.profile();
    const s = st.settings;

    // 1. Hồ sơ bé
    const profList = el('div', { class: 'parent-profiles' });
    st.profiles.forEach((prof) => {
      const L = BVH.LEVELS[prof.level];
      profList.append(
        el('div', { class: 'parent-prof-row' + (prof.id === p.id ? ' active' : '') }, [
          el('button', {
            class: 'prof-select-btn',
            on: { click: () => { BVH.store.setProfile(prof.id); BVH.showParent(); } },
          }, [prof.avatar + ' ' + prof.name + ' (' + L.icon + ' ' + L.name + ' · ⭐ ' + prof.stars + ')']),
          st.profiles.length > 1
            ? el('button', {
                class: 'small-btn danger',
                text: '🗑️',
                title: 'Xóa hồ sơ này',
                on: {
                  click: () => {
                    if (confirm('Xóa hồ sơ của ' + prof.name + '?')) {
                      BVH.store.deleteProfile(prof.id);
                      BVH.showParent();
                    }
                  },
                },
              })
            : null,
        ])
      );
    });

    const newName = el('input', { type: 'text', class: 'field', placeholder: 'Tên bé mới (VD: Bé Na)', maxlength: '20' });
    let newAvatar = BVH.AVATARS[1];
    const avPicker = el('div', { class: 'avatar-picker' }, BVH.AVATARS.map((av) =>
      el('button', {
        class: 'av-btn' + (av === newAvatar ? ' active' : ''),
        text: av,
        on: {
          click: (e) => {
            newAvatar = av;
            avPicker.querySelectorAll('.av-btn').forEach((b) => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
          },
        },
      })
    ));
    const addProfBtn = el('button', {
      class: 'small-btn primary',
      text: '➕ Thêm hồ sơ bé',
      on: {
        click: () => {
          const nm = newName.value.trim() || 'Bé ' + (st.profiles.length + 1);
          BVH.store.addProfile(nm, newAvatar, 'mam');
          BVH.showParent();
        },
      },
    });

    // 2. Cấp độ cho bé đang chọn
    const levelRow = el('div', { class: 'level-choices' });
    Object.keys(BVH.LEVELS).forEach((k) => {
      const L = BVH.LEVELS[k];
      levelRow.append(
        el('button', {
          class: 'level-choice' + (p.level === k ? ' active' : ''),
          on: {
            click: (e) => {
              BVH.store.updateProfile(p.id, { level: k });
              levelRow.querySelectorAll('.level-choice').forEach((b) => b.classList.remove('active'));
              e.currentTarget.classList.add('active');
            },
          },
        }, [el('b', { text: L.icon + ' ' + L.name }), el('small', { text: L.age })])
      );
    });

    // 3. Âm thanh & giọng đọc
    const voiceSel = el('select', { class: 'field' });
    const fillVoices = () => {
      voiceSel.innerHTML = '';
      const vs = BVH.voice.list();
      if (!vs.length) voiceSel.append(el('option', { value: '', text: '(Dùng bộ giọng thu sẵn)' }));
      const cur = BVH.voice.get();
      vs.forEach((v) => voiceSel.append(el('option', { value: v.name, text: v.name, selected: cur && cur.name === v.name })));
    };
    fillVoices();
    setTimeout(fillVoices, 600);
    voiceSel.addEventListener('change', () => { s.voiceName = voiceSel.value; BVH.store.save(); });

    const rate = el('input', { type: 'range', min: '0.75', max: '1.2', step: '0.05', value: String(s.rate), class: 'field' });
    rate.addEventListener('input', () => { s.rate = parseFloat(rate.value); BVH.store.save(); });

    const voiceVol = el('input', { type: 'range', min: '0', max: '1', step: '0.05', value: String(s.voiceVol), class: 'field' });
    voiceVol.addEventListener('input', () => { s.voiceVol = parseFloat(voiceVol.value); BVH.store.save(); });

    const bgmChk = el('input', { type: 'checkbox', checked: s.bgm });
    bgmChk.addEventListener('change', () => {
      s.bgm = bgmChk.checked;
      BVH.store.save();
      if (s.bgm) { BVH.unlockAudio(); BVH.bgm.start(); } else BVH.bgm.stop();
    });

    const bgmVol = el('input', { type: 'range', min: '0', max: '0.6', step: '0.05', value: String(s.bgmVol), class: 'field' });
    bgmVol.addEventListener('input', () => { s.bgmVol = parseFloat(bgmVol.value); BVH.store.save(); });

    const sfxChk = el('input', { type: 'checkbox', checked: s.sfx });
    sfxChk.addEventListener('change', () => { s.sfx = sfxChk.checked; BVH.store.save(); });

    // 4. Giới hạn thời gian
    const breakSel = el('select', { class: 'field' });
    [[10, '10 phút'], [15, '15 phút'], [20, '20 phút'], [30, '30 phút'], [0, 'Tắt nhắc nhở']].forEach(([v, t]) =>
      breakSel.append(el('option', { value: String(v), text: t, selected: s.breakMinutes === v }))
    );
    breakSel.addEventListener('change', () => { s.breakMinutes = parseInt(breakSel.value, 10); BVH.store.save(); });

    const dailySel = el('select', { class: 'field' });
    [[20, '20 phút/ngày'], [30, '30 phút/ngày'], [45, '45 phút/ngày'], [60, '60 phút/ngày'], [0, 'Không giới hạn']].forEach(([v, t]) =>
      dailySel.append(el('option', { value: String(v), text: t, selected: s.dailyLimitMinutes === v }))
    );
    dailySel.addEventListener('change', () => { s.dailyLimitMinutes = parseInt(dailySel.value, 10); BVH.store.save(); });

    // 5. Thống kê chữ cái & số đếm (chữ đã thuộc / còn nhầm)
    const weakLetters = [];
    const letterRow = el('div', { class: 'letter-seen' }, BVH.LETTERS.map((l) => {
      const rec = p.letters[l.ch];
      let cls = '';
      if (rec) {
        if (rec.wrong > rec.right) { cls = 'weak'; weakLetters.push(l.ch); }
        else if (rec.right > 0) cls = 'mastered';
        else if (rec.seen > 0) cls = 'seen';
      }
      return el('span', { class: cls, text: l.ch, title: rec ? `Xem: ${rec.seen}, Đúng: ${rec.right}, Nhầm: ${rec.wrong}` : 'Chưa học' });
    }));

    const weakNums = [];
    const numRow = el('div', { class: 'letter-seen' });
    for (let n = 1; n <= 20; n++) {
      const rec = p.numbers[String(n)];
      let cls = '';
      if (rec) {
        if (rec.wrong > rec.right) { cls = 'weak'; weakNums.push(n); }
        else if (rec.right > 0) cls = 'mastered';
      }
      numRow.append(el('span', { class: cls, text: String(n), title: rec ? `Đúng: ${rec.right}, Nhầm: ${rec.wrong}` : 'Chưa luyện' }));
    }

    const progress = el('div', { class: 'parent-progress' });
    BVH.ISLANDS.forEach((isl) => {
      const games = Object.values(BVH.games).filter((g) => g.island === isl.id);
      const rows = games.map((g) => {
        const r = p.games[g.id];
        return el('li', {}, [g.icon + ' ' + g.title + ': ', el('b', { text: r ? `${r.plays} lần (${'⭐'.repeat(r.stars)})` : 'chưa chơi' })]);
      });
      progress.append(el('div', { class: 'progress-block' }, [el('h4', { text: isl.emoji + ' ' + isl.name }), el('ul', {}, rows)]));
    });

    const audioCount = Object.keys(window.BVH_AUDIO || {}).length;
    const screen = el('div', { class: 'screen parent' }, [
      el('div', { class: 'top-bar' }, [
        el('button', { class: 'icon-btn', title: 'Quay lại', text: '⬅️', on: { click: () => BVH.showWelcome() } }),
        el('h2', { text: '👪 Khu phụ huynh' }),
      ]),
      el('div', { class: 'parent-body' }, [
        el('section', { class: 'card' }, [
          el('h3', { text: '👶 Hồ sơ các bé' }),
          profList,
          el('hr'),
          el('label', {}, ['Thêm bé mới: ', newName]),
          avPicker,
          addProfBtn,
        ]),
        el('section', { class: 'card' }, [
          el('h3', { text: '🌱 Cấp độ của ' + p.name }),
          levelRow,
          el('hr'),
          el('h3', { text: '⏰ Thời gian chơi' }),
          el('p', { text: 'Hôm nay bé đã chơi: ' + Math.round(p.dailyPlay.minutes) + ' phút' }),
          el('label', {}, ['Nhắc nghỉ mắt sau: ', breakSel]),
          el('label', {}, ['Giới hạn mỗi ngày: ', dailySel]),
        ]),
        el('section', { class: 'card' }, [
          el('h3', { text: '🔊 Âm thanh & Giọng đọc' }),
          el('p', { class: 'hint', text: audioCount > 0 ? `✅ Đã cài sẵn ${audioCount} câu giọng đọc tiếng Việt.` : 'Đang dùng giọng đọc của trình duyệt.' }),
          el('button', { class: 'small-btn primary', on: { click: () => { BVH.unlockAudio(); BVH.speak('Chào bé! Mình là Cú Bông. Bé muốn chơi ở đảo nào?'); } } }, ['🔊 Nghe thử giọng đọc']),
          el('label', {}, ['Âm lượng giọng đọc: ', voiceVol]),
          el('label', {}, ['Tốc độ đọc: ', rate]),
          el('label', { class: 'inline' }, [bgmChk, ' Bật nhạc nền êm dịu']),
          el('label', {}, ['Âm lượng nhạc nền: ', bgmVol]),
          el('label', { class: 'inline' }, [sfxChk, ' Bật hiệu ứng âm thanh (ting, pop...)']),
          el('label', {}, ['Giọng trình duyệt dự phòng: ', voiceSel]),
        ]),
        el('section', { class: 'card full-span' }, [
          el('h3', { text: `📊 Tiến độ của ${p.name} · ⭐ ${p.stars} sao · 📘 ${p.stickers.length}/${BVH.STICKERS.length} sticker` }),
          el('p', {
            class: 'hint',
            text: '💾 Toàn bộ hồ sơ, số sao, thú cưng, kho báu và album sticker được lưu trực tiếp trên thiết bị này (không cần tài khoản, an toàn cho bé).',
          }),
          el('p', { class: 'legend', html: '<b>Chữ cái (29 chữ):</b> <span class="lg mastered">Đã thuộc</span> <span class="lg seen">Đã xem</span> <span class="lg weak">Còn nhầm</span>' }),
          letterRow,
          weakLetters.length ? el('p', { class: 'weak-note', text: '💡 Chữ bé còn hay nhầm: ' + weakLetters.join(', ') }) : null,
          el('p', { class: 'legend', text: 'Số đếm (1–20):' }),
          numRow,
          weakNums.length ? el('p', { class: 'weak-note', text: '💡 Số bé còn hay nhầm: ' + weakNums.join(', ') }) : null,
          progress,
          el('button', {
            class: 'small-btn danger',
            on: { click: () => { if (confirm('Xóa toàn bộ tiến độ của ' + p.name + '?')) { BVH.store.resetProfile(); BVH.showParent(); } } },
          }, ['🗑️ Xóa tiến độ của ' + p.name]),
        ]),
      ]),
    ]);
    BVH.mount(screen);
  };

  /* ---------------- Đăng ký PWA (chơi offline trên máy tính bảng) ---------------- */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }

  /* ---------------- Khởi động ---------------- */
  BVH.showWelcome();
})();
