/* =========================================================
   Bé Vui Học – HỆ THỐNG NHIỆM VỤ, BẢN ĐỒ KHO BÁU,
   THÚ CƯNG ẢO & DANH HIỆU PHẦN QUÀ (gamification.js)
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const el = BVH.el;

  /* ---------------- Định nghĩa Nhiệm vụ ---------------- */
  function dailyQuests(p) {
    return [
      { id: 'd_play1', icon: '🎮', title: 'Chơi 1 trò bất kỳ hôm nay', cur: p.quests.todayPlays, goal: 1, reward: { stars: 3, food: 2 }, label: '+3 ⭐ · +2 🍎' },
      { id: 'd_play3', icon: '🌟', title: 'Hoàn thành 3 trò chơi hôm nay', cur: p.quests.todayPlays, goal: 3, reward: { stars: 5, food: 3, keys: 1 }, label: '+5 ⭐ · +3 🍎 · +1 🔑' },
      { id: 'd_isl2',  icon: '🏝️', title: 'Khám phá 2 hòn đảo khác nhau', cur: p.quests.todayIslands.length, goal: 2, reward: { stars: 4, food: 2 }, label: '+4 ⭐ · +2 🍎' },
      { id: 'd_pet1',  icon: '🐾', title: 'Chăm sóc thú cưng 1 lần', cur: p.quests.todayPetCare, goal: 1, reward: { stars: 2, food: 2 }, label: '+2 ⭐ · +2 🍎' },
    ];
  }

  function milestoneQuests(p) {
    const plays = BVH.store.totalPlaysCount();
    return [
      { id: 'm_p5',   icon: '🎯', title: 'Chơi tổng cộng 5 lượt', cur: plays, goal: 5, reward: { stars: 5, food: 3, keys: 1 }, label: '+5 ⭐ · +3 🍎 · +1 🔑' },
      { id: 'm_p20',  icon: '🚀', title: 'Chơi tổng cộng 20 lượt', cur: plays, goal: 20, reward: { stars: 10, food: 5, keys: 1 }, label: '+10 ⭐ · +5 🍎 · +1 🔑' },
      { id: 'm_s30',  icon: '⭐', title: 'Tích lũy 30 ngôi sao', cur: p.stars, goal: 30, reward: { stars: 6, food: 4 }, label: '+6 ⭐ · +4 🍎' },
      { id: 'm_s100', icon: '👑', title: 'Tích lũy 100 ngôi sao', cur: p.stars, goal: 100, reward: { stars: 15, food: 8, keys: 2 }, label: '+15 ⭐ · +8 🍎 · +2 🔑' },
      { id: 'm_st6',  icon: '📘', title: 'Sưu tầm 6 sticker Album', cur: p.stickers.length, goal: 6, reward: { stars: 6, food: 4 }, label: '+6 ⭐ · +4 🍎' },
      { id: 'm_pet3', icon: '🦉', title: 'Nuôi thú cưng lên Cấp 3', cur: p.pet.level, goal: 3, reward: { stars: 8, food: 5, keys: 1 }, label: '+8 ⭐ · +5 🍎 · +1 🔑' },
    ];
  }

  BVH.getClaimableQuestsCount = function () {
    const p = BVH.store.profile();
    let n = 0;
    dailyQuests(p).forEach((q) => { if (q.cur >= q.goal && !p.quests.claimedDaily.includes(q.id)) n++; });
    milestoneQuests(p).forEach((q) => { if (q.cur >= q.goal && !p.quests.claimedMilestones.includes(q.id)) n++; });
    return n;
  };

  function applyReward(rw) {
    const p = BVH.store.profile();
    if (rw.stars) p.stars += rw.stars;
    if (rw.food) p.pet.food += rw.food;
    if (rw.keys) p.treasure.keys += rw.keys;
    if (rw.acc && !p.pet.unlockedAcc.includes(rw.acc)) {
      p.pet.unlockedAcc.push(rw.acc);
      p.pet.accessory = rw.acc;
    }
    BVH.store.checkTitles();
    BVH.store.save();
  }

  function showPopupGift(icon, title, detail, sayText, onOk) {
    BVH.sfx.gift();
    BVH.confetti(45);
    const ov = el('div', { class: 'overlay' }, [
      el('div', { class: 'reward-card gift-reveal-card' }, [
        el('div', { class: 'gift-big-emoji', text: icon }),
        el('h2', { text: title }),
        el('p', { text: detail }),
        el('div', { class: 'reward-actions' }, [
          el('button', {
            class: 'big-btn green',
            text: '✨ Tuyệt quá!',
            on: { click: () => { BVH.sfx.tap(); ov.remove(); onOk && onOk(); } },
          }),
        ]),
      ]),
    ]);
    document.querySelector('.screen').append(ov);
    BVH.speak(sayText || 'Chúc mừng bé nhận được phần quà mới nha!');
  }

  function topHeader(title) {
    const p = BVH.store.profile();
    return el('div', { class: 'top-bar' }, [
      el('button', { class: 'icon-btn', title: 'Về bản đồ', text: '🗺️', on: { click: () => { BVH.sfx.tap(); BVH.showMap(); } } }),
      BVH.mascotBubble(title, true),
      el('div', { class: 'star-badge' }, ['🍎 ', String(p.pet.food)]),
      el('div', { class: 'star-badge' }, ['⭐ ', String(p.stars)]),
    ]);
  }

  /* =========================================================
     1. MÀN HÌNH NHIỆM VỤ (Hằng ngày & Cột mốc)
     ========================================================= */
  BVH.showQuests = function () {
    const p = BVH.store.profile();
    let tab = 'daily';
    const body = el('div', { class: 'gm-scroll' });

    const tabBar = el('div', { class: 'map-filters' }, [
      ['daily', '🌞 Nhiệm vụ hằng ngày'],
      ['milestone', '🏆 Nhiệm vụ cột mốc'],
    ].map(([k, lb]) =>
      el('button', {
        class: 'filter-pill' + (tab === k ? ' active' : ''),
        text: lb,
        on: {
          click: () => {
            BVH.sfx.tap();
            tab = k;
            tabBar.querySelectorAll('.filter-pill').forEach((b, i) => b.classList.toggle('active', ['daily', 'milestone'][i] === k));
            renderList();
          },
        },
      })
    ));

    function renderList() {
      body.innerHTML = '';
      const list = tab === 'daily' ? dailyQuests(p) : milestoneQuests(p);
      const claimedArr = tab === 'daily' ? p.quests.claimedDaily : p.quests.claimedMilestones;

      list.forEach((q) => {
        const done = q.cur >= q.goal;
        const claimed = claimedArr.includes(q.id);
        const pct = Math.min(100, Math.round((q.cur / q.goal) * 100));

        let actionNode;
        if (claimed) {
          actionNode = el('span', { class: 'q-done-tag', text: '✅ Đã nhận' });
        } else if (done) {
          actionNode = el('button', {
            class: 'big-btn yellow gift-pulse q-claim-btn',
            text: '🎁 Nhận quà!',
            on: {
              click: () => {
                claimedArr.push(q.id);
                applyReward(q.reward);
                showPopupGift('🎁', 'Hoàn thành nhiệm vụ!', q.label, 'Chúc mừng bé đã hoàn thành nhiệm vụ và nhận phần quà nha!', () => BVH.showQuests());
              },
            },
          });
        } else {
          actionNode = el('span', { class: 'q-progress-txt', text: `${Math.min(q.cur, q.goal)} / ${q.goal}` });
        }

        body.append(
          el('div', { class: 'quest-card' + (done && !claimed ? ' ready' : '') + (claimed ? ' claimed' : '') }, [
            el('div', { class: 'quest-icon', text: q.icon }),
            el('div', { class: 'quest-info' }, [
              el('div', { class: 'quest-title', text: q.title }),
              el('div', { class: 'quest-reward', text: 'Phần thưởng: ' + q.label }),
              el('div', { class: 'quest-bar' }, [el('div', { class: 'quest-bar-fill', style: `width:${pct}%` })]),
            ]),
            actionNode,
          ])
        );
      });
    }

    renderList();
    const screen = el('div', { class: 'screen gm-screen' }, [
      topHeader('Bảng Nhiệm Vụ của bé!'),
      tabBar,
      body,
    ]);
    BVH.mount(screen);
    BVH.speak('Đây là bảng nhiệm vụ của bé! Hoàn thành nhiệm vụ để nhận sao, thức ăn thú cưng và chìa khóa kho báu nha!');
  };

  /* =========================================================
     2. BẢN ĐỒ KHO BÁU (12 chặng rương kho báu)
     ========================================================= */
  BVH.showTreasureMap = function () {
    const p = BVH.store.profile();
    const stops = BVH.TREASURE_STOPS;
    const opened = p.treasure.opened;

    const infoBar = el('div', { class: 'tr-summary' }, [
      el('span', { class: 'tr-chip', text: `🧰 Đã mở: ${opened.length}/${stops.length} rương` }),
      el('span', { class: 'tr-chip key-chip', text: `🔑 Chìa khóa kho báu: ${p.treasure.keys}` }),
    ]);

    const trail = el('div', { class: 'tr-trail gm-scroll' });
    let nextLockedFound = false;

    stops.forEach((st, idx) => {
      const isOpened = opened.includes(st.id);
      const canByStars = !isOpened && p.stars >= st.needStars;
      const canByKey = !isOpened && !canByStars && !nextLockedFound && p.treasure.keys > 0;
      if (!isOpened && !canByStars) nextLockedFound = true;

      let btnNode;
      if (isOpened) {
        btnNode = el('span', { class: 'q-done-tag', text: '✅ Đã mở' });
      } else if (canByStars) {
        btnNode = el('button', {
          class: 'big-btn yellow gift-pulse q-claim-btn',
          text: '🧰 Mở rương!',
          on: { click: () => openChest(st, false) },
        });
      } else if (canByKey) {
        btnNode = el('button', {
          class: 'big-btn blue q-claim-btn',
          text: '🔑 Mở bằng chìa khóa',
          on: { click: () => openChest(st, true) },
        });
      } else {
        btnNode = el('span', { class: 'tr-lock', text: `🔒 Cần ${st.needStars} ⭐` });
      }

      trail.append(
        el('div', { class: 'tr-node' + (isOpened ? ' opened' : '') + (canByStars ? ' ready' : '') }, [
          el('div', { class: 'tr-step-num', text: String(idx + 1) }),
          el('div', { class: 'tr-icon', text: isOpened ? '✨' : (canByStars ? '🧰' : st.icon) }),
          el('div', { class: 'tr-body' }, [
            el('div', { class: 'tr-name', text: `${st.icon} ${st.name}` }),
            el('div', { class: 'tr-rw', text: 'Quà: ' + st.reward.label }),
          ]),
          btnNode,
        ])
      );
    });

    function openChest(st, useKey) {
      if (useKey) {
        if (p.treasure.keys <= 0) return;
        p.treasure.keys--;
      }
      p.treasure.opened.push(st.id);
      applyReward(st.reward);
      showPopupGift(
        st.reward.acc ? (BVH.PET_ACCESSORIES.find((a) => a.id === st.reward.acc)?.emoji || '🧰') : '🧰',
        'Mở rương ' + st.name + '!',
        'Bé nhận được: ' + st.reward.label,
        'Tuyệt vời! Bé đã mở được rương kho báu mới nha!',
        () => BVH.showTreasureMap()
      );
    }

    const screen = el('div', { class: 'screen gm-screen tr-screen' }, [
      topHeader('Bản Đồ Kho Báu Phiêu Lưu!'),
      infoBar,
      trail,
    ]);
    BVH.mount(screen);
    BVH.speak('Chào mừng bé đến bản đồ kho báu! Tích lũy ngôi sao hoặc dùng chìa khóa để mở các rương kho báu bí mật nha!');
  };

  /* =========================================================
     3. THÚ CƯNG ẢO (Cho ăn · Tắm · Chơi · Phụ kiện · Tiến hóa)
     ========================================================= */
  BVH.showPet = function () {
    const p = BVH.store.profile();
    const pet = p.pet;
    const petDef = BVH.PETS.find((x) => x.id === pet.type) || BVH.PETS[0];

    const stageBox = el('div', { class: 'pet-room', style: `--pc:${petDef.color}` });
    const statsBox = el('div', { class: 'pet-stats' });
    const accRow = el('div', { class: 'pet-acc-row' });
    const petSwitch = el('div', { class: 'pet-switch-row' });

    function spawnFloat(sym) {
      const f = el('span', { class: 'pet-float', text: sym, style: `left:${BVH.rand(30, 70)}%; top:${BVH.rand(20, 55)}%` });
      stageBox.append(f);
      setTimeout(() => f.remove(), 1100);
    }

    function renderRoom() {
      stageBox.innerHTML = '';
      stageBox.style.setProperty('--pc', (BVH.PETS.find((x) => x.id === pet.type) || BVH.PETS[0]).color);
      const accObj = BVH.PET_ACCESSORIES.find((a) => a.id === pet.accessory);
      const sprite = el('button', {
        class: 'pet-sprite-btn',
        title: 'Chạm để vuốt ve thú cưng',
        on: {
          click: () => {
            BVH.sfx.sparkle();
            sprite.classList.remove('pet-hop'); void sprite.offsetWidth; sprite.classList.add('pet-hop');
            spawnFloat('💖'); spawnFloat('✨');
            pet.happy = Math.min(100, pet.happy + 5);
            BVH.store.save();
            renderStats();
            BVH.speak(BVH.pick(['Thích quá, cảm ơn bé nha!', 'Hi hi, nhột quá đi!', 'Bé giỏi quá, mình cùng đi học nha!']));
          },
        },
      }, [
        accObj ? el('span', { class: 'pet-hat', text: accObj.emoji }) : null,
        el('span', { class: 'pet-big-emoji', text: BVH.store.petStageEmoji() }),
      ]);
      stageBox.append(
        el('div', { class: 'pet-lv-pill', text: `⭐ Cấp ${pet.level} · ${pet.name}` }),
        sprite,
        el('div', { class: 'pet-xp-wrap' }, [
          el('div', { class: 'pet-xp-bar' }, [el('div', { class: 'pet-xp-fill', style: `width:${Math.min(100, pet.xp * 2)}%` })]),
          el('span', { class: 'pet-xp-lbl', text: pet.level >= 10 ? 'Cấp tối đa 👑' : `Kinh nghiệm: ${pet.xp}/50` }),
        ])
      );
    }

    function renderStats() {
      statsBox.innerHTML = '';
      [['❤️ Vui vẻ', pet.happy, '#ff595e'], ['🍎 No bụng', pet.hunger, '#f59e0b'], ['✨ Sạch sẽ', pet.clean, '#3b82f6']].forEach(([lb, v, col]) => {
        statsBox.append(el('div', { class: 'pet-meter' }, [
          el('span', { class: 'pm-lbl', text: lb }),
          el('div', { class: 'pm-bar' }, [el('div', { class: 'pm-fill', style: `width:${v}%; background:${col}` })]),
        ]));
      });
    }

    function renderSwitchAndAcc() {
      petSwitch.innerHTML = '';
      BVH.PETS.forEach((pt) => {
        petSwitch.append(el('button', {
          class: 'filter-pill' + (pet.type === pt.id ? ' active' : ''),
          text: `${pt.stages[2]} ${pt.name}`,
          on: {
            click: () => {
              BVH.sfx.tap();
              pet.type = pt.id;
              pet.name = pt.name;
              BVH.store.save();
              renderRoom();
              renderSwitchAndAcc();
            },
          },
        }));
      });

      accRow.innerHTML = '';
      accRow.append(el('span', { class: 'acc-title', text: '👗 Phụ kiện:' }));
      accRow.append(el('button', {
        class: 'acc-btn' + (!pet.accessory ? ' active' : ''),
        text: 'Không',
        on: { click: () => { pet.accessory = ''; BVH.store.save(); renderRoom(); renderSwitchAndAcc(); BVH.sfx.tap(); } },
      }));
      BVH.PET_ACCESSORIES.forEach((a) => {
        const owned = pet.unlockedAcc.includes(a.id);
        accRow.append(el('button', {
          class: 'acc-btn' + (pet.accessory === a.id ? ' active' : '') + (!owned ? ' locked' : ''),
          text: owned ? a.emoji : '🔒',
          title: owned ? a.name : 'Mở rương kho báu để nhận ' + a.name,
          on: {
            click: () => {
              if (!owned) { BVH.sfx.wrong(); BVH.speak('Bé mở rương trên bản đồ kho báu để nhận phụ kiện này nha!'); return; }
              pet.accessory = a.id;
              BVH.store.save();
              BVH.sfx.pop();
              renderRoom();
              renderSwitchAndAcc();
            },
          },
        }));
      });
    }

    function careAction(kind) {
      if (kind === 'feed') {
        if (pet.food <= 0) {
          BVH.sfx.wrong();
          BVH.speak('Hết táo rồi! Bé chơi thêm trò chơi hoặc nhận quà nhiệm vụ để có thêm táo nha!');
          return;
        }
        pet.food--;
        pet.hunger = Math.min(100, pet.hunger + 20);
        pet.happy = Math.min(100, pet.happy + 10);
        spawnFloat('🍎'); spawnFloat('😋');
        BVH.sfx.pop();
      } else if (kind === 'bath') {
        pet.clean = Math.min(100, pet.clean + 25);
        pet.happy = Math.min(100, pet.happy + 8);
        spawnFloat('🫧'); spawnFloat('🫧'); spawnFloat('✨');
        BVH.sfx.sparkle();
      } else if (kind === 'play') {
        pet.happy = Math.min(100, pet.happy + 22);
        pet.hunger = Math.max(20, pet.hunger - 5);
        spawnFloat('🎾'); spawnFloat('⭐');
        BVH.sfx.jump();
      }
      p.quests.todayPetCare++;
      const leveled = BVH.store.addPetXp(15);
      BVH.store.checkTitles();
      BVH.store.save();
      feedBtn.textContent = `🍎 Cho ăn (${pet.food})`;
      renderRoom();
      renderStats();
      if (leveled) {
        BVH.confetti(40);
        BVH.sfx.win();
        BVH.speak('Tuyệt vời! Thú cưng của bé đã lớn lên cấp mới rồi!');
      } else {
        BVH.speak(kind === 'feed' ? 'Ngon quá! Cảm ơn bé nha!' : (kind === 'bath' ? 'Sạch bong thơm tho quá!' : 'Vui quá trời luôn!'));
      }
    }

    const feedBtn = el('button', { class: 'big-btn yellow pet-act', text: `🍎 Cho ăn (${pet.food})`, on: { click: () => careAction('feed') } });
    const bathBtn = el('button', { class: 'big-btn blue pet-act', text: '🛁 Tắm bong bóng', on: { click: () => careAction('bath') } });
    const playBtn = el('button', { class: 'big-btn green pet-act', text: '🎾 Chơi tung banh', on: { click: () => careAction('play') } });

    renderRoom();
    renderStats();
    renderSwitchAndAcc();

    const screen = el('div', { class: 'screen gm-screen' }, [
      topHeader(`Ngôi nhà của ${pet.name}!`),
      petSwitch,
      el('div', { class: 'pet-layout gm-scroll' }, [
        stageBox,
        el('div', { class: 'pet-panel' }, [
          statsBox,
          el('div', { class: 'pet-actions' }, [feedBtn, bathBtn, playBtn]),
          accRow,
        ]),
      ]),
    ]);
    BVH.mount(screen);
    BVH.speak('Chào mừng bé đến thăm thú cưng! Bé có thể cho ăn, tắm bong bóng hoặc chơi đùa cùng bạn ấy nha!');
  };

  /* =========================================================
     4. DANH HIỆU & KHO PHẦN QUÀ (Điểm danh 7 ngày + 12 Danh hiệu)
     ========================================================= */
  BVH.showTitlesAndGifts = function () {
    const p = BVH.store.profile();
    BVH.store.checkTitles();
    BVH.store.save();

    const canCheckin = BVH.store.canDailyCheckin();
    const streak = p.checkin.streak || 0;
    const DAILY_GIFTS = [
      { day: 1, stars: 3, food: 2, label: '+3 ⭐ · +2 🍎' },
      { day: 2, stars: 4, food: 2, label: '+4 ⭐ · +2 🍎' },
      { day: 3, stars: 4, food: 3, keys: 1, label: '+4 ⭐ · +1 🔑' },
      { day: 4, stars: 5, food: 3, label: '+5 ⭐ · +3 🍎' },
      { day: 5, stars: 6, food: 4, label: '+6 ⭐ · +4 🍎' },
      { day: 6, stars: 7, food: 4, keys: 1, label: '+7 ⭐ · +1 🔑' },
      { day: 7, stars: 10, food: 6, keys: 2, label: '+10 ⭐ · +2 🔑' },
    ];

    const checkinStrip = el('div', { class: 'checkin-strip' }, DAILY_GIFTS.map((d) => {
      const done = d.day <= (canCheckin ? streak % 7 : ((streak - 1) % 7) + 1);
      const isToday = canCheckin && d.day === (streak % 7) + 1;
      return el('div', { class: 'day-box' + (done ? ' done' : '') + (isToday ? ' today' : '') }, [
        el('div', { class: 'day-num', text: 'Ngày ' + d.day }),
        el('div', { class: 'day-em', text: done ? '✅' : (d.day === 7 ? '👑' : '🎁') }),
        el('div', { class: 'day-lb', text: d.label }),
      ]);
    }));

    const checkinBtn = canCheckin
      ? el('button', {
          class: 'big-btn yellow gift-pulse',
          text: '🎁 Nhận Quà Điểm Danh Hôm Nay!',
          on: {
            click: () => {
              const idx = streak % 7;
              const rw = DAILY_GIFTS[idx];
              p.checkin.lastDate = BVH.todayStr();
              p.checkin.streak = streak + 1;
              applyReward(rw);
              showPopupGift('🎁', `Quà Điểm Danh Ngày ${rw.day}!`, 'Bé nhận được: ' + rw.label, 'Chúc mừng bé nhận được quà điểm danh hôm nay nha!', () => BVH.showTitlesAndGifts());
            },
          },
        })
      : el('div', { class: 'q-done-tag', text: `✅ Hôm nay bé đã điểm danh rồi! (Chuỗi chăm chỉ: ${streak} ngày 🔥)` });

    const titlesGrid = el('div', { class: 'titles-grid' });
    BVH.TITLES.forEach((t) => {
      const owned = p.titles.unlocked.includes(t.id);
      const active = p.titles.active === t.id;
      const card = el('div', { class: 'title-card' + (owned ? ' owned' : ' locked') + (active ? ' active' : '') }, [
        el('div', { class: 'title-ic', text: owned ? t.icon : '🔒' }),
        el('div', { class: 'title-nm', text: t.name }),
        el('div', { class: 'title-ds', text: t.desc }),
        owned
          ? el('button', {
              class: 'small-btn ' + (active ? 'primary' : ''),
              text: active ? '✨ Đang đeo' : 'Đeo danh hiệu',
              on: {
                click: () => {
                  BVH.sfx.pop();
                  p.titles.active = t.id;
                  BVH.store.save();
                  BVH.showTitlesAndGifts();
                },
              },
            })
          : el('span', { class: 'title-lock-txt', text: 'Chưa mở khóa' }),
      ]);
      titlesGrid.append(card);
    });

    const screen = el('div', { class: 'screen gm-screen' }, [
      topHeader('Danh Hiệu & Kho Phần Quà!'),
      el('div', { class: 'gm-scroll gm-sections' }, [
        el('div', { class: 'gm-box' }, [
          el('h3', { text: '🎁 Quà Điểm Danh Hằng Ngày' }),
          checkinStrip,
          checkinBtn,
        ]),
        el('div', { class: 'gm-box' }, [
          el('h3', { text: `🏆 Bộ Sưu Tập Danh Hiệu (${p.titles.unlocked.length}/${BVH.TITLES.length})` }),
          titlesGrid,
        ]),
      ]),
    ]);
    BVH.mount(screen);
    BVH.speak(canCheckin ? 'Hôm nay bé có hộp quà điểm danh mới kìa! Bấm nhận quà rồi xem các danh hiệu nha!' : 'Đây là bộ sưu tập danh hiệu của bé! Bé chọn danh hiệu mình thích để đeo nha!');
  };
})();
