/* =========================================================
   2. TRÒ CHƠI TIẾNG ANH – 15 trò (island: 'tienganh')
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const E = BVH.E;
  const R = BVH.registerGame;

  const VOCAB = [
    { word: 'CAT', emoji: '🐱', vi: 'Con mèo' },
    { word: 'DOG', emoji: '🐶', vi: 'Con chó' },
    { word: 'SUN', emoji: '☀️', vi: 'Mặt trời' },
    { word: 'CAR', emoji: '🚗', vi: 'Xe hơi' },
    { word: 'BUS', emoji: '🚌', vi: 'Xe buýt' },
    { word: 'HAT', emoji: '👒', vi: 'Cái nón' },
    { word: 'PIG', emoji: '🐷', vi: 'Con heo' },
    { word: 'BEE', emoji: '🐝', vi: 'Con ong' },
    { word: 'CUP', emoji: '☕', vi: 'Cái ly' },
    { word: 'FISH', emoji: '🐟', vi: 'Con cá' },
    { word: 'DUCK', emoji: '🦆', vi: 'Con vịt' },
    { word: 'STAR', emoji: '⭐', vi: 'Ngôi sao' },
    { word: 'BOOK', emoji: '📖', vi: 'Quyển sách' },
    { word: 'BALL', emoji: '⚽', vi: 'Trái banh' },
  ];

  const ABC = [
    ['A', 'Apple', '🍎'], ['B', 'Ball', '⚽'], ['C', 'Cat', '🐱'], ['D', 'Dog', '🐶'],
    ['E', 'Elephant', '🐘'], ['F', 'Fish', '🐟'], ['G', 'Grape', '🍇'], ['H', 'House', '🏠'],
    ['I', 'Ice cream', '🍦'], ['J', 'Juice', '🧃'], ['K', 'Kite', '🪁'], ['L', 'Lion', '🦁'],
    ['M', 'Monkey', '🐒'], ['N', 'Nest', '🪺'], ['O', 'Orange', '🍊'], ['P', 'Panda', '🐼'],
    ['Q', 'Queen', '👑'], ['R', 'Rabbit', '🐰'], ['S', 'Sun', '☀️'], ['T', 'Tiger', '🐯'],
    ['U', 'Umbrella', '☂️'], ['V', 'Violin', '🎻'], ['W', 'Whale', '🐳'], ['X', 'Xylophone', '🎹'],
    ['Y', 'Yo-yo', '🪀'], ['Z', 'Zebra', '🦓'],
  ];

  // 1. Học bảng chữ cái ABC
  R(E.flashcard({
    id: 'en-bang-chu-cai', island: 'tienganh', title: 'Học bảng chữ cái ABC', icon: '🔤', levelHint: 'mam',
    goal: 6, intro: 'Bé chạm vào từng chữ cái để nghe phát âm tiếng Anh nha!',
    items: ABC.map(([ch, w, em]) => ({ emoji: em, title: ch, sub: w, en: `${ch}. ${w}` })),
  }));

  // 2. Ghép chữ cái thành từ
  R(E.wordBuild({
    id: 'en-ghep-chu', island: 'tienganh', title: 'Ghép chữ cái thành từ', icon: '🧩', levelHint: 'choi',
    mode: 'build', intro: 'Bé ghép các chữ cái thành từ tiếng Anh đúng nha!',
    words: VOCAB.filter((w) => w.word.length <= 4),
  }));

  // 3. Tìm chữ cái còn thiếu
  R(E.wordBuild({
    id: 'en-chu-con-thieu', island: 'tienganh', title: 'Tìm chữ cái còn thiếu', icon: '✏️', levelHint: 'choi',
    mode: 'missing', intro: 'Bé chọn chữ cái còn thiếu để hoàn thành từ tiếng Anh nha!',
    words: VOCAB,
  }));

  // 4. Nối từ với hình ảnh
  R(E.match({
    id: 'en-noi-tu-hinh', island: 'tienganh', title: 'Nối từ với hình ảnh', icon: '🔗', levelHint: 'choi',
    intro: 'Bé nối từ tiếng Anh với hình ảnh tương ứng nha!',
    pairs: VOCAB.map((v) => ({ id: v.word, left: v.word, right: v.emoji, en: v.word })),
  }));

  // 5. Đoán từ qua hình
  R(E.quiz({
    id: 'en-doan-tu', island: 'tienganh', title: 'Đoán từ qua hình', icon: '🖼️', levelHint: 'mam',
    makeQuestions() {
      return BVH.sample(VOCAB, 5).map((t) => ({
        visual: t.emoji, qText: 'Hình này tiếng Anh là gì ta?',
        say: 'Hình này tiếng Anh đọc là gì ta?', enCorrect: t.word,
        options: [t, ...BVH.sample(VOCAB.filter((x) => x !== t), 2)].map((o) => ({ label: o.word, correct: o === t })),
      }));
    },
  }));

  // 6. Nghe và chọn từ đúng
  R(E.quiz({
    id: 'en-nghe-chon', island: 'tienganh', title: 'Nghe và chọn từ đúng', icon: '🎧', levelHint: 'mam',
    makeQuestions() {
      return BVH.sample(VOCAB, 5).map((t) => ({
        enWord: t.word, qText: 'Nghe phát âm rồi chọn hình đúng!',
        say: 'Nghe và chọn: ' + t.word, enCorrect: t.word,
        options: [t, ...BVH.sample(VOCAB.filter((x) => x !== t), 2)].map((o) => ({ emoji: o.emoji, label: o.vi, correct: o === t })),
      }));
    },
  }));

  // 7. Phát âm tiếng Anh
  R(E.flashcard({
    id: 'en-phat-am', island: 'tienganh', title: 'Phát âm tiếng Anh', icon: '🗣️', levelHint: 'mam',
    goal: 6, intro: 'Bé chạm từng thẻ, nghe thật kỹ và đọc to theo nha!',
    items: [
      { emoji: '👋', title: 'Hello', sub: 'Xin chào', en: 'Hello' },
      { emoji: '🙏', title: 'Thank you', sub: 'Cảm ơn', en: 'Thank you' },
      { emoji: '😊', title: 'Happy', sub: 'Vui vẻ', en: 'Happy' },
      { emoji: '❤️', title: 'I love you', sub: 'Con yêu ba mẹ', en: 'I love you' },
      { emoji: '🌞', title: 'Good morning', sub: 'Chào buổi sáng', en: 'Good morning' },
      { emoji: '🌙', title: 'Good night', sub: 'Chúc ngủ ngon', en: 'Good night' },
      { emoji: '👍', title: 'Good job', sub: 'Làm tốt lắm', en: 'Good job' },
      { emoji: '👋', title: 'Bye bye', sub: 'Tạm biệt', en: 'Bye bye' },
    ],
  }));

  // 8. Học màu sắc bằng tiếng Anh
  const EN_COLORS = [
    { emoji: '🔴', title: 'Red', sub: 'Màu đỏ', color: '#ef4444', en: 'Red' },
    { emoji: '🔵', title: 'Blue', sub: 'Màu xanh dương', color: '#3b82f6', en: 'Blue' },
    { emoji: '🟡', title: 'Yellow', sub: 'Màu vàng', color: '#eab308', en: 'Yellow' },
    { emoji: '🟢', title: 'Green', sub: 'Màu xanh lá', color: '#22c55e', en: 'Green' },
    { emoji: '🟠', title: 'Orange', sub: 'Màu cam', color: '#f97316', en: 'Orange' },
    { emoji: '🟣', title: 'Purple', sub: 'Màu tím', color: '#8b5cf6', en: 'Purple' },
    { emoji: '🩷', title: 'Pink', sub: 'Màu hồng', color: '#ec4899', en: 'Pink' },
    { emoji: '🟤', title: 'Brown', sub: 'Màu nâu', color: '#92400e', en: 'Brown' },
  ];
  R(E.flashcard({
    id: 'en-mau-sac', island: 'tienganh', title: 'Học màu sắc bằng tiếng Anh', icon: '🌈', levelHint: 'mam',
    goal: 5, intro: 'Bé chạm vào từng màu để học tên màu bằng tiếng Anh nha!', items: EN_COLORS,
  }));

  // 9. Học số đếm bằng tiếng Anh
  const EN_NUMS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
  R(E.flashcard({
    id: 'en-so-dem', island: 'tienganh', title: 'Học số đếm bằng tiếng Anh', icon: '🔟', levelHint: 'mam',
    goal: 6, intro: 'Bé chạm từng số để nghe đếm từ một đến mười bằng tiếng Anh nha!',
    items: EN_NUMS.map((w, i) => ({ emoji: '⭐'.repeat(i + 1), title: String(i + 1), sub: w, en: w })),
  }));

  // 10. Học tên động vật
  R(E.flashcard({
    id: 'en-dong-vat', island: 'tienganh', title: 'Học tên động vật', icon: '🦁', levelHint: 'mam',
    goal: 6, intro: 'Bé chạm từng bạn động vật để học tên tiếng Anh nha!',
    items: [
      { emoji: '🐱', title: 'Cat', sub: 'Con mèo', en: 'Cat' },
      { emoji: '🐶', title: 'Dog', sub: 'Con chó', en: 'Dog' },
      { emoji: '🐘', title: 'Elephant', sub: 'Con voi', en: 'Elephant' },
      { emoji: '🦁', title: 'Lion', sub: 'Sư tử', en: 'Lion' },
      { emoji: '🐒', title: 'Monkey', sub: 'Con khỉ', en: 'Monkey' },
      { emoji: '🐰', title: 'Rabbit', sub: 'Con thỏ', en: 'Rabbit' },
      { emoji: '🦆', title: 'Duck', sub: 'Con vịt', en: 'Duck' },
      { emoji: '🐻', title: 'Bear', sub: 'Con gấu', en: 'Bear' },
      { emoji: '🐯', title: 'Tiger', sub: 'Con hổ', en: 'Tiger' },
      { emoji: '🐸', title: 'Frog', sub: 'Con ếch', en: 'Frog' },
    ],
  }));

  // 11. Học tên trái cây
  R(E.flashcard({
    id: 'en-trai-cay', island: 'tienganh', title: 'Học tên trái cây', icon: '🍓', levelHint: 'mam',
    goal: 6, intro: 'Bé chạm từng loại trái cây để học tên tiếng Anh nha!',
    items: [
      { emoji: '🍎', title: 'Apple', sub: 'Trái táo', en: 'Apple' },
      { emoji: '🍌', title: 'Banana', sub: 'Trái chuối', en: 'Banana' },
      { emoji: '🍊', title: 'Orange', sub: 'Trái cam', en: 'Orange' },
      { emoji: '🍇', title: 'Grape', sub: 'Trái nho', en: 'Grape' },
      { emoji: '🍓', title: 'Strawberry', sub: 'Trái dâu', en: 'Strawberry' },
      { emoji: '🍉', title: 'Watermelon', sub: 'Dưa hấu', en: 'Watermelon' },
      { emoji: '🥭', title: 'Mango', sub: 'Trái xoài', en: 'Mango' },
      { emoji: '🍐', title: 'Pear', sub: 'Trái lê', en: 'Pear' },
    ],
  }));

  // 12. Học tên đồ vật
  R(E.flashcard({
    id: 'en-do-vat', island: 'tienganh', title: 'Học tên đồ vật', icon: '🎒', levelHint: 'mam',
    goal: 6, intro: 'Bé chạm từng đồ vật quen thuộc để học tên tiếng Anh nha!',
    items: [
      { emoji: '📖', title: 'Book', sub: 'Quyển sách', en: 'Book' },
      { emoji: '✏️', title: 'Pencil', sub: 'Bút chì', en: 'Pencil' },
      { emoji: '⚽', title: 'Ball', sub: 'Trái banh', en: 'Ball' },
      { emoji: '🚗', title: 'Car', sub: 'Xe hơi', en: 'Car' },
      { emoji: '🏠', title: 'House', sub: 'Ngôi nhà', en: 'House' },
      { emoji: '⏰', title: 'Clock', sub: 'Đồng hồ', en: 'Clock' },
      { emoji: '🪑', title: 'Chair', sub: 'Cái ghế', en: 'Chair' },
      { emoji: '🎒', title: 'Bag', sub: 'Cái cặp', en: 'Bag' },
    ],
  }));

  // 13. Sắp xếp chữ thành câu
  R(E.sortOrder({
    id: 'en-xep-cau', island: 'tienganh', title: 'Sắp xếp chữ thành câu', icon: '📝', levelHint: 'la',
    intro: 'Bé xếp các từ thành câu tiếng Anh hoàn chỉnh nha!',
    rounds: [
      { title: '❤️ Con yêu mẹ:', enSentence: 'I love Mom', items: [{ key: 'I', label: 'I', en: 'I' }, { key: 'love', label: 'love', en: 'love' }, { key: 'Mom', label: 'Mom', en: 'Mom' }] },
      { title: '🐱 Đây là một con mèo:', enSentence: 'This is a cat', items: [{ key: 'This', label: 'This', en: 'This' }, { key: 'is', label: 'is', en: 'is' }, { key: 'a', label: 'a', en: 'a' }, { key: 'cat', label: 'cat', en: 'cat' }] },
      { title: '🍎 Bé thích táo:', enSentence: 'I like apples', items: [{ key: 'I', label: 'I', en: 'I' }, { key: 'like', label: 'like', en: 'like' }, { key: 'apples', label: 'apples', en: 'apples' }] },
      { title: '☀️ Mặt trời màu vàng:', enSentence: 'The sun is yellow', items: [{ key: 'The', label: 'The', en: 'The' }, { key: 'sun', label: 'sun', en: 'sun' }, { key: 'is', label: 'is', en: 'is' }, { key: 'yellow', label: 'yellow', en: 'yellow' }] },
    ],
  }));

  // 14. Tìm từ vựng bí mật
  R(E.wordBuild({
    id: 'en-tu-bi-mat', island: 'tienganh', title: 'Tìm từ vựng bí mật', icon: '🔍', levelHint: 'la',
    mode: 'secret', intro: 'Bé mở từng chữ cái để tìm từ vựng bí mật nha!',
    words: VOCAB,
  }));

  // 15. Trắc nghiệm tiếng Anh
  R(E.quiz({
    id: 'en-trac-nghiem', island: 'tienganh', title: 'Trắc nghiệm tiếng Anh', icon: '🏆', levelHint: 'choi',
    questions: [
      { visual: '🔴', qText: '"Red" là màu gì?', options: [{ emoji: '🔴', label: 'Màu đỏ', correct: true }, { emoji: '🔵', label: 'Màu xanh' }, { emoji: '🟡', label: 'Màu vàng' }] },
      { visual: '🐘', qText: 'Con voi tiếng Anh là gì?', options: [{ label: 'Elephant', correct: true }, { label: 'Cat' }, { label: 'Duck' }], enCorrect: 'Elephant' },
      { visual: '🍎', qText: '"Apple" là trái gì?', options: [{ emoji: '🍎', label: 'Trái táo', correct: true }, { emoji: '🍌', label: 'Trái chuối' }, { emoji: '🍇', label: 'Trái nho' }] },
      { visual: '⭐⭐⭐', qText: 'Số 3 tiếng Anh đọc là gì?', options: [{ label: 'Three', correct: true }, { label: 'One' }, { label: 'Five' }], enCorrect: 'Three' },
      { visual: '👋', qText: 'Gặp bạn mới mình nói gì bằng tiếng Anh?', options: [{ label: 'Hello!', correct: true }, { label: 'Good night!' }, { label: 'Apple!' }], enCorrect: 'Hello' },
    ],
  }));
})();
