/* =========================================================
   Bé Vui Học – DỮ LIỆU (data.js)
   Dùng từ ngữ miền Nam: trái (quả), banh (bóng), ly (cốc)...
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;

  BVH.LEVELS = {
    mam: { name: 'Mầm', age: '3–4 tuổi', icon: '🌱' },
    choi: { name: 'Chồi', age: '4–5 tuổi', icon: '🌿' },
    la: { name: 'Lá', age: '5–6 tuổi', icon: '🍃' },
  };

  BVH.AVATARS = ['🐣', '🐰', '🐻', '🐱', '🐶', '🦊', '🐼', '🦁', '🦄', '🐸'];

  BVH.ISLANDS = [
    { id: 'chu',      name: 'Đảo Chữ Cái',       say: 'Đảo chữ cái',          img: 'assets/images/island-letters.jpg',  emoji: '🔤', color: '#ff8fab', group: 'core' },
    { id: 'dem',      name: 'Đảo Đếm Số',        say: 'Đảo đếm số',           img: 'assets/images/island-counting.jpg', emoji: '🔢', color: '#ffb703', group: 'core' },
    { id: 'toan',     name: 'Đảo Toán Học',      say: 'Đảo toán học',         img: 'assets/images/island-math.jpg',     emoji: '🔺', color: '#4fb3f6', group: 'core' },
    { id: 'maytinh',  name: 'Đảo Máy Tính',      say: 'Đảo máy tính',         img: 'assets/images/island-computer.jpg', emoji: '🖱️', color: '#7bd389', group: 'core' },
    { id: 'toanhoc',  name: 'Toán Học Nâng Cao', say: 'Khu toán học',         img: '', emoji: '🧮', color: '#3b82f6', group: 'extra', bg: 'linear-gradient(135deg,#dbeafe,#93c5fd)' },
    { id: 'tienganh', name: 'Tiếng Anh Vui',     say: 'Khu tiếng anh',        img: '', emoji: '🇬🇧', color: '#ec4899', group: 'extra', bg: 'linear-gradient(135deg,#fce7f3,#f9a8d4)' },
    { id: 'tuduy',    name: 'Tư Duy & Trí Tuệ',  say: 'Khu tư duy và trí tuệ',img: '', emoji: '🧠', color: '#8b5cf6', group: 'extra', bg: 'linear-gradient(135deg,#ede9fe,#c4b5fd)' },
    { id: 'sangtao',  name: 'Sáng Tạo Nghệ Thuật',say:'Khu sáng tạo nghệ thuật',img: '', emoji: '🎨', color: '#f97316', group: 'extra', bg: 'linear-gradient(135deg,#ffedd5,#fdba74)' },
    { id: 'khoahoc',  name: 'Khám Phá Khoa Học', say: 'Khu khám phá khoa học',img: '', emoji: '🔬', color: '#14b8a6', group: 'extra', bg: 'linear-gradient(135deg,#ccfbf1,#5eead4)' },
    { id: 'phanxa',   name: 'Phản Xạ & Quan Sát',say: 'Khu phản xạ và quan sát',img: '', emoji: '⚡', color: '#eab308', group: 'extra', bg: 'linear-gradient(135deg,#fef9c3,#fde047)' },
    { id: 'laptrinh', name: 'Lập Trình & Robot', say: 'Khu lập trình và công nghệ',img: '', emoji: '🤖', color: '#6366f1', group: 'extra', bg: 'linear-gradient(135deg,#e0e7ff,#a5b4fc)' },
    { id: 'kynang',   name: 'Kỹ Năng Sống',      say: 'Khu kỹ năng sống',     img: '', emoji: '🌱', color: '#22c55e', group: 'extra', bg: 'linear-gradient(135deg,#dcfce7,#86efac)' },
  ];

  BVH.LETTERS = [
    { ch: 'a', say: 'a', word: 'áo', phrase: 'cái áo', emoji: '👕' },
    { ch: 'ă', say: 'á', word: 'khăn', phrase: 'cái khăn', emoji: '🧣' },
    { ch: 'â', say: 'ớ', word: 'gấu', phrase: 'con gấu', emoji: '🐻' },
    { ch: 'b', say: 'bờ', word: 'bò', phrase: 'con bò', emoji: '🐄' },
    { ch: 'c', say: 'cờ', word: 'cá', phrase: 'con cá', emoji: '🐟' },
    { ch: 'd', say: 'dờ', word: 'dừa', phrase: 'trái dừa', emoji: '🥥' },
    { ch: 'đ', say: 'đờ', word: 'đồng hồ', phrase: 'cái đồng hồ', emoji: '⏰' },
    { ch: 'e', say: 'e', word: 'em bé', phrase: 'em bé', emoji: '👶' },
    { ch: 'ê', say: 'ê', word: 'ếch', phrase: 'con ếch', emoji: '🐸' },
    { ch: 'g', say: 'gờ', word: 'gà', phrase: 'con gà', emoji: '🐔' },
    { ch: 'h', say: 'hờ', word: 'hoa', phrase: 'bông hoa', emoji: '🌸' },
    { ch: 'i', say: 'i', word: 'khỉ', phrase: 'con khỉ', emoji: '🐒' },
    { ch: 'k', say: 'ca', word: 'kem', phrase: 'cây kem', emoji: '🍦' },
    { ch: 'l', say: 'lờ', word: 'lá', phrase: 'chiếc lá', emoji: '🍃' },
    { ch: 'm', say: 'mờ', word: 'mèo', phrase: 'con mèo', emoji: '🐱' },
    { ch: 'n', say: 'nờ', word: 'nho', phrase: 'trái nho', emoji: '🍇' },
    { ch: 'o', say: 'o', word: 'ong', phrase: 'con ong', emoji: '🐝' },
    { ch: 'ô', say: 'ô', word: 'ốc', phrase: 'con ốc', emoji: '🐌' },
    { ch: 'ơ', say: 'ơ', word: 'ớt', phrase: 'trái ớt', emoji: '🌶️' },
    { ch: 'p', say: 'pờ', word: 'pin', phrase: 'cục pin', emoji: '🔋' },
    { ch: 'q', say: 'quờ', word: 'quần', phrase: 'cái quần', emoji: '👖' },
    { ch: 'r', say: 'rờ', word: 'rùa', phrase: 'con rùa', emoji: '🐢' },
    { ch: 's', say: 'sờ', word: 'sao', phrase: 'ngôi sao', emoji: '⭐' },
    { ch: 't', say: 'tờ', word: 'táo', phrase: 'trái táo', emoji: '🍎' },
    { ch: 'u', say: 'u', word: 'ủng', phrase: 'đôi ủng', emoji: '👢' },
    { ch: 'ư', say: 'ư', word: 'trứng', phrase: 'trứng gà', emoji: '🥚' },
    { ch: 'v', say: 'vờ', word: 'voi', phrase: 'con voi', emoji: '🐘' },
    { ch: 'x', say: 'xờ', word: 'xe', phrase: 'chiếc xe', emoji: '🚗' },
    { ch: 'y', say: 'i dài', word: 'ly', phrase: 'cái ly', emoji: '🥛' },
  ];
  BVH.letter = (ch) => BVH.LETTERS.find((l) => l.ch === ch);

  BVH.NUM_WORDS = [
    'không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười',
    'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm', 'mười sáu', 'mười bảy', 'mười tám', 'mười chín', 'hai mươi',
  ];
  BVH.num = (n) => BVH.NUM_WORDS[n] || String(n);

  /* Bộ Sticker cho Album của bé (24 sticker dễ thương) */
  BVH.STICKERS = [
    { id: 'cat', emoji: '🐱', name: 'Mèo con' },
    { id: 'dog', emoji: '🐶', name: 'Cún con' },
    { id: 'bunny', emoji: '🐰', name: 'Thỏ trắng' },
    { id: 'bear', emoji: '🐻', name: 'Gấu bông' },
    { id: 'panda', emoji: '🐼', name: 'Gấu trúc' },
    { id: 'lion', emoji: '🦁', name: 'Sư tử' },
    { id: 'elephant', emoji: '🐘', name: 'Voi con' },
    { id: 'unicorn', emoji: '🦄', name: 'Kỳ lân' },
    { id: 'dino', emoji: '🦖', name: 'Khủng long' },
    { id: 'butterfly', emoji: '🦋', name: 'Bươm bướm' },
    { id: 'bee', emoji: '🐝', name: 'Ong chăm chỉ' },
    { id: 'whale', emoji: '🐳', name: 'Cá voi' },
    { id: 'octopus', emoji: '🐙', name: 'Bạch tuộc' },
    { id: 'turtle', emoji: '🐢', name: 'Rùa nhỏ' },
    { id: 'sun', emoji: '🌞', name: 'Ông mặt trời' },
    { id: 'rainbow', emoji: '🌈', name: 'Cầu vồng' },
    { id: 'flower', emoji: '🌻', name: 'Hoa hướng dương' },
    { id: 'tree', emoji: '🌳', name: 'Cây xanh' },
    { id: 'rocket', emoji: '🚀', name: 'Tên lửa' },
    { id: 'car', emoji: '🚗', name: 'Xe hơi đỏ' },
    { id: 'train', emoji: '🚂', name: 'Xe lửa' },
    { id: 'cake', emoji: '🎂', name: 'Bánh kem' },
    { id: 'icecream', emoji: '🍦', name: 'Cây kem' },
    { id: 'crown', emoji: '👑', name: 'Vương miện' },
  ];

  BVH.ALBUM_SCENES = [
    { id: 'meadow', name: 'Đồng cỏ', icon: '🌻' },
    { id: 'ocean', name: 'Đại dương', icon: '🌊' },
    { id: 'space', name: 'Vũ trụ', icon: '🚀' },
  ];

  /* Nhãn cấp độ gợi ý cho từng trò chơi */
  BVH.GAME_LEVEL_HINT = {
    'the-chu': 'mam', 'bong-bay-chu': 'mam', 'to-chu': 'choi', 'hoa-thuong': 'choi', 'ghep-van': 'la', 'them-dau': 'la',
    'dem-ca': 'mam', 'cho-tho-an': 'mam', 'noi-so': 'choi', 'doan-tau-so': 'choi', 'so-con-thieu': 'la',
    'hinh-gi': 'mam', 'to-nho': 'mam', 'nhieu-it': 'choi', 'quy-luat': 'choi', 'cong-tru': 'la',
    'ban-phim': 'mam', 'bat-buom': 'mam', 'bong-bong': 'mam', 'dua-thu': 'choi', 'lai-xe': 'choi', 'mua-chu': 'la', 'nut-quen-thuoc': 'la',
  };

  /* ---------------- Thú cưng ảo ---------------- */
  BVH.PETS = [
    { id: 'owl', name: 'Cú Bông', stages: ['🥚', '🐣', '🦉', '🦉'], color: '#ffb703', desc: 'Chú cú thông minh thích đọc sách' },
    { id: 'cat', name: 'Mèo Kem', stages: ['🐱', '😺', '😸', '😻'], color: '#ff8fab', desc: 'Mèo con đáng yêu thích đếm cá' },
    { id: 'dog', name: 'Cún Mochi', stages: ['🐶', '🐕', '🐕', '🦮'], color: '#6ec6ff', desc: 'Cún con năng động thích khám phá' },
    { id: 'dino', name: 'Rồng Cốm', stages: ['🥚', '🦖', '🦕', '🐉'], color: '#7bd389', desc: 'Bạn rồng nhỏ siêu dễ thương' },
  ];

  BVH.PET_ACCESSORIES = [
    { id: 'crown', emoji: '👑', name: 'Vương miện vàng' },
    { id: 'bow', emoji: '🎀', name: 'Nơ hồng xinh' },
    { id: 'glasses', emoji: '🕶️', name: 'Kính siêu ngầu' },
    { id: 'hat', emoji: '🎩', name: 'Mũ ảo thuật' },
    { id: 'scarf', emoji: '🧣', name: 'Khăn len ấm' },
    { id: 'wings', emoji: '🦋', name: 'Cánh tiên lấp lánh' },
  ];

  /* ---------------- Bản đồ Kho báu (12 rương) ---------------- */
  BVH.TREASURE_STOPS = [
    { id: 'tr1',  name: 'Đảo Dừa Xanh',       icon: '🌴', needStars: 3,   reward: { stars: 2, food: 3, acc: 'bow',     label: '+2 ⭐ · +3 🍎 · Nơ hồng 🎀' } },
    { id: 'tr2',  name: 'Suối Ngọc Bích',     icon: '💧', needStars: 9,   reward: { stars: 3, food: 3,                label: '+3 ⭐ · +3 🍎 Thức ăn' } },
    { id: 'tr3',  name: 'Cầu Vồng Bảy Sắc',   icon: '🌈', needStars: 15,  reward: { stars: 3, food: 3, acc: 'glasses', label: '+3 ⭐ · +3 🍎 · Kính ngầu 🕶️' } },
    { id: 'tr4',  name: 'Rừng Thần Tiên',     icon: '🍄', needStars: 24,  reward: { stars: 4, food: 4,                label: '+4 ⭐ · +4 🍎 Thức ăn' } },
    { id: 'tr5',  name: 'Vịnh Sao Biển',      icon: '🐚', needStars: 33,  reward: { stars: 4, food: 4, acc: 'scarf',   label: '+4 ⭐ · +4 🍎 · Khăn len 🧣' } },
    { id: 'tr6',  name: 'Hang Đá Quý',        icon: '💎', needStars: 45,  reward: { stars: 5, food: 5,                label: '+5 ⭐ · +5 🍎 Thức ăn' } },
    { id: 'tr7',  name: 'Đỉnh Mây Trắng',     icon: '☁️', needStars: 60,  reward: { stars: 5, food: 5, acc: 'hat',     label: '+5 ⭐ · +5 🍎 · Mũ ảo thuật 🎩' } },
    { id: 'tr8',  name: 'Thành Phố Robot',    icon: '🤖', needStars: 75,  reward: { stars: 6, food: 5,                label: '+6 ⭐ · +5 🍎 Thức ăn' } },
    { id: 'tr9',  name: 'Thung Lũng Bướm',    icon: '🦋', needStars: 95,  reward: { stars: 6, food: 6, acc: 'wings',   label: '+6 ⭐ · +6 🍎 · Cánh tiên 🦋' } },
    { id: 'tr10', name: 'Cung Điện Pha Lê',   icon: '🏰', needStars: 115, reward: { stars: 8, food: 6,                label: '+8 ⭐ · +6 🍎 Thức ăn' } },
    { id: 'tr11', name: 'Trạm Vũ Trụ Sao',    icon: '🚀', needStars: 140, reward: { stars: 8, food: 8,                label: '+8 ⭐ · +8 🍎 Thức ăn' } },
    { id: 'tr12', name: 'Kho Báu Hoàng Gia',  icon: '👑', needStars: 170, reward: { stars: 12, food: 10, acc: 'crown', label: '+12 ⭐ · +10 🍎 · Vương miện 👑' } },
  ];

  /* ---------------- Danh hiệu & Huy hiệu ---------------- */
  BVH.TITLES = [
    { id: 'mam-non',   icon: '🌱', name: 'Mầm Non Chăm Chỉ',    desc: 'Bắt đầu hành trình học vui!',              check: () => true },
    { id: 'sao-ti-hon',icon: '⭐', name: 'Ngôi Sao Tí Hon',     desc: 'Đạt 10 ngôi sao đầu tiên',                 check: (p) => p.stars >= 10 },
    { id: 'chu-cai',   icon: '🔤', name: 'Thần Đồng Chữ Cái',   desc: 'Chơi 3 trò ở Đảo Chữ Cái',                 check: (p) => BVH.countIslandPlays(p, 'chu') >= 3 },
    { id: 'dem-so',    icon: '🔢', name: 'Siêu Sao Đếm Số',     desc: 'Chơi 3 trò ở Đảo Đếm Số',                  check: (p) => BVH.countIslandPlays(p, 'dem') >= 3 },
    { id: 'toan-hoc',  icon: '🧮', name: 'Nhà Toán Học Nhí',    desc: 'Chơi 5 trò Toán học',                      check: (p) => (BVH.countIslandPlays(p, 'toan') + BVH.countIslandPlays(p, 'toanhoc')) >= 5 },
    { id: 'tieng-anh', icon: '🇬🇧', name: 'Bé Nói Tiếng Anh Giỏi',desc:'Chơi 5 trò Tiếng Anh',                    check: (p) => BVH.countIslandPlays(p, 'tienganh') >= 5 },
    { id: 'tu-duy',    icon: '🧠', name: 'Thám Tử Tư Duy',      desc: 'Chơi 5 trò Tư duy & Trí tuệ',              check: (p) => BVH.countIslandPlays(p, 'tuduy') >= 5 },
    { id: 'hoa-si',    icon: '🎨', name: 'Họa Sĩ Tí Hon',       desc: 'Chơi 4 trò Sáng tạo Nghệ thuật',           check: (p) => BVH.countIslandPlays(p, 'sangtao') >= 4 },
    { id: 'khoa-hoc',  icon: '🔬', name: 'Nhà Khoa Học Nhí',    desc: 'Chơi 4 trò Khám phá Khoa học',             check: (p) => BVH.countIslandPlays(p, 'khoahoc') >= 4 },
    { id: 'robot',     icon: '🤖', name: 'Kỹ Sư Robot Nhí',     desc: 'Chơi 4 trò Lập trình & Máy tính',          check: (p) => (BVH.countIslandPlays(p, 'laptrinh') + BVH.countIslandPlays(p, 'maytinh')) >= 4 },
    { id: 'thu-cung',  icon: '🐾', name: 'Người Bạn Thú Cưng',  desc: 'Nuôi thú cưng đạt Cấp 3',                  check: (p) => (p.pet && p.pet.level >= 3) },
    { id: 'huyen-thoai',icon:'👑', name: 'Huyền Thoại Phiêu Lưu',desc:'Đạt 100 sao hoặc mở 6 rương kho báu',      check: (p) => p.stars >= 100 || (p.treasure && p.treasure.opened.length >= 6) },
  ];

  BVH.countIslandPlays = function (p, islandId) {
    let total = 0;
    Object.values(BVH.games || {}).forEach((g) => {
      if (g.island === islandId && p.games[g.id] && p.games[g.id].plays > 0) total++;
    });
    return total;
  };
})();
