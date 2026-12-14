/* =========================================================
   7. TRÒ CHƠI LẬP TRÌNH & CÔNG NGHỆ – 10 trò (island: 'laptrinh')
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const E = BVH.E;
  const R = BVH.registerGame;

  // 1. Điều khiển robot về đích
  R(E.coding({
    id: 'lt-robot-dich', island: 'laptrinh', title: 'Điều khiển robot về đích', icon: '🤖', levelHint: 'mam',
    hero: '🤖', goal: '🏁', wall: '🪨',
    intro: 'Bé ghép các khối mũi tên để lập trình cho robot đi tới lá cờ nha!',
    levels: [
      { say: 'Robot cần đi sang phải ba bước!', map: [[9, 0, 0, 3], [1, 1, 1, 1]] },
      { say: 'Robot đi sang phải rồi đi xuống nha!', map: [[9, 0, 0, 1], [1, 1, 0, 1], [1, 1, 3, 1]] },
      { say: 'Robot đi vòng qua cục đá để tới đích nha!', map: [[9, 0, 1, 3], [1, 0, 0, 0]] },
    ],
  }));

  // 2. Lập trình đường đi
  R(E.coding({
    id: 'lt-duong-di', island: 'laptrinh', title: 'Lập trình đường đi', icon: '🧭', levelHint: 'choi',
    hero: '🚀', goal: '🪐', wall: '☄️',
    intro: 'Bé lập trình đường bay cho tên lửa tránh thiên thạch tới hành tinh nha!',
    levels: [
      { map: [[1, 1, 0, 3], [9, 0, 0, 1], [1, 1, 1, 1]] },
      { map: [[9, 0, 0, 1], [1, 1, 0, 0], [1, 1, 1, 3]] },
      { map: [[1, 3, 1, 1], [1, 0, 0, 0], [1, 1, 1, 9]] },
    ],
  }));

  // 3. Sắp xếp câu lệnh
  R(E.sortOrder({
    id: 'lt-xep-lenh', island: 'laptrinh', title: 'Sắp xếp câu lệnh', icon: '📋', levelHint: 'choi',
    intro: 'Bé xếp các bước lập trình theo đúng thứ tự thực hiện nha!',
    rounds: [
      { title: '🤖 Khởi động Robot:', items: [{ key: '1', emoji: '🔋', label: 'Lắp pin' }, { key: '2', emoji: '🔘', label: 'Bấm nút nguồn' }, { key: '3', emoji: '💡', label: 'Đèn sáng lên' }, { key: '4', emoji: '🤖', label: 'Robot vẫy tay' }] },
      { title: '🌱 Robot tưới cây:', items: [{ key: '1', emoji: '🪴', label: 'Đi tới chậu cây' }, { key: '2', emoji: '🪣', label: 'Cầm bình nước' }, { key: '3', emoji: '💧', label: 'Tưới nước' }, { key: '4', emoji: '🌸', label: 'Hoa nở tươi' }] },
      { title: '📧 Gửi bức thư vui:', items: [{ key: '1', emoji: '✏️', label: 'Viết lời chúc' }, { key: '2', emoji: '✉️', label: 'Bỏ vào phong bì' }, { key: '3', emoji: '📮', label: 'Bấm nút gửi' }] },
    ],
  }));

  // 4. Tìm lỗi trong chương trình (Debug!)
  R(E.coding({
    id: 'lt-tim-loi', island: 'laptrinh', title: 'Tìm lỗi trong chương trình', icon: '🐞', levelHint: 'la',
    hero: '🤖', goal: '⭐', wall: '🧱',
    intro: 'Chương trình này đang bị sai một lệnh! Bé bấm vào lệnh sai để xóa rồi ghép lại cho đúng nha!',
    levels: [
      { say: 'Chương trình có 1 lệnh đi xuống bị sai! Bé xóa lệnh sai đi nha!', buggy: ['R', 'D', 'R', 'R'], map: [[9, 0, 0, 3], [1, 1, 1, 1]] },
      { say: 'Robot cần đi sang phải rồi đi xuống, bé sửa lệnh bị dư nha!', buggy: ['R', 'R', 'L', 'D'], map: [[9, 0, 0, 1], [1, 1, 3, 1]] },
      { say: 'Tìm và sửa lỗi để robot đi vòng qua tường gạch lấy ngôi sao nha!', buggy: ['R', 'U', 'D', 'R'], map: [[9, 0, 1], [1, 0, 3]] },
    ],
  }));

  // 5. Điều khiển nhân vật vượt mê cung
  R(E.maze({
    id: 'lt-vuot-me-cung', island: 'laptrinh', title: 'Điều khiển nhân vật vượt mê cung', icon: '🧑‍🚀', levelHint: 'choi',
    hero: '🧑‍🚀', goal: '🚀', wall: '🪐',
    intro: 'Bé điều khiển phi hành gia vượt mê cung vũ trụ về tàu tên lửa nha!',
    maps: [
      [[9, 0, 1, 2, 3], [1, 0, 1, 0, 1], [1, 0, 0, 0, 1]],
      [[1, 1, 2, 0, 3], [9, 0, 0, 1, 1], [1, 1, 0, 2, 1], [1, 1, 1, 1, 1]],
      [[9, 0, 0, 1, 1, 3], [1, 1, 0, 1, 2, 0], [1, 2, 0, 0, 0, 1]],
    ],
  }));

  // 6. Ghép khối lệnh kéo thả
  R(E.coding({
    id: 'lt-ghep-khoi', island: 'laptrinh', title: 'Ghép khối lệnh kéo thả', icon: '🧱', levelHint: 'choi',
    hero: '🐝', goal: '🌸', wall: '🌲',
    intro: 'Bé ghép các khối lệnh đưa bạn ong bay tới bông hoa hút mật nha!',
    levels: [
      { map: [[9, 0, 1, 1], [1, 0, 0, 3]] },
      { map: [[1, 1, 3, 1], [1, 0, 0, 1], [9, 0, 1, 1]] },
      { map: [[9, 0, 0, 1], [1, 1, 0, 1], [1, 3, 0, 1]] },
    ],
  }));

  // 7. Tạo câu chuyện tương tác
  R(E.storyMaker({ id: 'lt-cau-chuyen', island: 'laptrinh', title: 'Tạo câu chuyện tương tác', icon: '📖' }));

  // 8. Xây dựng trò chơi đơn giản
  R(E.miniGameMaker({ id: 'lt-xay-tro-choi', island: 'laptrinh', title: 'Xây dựng trò chơi đơn giản', icon: '🎮' }));

  // 9. Tư duy thuật toán
  R(E.sortOrder({
    id: 'lt-thuat-toan', island: 'laptrinh', title: 'Tư duy thuật toán', icon: '💡', levelHint: 'la',
    intro: 'Thuật toán là làm từng bước thật hợp lý! Bé xếp đúng các bước nha!',
    rounds: [
      { title: '🥪 Làm bánh mì kẹp ngon:', items: [{ key: '1', emoji: '🍞', label: 'Lấy lát bánh mì' }, { key: '2', emoji: '🥬', label: 'Đặt rau và phô mai' }, { key: '3', emoji: '🥪', label: 'Úp lát bánh còn lại' }, { key: '4', emoji: '😋', label: 'Thưởng thức thôi' }] },
      { title: '👟 Đi giày ra ngoài chơi:', items: [{ key: '1', emoji: '🧦', label: 'Mang tất vào chân' }, { key: '2', emoji: '👟', label: 'Xỏ chân vào giày' }, { key: '3', emoji: '🎀', label: 'Buộc dây giày gọn' }, { key: '4', emoji: '🏃', label: 'Đi chơi thôi' }] },
      { title: '🎨 Vẽ tranh trên giấy:', items: [{ key: '1', emoji: '📄', label: 'Đặt tờ giấy trắng' }, { key: '2', emoji: '✏️', label: 'Vẽ nét chì' }, { key: '3', emoji: '🖍️', label: 'Tô màu rực rỡ' }, { key: '4', emoji: '🖼️', label: 'Treo tranh lên tường' }] },
    ],
  }));

  // 10. Giải cứu nhân vật bằng lập trình
  R(E.coding({
    id: 'lt-giai-cuu', island: 'laptrinh', title: 'Giải cứu nhân vật bằng lập trình', icon: '🦸', levelHint: 'la',
    hero: '🦸', goal: '🐰', wall: '🪨',
    intro: 'Siêu nhân cần lấy chìa khóa vàng trước rồi mới mở cửa cứu bạn thỏ nha!',
    levels: [
      { needKey: true, say: 'Lấy chìa khóa rồi đi cứu bạn thỏ nha!', map: [[9, 2, 0, 3], [1, 1, 1, 1]] },
      { needKey: true, say: 'Đi sang phải lấy chìa khóa rồi rẽ xuống cứu thỏ nha!', map: [[9, 0, 2, 1], [1, 1, 0, 1], [1, 1, 3, 1]] },
      { needKey: true, say: 'Lấy chìa khóa phía trên rồi đi sang phải cứu thỏ nha!', map: [[1, 2, 0, 3], [9, 0, 1, 1]] },
    ],
  }));
})();
