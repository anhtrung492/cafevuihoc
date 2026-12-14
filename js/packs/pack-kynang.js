/* =========================================================
   8. TRÒ CHƠI KỸ NĂNG SỐNG – 15 trò (island: 'kynang')
   ========================================================= */
(function () {
  'use strict';
  const BVH = window.BVH;
  const E = BVH.E;
  const R = BVH.registerGame;

  // 1. Nhận biết cảm xúc
  R(E.quiz({
    id: 'kn-cam-xuc', island: 'kynang', title: 'Nhận biết cảm xúc', icon: '😊', levelHint: 'mam',
    questions: [
      { visual: '😊', qText: 'Bạn nhỏ đang cảm thấy thế nào?', options: [{ emoji: '😊', label: 'Vui vẻ', correct: true }, { emoji: '😢', label: 'Buồn bã' }, { emoji: '😠', label: 'Tức giận' }] },
      { visual: '😢', qText: 'Khi bạn bị té đau và khóc, bạn đang cảm thấy gì?', options: [{ emoji: '😢', label: 'Buồn bã', correct: true }, { emoji: '😂', label: 'Vui sướng' }, { emoji: '😴', label: 'Buồn ngủ' }] },
      { visual: '😠', qText: 'Khuôn mặt cau mày này là cảm xúc gì?', options: [{ emoji: '😠', label: 'Tức giận', correct: true }, { emoji: '🥰', label: 'Yêu thương' }, { emoji: '😮', label: 'Ngạc nhiên' }] },
      { visual: '😮', qText: 'Khi nhận được món quà bất ngờ, bạn cảm thấy gì?', options: [{ emoji: '😮', label: 'Ngạc nhiên', correct: true }, { emoji: '😴', label: 'Buồn ngủ' }, { emoji: '😠', label: 'Giận dữ' }] },
      { visual: '😨', qText: 'Khi trời tối sấm chớp, cảm xúc này là gì?', options: [{ emoji: '😨', label: 'Sợ hãi', correct: true }, { emoji: '😊', label: 'Vui vẻ' }, { emoji: '😋', label: 'Thèm ăn' }] },
    ],
  }));

  // 2. Chọn trang phục phù hợp thời tiết
  R(E.quiz({
    id: 'kn-trang-phuc', island: 'kynang', title: 'Chọn trang phục phù hợp thời tiết', icon: '🧥', levelHint: 'mam',
    questions: [
      { visual: '❄️⛄', qText: 'Trời mùa đông rất lạnh, bé nên mặc gì?', options: [{ emoji: '🧥', label: 'Áo khoác ấm & khăn', correct: true }, { emoji: '🩳', label: 'Quần đùi' }, { emoji: '👙', label: 'Đồ bơi' }] },
      { visual: '🌧️⛈️', qText: 'Trời đang mưa to, bé đi ra ngoài mặc gì?', options: [{ emoji: '🥾', label: 'Áo mưa & ủng', correct: true }, { emoji: '🕶️', label: 'Kính râm' }, { emoji: '🧣', label: 'Khăn len' }] },
      { visual: '☀️🏖️', qText: 'Trời nắng gắt đi dạo công viên, bé cần đội gì?', options: [{ emoji: '🧢', label: 'Nón lưỡi trai', correct: true }, { emoji: '🧤', label: 'Găng tay len' }, { emoji: '🧥', label: 'Áo bông dày' }] },
      { visual: '🌙🛏️', qText: 'Tới giờ đi ngủ buổi tối, bé mặc gì cho thoải mái?', options: [{ emoji: '👕', label: 'Đồ ngủ mềm mát', correct: true }, { emoji: '👢', label: 'Ủng đi mưa' }, { emoji: '🎒', label: 'Đeo cặp đi học' }] },
    ],
  }));

  // 3. Sắp xếp đồ dùng học tập
  R(E.classify({
    id: 'kn-do-dung-hoc-tap', island: 'kynang', title: 'Sắp xếp đồ dùng học tập', icon: '🎒', levelHint: 'mam',
    intro: 'Bé giúp xếp đồ dùng học tập vào Balo, còn đồ chơi vào Thùng đồ chơi nha!',
    bins: [
      { id: 'school', emoji: '🎒', name: 'Balo đi học', color: '#3b82f6' },
      { id: 'toy', emoji: '🧸', name: 'Thùng đồ chơi', color: '#f97316' },
    ],
    items: [
      { emoji: '✏️', name: 'Bút chì', bin: 'school' }, { emoji: '📖', name: 'Sách vở', bin: 'school' },
      { emoji: '📏', name: 'Thước kẻ', bin: 'school' }, { emoji: '🖍️', name: 'Bút màu', bin: 'school' },
      { emoji: '✂️', name: 'Kéo thủ công', bin: 'school' }, { emoji: '🧸', name: 'Gấu bông', bin: 'toy' },
      { emoji: '⚽', name: 'Trái banh', bin: 'toy' }, { emoji: '🤖', name: 'Robot đồ chơi', bin: 'toy' },
      { emoji: '🪁', name: 'Cánh diều', bin: 'toy' },
    ],
  }));

  // 4. Phân loại thực phẩm
  R(E.classify({
    id: 'kn-phan-loai-thuc-pham', island: 'kynang', title: 'Phân loại thực phẩm', icon: '🥗', levelHint: 'choi',
    intro: 'Bé phân loại thực phẩm vào đúng nhóm Trái cây, Rau củ hay Đồ uống nha!',
    bins: [
      { id: 'fruit', emoji: '🍎', name: 'Trái cây', color: '#ef4444' },
      { id: 'veg', emoji: '🥦', name: 'Rau củ', color: '#22c55e' },
      { id: 'drink', emoji: '🥛', name: 'Đồ uống', color: '#3b82f6' },
    ],
    items: [
      { emoji: '🍎', name: 'Táo', bin: 'fruit' }, { emoji: '🍌', name: 'Chuối', bin: 'fruit' },
      { emoji: '🍇', name: 'Nho', bin: 'fruit' }, { emoji: '🥦', name: 'Bông cải xanh', bin: 'veg' },
      { emoji: '🥕', name: 'Cà rốt', bin: 'veg' }, { emoji: '🌽', name: 'Trái bắp', bin: 'veg' },
      { emoji: '🥛', name: 'Sữa tươi', bin: 'drink' }, { emoji: '🧃', name: 'Nước ép', bin: 'drink' },
    ],
  }));

  // 5. Chọn thức ăn tốt cho sức khỏe
  R(E.quiz({
    id: 'kn-thuc-an-tot', island: 'kynang', title: 'Chọn thức ăn tốt cho sức khỏe', icon: '🥦', levelHint: 'mam',
    questions: [
      { qText: 'Món nào giúp bé cao lớn và khỏe mạnh mỗi ngày?', options: [{ emoji: '🥛', label: 'Sữa tươi & trái cây', correct: true }, { emoji: '🍭', label: 'Ăn thật nhiều kẹo' }, { emoji: '🍟', label: 'Chỉ ăn khoai chiên' }] },
      { qText: 'Bữa sáng nào đầy đủ dinh dưỡng nhất?', options: [{ emoji: '🥚', label: 'Trứng, bánh mì & sữa', correct: true }, { emoji: '🍬', label: 'Kẹo ngọt' }, { emoji: '🧊', label: 'Nước đá lạnh' }] },
      { qText: 'Khi khát nước, bé nên uống gì tốt nhất?', options: [{ emoji: '💧', label: 'Nước lọc sạch', correct: true }, { emoji: '🥤', label: 'Nước ngọt có gas' }, { emoji: '☕', label: 'Cà phê đắng' }] },
      { qText: 'Món nào có nhiều vitamin giúp mắt sáng?', options: [{ emoji: '🥕', label: 'Cà rốt & rau xanh', correct: true }, { emoji: '🍩', label: 'Bánh ngọt nhiều đường' }, { emoji: '🍿', label: 'Bắp rang bơ' }] },
    ],
  }));

  // 6. Học cách đánh răng
  R(E.sortOrder({
    id: 'kn-danh-rang', island: 'kynang', title: 'Học cách đánh răng', icon: '🪥', levelHint: 'mam',
    intro: 'Bé xếp đúng thứ tự các bước đánh răng thật sạch nha!',
    rounds: [
      {
        title: '🪥 Đánh răng sáng và tối để răng trắng khỏe:',
        doneSay: 'Răng bé sạch bóng thơm tho rồi!',
        items: [
          { key: '1', emoji: '🪥', label: 'Lấy kem đánh răng cỡ hạt đậu' },
          { key: '2', emoji: '😁', label: 'Chải đều mặt ngoài và mặt trong' },
          { key: '3', emoji: '💧', label: 'Súc miệng sạch với nước' },
          { key: '4', emoji: '✨', label: 'Rửa bàn chải và cười tươi' },
        ],
      },
    ],
  }));

  // 7. Qua đường an toàn
  R(E.trafficCross({ id: 'kn-qua-duong', island: 'kynang', title: 'Qua đường an toàn', icon: '🚦' }));

  // 8. Nhận biết biển báo giao thông
  R(E.quiz({
    id: 'kn-bien-bao', island: 'kynang', title: 'Nhận biết biển báo giao thông', icon: '🛑', levelHint: 'choi',
    questions: [
      { visual: '🛑', qText: 'Biển báo màu đỏ hình bát giác này có nghĩa là gì?', options: [{ label: 'Dừng lại', correct: true }, { label: 'Chạy thật nhanh' }, { label: 'Rẽ trái' }] },
      { visual: '🚸', qText: 'Biển báo có hình hai bạn nhỏ đi bộ báo hiệu gì?', options: [{ label: 'Khu vực trường học / trẻ em qua đường', correct: true }, { label: 'Cấm đi bộ' }, { label: 'Bãi đậu xe' }] },
      { visual: '⛔', qText: 'Biển tròn đỏ có gạch trắng ngang nghĩa là gì?', options: [{ label: 'Cấm đi vào', correct: true }, { label: 'Được chạy thoải mái' }, { label: 'Nơi bán kem' }] },
      { visual: '🅿️', qText: 'Biển chữ P màu xanh dương là nơi để làm gì?', options: [{ label: 'Nơi đậu xe', correct: true }, { label: 'Bệnh viện' }, { label: 'Sân bay' }] },
      { visual: '🚦', qText: 'Khi đèn giao thông chuyển màu vàng, xe cần làm gì?', options: [{ label: 'Đi chậm lại và chuẩn bị dừng', correct: true }, { label: 'Chạy nhanh hơn' }, { label: 'Bấm còi thật to' }] },
    ],
  }));

  // 9. Phân loại tiền và mua sắm
  R(E.shopMoney({ id: 'kn-tien-mua-sam', island: 'kynang', title: 'Phân loại tiền và mua sắm', icon: '🪙' }));

  // 10. Tập đi siêu thị
  R(E.classify({
    id: 'kn-sieu-thi', island: 'kynang', title: 'Tập đi siêu thị', icon: '🛒', levelHint: 'choi',
    intro: 'Bé đi siêu thị giúp mẹ chọn đúng quầy cho từng món hàng nha!',
    bins: [
      { id: 'bakery', emoji: '🥖', name: 'Quầy bánh', color: '#f59e0b' },
      { id: 'produce', emoji: '🥬', name: 'Quầy rau quả', color: '#22c55e' },
      { id: 'home', emoji: '🧴', name: 'Đồ gia dụng', color: '#3b82f6' },
    ],
    items: [
      { emoji: '🍞', name: 'Bánh mì', bin: 'bakery' }, { emoji: '🥐', name: 'Bánh sừng bò', bin: 'bakery' },
      { emoji: '🎂', name: 'Bánh kem', bin: 'bakery' }, { emoji: '🍎', name: 'Táo đỏ', bin: 'produce' },
      { emoji: '🥦', name: 'Rau xanh', bin: 'produce' }, { emoji: '🍅', name: 'Cà chua', bin: 'produce' },
      { emoji: '🧼', name: 'Xà bông', bin: 'home' }, { emoji: '🪥', name: 'Bàn chải', bin: 'home' },
    ],
  }));

  // 11. Sắp xếp lịch sinh hoạt
  R(E.sortOrder({
    id: 'kn-lich-sinh-hoat', island: 'kynang', title: 'Sắp xếp lịch sinh hoạt', icon: '⏰', levelHint: 'choi',
    intro: 'Bé xếp các hoạt động trong một ngày từ sáng đến tối nha!',
    rounds: [
      {
        title: '🌞 Một ngày ngoan ngoãn của bé:',
        items: [
          { key: '1', emoji: '🌅', label: 'Thức dậy & đánh răng' },
          { key: '2', emoji: '🏫', label: 'Đi học cùng bạn bè' },
          { key: '3', emoji: '🍽️', label: 'Ăn trưa & ngủ trưa' },
          { key: '4', emoji: '🛁', label: 'Tắm rửa & ăn tối' },
          { key: '5', emoji: '🌙', label: 'Đi ngủ đúng giờ' },
        ],
      },
    ],
  }));

  // 12. Dọn dẹp phòng ngủ
  R(E.classify({
    id: 'kn-don-phong', island: 'kynang', title: 'Dọn dẹp phòng ngủ', icon: '🧹', levelHint: 'mam',
    intro: 'Phòng ngủ hơi bừa bộn rồi! Bé dọn từng món về đúng chỗ nha!',
    bins: [
      { id: 'wardrobe', emoji: '🚪', name: 'Tủ quần áo', color: '#ec4899' },
      { id: 'shelf', emoji: '📚', name: 'Kệ sách', color: '#3b82f6' },
      { id: 'box', emoji: '📦', name: 'Thùng đồ chơi', color: '#f59e0b' },
    ],
    items: [
      { emoji: '👕', name: 'Áo thun', bin: 'wardrobe' }, { emoji: '👖', name: 'Quần dài', bin: 'wardrobe' },
      { emoji: '🧦', name: 'Đôi tất', bin: 'wardrobe' }, { emoji: '📖', name: 'Truyện tranh', bin: 'shelf' },
      { emoji: '📓', name: 'Vở tập tô', bin: 'shelf' }, { emoji: '🧸', name: 'Gấu bông', bin: 'box' },
      { emoji: '🚗', name: 'Xe đồ chơi', bin: 'box' }, { emoji: '⚽', name: 'Trái banh', bin: 'box' },
    ],
  }));

  // 13. Nhận biết nghề nghiệp
  R(E.quiz({
    id: 'kn-nghe-nghiep', island: 'kynang', title: 'Nhận biết nghề nghiệp', icon: '👩‍⚕️', levelHint: 'mam',
    questions: [
      { visual: '🩺', qText: 'Ai dùng ống nghe khám bệnh giúp mọi người khỏe lại?', options: [{ emoji: '👩‍⚕️', label: 'Bác sĩ', correct: true }, { emoji: '👨‍🍳', label: 'Đầu bếp' }, { emoji: '👨‍🚒', label: 'Lính cứu hỏa' }] },
      { visual: '🚒', qText: 'Ai lái xe đỏ đi dập tắt đám cháy cứu người?', options: [{ emoji: '👨‍🚒', label: 'Lính cứu hỏa', correct: true }, { emoji: '👩‍🏫', label: 'Cô giáo' }, { emoji: '🧑‍🌾', label: 'Nông dân' }] },
      { visual: '🍳', qText: 'Ai nấu những món ăn thật ngon trong nhà hàng?', options: [{ emoji: '👨‍🍳', label: 'Đầu bếp', correct: true }, { emoji: '👮', label: 'Chú công an' }, { emoji: '🧑‍🚀', label: 'Phi hành gia' }] },
      { visual: '📚', qText: 'Ai dạy bé học chữ, học hát mỗi ngày ở trường?', options: [{ emoji: '👩‍🏫', label: 'Cô giáo', correct: true }, { emoji: '👨‍🚒', label: 'Lính cứu hỏa' }, { emoji: '👩‍⚕️', label: 'Bác sĩ' }] },
      { visual: '🚀', qText: 'Ai bay lên vũ trụ khám phá các hành tinh?', options: [{ emoji: '🧑‍🚀', label: 'Phi hành gia', correct: true }, { emoji: '👨‍🍳', label: 'Đầu bếp' }, { emoji: '🧑‍🌾', label: 'Nông dân' }] },
    ],
  }));

  // 14. Ứng xử trong tình huống
  R(E.quiz({
    id: 'kn-ung-xu', island: 'kynang', title: 'Ứng xử trong tình huống', icon: '🤝', levelHint: 'mam',
    questions: [
      { visual: '🎁', qText: 'Khi ông bà tặng quà, bé nên nói gì?', options: [{ emoji: '🙏', label: 'Con cảm ơn ông bà ạ!', correct: true }, { emoji: '😒', label: 'Cầm đi luôn không nói gì' }, { emoji: '😠', label: 'Chê quà không đẹp' }] },
      { visual: '😢', qText: 'Lỡ tay làm rơi đồ chơi của bạn, bé nên làm gì?', options: [{ emoji: '🤝', label: 'Xin lỗi và nhặt lên giúp bạn', correct: true }, { emoji: '🏃', label: 'Chạy trốn luôn' }, { emoji: '😂', label: 'Cười bạn' }] },
      { visual: '🛝', qText: 'Ở cầu trượt có nhiều bạn cùng chơi, bé nên làm gì?', options: [{ emoji: '👧👦', label: 'Xếp hàng chờ tới lượt mình', correct: true }, { emoji: '😠', label: 'Chen lấn đẩy bạn' }, { emoji: '😭', label: 'Khóc ăn vạ' }] },
      { visual: '👴', qText: 'Gặp người lớn tuổi khi đi học về, bé làm gì?', options: [{ emoji: '👋', label: 'Khoanh tay chào lễ phép', correct: true }, { emoji: '🙈', label: 'Lơ đi không chào' }] },
    ],
  }));

  // 15. Kỹ năng thoát hiểm cơ bản
  R(E.quiz({
    id: 'kn-thoat-hiem', island: 'kynang', title: 'Kỹ năng thoát hiểm cơ bản', icon: '🛡️', levelHint: 'choi',
    questions: [
      { visual: '🔌', qText: 'Bé thấy ổ cắm điện trên tường, bé nên làm gì?', options: [{ emoji: '🚫', label: 'Không chạm tay hay chọc đồ vào', correct: true }, { emoji: '👆', label: 'Chọc ngón tay vào xem thử' }] },
      { visual: '🍬', qText: 'Người lạ cho kẹo và rủ bé đi theo, bé làm gì?', options: [{ emoji: '🗣️', label: 'Từ chối và chạy ngay tới chỗ ba mẹ / cô giáo', correct: true }, { emoji: '🚶', label: 'Đi theo người lạ ngay' }] },
      { visual: '🏬', qText: 'Lỡ bị lạc ba mẹ trong siêu thị, bé nên làm gì?', options: [{ emoji: '👮', label: 'Đứng yên và nhờ cô chú bảo vệ / nhân viên gọi loa', correct: true }, { emoji: '🏃', label: 'Chạy ra ngoài đường tìm' }] },
      { visual: '🔥', qText: 'Nếu thấy khói cháy trong nhà, bé phải làm gì?', options: [{ emoji: '💨', label: 'Báo người lớn, cúi thấp người che mũi miệng chạy ra ngoài', correct: true }, { emoji: '🛏️', label: 'Trốn vào trong tủ quần áo' }] },
      { visual: '🪟', qText: 'Khi ở gần ban công hoặc cửa sổ cao tầng, bé nhớ gì?', options: [{ emoji: '🛡️', label: 'Không trèo lên ghế hay lan can', correct: true }, { emoji: '🪜', label: 'Trèo lên nhìn xuống dưới' }] },
    ],
  }));
})();
