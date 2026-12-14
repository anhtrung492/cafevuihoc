/* =========================================================
   Bé Vui Học – LÕI (core.js)
   Gồm: tiện ích, nhiều hồ sơ bé, lưu tiến độ, nhạc nền êm dịu,
   hiệu ứng âm thanh, giọng đọc (MP3 thu sẵn + dự phòng),
   kéo-thả, khung trò chơi, khen thưởng, khóa phụ huynh, nghỉ mắt.
   ========================================================= */
(function () {
  'use strict';
  const BVH = (window.BVH = {});

  /* ---------------- Tiện ích ---------------- */
  BVH.rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  BVH.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  BVH.shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  BVH.sample = (arr, n) => BVH.shuffle(arr).slice(0, n);
  BVH.isTouch = () => window.matchMedia('(pointer: coarse)').matches;
  BVH.COLORS = ['#ff8fab', '#ffc93c', '#6ec6ff', '#7bd389', '#b79cff', '#ffa45b', '#4dd4c6', '#ff7676'];
  BVH.todayStr = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };

  /** Tạo phần tử HTML nhanh */
  BVH.el = function (tag, attrs, children) {
    const node = document.createElement(tag);
    attrs = attrs || {};
    for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'html') node.innerHTML = v;
      else if (k === 'style') node.style.cssText = v;
      else if (k === 'on') for (const ev in v) node.addEventListener(ev, v[ev]);
      else node.setAttribute(k, v === true ? '' : v);
    }
    (children || []).forEach((c) => {
      if (c == null || c === false) return;
      node.append(c instanceof Node ? c : document.createTextNode(String(c)));
    });
    return node;
  };
  const el = BVH.el;

  BVH.img = function (src, fallbackEmoji, cls) {
    const wrap = el('span', { class: 'img-wrap ' + (cls || '') });
    const im = el('img', { src: src, alt: '', draggable: 'false' });
    im.onerror = () => {
      wrap.innerHTML = '';
      wrap.append(el('span', { class: 'img-fallback', text: fallbackEmoji || '⭐' }));
    };
    wrap.append(im);
    return wrap;
  };

  BVH.stripTone = (s) =>
    s.normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC');

  BVH.inside = (x, y, node) => {
    const r = node.getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  };

  /* ---------------- Lưu tiến độ & Nhiều hồ sơ (localStorage) ---------------- */
  const KEY_V2 = 'bevuihoc.v2';
  const KEY_V1 = 'bevuihoc.v1';
  const DEFAULT_SETTINGS = {
    voiceName: '',
    rate: 0.95,
    voiceVol: 1.0,
    bgm: true,
    bgmVol: 0.22,
    sfx: true,
    breakMinutes: 20,
    dailyLimitMinutes: 45,
  };

  function makeProfile(name, avatar, level) {
    return {
      id: 'p_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
      name: name || 'Bé Bông',
      avatar: avatar || '🐣',
      level: level || 'mam',
      stars: 0,
      stickers: [],
      album: { scene: 'meadow', placed: [] },
      games: {},
      letters: {}, // { ch: { seen, right, wrong } }
      numbers: {}, // { num: { right, wrong } }
      dailyPlay: { date: BVH.todayStr(), minutes: 0 },
      pet: { type: 'owl', name: 'Cú Bông', level: 1, xp: 0, food: 3, happy: 85, hunger: 80, clean: 85, accessory: '', unlockedAcc: [] },
      quests: { date: BVH.todayStr(), todayPlays: 0, todayIslands: [], todayPetCare: 0, claimedDaily: [], claimedMilestones: [] },
      treasure: { opened: [], keys: 1 },
      titles: { active: 'mam-non', unlocked: ['mam-non'] },
      checkin: { lastDate: '', streak: 0 },
    };
  }

  function normalizeProfile(p) {
    const base = makeProfile(p.name, p.avatar, p.level);
    const merged = Object.assign(base, p);
    merged.stickers = Array.isArray(merged.stickers) ? merged.stickers : [];
    merged.album = Object.assign({ scene: 'meadow', placed: [] }, merged.album);
    merged.album.placed = Array.isArray(merged.album.placed) ? merged.album.placed : [];
    merged.games = merged.games || {};
    merged.letters = merged.letters || {};
    merged.numbers = merged.numbers || {};
    for (const k in merged.letters) {
      if (typeof merged.letters[k] === 'number') {
        merged.letters[k] = { seen: merged.letters[k], right: 0, wrong: 0 };
      }
    }
    const today = BVH.todayStr();
    if (!merged.dailyPlay || merged.dailyPlay.date !== today) {
      merged.dailyPlay = { date: today, minutes: 0 };
    }
    merged.pet = Object.assign(base.pet, merged.pet || {});
    merged.pet.unlockedAcc = Array.isArray(merged.pet.unlockedAcc) ? merged.pet.unlockedAcc : [];
    merged.quests = Object.assign(base.quests, merged.quests || {});
    if (merged.quests.date !== today) {
      merged.quests.date = today;
      merged.quests.todayPlays = 0;
      merged.quests.todayIslands = [];
      merged.quests.todayPetCare = 0;
      merged.quests.claimedDaily = [];
    }
    merged.quests.todayIslands = Array.isArray(merged.quests.todayIslands) ? merged.quests.todayIslands : [];
    merged.quests.claimedDaily = Array.isArray(merged.quests.claimedDaily) ? merged.quests.claimedDaily : [];
    merged.quests.claimedMilestones = Array.isArray(merged.quests.claimedMilestones) ? merged.quests.claimedMilestones : [];
    merged.treasure = Object.assign(base.treasure, merged.treasure || {});
    merged.treasure.opened = Array.isArray(merged.treasure.opened) ? merged.treasure.opened : [];
    merged.titles = Object.assign(base.titles, merged.titles || {});
    merged.titles.unlocked = Array.isArray(merged.titles.unlocked) && merged.titles.unlocked.length ? merged.titles.unlocked : ['mam-non'];
    merged.checkin = Object.assign(base.checkin, merged.checkin || {});
    return merged;
  }

  function loadStore() {
    try {
      const raw2 = JSON.parse(localStorage.getItem(KEY_V2));
      if (raw2 && Array.isArray(raw2.profiles) && raw2.profiles.length) {
        const profiles = raw2.profiles.map(normalizeProfile);
        const activeId = profiles.some((p) => p.id === raw2.activeId) ? raw2.activeId : profiles[0].id;
        return {
          activeId,
          profiles,
          settings: Object.assign({}, DEFAULT_SETTINGS, raw2.settings),
        };
      }
      const raw1 = JSON.parse(localStorage.getItem(KEY_V1));
      if (raw1) {
        const p = makeProfile('Bé Bông', '🐣', raw1.level || 'mam');
        p.stars = raw1.stars || 0;
        p.games = raw1.games || {};
        p.letters = raw1.letters || {};
        return {
          activeId: p.id,
          profiles: [normalizeProfile(p)],
          settings: Object.assign({}, DEFAULT_SETTINGS, raw1.settings),
        };
      }
    } catch (e) { /* bỏ qua */ }
    const p = makeProfile('Bé Bông', '🐣', 'mam');
    return { activeId: p.id, profiles: [p], settings: Object.assign({}, DEFAULT_SETTINGS) };
  }

  BVH.store = {
    data: loadStore(),
    save() {
      try { localStorage.setItem(KEY_V2, JSON.stringify(this.data)); } catch (e) { /* bỏ qua */ }
    },
    profile() {
      const p = this.data.profiles.find((x) => x.id === this.data.activeId) || this.data.profiles[0];
      const today = BVH.todayStr();
      if (p.dailyPlay.date !== today) p.dailyPlay = { date: today, minutes: 0 };
      if (p.quests && p.quests.date !== today) {
        p.quests.date = today;
        p.quests.todayPlays = 0;
        p.quests.todayIslands = [];
        p.quests.todayPetCare = 0;
        p.quests.claimedDaily = [];
      }
      return p;
    },
    setProfile(id) {
      if (this.data.profiles.some((p) => p.id === id)) {
        this.data.activeId = id;
        this.save();
      }
    },
    addProfile(name, avatar, level) {
      const p = makeProfile(name, avatar, level);
      this.data.profiles.push(p);
      this.data.activeId = p.id;
      this.save();
      return p;
    },
    updateProfile(id, patch) {
      const p = this.data.profiles.find((x) => x.id === id);
      if (!p) return;
      Object.assign(p, patch);
      this.save();
    },
    deleteProfile(id) {
      if (this.data.profiles.length <= 1) return false;
      this.data.profiles = this.data.profiles.filter((x) => x.id !== id);
      if (this.data.activeId === id) this.data.activeId = this.data.profiles[0].id;
      this.save();
      return true;
    },
    addPetXp(xp) {
      const p = this.profile();
      p.pet.xp += xp;
      let leveled = false;
      while (p.pet.xp >= 50 && p.pet.level < 10) {
        p.pet.xp -= 50;
        p.pet.level++;
        leveled = true;
      }
      return leveled;
    },
    checkTitles() {
      const p = this.profile();
      const newly = [];
      (BVH.TITLES || []).forEach((t) => {
        if (!p.titles.unlocked.includes(t.id) && t.check(p)) {
          p.titles.unlocked.push(t.id);
          newly.push(t);
        }
      });
      return newly;
    },
    activeTitleObj() {
      const p = this.profile();
      return (BVH.TITLES || []).find((t) => t.id === p.titles.active) || (BVH.TITLES || [])[0] || { icon: '🌱', name: 'Mầm Non Chăm Chỉ' };
    },
    petStageEmoji() {
      const p = this.profile();
      const def = (BVH.PETS || []).find((x) => x.id === p.pet.type) || (BVH.PETS || [])[0];
      if (!def) return '🦉';
      const idx = p.pet.level >= 5 ? 3 : (p.pet.level >= 3 ? 2 : (p.pet.level >= 2 ? 1 : 0));
      return def.stages[idx];
    },
    canDailyCheckin() {
      return this.profile().checkin.lastDate !== BVH.todayStr();
    },
    openableChestsCount() {
      const p = this.profile();
      return (BVH.TREASURE_STOPS || []).filter((st) => !p.treasure.opened.includes(st.id) && p.stars >= st.needStars).length;
    },
    totalPlaysCount() {
      const p = this.profile();
      return Object.values(p.games).reduce((sum, g) => sum + (g.plays || 0), 0);
    },
    claimableQuestsCount() {
      return BVH.getClaimableQuestsCount ? BVH.getClaimableQuestsCount() : 0;
    },
    finishGame(id, stars) {
      const p = this.profile();
      const g = p.games[id] || { plays: 0, stars: 0 };
      g.plays++;
      g.stars = Math.max(g.stars, stars);
      p.games[id] = g;
      p.stars += stars;
      // Cập nhật nhiệm vụ hằng ngày + thưởng thức ăn & XP cho thú cưng
      p.quests.todayPlays++;
      const gameDef = BVH.games[id];
      if (gameDef && !p.quests.todayIslands.includes(gameDef.island)) {
        p.quests.todayIslands.push(gameDef.island);
      }
      p.pet.food += 1;
      this.addPetXp(15);
      this.checkTitles();
      this.save();
    },
    seeLetter(ch) {
      const p = this.profile();
      const rec = p.letters[ch] || { seen: 0, right: 0, wrong: 0 };
      rec.seen++;
      p.letters[ch] = rec;
      this.save();
    },
    recordLetter(ch, ok) {
      if (!ch) return;
      const p = this.profile();
      const rec = p.letters[ch] || { seen: 0, right: 0, wrong: 0 };
      if (ok) rec.right++; else rec.wrong++;
      p.letters[ch] = rec;
      this.save();
    },
    recordNumber(n, ok) {
      if (n == null) return;
      const k = String(n);
      const p = this.profile();
      const rec = p.numbers[k] || { right: 0, wrong: 0 };
      if (ok) rec.right++; else rec.wrong++;
      p.numbers[k] = rec;
      this.save();
    },
    availableGifts() {
      const p = this.profile();
      const totalStickers = (BVH.STICKERS || []).length;
      const locked = Math.max(0, totalStickers - p.stickers.length);
      const earned = Math.floor(p.stars / 3) - p.stickers.length;
      return Math.max(0, Math.min(earned, locked));
    },
    starsToNextGift() {
      const p = this.profile();
      const totalStickers = (BVH.STICKERS || []).length;
      if (p.stickers.length >= totalStickers) return 0;
      const needed = (p.stickers.length + 1) * 3 - p.stars;
      return Math.max(0, needed);
    },
    unlockRandomSticker() {
      if (this.availableGifts() <= 0) return null;
      const p = this.profile();
      const locked = (BVH.STICKERS || []).filter((s) => !p.stickers.includes(s.id));
      if (!locked.length) return null;
      const chosen = BVH.pick(locked);
      p.stickers.push(chosen.id);
      this.save();
      return chosen;
    },
    placeSticker(stickerId, x, y) {
      const p = this.profile();
      const item = {
        uid: 's_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5),
        stickerId,
        x: x != null ? x : BVH.rand(18, 82),
        y: y != null ? y : BVH.rand(22, 78),
        scale: 1,
        rot: BVH.rand(-10, 10),
      };
      p.album.placed.push(item);
      this.save();
      return item;
    },
    moveSticker(uid, x, y) {
      const p = this.profile();
      const it = p.album.placed.find((s) => s.uid === uid);
      if (it) {
        it.x = Math.max(6, Math.min(94, x));
        it.y = Math.max(8, Math.min(92, y));
        this.save();
      }
    },
    removePlaced(uid) {
      const p = this.profile();
      p.album.placed = p.album.placed.filter((s) => s.uid !== uid);
      this.save();
    },
    setScene(sceneId) {
      const p = this.profile();
      p.album.scene = sceneId;
      this.save();
    },
    addPlayMinutes(mins) {
      const p = this.profile();
      p.dailyPlay.minutes = Math.round((p.dailyPlay.minutes + mins) * 100) / 100;
      this.save();
    },
    resetProfile() {
      const p = this.profile();
      const fresh = makeProfile(p.name, p.avatar, p.level);
      fresh.id = p.id;
      const idx = this.data.profiles.findIndex((x) => x.id === p.id);
      if (idx >= 0) this.data.profiles[idx] = fresh;
      this.save();
    },
  };

  /* ---------------- Hiệu ứng âm thanh & Nhạc nền (Web Audio) ---------------- */
  let actx = null;
  BVH.unlockAudio = function () {
    if (!actx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (C) actx = new C();
    }
    if (actx && actx.state === 'suspended') actx.resume();
    if (BVH.store.data.settings.bgm) BVH.bgm.start();
    return actx;
  };

  function tone(freq, start, dur, type, vol, freqEnd) {
    if (!BVH.store.data.settings.sfx) return;
    const c = BVH.unlockAudio();
    if (!c) return;
    const o = c.createOscillator();
    const g = c.createGain();
    const t = c.currentTime + start;
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
  const SCALE = [262, 294, 330, 349, 392, 440, 494, 523, 587, 659, 698, 784, 880, 988, 1047];
  BVH.sfx = {
    correct() { tone(660, 0, 0.15, 'triangle', 0.22); tone(880, 0.12, 0.3, 'triangle', 0.22); },
    wrong() { tone(330, 0, 0.22, 'sine', 0.15, 220); },
    pop() { tone(420, 0, 0.09, 'square', 0.07, 1400); tone(900, 0.02, 0.06, 'sine', 0.08); },
    tap() { tone(720, 0, 0.07, 'sine', 0.12); },
    win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.28, 'triangle', 0.18)); },
    note(i) { tone(SCALE[Math.abs(i) % SCALE.length], 0, 0.35, 'triangle', 0.18); },
    whoosh() { tone(200, 0, 0.25, 'sawtooth', 0.04, 800); },
    jump() { tone(280, 0, 0.18, 'sine', 0.16, 620); },
    gift() { [523, 659, 784, 1047, 1318].forEach((f, i) => tone(f, i * 0.08, 0.3, 'sine', 0.16)); },
    sparkle() { tone(1047, 0, 0.1, 'sine', 0.12); tone(1318, 0.07, 0.14, 'sine', 0.12); tone(1568, 0.14, 0.2, 'sine', 0.1); },
    horn() { tone(440, 0, 0.1, 'triangle', 0.14); tone(554, 0.11, 0.15, 'triangle', 0.14); },
  };

  const MELODY = [
    523, 659, 784, 659, 880, 784, 659, 0,
    587, 659, 784, 587, 523, 0, 392, 0,
    523, 659, 784, 1047, 880, 784, 659, 0,
    587, 784, 659, 587, 523, 0, 0, 0,
  ];
  let bgmTimer = null;
  let bgmStep = 0;
  let bgmDucked = false;
  BVH.bgm = {
    start() {
      if (bgmTimer || !BVH.store.data.settings.bgm) return;
      bgmTimer = setInterval(() => {
        if (document.hidden || !BVH.store.data.settings.bgm || !actx || actx.state !== 'running') return;
        const f = MELODY[bgmStep++ % MELODY.length];
        if (!f) return;
        const baseVol = BVH.store.data.settings.bgmVol || 0.22;
        const vol = baseVol * 0.18 * (bgmDucked ? 0.3 : 1);
        if (vol <= 0.001) return;
        const o = actx.createOscillator();
        const g = actx.createGain();
        const t = actx.currentTime;
        o.type = 'sine';
        o.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
        o.connect(g).connect(actx.destination);
        o.start(t);
        o.stop(t + 0.45);
      }, 460);
    },
    stop() {
      if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    },
    toggle() {
      const s = BVH.store.data.settings;
      s.bgm = !s.bgm;
      BVH.store.save();
      if (s.bgm) { BVH.unlockAudio(); this.start(); } else this.stop();
      return s.bgm;
    },
    duck(on) { bgmDucked = !!on; },
  };

  /* ---------------- Giọng đọc (MP3 thu sẵn -> fallback Web Speech) ---------------- */
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  let viVoices = [];
  function refreshVoices() {
    if (!synth) return;
    viVoices = synth.getVoices().filter((v) => /^vi([-_]|$)/i.test(v.lang));
  }
  if (synth) {
    refreshVoices();
    synth.onvoiceschanged = refreshVoices;
  }
  BVH.voice = {
    hasRecorded() { return Object.keys(window.BVH_AUDIO || {}).length > 0; },
    list() { refreshVoices(); return viVoices; },
    get() {
      refreshVoices();
      if (!viVoices.length) return null;
      const name = BVH.store.data.settings.voiceName;
      const chosen = viVoices.find((v) => v.name === name);
      if (chosen) return chosen;
      const prefer = [/HoaiMy/i, /NamMinh/i, /Natural/i, /Online/i, /Google/i];
      for (const re of prefer) {
        const v = viVoices.find((x) => re.test(x.name));
        if (v) return v;
      }
      return viVoices[0];
    },
  };

  let speakToken = 0;
  let currentAudio = null;
  function setSpeakingUI(on) {
    BVH.bgm.duck(on);
    document.querySelectorAll('.mascot-img, .repeat-btn').forEach((n) => n.classList.toggle('speaking', !!on));
  }
  function stopSpeech() {
    if (synth) synth.cancel();
    if (currentAudio) {
      currentAudio.onended = currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio = null;
    }
    setSpeakingUI(false);
  }
  BVH.stopSpeech = stopSpeech;

  const normKey = (s) =>
    String(s)
      .trim()
      .toLowerCase()
      .replace(/[!?.,…:"'“”–—]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  BVH.normAudioKey = normKey;

  function playClips(urls, token) {
    setSpeakingUI(true);
    const rate = Math.max(0.75, Math.min(1.25, BVH.store.data.settings.rate || 0.95));
    const vol = Math.max(0, Math.min(1, BVH.store.data.settings.voiceVol != null ? BVH.store.data.settings.voiceVol : 1));
    const audios = urls.map((url) => {
      const a = new Audio(url);
      a.preload = 'auto';
      a.playbackRate = rate;
      a.volume = vol;
      return a;
    });
    return audios
      .reduce(
        (p, a) =>
          p.then(
            () =>
              new Promise((resolve) => {
                if (token !== speakToken) return resolve();
                currentAudio = a;
                let doneFlag = false;
                const finish = () => { if (!doneFlag) { doneFlag = true; resolve(); } };
                a.onended = finish;
                a.onerror = finish;
                const pr = a.play();
                if (pr && pr.catch) pr.catch(finish);
              })
          ),
        Promise.resolve()
      )
      .then(() => {
        if (token === speakToken) {
          currentAudio = null;
          setSpeakingUI(false);
        }
      });
  }

  function tts(text, token) {
    return new Promise((resolve) => {
      const v = BVH.voice.get();
      if (!synth || !v) {
        setTimeout(resolve, Math.min(2200, 650 + text.length * 35));
        return;
      }
      setSpeakingUI(true);
      let finished = false;
      const done = () => {
        if (!finished) {
          finished = true;
          clearTimeout(safety);
          if (token === speakToken) setSpeakingUI(false);
          resolve();
        }
      };
      const safety = setTimeout(done, 2000 + text.length * 120);
      const u = new SpeechSynthesisUtterance(text);
      u.lang = v.lang || 'vi-VN';
      u.voice = v;
      u.rate = BVH.store.data.settings.rate || 0.95;
      u.volume = BVH.store.data.settings.voiceVol != null ? BVH.store.data.settings.voiceVol : 1;
      u.pitch = 1.05;
      u.onend = done;
      u.onerror = done;
      setTimeout(() => {
        if (token !== speakToken) return done();
        synth.speak(u);
      }, 40);
    });
  }

  function resolveAudioUrls(parts, fullText) {
    const files = window.BVH_AUDIO || {};
    // 1. Khớp trọn câu (tự nhiên nhất)
    const fullKey = normKey(fullText);
    if (fullKey && files[fullKey]) return ['audio/' + files[fullKey]];
    // 2. Khớp từng câu riêng lẻ (khi ghép lời khen + câu giải thích)
    const sentences = fullText.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
    if (sentences.length > 1 && sentences.every((s) => files[normKey(s)])) {
      return sentences.map((s) => 'audio/' + files[normKey(s)]);
    }
    // 3. Khớp từng mảnh đã tách (cho câu động: phép tính, đếm số...)
    if (parts.length && parts.every((p) => files[normKey(p)])) {
      return parts.map((p) => 'audio/' + files[normKey(p)]);
    }
    return null;
  }

  BVH.speak = function (parts, lang) {
    if (!Array.isArray(parts)) parts = [parts];
    parts = parts.flat().filter((p) => p != null && p !== '').map(String);
    const text = parts.join(' ').replace(/\s+([!?.,])/g, '$1');
    BVH.setBubble(text);
    stopSpeech();
    const token = ++speakToken;
    if (!text) return Promise.resolve();
    const urls = resolveAudioUrls(parts, text);
    if (urls) return playClips(urls, token);
    if (lang === 'en') return ttsEn(text, token);
    return tts(text, token);
  };

  function ttsEn(text, token) {
    return new Promise((resolve) => {
      if (!synth) { setTimeout(resolve, 900); return; }
      const enVoices = synth.getVoices().filter((v) => /^en([-_]|$)/i.test(v.lang));
      const v = enVoices.find((x) => /Zira|Aria|Jenny|Samantha|Google US/i.test(x.name)) || enVoices[0];
      if (!v) { setTimeout(resolve, 900); return; }
      setSpeakingUI(true);
      let finished = false;
      const done = () => { if (!finished) { finished = true; clearTimeout(safety); if (token === speakToken) setSpeakingUI(false); resolve(); } };
      const safety = setTimeout(done, 1800 + text.length * 100);
      const u = new SpeechSynthesisUtterance(text);
      u.lang = v.lang || 'en-US';
      u.voice = v;
      u.rate = 0.88;
      u.volume = BVH.store.data.settings.voiceVol != null ? BVH.store.data.settings.voiceVol : 1;
      u.onend = done; u.onerror = done;
      setTimeout(() => { if (token !== speakToken) return done(); synth.speak(u); }, 30);
    });
  }

  BVH.speakEn = (text) => BVH.speak([text], 'en');

  BVH.setBubble = function (text) {
    document.querySelectorAll('[data-bubble]').forEach((b) => {
      b.textContent = text;
      b.classList.remove('bubble-pop');
      void b.offsetWidth;
      b.classList.add('bubble-pop');
    });
  };

  BVH.PRAISE = ['Giỏi quá!', 'Đúng rồi!', 'Bé giỏi quá trời!', 'Hay quá nha!', 'Tuyệt vời!', 'Đúng rồi, giỏi ghê!'];
  BVH.TRY = ['Chưa đúng rồi, bé thử lại nha!', 'Thử lại nha bé!', 'Gần đúng rồi, bé thử lần nữa nha!'];

  /* ---------------- Kéo – thả (chuột + cảm ứng) ---------------- */
  BVH.draggable = function (node, opts) {
    let sx = 0, sy = 0, dragging = false, pid = null;
    node.style.touchAction = 'none';
    node.addEventListener('pointerdown', (e) => {
      if (pid !== null) return;
      pid = e.pointerId;
      sx = e.clientX; sy = e.clientY; dragging = false;
      try { node.setPointerCapture(pid); } catch (err) { /* bỏ qua */ }
    });
    node.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pid) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!dragging && Math.hypot(dx, dy) > 8) {
        dragging = true;
        node.classList.add('dragging');
        opts.onStart && opts.onStart(e.clientX, e.clientY);
      }
      if (dragging) {
        if (!opts.customMove) node.style.transform = `translate(${dx}px, ${dy}px) scale(1.12)`;
        opts.onMove && opts.onMove(e.clientX, e.clientY, dx, dy);
      }
    });
    const end = (e) => {
      if (e.pointerId !== pid) return;
      pid = null;
      const wasDrag = dragging;
      dragging = false;
      node.classList.remove('dragging');
      if (!opts.customMove) node.style.transform = '';
      if (wasDrag) opts.onDrop && opts.onDrop(e.clientX, e.clientY);
      else if (e.type === 'pointerup') opts.onTap && opts.onTap();
    };
    node.addEventListener('pointerup', end);
    node.addEventListener('pointercancel', end);
  };

  /* ---------------- Quản lý màn hình ---------------- */
  let cleanups = [];
  BVH.mount = function (node) {
    cleanups.forEach((fn) => { try { fn(); } catch (e) { console.error(e); } });
    cleanups = [];
    stopSpeech();
    const app = document.getElementById('app');
    app.innerHTML = '';
    app.append(node);
    window.scrollTo(0, 0);
  };
  BVH.onUnmount = (fn) => cleanups.push(fn);

  BVH.mascotBubble = function (text, small) {
    return el('div', { class: 'mascot-talk' + (small ? ' small' : '') }, [
      BVH.img('assets/images/mascot.jpg', '🦉', 'mascot-img'),
      el('div', { class: 'bubble', 'data-bubble': '', text: text || '' }),
    ]);
  };

  /* ---------------- Khung chạy trò chơi ---------------- */
  BVH.games = {};
  BVH.registerGame = (def) => {
    BVH.games[def.id] = def;
    if (def.levelHint && BVH.GAME_LEVEL_HINT && !BVH.GAME_LEVEL_HINT[def.id]) {
      BVH.GAME_LEVEL_HINT[def.id] = def.levelHint;
    }
  };

  BVH.runGame = function (id) {
    const game = BVH.games[id];
    if (!game) return;
    BVH.unlockAudio();
    const level = BVH.store.profile().level;
    const repeatBtn = el('button', { class: 'icon-btn repeat-btn', title: 'Nghe lại', text: '🔊' });
    const homeBtn = el('button', { class: 'icon-btn', title: 'Về đảo', text: '🏝️' });
    const dots = el('div', { class: 'progress-dots' });
    const stage = el('div', { class: 'stage' });
    const screen = el('div', { class: 'screen game-screen theme-' + game.island }, [
      el('div', { class: 'game-top' }, [homeBtn, BVH.mascotBubble('', true), dots, repeatBtn]),
      stage,
    ]);

    const timers = [];
    const rafs = [];
    const cleanFns = [];
    const ctx = {
      id, level, stage, alive: true,
      speak: (p) => BVH.speak(p).then(() => (ctx.alive ? undefined : new Promise(() => {}))),
      wait: (ms) => new Promise((r) => { timers.push(setTimeout(() => ctx.alive && r(), ms)); }),
      timeout: (fn, ms) => { const t = setTimeout(() => ctx.alive && fn(), ms); timers.push(t); return t; },
      interval: (fn, ms) => { const t = setInterval(() => ctx.alive && fn(), ms); timers.push(t); return t; },
      raf: (fn) => { const r = requestAnimationFrame((ts) => ctx.alive && fn(ts)); rafs.push(r); return r; },
      listen: (target, ev, fn, o) => { target.addEventListener(ev, fn, o); cleanFns.push(() => target.removeEventListener(ev, fn, o)); },
      onRepeat: null,
      sfx: BVH.sfx,
      setProgress(done, total) {
        dots.innerHTML = '';
        for (let i = 0; i < total; i++) dots.append(el('span', { class: 'dot' + (i < done ? ' on' : '') }));
      },
      correct(extra) {
        BVH.sfx.correct();
        return ctx.speak([BVH.pick(BVH.PRAISE), extra]);
      },
      wrong(text) {
        BVH.sfx.wrong();
        return ctx.speak(text || BVH.pick(BVH.TRY));
      },
      finish(stars) {
        if (!ctx.alive || ctx.finished) return;
        ctx.finished = true;
        stars = stars || 3;
        BVH.store.finishGame(id, stars);
        BVH.showReward(game, stars);
      },
    };

    homeBtn.addEventListener('click', () => { BVH.sfx.tap(); BVH.showIsland(game.island); });
    repeatBtn.addEventListener('click', () => { BVH.sfx.tap(); ctx.onRepeat && ctx.onRepeat(); });

    BVH.mount(screen);
    BVH.onUnmount(() => {
      ctx.alive = false;
      timers.forEach((t) => { clearTimeout(t); clearInterval(t); });
      rafs.forEach((r) => cancelAnimationFrame(r));
      cleanFns.forEach((fn) => fn());
      game.cleanup && game.cleanup();
    });
    try {
      game.start(ctx);
    } catch (e) {
      console.error(e);
      stage.append(el('p', { class: 'error', text: 'Ối, trò chơi bị lỗi: ' + e.message }));
    }
  };

  /* ---------------- Màn khen thưởng ---------------- */
  BVH.confetti = function (count) {
    const layer = el('div', { class: 'confetti-layer' });
    const pieces = ['⭐', '🌟', '🎈', '🎉', '💖', '✨'];
    for (let i = 0; i < (count || 40); i++) {
      const p = el('span', {
        class: 'confetti',
        text: Math.random() < 0.5 ? BVH.pick(pieces) : '',
        style: `left:${Math.random() * 100}%; animation-delay:${Math.random() * 0.8}s; animation-duration:${2 + Math.random() * 1.5}s; background:${Math.random() < 0.5 ? BVH.pick(BVH.COLORS) : 'transparent'}`,
      });
      layer.append(p);
    }
    document.body.append(layer);
    setTimeout(() => layer.remove(), 4000);
  };

  BVH.showReward = function (game, stars) {
    BVH.sfx.win();
    BVH.confetti(50);
    const starRow = el('div', { class: 'reward-stars' });
    for (let i = 0; i < 3; i++) {
      starRow.append(el('span', { class: 'reward-star' + (i < stars ? ' on' : ''), style: `animation-delay:${0.3 + i * 0.25}s`, text: '⭐' }));
    }
    const gifts = BVH.store.availableGifts();
    const chests = BVH.store.openableChestsCount();
    const quests = BVH.store.claimableQuestsCount();
    const actions = [
      el('button', { class: 'big-btn green', on: { click: () => { BVH.sfx.tap(); BVH.runGame(game.id); } } }, ['🔁 Chơi lại']),
      el('button', { class: 'big-btn blue', on: { click: () => { BVH.sfx.tap(); BVH.showIsland(game.island); } } }, ['🏝️ Trò khác']),
    ];
    if (chests > 0 && BVH.showTreasureMap) {
      actions.unshift(
        el('button', { class: 'big-btn yellow gift-pulse', on: { click: () => { BVH.sfx.gift(); BVH.showTreasureMap(); } } }, ['🗺️ Mở Rương Kho Báu!'])
      );
    } else if (quests > 0 && BVH.showQuests) {
      actions.unshift(
        el('button', { class: 'big-btn yellow gift-pulse', on: { click: () => { BVH.sfx.gift(); BVH.showQuests(); } } }, ['📋 Nhận thưởng Nhiệm vụ!'])
      );
    } else if (gifts > 0 && BVH.showAlbum) {
      actions.unshift(
        el('button', { class: 'big-btn yellow gift-pulse', on: { click: () => { BVH.sfx.gift(); BVH.showAlbum(true); } } }, ['🎁 Mở quà Sticker!'])
      );
    }
    const overlay = el('div', { class: 'overlay reward' }, [
      el('div', { class: 'reward-card' }, [
        BVH.img('assets/images/mascot-cheer.jpg', '🦉', 'reward-mascot'),
        el('h2', { text: 'Giỏi quá!' }),
        starRow,
        el('p', { class: 'pet-bonus-hint', text: '🍎 +1 thức ăn & +15 XP cho thú cưng ' + BVH.store.profile().pet.name + '!' }),
        gifts > 0 ? el('p', { class: 'gift-hint', text: '🎁 Bé có ' + gifts + ' hộp quà sticker mới!' }) : null,
        el('div', { class: 'reward-actions' }, actions),
      ]),
    ]);
    const im = overlay.querySelector('.reward-mascot img');
    if (im) im.onerror = () => { im.onerror = null; im.src = 'assets/images/mascot.jpg'; };
    document.querySelector('.screen').append(overlay);
    if (gifts > 0) {
      BVH.speak(['Giỏi quá!', 'Bé được ba ngôi sao và có quà sticker mới nha!']);
    } else {
      BVH.speak(['Giỏi quá!', 'Bé được ba ngôi sao!']);
    }
  };

  /* ---------------- Khóa phụ huynh: Giữ 3 giây HOẶC phép tính người lớn ---------------- */
  BVH.holdButton = function (label, onDone, ms, onTap) {
    ms = ms || 3000;
    const fill = el('span', { class: 'hold-fill' });
    const b = el('button', { class: 'hold-btn' }, [fill, el('span', { class: 'hold-label', text: label })]);
    let raf = null, heldMs = 0, start = 0;
    const reset = () => { cancelAnimationFrame(raf); raf = null; b.style.setProperty('--p', 0); };
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      start = performance.now();
      heldMs = 0;
      const step = (now) => {
        heldMs = now - start;
        const p = Math.min(1, heldMs / ms);
        b.style.setProperty('--p', p);
        if (p >= 1) { reset(); onDone(); } else raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    b.addEventListener('pointerup', () => {
      const wasTap = raf !== null && heldMs < 350;
      reset();
      if (wasTap && onTap) onTap();
    });
    ['pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, reset));
    return b;
  };

  BVH.openParentGate = function (onPass) {
    const a = BVH.rand(6, 9), b = BVH.rand(4, 9);
    const ans = a * b;
    const opts = new Set([ans]);
    while (opts.size < 4) opts.add(ans + BVH.pick([-6, -4, -3, -2, -1, 1, 2, 3, 4, 6]));
    const err = el('p', { class: 'gate-err' });
    const ov = el('div', { class: 'overlay gate-overlay' }, [
      el('div', { class: 'reward-card gate-card' }, [
        el('h3', { text: '🔒 Dành cho Phụ huynh' }),
        el('p', { text: 'Trả lời phép tính để mở khóa:' }),
        el('div', { class: 'gate-math', text: `${a} × ${b} = ?` }),
        el('div', { class: 'gate-opts' }, BVH.shuffle([...opts]).map((v) =>
          el('button', {
            class: 'small-btn gate-opt',
            text: String(v),
            on: {
              click: () => {
                if (v === ans) { ov.remove(); onPass(); }
                else { err.textContent = 'Chưa đúng, phụ huynh thử lại nhé!'; }
              },
            },
          })
        )),
        err,
        el('div', { class: 'gate-or' }, [
          BVH.holdButton('Hoặc giữ 3 giây để mở', () => { ov.remove(); onPass(); }),
          el('button', { class: 'small-btn', text: '✖ Đóng', on: { click: () => ov.remove() } }),
        ]),
      ]),
    ]);
    document.body.append(ov);
  };

  /* ---------------- Nhắc nghỉ mắt & Giới hạn ngày ---------------- */
  let playedMs = 0;
  let lastTick = Date.now();
  let extraDailyMin = 0;
  BVH.resetPlayTimer = () => { playedMs = 0; lastTick = Date.now(); };

  setInterval(() => {
    const now = Date.now();
    const dt = now - lastTick;
    lastTick = now;
    if (document.hidden) return;
    if (document.querySelector('.break-overlay, .parent, .welcome')) return;
    playedMs += dt;
    BVH.store.addPlayMinutes(dt / 60000);
    const s = BVH.store.data.settings;
    const todayMin = BVH.store.profile().dailyPlay.minutes;

    if (s.dailyLimitMinutes > 0 && todayMin >= s.dailyLimitMinutes + extraDailyMin) {
      BVH.stopSpeech();
      const ov = el('div', { class: 'overlay break-overlay' }, [
        el('div', { class: 'reward-card' }, [
          BVH.img('assets/images/mascot.jpg', '🦉', 'reward-mascot'),
          el('h2', { text: 'Hết giờ chơi hôm nay rồi! 🌙' }),
          el('p', { text: 'Hôm nay bé đã chơi ' + Math.round(todayMin) + ' phút rồi. Mai mình lại chơi tiếp nha!' }),
          BVH.holdButton('Phụ huynh: giữ 3 giây cho thêm 15 phút', () => { extraDailyMin += 15; playedMs = 0; ov.remove(); }),
        ]),
      ]);
      document.body.append(ov);
      BVH.speak('Hết giờ chơi hôm nay rồi! Mai mình lại chơi tiếp nha!');
      return;
    }

    if (s.breakMinutes > 0 && playedMs > s.breakMinutes * 60000) {
      BVH.stopSpeech();
      const ov = el('div', { class: 'overlay break-overlay' }, [
        el('div', { class: 'reward-card' }, [
          BVH.img('assets/images/mascot.jpg', '🦉', 'reward-mascot'),
          el('h2', { text: 'Bé nghỉ mắt chút nha! 😴' }),
          el('p', { text: 'Bé đã chơi lâu rồi. Mình đi uống nước, nhìn ra xa một chút nha!' }),
          BVH.holdButton('Phụ huynh: giữ 3 giây để chơi tiếp', () => { playedMs = 0; ov.remove(); }),
        ]),
      ]);
      document.body.append(ov);
      BVH.speak('Bé đã chơi lâu rồi. Mình nghỉ mắt chút nha!');
    }
  }, 15000);

  document.addEventListener('contextmenu', (e) => e.preventDefault());
})();
