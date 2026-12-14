/* =========================================================
   5. TRÒ CHƠI KHÁM PHÁ & KHOA HỌC – 10 trò (island: 'khoahoc')
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const E = BVH.E;
  const R = BVH.registerGame;

  // 1. Khám phá hệ Mặt Trời
  R(E.flashcard({
    id: 'kh-he-mat-troi', island: 'khoahoc', title: 'Khám phá hệ Mặt Trời', icon: '🪐', levelHint: 'choi',
    goal: 6, intro: 'Bé chạm vào Mặt Trời và các hành tinh để khám phá vũ trụ nha!',
    items: [
      { emoji: '☀️', title: 'Mặt Trời', fact: 'Ngôi sao sáng chói sưởi ấm cả hệ Mặt Trời!' },
      { emoji: '🪨', title: 'Sao Thủy', fact: 'Hành tinh nhỏ nhất và ở gần Mặt Trời nhất!' },
      { emoji: '🌕', title: 'Sao Kim', fact: 'Hành tinh nóng nhất và sáng lấp lánh trên bầu trời!' },
      { emoji: '🌍', title: 'Trái Đất', fact: 'Ngôi nhà xanh tươi có nước, cây cối và chúng ta!' },
      { emoji: '🔴', title: 'Sao Hỏa', fact: 'Hành tinh màu đỏ rực đầy cát và núi cao!' },
      { emoji: '🟠', title: 'Sao Mộc', fact: 'Hành tinh khổng lồ to nhất hệ Mặt Trời!' },
      { emoji: '🪐', title: 'Sao Thổ', fact: 'Có những chiếc vòng băng tuyệt đẹp xung quanh!' },
      { emoji: '🔵', title: 'Sao Hải Vương', fact: 'Hành tinh xanh biếc có gió thổi siêu mạnh!' },
    ],
  }));

  // 2. Nhận biết các loài động vật
  R(E.quiz({
    id: 'kh-loai-dong-vat', island: 'khoahoc', title: 'Nhận biết các loài động vật', icon: '🦁', levelHint: 'mam',
    questions: [
      { qText: 'Con vật nào có chiếc vòi dài thật dài?', options: [{ emoji: '🐘', label: 'Con voi', correct: true }, { emoji: '🐱', label: 'Con mèo' }, { emoji: '🦆', label: 'Con vịt' }] },
      { qText: 'Con vật nào có chiếc cổ cao nhất rừng?', options: [{ emoji: '🦒', label: 'Hươu cao cổ', correct: true }, { emoji: '🐷', label: 'Con heo' }, { emoji: '🐸', label: 'Con ếch' }] },
      { qText: 'Con vật nào biết gáy "ò ó o" mỗi sáng?', options: [{ emoji: '🐓', label: 'Gà trống', correct: true }, { emoji: '🐶', label: 'Con chó' }, { emoji: '🐢', label: 'Con rùa' }] },
      { qText: 'Con vật nào có mai cứng cõng trên lưng?', options: [{ emoji: '🐢', label: 'Con rùa', correct: true }, { emoji: '🐰', label: 'Con thỏ' }, { emoji: '🐒', label: 'Con khỉ' }] },
      { qText: 'Con vật nào thích ăn mật ong và hay ngủ đông?', options: [{ emoji: '🐻', label: 'Con gấu', correct: true }, { emoji: '🐟', label: 'Con cá' }, { emoji: '🐔', label: 'Con gà' }] },
    ],
  }));

  // 3. Động vật sống ở đâu?
  R(E.classify({
    id: 'kh-dong-vat-song-o-dau', island: 'khoahoc', title: 'Động vật sống ở đâu?', icon: '🌍', levelHint: 'mam',
    intro: 'Bé đưa từng bạn động vật về đúng nơi sống của bạn ấy nha!',
    bins: [
      { id: 'sea', emoji: '🌊', name: 'Dưới biển', color: '#3b82f6' },
      { id: 'forest', emoji: '🌳', name: 'Trong rừng', color: '#22c55e' },
      { id: 'farm', emoji: '🏡', name: 'Nông trại', color: '#f59e0b' },
    ],
    items: [
      { emoji: '🐳', name: 'Cá voi', bin: 'sea' }, { emoji: '🐙', name: 'Bạch tuộc', bin: 'sea' },
      { emoji: '🐠', name: 'Cá nhiệt đới', bin: 'sea' }, { emoji: '🦁', name: 'Sư tử', bin: 'forest' },
      { emoji: '🐒', name: 'Con khỉ', bin: 'forest' }, { emoji: '🐘', name: 'Con voi', bin: 'forest' },
      { emoji: '🐄', name: 'Bò sữa', bin: 'farm' }, { emoji: '🐷', name: 'Con heo', bin: 'farm' },
      { emoji: '🐔', name: 'Con gà', bin: 'farm' },
    ],
  }));

  // 4. Khám phá đại dương
  R(E.flashcard({
    id: 'kh-dai-duong', island: 'khoahoc', title: 'Khám phá đại dương', icon: '🐳', levelHint: 'mam',
    goal: 6, intro: 'Bé lặn xuống biển khám phá các bạn sinh vật đại dương nha!',
    items: [
      { emoji: '🐳', title: 'Cá voi', fact: 'Động vật to lớn nhất dưới đại dương, hay phun nước lên cao!' },
      { emoji: '🐬', title: 'Cá heo', fact: 'Rất thông minh, thân thiện và thích nhảy lên mặt nước!' },
      { emoji: '🐙', title: 'Bạch tuộc', fact: 'Có tới tám chiếc xúc tu mềm dẻo siêu tài tình!' },
      { emoji: '🐢', title: 'Rùa biển', fact: 'Bơi lội nhẹ nhàng và sống rất lâu dưới biển xanh!' },
      { emoji: '🦀', title: 'Con cua', fact: 'Có hai chiếc càng to và hay bò ngang trên cát!' },
      { emoji: '🪼', title: 'Sứa biển', fact: 'Trong suốt như chiếc dù nhỏ đang trôi bồng bềnh!' },
      { emoji: '🐡', title: 'Cá nóc', fact: 'Khi giật mình biết phồng tròn lên như trái banh!' },
      { emoji: '🪸', title: 'San hô', fact: 'Khu vườn đầy màu sắc là nhà của bao nhiêu chú cá nhỏ!' },
    ],
  }));

  // 5. Vòng đời của cây
  R(E.sortOrder({
    id: 'kh-vong-doi-cay', island: 'khoahoc', title: 'Vòng đời của cây', icon: '🌱', levelHint: 'choi',
    intro: 'Bé xếp đúng thứ tự cây lớn lên từ hạt giống nha!',
    rounds: [
      {
        title: '🌱 Từ hạt nhỏ thành cây trĩu trái:',
        doneSay: 'Hạt giống đã lớn thành cây ra hoa kết trái rồi!',
        items: [
          { key: '1', emoji: '🫘', label: 'Hạt giống' },
          { key: '2', emoji: '🌱', label: 'Nảy mầm' },
          { key: '3', emoji: '🌿', label: 'Cây non' },
          { key: '4', emoji: '🌸', label: 'Ra hoa' },
          { key: '5', emoji: '🍎', label: 'Kết trái' },
        ],
      },
      {
        title: '🌻 Bông hoa hướng dương lớn lên:',
        items: [
          { key: '1', emoji: '🫘', label: 'Gieo hạt' },
          { key: '2', emoji: '💧', label: 'Tưới nước' },
          { key: '3', emoji: '🌱', label: 'Lên mầm' },
          { key: '4', emoji: '🌻', label: 'Nở hoa vàng' },
        ],
      },
    ],
  }));

  // 6. Cơ thể người
  R(E.flashcard({
    id: 'kh-co-the-nguoi', island: 'khoahoc', title: 'Cơ thể người', icon: '🧒', levelHint: 'mam',
    goal: 6, intro: 'Bé chạm vào từng bộ phận để biết công dụng kỳ diệu của cơ thể mình nha!',
    items: [
      { emoji: '👀', title: 'Đôi mắt', fact: 'Giúp bé nhìn thấy thế giới đầy màu sắc!' },
      { emoji: '👂', title: 'Đôi tai', fact: 'Giúp bé nghe tiếng nhạc, tiếng chim hót và lời ba mẹ!' },
      { emoji: '👃', title: 'Cái mũi', fact: 'Giúp bé thở và ngửi hương hoa thơm ngát!' },
      { emoji: '👄', title: 'Cái miệng', fact: 'Giúp bé nói chuyện, cười tươi và ăn ngon!' },
      { emoji: '✋', title: 'Đôi tay', fact: 'Giúp bé vẽ tranh, cầm bút và ôm ba mẹ!' },
      { emoji: '🦶', title: 'Đôi chân', fact: 'Giúp bé chạy nhảy, đi bộ và đá banh!' },
      { emoji: '❤️', title: 'Trái tim', fact: 'Đập thình thịch mỗi ngày để đưa máu đi khắp cơ thể!' },
      { emoji: '🧠', title: 'Bộ não', fact: 'Giúp bé suy nghĩ, ghi nhớ và học thật nhiều điều hay!' },
    ],
  }));

  // 7. Thời tiết và các mùa
  R(E.quiz({
    id: 'kh-thoi-tiet-mua', island: 'khoahoc', title: 'Thời tiết và các mùa', icon: '🌦️', levelHint: 'mam',
    questions: [
      { visual: '🌧️', qText: 'Trời đang đổ mưa, bé cần mang gì khi ra ngoài?', options: [{ emoji: '☂️', label: 'Cây dù / áo mưa', correct: true }, { emoji: '🕶️', label: 'Kính râm' }, { emoji: '🍦', label: 'Cây kem' }] },
      { visual: '☀️', qText: 'Mùa nào nắng ấm, hoa nở rực rỡ đón Tết?', options: [{ emoji: '🌸', label: 'Mùa Xuân', correct: true }, { emoji: '⛄', label: 'Mùa Đông' }, { emoji: '🍂', label: 'Mùa Thu' }] },
      { visual: '🏖️', qText: 'Mùa nào trời nắng nóng, bé thích đi bơi biển?', options: [{ emoji: '☀️', label: 'Mùa Hè', correct: true }, { emoji: '❄️', label: 'Mùa Đông' }, { emoji: '🌸', label: 'Mùa Xuân' }] },
      { visual: '🍂', qText: 'Mùa nào lá cây chuyển sang màu vàng rơi nhẹ?', options: [{ emoji: '🍁', label: 'Mùa Thu', correct: true }, { emoji: '☀️', label: 'Mùa Hè' }, { emoji: '⛄', label: 'Mùa Đông' }] },
      { visual: '🌈', qText: 'Cầu vồng bảy sắc thường xuất hiện khi nào?', options: [{ emoji: '🌦️', label: 'Sau cơn mưa có nắng', correct: true }, { emoji: '🌙', label: 'Giữa ban đêm' }, { emoji: '❄️', label: 'Khi tuyết rơi' }] },
    ],
  }));

  // 8. Phân loại rác tái chế
  R(E.classify({
    id: 'kh-phan-loai-rac', island: 'khoahoc', title: 'Phân loại rác tái chế', icon: '♻️', levelHint: 'choi',
    intro: 'Bé giúp bảo vệ Trái Đất bằng cách bỏ rác đúng thùng nha!',
    bins: [
      { id: 'org', emoji: '🌿', name: 'Rác hữu cơ', color: '#22c55e' },
      { id: 'rec', emoji: '♻️', name: 'Tái chế', color: '#3b82f6' },
      { id: 'oth', emoji: '🗑️', name: 'Rác khác', color: '#f97316' },
    ],
    items: [
      { emoji: '🍌', name: 'Vỏ chuối', bin: 'org' }, { emoji: '🍎', name: 'Lõi táo', bin: 'org' },
      { emoji: '🍂', name: 'Lá khô', bin: 'org' }, { emoji: '📦', name: 'Thùng giấy', bin: 'rec' },
      { emoji: '🧴', name: 'Chai nhựa', bin: 'rec' }, { emoji: '🥫', name: 'Lon nước', bin: 'rec' },
      { emoji: '📰', name: 'Giấy báo', bin: 'rec' }, { emoji: '🔋', name: 'Pin cũ', bin: 'oth' },
      { emoji: '🩹', name: 'Băng keo cũ', bin: 'oth' },
    ],
  }));

  // 9. Thí nghiệm khoa học đơn giản
  R(E.scienceLab({ id: 'kh-thi-nghiem', island: 'khoahoc', title: 'Thí nghiệm khoa học đơn giản', icon: '🧪' }));

  // 10. Khám phá thế giới tự nhiên
  R(E.flashcard({
    id: 'kh-the-gioi-tu-nhien', island: 'khoahoc', title: 'Khám phá thế giới tự nhiên', icon: '🏔️', levelHint: 'mam',
    goal: 6, intro: 'Bé chạm từng khung cảnh để khám phá thiên nhiên tươi đẹp nha!',
    items: [
      { emoji: '🏔️', title: 'Ngọn núi', fact: 'Núi vươn cao chạm tới những đám mây trắng bồng bềnh!' },
      { emoji: '🌊', title: 'Biển cả', fact: 'Biển rộng mênh mông có sóng vỗ rì rào mỗi ngày!' },
      { emoji: '🌲', title: 'Khu rừng', fact: 'Rừng cây xanh tạo ra không khí trong lành cho Trái Đất!' },
      { emoji: '🌈', title: 'Cầu vồng', fact: 'Ánh nắng đi qua giọt mưa tạo thành 7 màu rực rỡ!' },
      { emoji: '🌋', title: 'Núi lửa', fact: 'Bên trong lòng đất có đá nóng chảy gọi là dung nham!' },
      { emoji: '☁️', title: 'Đám mây', fact: 'Hàng triệu giọt nước tí hon bay trên trời tạo thành mây!' },
      { emoji: '🌙', title: 'Mặt Trăng', fact: 'Chiếu sáng dịu dàng trên bầu trời mỗi buổi tối!' },
      { emoji: '💧', title: 'Giọt nước', fact: 'Nước nuôi sống cây cối, con vật và tất cả chúng ta!' },
    ],
  }));
})();
