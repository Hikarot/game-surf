/* ═══════════════════════════════════════════════════
   questions.js – 30 câu hỏi bảo vệ môi trường biển
   ═══════════════════════════════════════════════════ */

const QUIZ_QUESTIONS = [
  // ── 10 câu đầu (dễ dùng) ──────────────────────────────
  {
    q: "Vỏ chai nhựa mất bao lâu để phân hủy trong môi trường biển?",
    options: ["10–20 năm", "50–100 năm", "450–1.000 năm", "5–10 năm"],
    correct: 2,
    fact: "Nhựa PET tồn tại cực lâu, tích tụ thành vi nhựa nguy hiểm."
  },
  {
    q: "Mỗi năm, khoảng bao nhiêu tấn rác nhựa bị thải ra đại dương?",
    options: ["1 triệu tấn", "8 triệu tấn", "50 triệu tấn", "200 triệu tấn"],
    correct: 1,
    fact: "8 triệu tấn nhựa mỗi năm — tương đương đổ 1 xe tải rác xuống biển mỗi phút!"
  },
  {
    q: "Loài động vật nào thường nhầm túi nhựa với sứa để ăn?",
    options: ["Cá heo", "Cá mập", "Rùa biển", "Cá ngừ"],
    correct: 2,
    fact: "Rùa biển nhầm túi nhựa trong suốt với sứa — thức ăn ưa thích của chúng."
  },
  {
    q: "\"Đảo rác\" lớn nhất ở Thái Bình Dương có diện tích gần bằng?",
    options: ["Việt Nam", "Đảo Phú Quốc", "Gấp đôi bang Texas (~1,6 triệu km²)", "Toàn bộ châu Âu"],
    correct: 2,
    fact: "Great Pacific Garbage Patch rộng hơn 1,6 triệu km² và vẫn đang lớn dần."
  },
  {
    q: "Hành động nào KHÔNG giúp bảo vệ đại dương?",
    options: ["Dùng túi vải đi chợ", "Xả rác xuống cống ven biển", "Tham gia dọn rác bãi biển", "Dùng bình nước tái sử dụng"],
    correct: 1,
    fact: "Rác qua cống đổ thẳng ra sông, biển — ảnh hưởng rất lớn đến sinh vật biển."
  },
  {
    q: "Vi nhựa (microplastic) là gì?",
    options: ["Nhựa y tế đặc biệt", "Mảnh nhựa nhỏ hơn 5mm", "Nhựa tái chế cao cấp", "Nhựa sinh học thân thiện môi trường"],
    correct: 1,
    fact: "Vi nhựa xâm nhập vào chuỗi thức ăn — từ cá nhỏ đến bàn ăn của chúng ta."
  },
  {
    q: "San hô bị tẩy trắng hàng loạt chủ yếu do nguyên nhân gì?",
    options: ["Thiếu ánh sáng mặt trời", "Biến đổi khí hậu làm nhiệt độ nước biển tăng", "Cá ăn quá nhiều tảo", "Thiếu muối khoáng"],
    correct: 1,
    fact: "Khi nước ấm hơn 1–2°C, san hô xua đuổi tảo cộng sinh và chết dần."
  },
  {
    q: "Dầu tràn ra biển gây tác hại chính nào cho chim biển?",
    options: ["Làm chim bơi nhanh hơn", "Phủ lên lông, phá hủy khả năng cách nhiệt và bay, gây chết", "Cung cấp thêm dưỡng chất", "Không ảnh hưởng nếu lượng nhỏ"],
    correct: 1,
    fact: "Chỉ vài ml dầu bám lông cũng đủ khiến chim biển bị chết rét hoặc chìm xuống nước."
  },
  {
    q: "Rác thải nào chiếm nhiều nhất tại các bãi biển trên toàn thế giới?",
    options: ["Đầu lọc thuốc lá", "Vỏ chai nhựa và nắp chai", "Bao bì giấy", "Thủy tinh vỡ"],
    correct: 1,
    fact: "Vỏ chai nhựa và nắp chai là loại rác phổ biến nhất tại bãi biển toàn cầu."
  },
  {
    q: "Để bảo vệ biển khi đi tắm biển, bạn nên làm gì?",
    options: ["Đốt lửa trại ngay bãi biển", "Mang rác về bờ bỏ đúng nơi quy định", "Bẻ san hô làm kỷ niệm", "Cho cá ăn bánh mì và thức ăn người"],
    correct: 1,
    fact: "Mỗi hành động nhỏ — nhặt một mảnh rác — có thể cứu hàng nghìn sinh vật biển."
  },

  // ── 10 câu tiếp theo (trung bình dùng thêm) ──────────────
  {
    q: "Rừng ngập mặn ven biển có vai trò quan trọng nào với đại dương?",
    options: ["Cản trở tàu thuyền di chuyển", "Là nơi ươm giống cá, bảo vệ bờ biển và hấp thụ carbon", "Gây ô nhiễm nguồn nước", "Không có vai trò sinh thái đáng kể"],
    correct: 1,
    fact: "Rừng ngập mặn hấp thụ carbon gấp 4 lần rừng nhiệt đới thông thường."
  },
  {
    q: "\"Vùng chết\" (dead zone) trong đại dương hình thành do nguyên nhân nào?",
    options: ["Nước quá lạnh khiến cá di cư hết", "Phú dưỡng do phân bón/nước thải làm cạn kiệt oxy", "Hoạt động núi lửa dưới đáy biển", "Ánh sáng mặt trời chiếu quá mạnh"],
    correct: 1,
    fact: "Toàn cầu hiện có hơn 400 vùng chết, nhiều vùng rộng hàng nghìn km²."
  },
  {
    q: "Cá mập đóng vai trò gì trong hệ sinh thái đại dương?",
    options: ["Không có vai trò quan trọng", "Là kẻ săn mồi đầu chuỗi, giúp cân bằng quần thể cá", "Chỉ ăn rác hữu cơ dưới đáy biển", "Phá hủy rạn san hô"],
    correct: 1,
    fact: "Thiếu cá mập, quần thể cá trung gian bùng phát, phá hủy hệ sinh thái san hô."
  },
  {
    q: "Biến đổi khí hậu khiến đại dương bị axit hóa vì lý do gì?",
    options: ["Muối trong nước biển tăng lên", "Đại dương hấp thụ CO₂ dư thừa tạo thành axit carbonic", "Nhiệt độ giảm làm nước co lại", "Tảo biển thải ra quá nhiều chất thải"],
    correct: 1,
    fact: "Độ pH đại dương đã giảm 0,1 đơn vị — gây khó khăn cho sinh vật có vỏ canxi."
  },
  {
    q: "Thực vật phù du (phytoplankton) sản xuất khoảng bao nhiêu % lượng oxy trên Trái Đất?",
    options: ["10%", "30%", "50%", "70%"],
    correct: 2,
    fact: "Một nửa lượng oxy bạn hít thở đến từ đại dương, không phải rừng cây!"
  },
  {
    q: "Nước thải sinh hoạt chưa qua xử lý thải ra biển gây hậu quả gì nghiêm trọng nhất?",
    options: ["Làm nước biển ấm hơn đôi chút", "Gây phú dưỡng, tảo nở hoa độc hại, sinh vật chết ngạt", "Cung cấp thêm dinh dưỡng cho cá", "Làm nước trong và sạch hơn"],
    correct: 1,
    fact: "Tảo nở hoa (algal bloom) có thể giết chết toàn bộ sinh vật trong một vùng rộng lớn."
  },
  {
    q: "Ống hút nhựa một lần mất bao lâu để phân hủy hoàn toàn?",
    options: ["2–5 năm", "20–50 năm", "150–200 năm", "500–1.000 năm"],
    correct: 2,
    fact: "Mỗi ngày người Mỹ dùng và bỏ 500 triệu ống hút nhựa!"
  },
  {
    q: "Khu bảo tồn biển (Marine Protected Area) mang lại lợi ích gì?",
    options: ["Tăng sản lượng đánh bắt cá trong khu vực đó", "Cho phép sinh vật biển phục hồi, tăng đa dạng sinh học", "Không có tác dụng thực tế", "Chỉ bảo vệ loài cá hiếm, không ảnh hưởng chuỗi thức ăn"],
    correct: 1,
    fact: "Khu bảo tồn biển có thể tăng mật độ cá lên gấp 3 lần trong vòng 10 năm."
  },
  {
    q: "Ô nhiễm ánh sáng ven biển ảnh hưởng đến loài sinh vật nào nhiều nhất?",
    options: ["San hô sâu dưới biển", "Rùa biển con tìm đường ra biển theo ánh sáng tự nhiên", "Cá mập trắng lớn", "Cá heo vùng nhiệt đới"],
    correct: 1,
    fact: "Rùa con bị ánh đèn đô thị dẫn lên bờ thay vì ra biển, chết khô hàng loạt."
  },
  {
    q: "Rùa biển trưởng thành sống được bao lâu?",
    options: ["5–10 năm", "20–30 năm", "80–100 năm hoặc hơn", "200 năm"],
    correct: 2,
    fact: "Rùa biển có thể sống đến 100 năm nhưng 1/1.000 trứng mới sống sót đến trưởng thành."
  },

  // ── 10 câu cuối (khó dùng thêm) ──────────────────────────
  {
    q: "Hiệp ước quốc tế nào cấm đánh bắt cá voi thương mại (trừ một số ngoại lệ)?",
    options: ["Nghị định thư Kyoto", "Công ước CITES", "Lệnh cấm của IWC năm 1986", "Hiệp định Paris về khí hậu"],
    correct: 2,
    fact: "Ủy ban Săn bắt Cá voi Quốc tế (IWC) ban lệnh cấm từ 1986, nhưng vẫn còn tranh cãi."
  },
  {
    q: "Mực nước biển dâng chủ yếu do nguyên nhân nào?",
    options: ["Lượng mưa tăng đổ vào biển", "Băng ở Bắc Cực và Nam Cực tan chảy + nước giãn nở do nóng lên", "Núi lửa dưới đáy biển phun trào", "Trồng thêm rừng ngập mặn"],
    correct: 1,
    fact: "Nước biển đã dâng trung bình 20cm trong 100 năm qua, tốc độ ngày càng nhanh hơn."
  },
  {
    q: "Loài san hô bị đe dọa nào KHÔNG thuộc nguyên nhân con người?",
    options: ["Đánh bắt cá bằng thuốc nổ", "Ô nhiễm phân bón nông nghiệp", "Sóng thần tự nhiên", "Lặn biển thương mại không kiểm soát"],
    correct: 2,
    fact: "Hầu hết mối đe dọa với san hô hiện nay đều đến từ hoạt động của con người."
  },
  {
    q: "\"Đường đời\" của một chiếc túi nilon sử dụng 1 lần là bao lâu so với thời gian tồn tại của nó?",
    options: ["Dùng 1 giờ, tồn tại 10 năm", "Dùng 15 phút, tồn tại 500–1.000 năm", "Dùng 1 ngày, tồn tại 10 năm", "Dùng 1 tuần, tồn tại 50 năm"],
    correct: 1,
    fact: "15 phút sử dụng, 500 năm gây hại — lý do chính để từ bỏ túi nilon."
  },
  {
    q: "Tại sao cá voi chết thường có hàng trăm kg nhựa trong dạ dày?",
    options: ["Cá voi thích ăn nhựa vì có mùi tanh", "Nhựa lơ lửng trong nước trông giống mực và cá nhỏ — thức ăn của cá voi", "Nhựa cung cấp dinh dưỡng cho cá voi", "Cá voi lọc nước biển nên hút vào nhựa"],
    correct: 1,
    fact: "Năm 2019, một cá voi chết ở Philippines có tới 40 kg túi nhựa trong bụng."
  },
  {
    q: "Đánh bắt cá bằng lưới đáy (bottom trawling) gây hại gì cho đại dương?",
    options: ["Không ảnh hưởng đến san hô", "Phá hủy toàn bộ sinh vật đáy biển, san hô, và môi trường sống", "Giúp làm sạch đáy biển", "Chỉ bắt cá lớn, không ảnh hưởng cá nhỏ"],
    correct: 1,
    fact: "Lưới đáy phá hủy 70% san hô nước lạnh mà nó quét qua — tồn tại hàng trăm năm."
  },
  {
    q: "Vì sao tiếng ồn từ tàu thuyền và sonar quân sự gây hại cho cá voi?",
    options: ["Làm cá voi bị điếc hoàn toàn ngay lập tức", "Gây mất phương hướng, cá voi không thể giao tiếp và săn mồi bằng siêu âm", "Kích thích cá voi sinh sản nhiều hơn", "Tiếng ồn đẩy cá voi ra xa khu đánh bắt — có lợi"],
    correct: 1,
    fact: "Cá voi lưng gù đang thay đổi bài hát của chúng do tiếng ồn đại dương ngày càng tăng."
  },
  {
    q: "Khái niệm \"Kinh tế tuần hoàn\" (Circular Economy) áp dụng vào nhựa có nghĩa là gì?",
    options: ["Sản xuất nhựa theo vòng tròn liên tục không cần tái chế", "Thiết kế sản phẩm nhựa để tái dùng, tái chế, không thành rác thải", "Xuất khẩu rác nhựa sang nước khác để xử lý", "Đốt nhựa để lấy năng lượng"],
    correct: 1,
    fact: "Hiện chỉ 9% nhựa từng sản xuất được tái chế — 91% thành rác thải hoặc đốt."
  },
  {
    q: "Loài sinh vật nào được gọi là \"kỹ sư của đại dương\" vì khả năng tạo môi trường sống cho hàng ngàn loài khác?",
    options: ["Cá heo", "San hô", "Cá mập trắng lớn", "Bạch tuộc khổng lồ"],
    correct: 1,
    fact: "Rạn san hô che phủ <1% đại dương nhưng hỗ trợ 25% tất cả sinh vật biển."
  },
  {
    q: "Bạn có thể làm gì MỖI NGÀY để giúp bảo vệ đại dương?",
    options: ["Không cần làm gì — cá nhân không có tác động lớn", "Tiết kiệm nước, từ chối đồ nhựa 1 lần, chọn hải sản bền vững, lan toả ý thức", "Chỉ cần chia sẻ bài đăng môi trường trên mạng xã hội", "Chỉ cần không đi biển để không làm ô nhiễm"],
    correct: 1,
    fact: "7,9 tỷ người mỗi người thay đổi một thói quen nhỏ = tác động khổng lồ cho đại dương!"
  }
];
