export interface Question {
  id: string;
  category: 'logic' | 'troll' | 'sinh-ton' | 'khan-cap' | 'tranh-luan' | 'khoa-hoc' | 'tam-ly';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tags: string[];
  isDebatable?: boolean;
}

export const questions: Question[] = [
  // ── LOGIC & TROLL ──────────────────────────────────────────────────────────
  {
    id: 'q1', category: 'troll', difficulty: 'easy',
    question: 'Cái gì đi mà không có chân, chảy mà không có nước, đốt mà không có lửa?',
    options: ['Thời gian', 'Điện', 'Gió', 'Bóng tối'],
    correctAnswer: 0,
    explanation: 'Thời gian — đi qua không ngừng, không thể nhìn thấy hay chặn lại được.',
    tags: ['riddle']
  },
  {
    id: 'q2', category: 'logic', difficulty: 'easy',
    question: 'Một người có 3 quả táo. Cho đi 1 quả vẫn còn 3 quả. Tại sao?',
    options: ['Người nhận trả lại', 'Cho người đã chết', 'Người đó không tồn tại', 'Bởi vì 3 - 1 = 3 trong thế giới đặc biệt'],
    correctAnswer: 1,
    explanation: 'Cho người đã chết — họ không thể nhận nên táo vẫn còn đó. Câu troll kinh điển!',
    tags: ['logic']
  },
  {
    id: 'q3', category: 'troll', difficulty: 'medium',
    question: 'Chó nào không có đuôi?',
    options: ['Chó corgi', 'Chó hotdog', 'Con cái', 'Chó dingo'],
    correctAnswer: 1,
    explanation: 'Con chó hotdog (xúc xích dạng bánh mì) — đầu và đuôi đều là bánh!',
    tags: ['troll', 'pun']
  },
  {
    id: 'q4', category: 'logic', difficulty: 'medium',
    question: 'Nếu 5 con mèo bắt 5 con chuột trong 5 phút, bao nhiêu con mèo bắt 100 con chuột trong 100 phút?',
    options: ['100 con', '5 con', '20 con', '1 con'],
    correctAnswer: 1,
    explanation: '5 con mèo — mỗi con mèo bắt được 1 chuột / 5 phút. Trong 100 phút mỗi con bắt 20 chuột, tổng = 100. Vẫn chỉ cần 5 con!',
    tags: ['math', 'logic']
  },
  {
    id: 'q5', category: 'troll', difficulty: 'easy',
    question: 'Mưa rơi từ đâu xuống vậy?',
    options: ['Từ mây', 'Từ trời', 'Từ phía trên', 'Từ nơi cao hơn nơi nó đang rơi'],
    correctAnswer: 3,
    explanation: '"Từ phía trên nơi nó đang rơi" mới là chính xác 100%. Tất cả đáp án kia đều có thể sai trong một số tình huống.',
    tags: ['troll']
  },
  {
    id: 'q6', category: 'logic', difficulty: 'hard',
    question: 'Anh sinh ra trước Em, nhưng Em già hơn Anh. Đây là trường hợp gì?',
    options: ['Không thể xảy ra', 'Anh sinh trước nhưng Em sinh ở múi giờ sớm hơn', 'Anh là con người, Em là con rùa', 'Anh là ảnh, Em là người trong ảnh'],
    correctAnswer: 1,
    explanation: 'Sinh ra ở múi giờ UTC+14 (đảo Line) sớm hơn UTC-12 đến 26 giờ — người sinh sau nhưng ở múi giờ sớm hơn thực tế sinh "trước".',
    tags: ['logic', 'trick']
  },
  {
    id: 'q7', category: 'troll', difficulty: 'easy',
    question: 'Thứ gì dài hơn khi bạn cắt hai đầu đi?',
    options: ['Đường hầm', 'Tóc', 'Sợi chỉ', 'Cái lỗ'],
    correctAnswer: 3,
    explanation: 'Cái lỗ — càng khoét càng lớn, hai đầu sẽ "dài" hơn!',
    tags: ['riddle']
  },
  {
    id: 'q8', category: 'logic', difficulty: 'medium',
    question: 'Một chiếc đồng hồ bị chết pin. Trong ngày, nó chỉ đúng giờ mấy lần?',
    options: ['0 lần', '1 lần', '2 lần', '24 lần'],
    correctAnswer: 2,
    explanation: 'Đồng hồ chết đứng ở 1 thời điểm — trong 24 giờ, thực tế sẽ khớp đúng với giờ đó 2 lần (AM và PM).',
    tags: ['logic']
  },
  {
    id: 'q9', category: 'troll', difficulty: 'medium',
    question: 'Thứ gì vừa nặng vừa nhẹ tùy người?',
    options: ['Vàng', 'Bông', 'Trái tim', 'Gánh nặng gia đình'],
    correctAnswer: 3,
    explanation: 'Gánh nặng gia đình — người coi là gánh nặng, người coi là nguồn sức mạnh!',
    tags: ['troll', 'tranh-luan'],
    isDebatable: true
  },
  {
    id: 'q10', category: 'logic', difficulty: 'hard',
    question: 'Bạn đang đứng trên mảnh đất của mình. Người hàng xóm đang đứng trên mảnh đất của họ. Khoảng cách giữa hai người là bao nhiêu?',
    options: ['Phụ thuộc vào ranh giới đất', '0 mét', 'Không thể tính', 'Chiều dài của ranh giới'],
    correctAnswer: 1,
    explanation: 'Nếu hai mảnh đất tiếp giáp nhau và cả hai đứng ngay sát ranh giới, khoảng cách có thể là 0. Câu hỏi thiếu thông tin!',
    tags: ['logic', 'trick']
  },

  // ── SINH TỒN ───────────────────────────────────────────────────────────────
  {
    id: 'q11', category: 'sinh-ton', difficulty: 'medium',
    question: 'Bạn bị mắc kẹt trong xe hơi chìm xuống nước. Điều ĐÚNG cần làm là gì?',
    options: ['Mở cửa ngay khi xe chạm nước', 'Chờ nước ngập đầy xe rồi mở cửa', 'Đập vỡ kính cửa sổ ngay lập tức', 'Gọi điện cứu hộ'],
    correctAnswer: 1,
    explanation: 'Chờ áp suất trong và ngoài cân bằng (khi nước gần ngập hoàn toàn) thì mới mở cửa được. Cửa sẽ mở dễ dàng hơn nhiều.',
    tags: ['nuoc', 'sinh-ton']
  },
  {
    id: 'q12', category: 'sinh-ton', difficulty: 'hard',
    question: 'Bạn bị lạc trong rừng không có la bàn. Cách nào xác định hướng Bắc vào ban ngày CHÍNH XÁC nhất?',
    options: ['Nhìn mặt trời lúc trưa — mặt trời ở hướng Nam', 'Quan sát rêu mọc nhiều hơn ở phía nào của cây', 'Dùng đồng hồ kim — chỉ 12h về phía mặt trời, chia đôi góc giữa 12h và kim giờ', 'Tìm cây cao nhất và leo lên nhìn'],
    correctAnswer: 2,
    explanation: 'Phương pháp đồng hồ kim: Hướng kim giờ về phía mặt trời, đường phân giác giữa kim giờ và 12h chỉ hướng Nam (ở Bắc bán cầu).',
    tags: ['rung', 'sinh-ton', 'navigation']
  },
  {
    id: 'q13', category: 'sinh-ton', difficulty: 'medium',
    question: 'Bạn bị ong đuổi. Chiến thuật tốt nhất là gì?',
    options: ['Nhảy xuống nước và ở dưới nước', 'Chạy thẳng một đường càng nhanh càng tốt', 'Đứng yên giả chết', 'Quay tay xua đuổi'],
    correctAnswer: 1,
    explanation: 'Chạy thẳng về nơi có mái che (xe hơi, nhà) — ong không theo kịp người chạy nhanh kéo dài. Đừng nhảy xuống nước — ong sẽ đợi bạn nổi lên!',
    tags: ['ong', 'dong-vat']
  },
  {
    id: 'q14', category: 'sinh-ton', difficulty: 'hard',
    question: 'Bạn bị trôi dạt trên biển với bình nước ngọt cuối cùng. Để tồn tại lâu nhất, bạn nên uống nước như thế nào?',
    options: ['Uống ít một, rải ra cả ngày', 'Uống hết ngay để tăng sức mạnh', 'Chỉ uống khi khát cực độ', 'Chia theo bữa: sáng tối'],
    correctAnswer: 0,
    explanation: 'Uống từng lượng nhỏ liên tục giúp cơ thể hấp thụ tối đa và không lãng phí qua mồ hôi. Uống quá nhiều cùng lúc sẽ bị đào thải nhanh hơn.',
    tags: ['bien', 'nuoc', 'sinh-ton']
  },
  {
    id: 'q15', category: 'sinh-ton', difficulty: 'medium',
    question: 'Bạn bị rắn cắn ở tay giữa rừng, không có điện thoại. Việc đầu tiên bạn làm?',
    options: ['Chặt ngón tay bị cắn', 'Cố nhớ đặc điểm con rắn và di chuyển từ từ đến trạm y tế gần nhất', 'Buộc garo thật chặt phía trên vết cắn', 'Hút nọc bằng miệng'],
    correctAnswer: 1,
    explanation: 'Di chuyển CHẬM để tim đập chậm, hạn chế nọc lan. Nhớ màu sắc, hoa văn rắn để y tế biết cách điều trị. Garo và hút nọc đều phản tác dụng!',
    tags: ['ran', 'rung', 'sinh-ton']
  },
  {
    id: 'q16', category: 'sinh-ton', difficulty: 'hard',
    question: 'Đang nấu ăn, chảo dầu bắt lửa bốc cháy. Điều TỒI TỆ NHẤT bạn có thể làm?',
    options: ['Đậy nắp chảo lại', 'Dội nước lên', 'Tắt bếp và để yên', 'Di chuyển chảo ra ngoài'],
    correctAnswer: 1,
    explanation: 'Dội nước vào dầu đang cháy = thảm họa! Nước bốc hơi tức thì tạo bom nhiệt đẩy dầu bắn tung tóe. Đậy nắp kín để ngạt oxy là cách đúng!',
    tags: ['chay', 'nha-bep']
  },
  {
    id: 'q17', category: 'sinh-ton', difficulty: 'medium',
    question: 'Bạn bị lạc trên núi tuyết vào ban đêm, nhiệt độ -15°C. Cách giữ ấm hiệu quả nhất?',
    options: ['Uống rượu để làm ấm người', 'Đào hố trong tuyết và chui vào', 'Chạy tại chỗ liên tục để sinh nhiệt', 'Đứng yên trong tư thế trang nghiêm'],
    correctAnswer: 1,
    explanation: 'Hang tuyết có thể đạt -5°C bên trong trong khi ngoài -15°C. Tuyết là vật liệu cách nhiệt tuyệt vời. Rượu gây ảo giác ấm nhưng thực ra làm mất nhiệt nhanh hơn!',
    tags: ['tuyet', 'lanh', 'sinh-ton']
  },
  {
    id: 'q18', category: 'sinh-ton', difficulty: 'hard',
    question: 'Sóng thần đang đến, bạn đang ở bờ biển. Thứ dự báo SỚM NHẤT là gì?',
    options: ['Tiếng ầm ầm từ xa', 'Biển rút cực nhanh ra rất xa', 'Sóng biển to bất thường', 'Chim bay hoảng loạn'],
    correctAnswer: 1,
    explanation: 'Biển rút ra xa đột ngột là dấu hiệu kinh điển sóng thần. Khi thấy đáy biển lộ ra, bạn có khoảng 5-15 phút trước khi sóng ập vào. CHẠY NGAY LÊN CAO!',
    tags: ['song-than', 'bien', 'thien-tai']
  },

  // ── KHẨN CẤP & Y TẾ ───────────────────────────────────────────────────────
  {
    id: 'q19', category: 'khan-cap', difficulty: 'medium',
    question: 'Người bị đuối nước vẫy tay kêu cứu. Bạn không biết bơi. Việc đầu tiên là gì?',
    options: ['Nhảy xuống cứu họ', 'Ném vật nổi xuống cho họ bám', 'Gọi 115 và la to kêu người khác', 'Chạy vào nước nông cứu từ từ'],
    correctAnswer: 1,
    explanation: 'Ném phao, can nhựa, bất kỳ vật nổi nào xuống NGAY — mỗi giây đếm! Cứu bằng cách nhảy xuống khi không biết bơi thường dẫn đến 2 người chết.',
    tags: ['duoi-nuoc', 'cuu-ho']
  },
  {
    id: 'q20', category: 'khan-cap', difficulty: 'hard',
    question: 'Người bạn bất ngờ bất tỉnh, không thở, không có máy AED. Tỉ lệ ấn ngực/thổi ngạt theo CPR hiện đại là?',
    options: ['15:2', '30:2', '15:1', 'Chỉ ấn ngực, không thổi ngạt'],
    correctAnswer: 1,
    explanation: '30 lần ấn ngực : 2 lần thổi ngạt — theo tiêu chuẩn AHA 2020. Với người không được đào tạo, chỉ ấn ngực liên tục (hands-only CPR) cũng được.',
    tags: ['CPR', 'y-te', 'cap-cuu']
  },
  {
    id: 'q21', category: 'khan-cap', difficulty: 'medium',
    question: 'Bạn bị kẹt trong thang máy. Việc cực kỳ SAI khi làm là gì?',
    options: ['Ấn nút chuông khẩn cấp', 'Cố leo qua trần thang máy thoát ra', 'Gọi điện báo cơ sở quản lý tòa nhà', 'Ngồi yên chờ cứu hộ'],
    correctAnswer: 1,
    explanation: 'Leo qua trần thang máy cực kỳ nguy hiểm — thang máy có thể di chuyển đột ngột. Ấn chuông khẩn cấp, giữ bình tĩnh và chờ chuyên nghiệp can thiệp.',
    tags: ['thang-may', 'khan-cap']
  },
  {
    id: 'q22', category: 'khan-cap', difficulty: 'hard',
    question: 'Bạn bị kẹt trong nhà đang cháy tầng 3, không có thang. Bạn NÊN làm gì nhất?',
    options: ['Nhảy thẳng xuống đất', 'Treo người bằng tay xuống ban công hoặc cửa sổ rồi nhảy', 'Đặt khăn ướt dưới khe cửa, ra hiệu từ cửa sổ chờ cứu hộ', 'Chạy qua hành lang đang cháy tìm cầu thang'],
    correctAnswer: 2,
    explanation: 'Treo người giảm chiều cao té xuống còn ~1.5-2m, nhảy từ tầng 3 (~9m) có thể gãy chân nhưng sống sót. Nhưng trước tiên vẫn phải gọi cứu hộ và chờ nếu an toàn.',
    tags: ['chay-nha', 'khan-cap']
  },
  {
    id: 'q23', category: 'khan-cap', difficulty: 'medium',
    question: 'Người bị điện giật vẫn còn tiếp xúc dây điện. Bạn làm gì đầu tiên?',
    options: ['Lao vào kéo họ ra ngay', 'Ngắt nguồn điện hoặc dùng vật không dẫn điện tách dây', 'Gọi 115 rồi chờ', 'Dội nước vào để tắt điện'],
    correctAnswer: 1,
    explanation: 'Chạm vào người đang bị điện giật = bạn cũng bị giật. Phải ngắt nguồn trước, hoặc dùng gỗ khô/nhựa/cao su đẩy dây ra. KHÔNG BAO GIỜ dùng nước — nước dẫn điện!',
    tags: ['dien-giat', 'khan-cap']
  },
  {
    id: 'q24', category: 'khan-cap', difficulty: 'hard',
    question: 'Tai nạn xe: người bị thương nặng, cột sống có thể bị tổn thương. Bạn làm gì?',
    options: ['Di chuyển họ ra khỏi xe ngay để an toàn', 'Để yên nguyên vị trí, cố định đầu/cổ, gọi cấp cứu', 'Cho uống nước và đặt nằm thẳng', 'Cõng họ đến bệnh viện gần nhất'],
    correctAnswer: 1,
    explanation: 'Di chuyển sai có thể làm tổn thương tủy sống vĩnh viễn dẫn đến liệt. Chỉ di chuyển khi có nguy cơ cháy nổ ngay lập tức. Gọi 115 và giữ họ bất động.',
    tags: ['tai-nan', 'cot-song', 'khan-cap']
  },

  // ── KHOA HỌC & TÂM LÝ ─────────────────────────────────────────────────────
  {
    id: 'q25', category: 'khoa-hoc', difficulty: 'medium',
    question: 'Bạn rơi xuống hố sâu. Khi nào bạn rơi nhanh nhất?',
    options: ['Ngay khi bắt đầu rơi', 'Giữa hành trình', 'Ngay trước khi chạm đáy', 'Tốc độ đều suốt'],
    correctAnswer: 2,
    explanation: 'Do trọng lực tăng tốc liên tục (bỏ qua sức cản không khí), bạn rơi nhanh nhất ngay trước khi chạm đáy — đây là khoảnh khắc nguy hiểm nhất!',
    tags: ['vat-ly', 'khoa-hoc']
  },
  {
    id: 'q26', category: 'khoa-hoc', difficulty: 'hard',
    question: 'Thứ duy nhất có thể tắt đám cháy magiê (Mg) đang cháy là gì?',
    options: ['CO2', 'Nước', 'Cát khô', 'Bột đặc biệt dành cho kim loại'],
    correctAnswer: 3,
    explanation: 'Mg cháy ở 2500°C và phản ứng với CO2 lẫn nước tạo ra nhiều nhiệt hơn! Chỉ bột chữa cháy kim loại (lớp D) mới dập được. Đây là loại cháy cực kỳ nguy hiểm.',
    tags: ['chem', 'chay', 'khoa-hoc']
  },
  {
    id: 'q27', category: 'khoa-hoc', difficulty: 'medium',
    question: 'Bạn bị sét đánh trúng đứng sống sót. Tại sao bạn có thể sống sót?',
    options: ['Sét trượt qua người mà không đi vào trong', 'Phần lớn dòng điện đi qua mặt ngoài da (hiệu ứng bề mặt)', 'Cơ thể người dẫn điện tốt nên sét qua rất nhanh', 'Sét đánh người chỉ có hiệu điện thế thấp'],
    correctAnswer: 1,
    explanation: 'Hiệu ứng bề mặt (skin effect) — dòng điện xoay chiều tần số cao có xu hướng chạy ngoài bề mặt hơn là xuyên sâu vào. Tuy nhiên sét vẫn cực kỳ nguy hiểm!',
    tags: ['set', 'dien', 'khoa-hoc']
  },
  {
    id: 'q28', category: 'tam-ly', difficulty: 'medium',
    question: 'Tại sao người ta thường tê liệt khi gặp nguy hiểm thay vì chạy?',
    options: ['Họ không đủ can đảm', 'Phản xạ "đứng yên" tiến hóa để thoát kẻ săn mồi phát hiện bằng chuyển động', 'Não bộ xử lý quá chậm', 'Họ đã quyết định đầu hàng'],
    correctAnswer: 1,
    explanation: 'Freeze response là phản xạ sinh tồn cổ xưa — nhiều kẻ săn mồi phát hiện con mồi qua chuyển động. Đây hoàn toàn là cơ chế sinh lý, không phải sự hèn nhát!',
    tags: ['tam-ly', 'sinh-ton', 'khoa-hoc']
  },
  {
    id: 'q29', category: 'tam-ly', difficulty: 'hard',
    question: 'Trong thí nghiệm Milgram nổi tiếng, bao nhiêu % người tuân lệnh đến mức gây "shock điện tối đa" (450V) cho người khác?',
    options: ['10%', '35%', '65%', '90%'],
    correctAnswer: 2,
    explanation: '65% — hơn nửa số người bình thường tuân theo quyền uy đến mức sẵn sàng "tra tấn" người khác. Kết quả này thay đổi cách hiểu về sự phục tùng và trách nhiệm đạo đức.',
    tags: ['tam-ly', 'thi-nghiem', 'dao-duc']
  },
  {
    id: 'q30', category: 'tam-ly', difficulty: 'medium',
    question: 'Hiệu ứng tâm lý nào giải thích tại sao đám đông thường không giúp đỡ nạn nhân?',
    options: ['Hiệu ứng bystander (người ngoài cuộc)', 'Hiệu ứng hào quang', 'Hiệu ứng Dunning-Kruger', 'Hiệu ứng placebo'],
    correctAnswer: 0,
    explanation: 'Bystander effect — càng nhiều người chứng kiến, mỗi cá nhân càng ít có khả năng giúp đỡ vì ai cũng nghĩ người khác sẽ hành động. Khi cần cứu, hãy chỉ đích danh 1 người!',
    tags: ['tam-ly', 'xa-hoi']
  },

  // ── TRANH LUẬN ─────────────────────────────────────────────────────────────
  {
    id: 'q31', category: 'tranh-luan', difficulty: 'hard',
    question: 'Một cây cầu sắp sập, chỉ cứu được 1 trong 2: 5 người dân thường HOẶC 1 bác sĩ thiên tài cứu được 1000 người/năm. Bạn chọn?',
    options: ['5 người dân — số lượng quan trọng hơn', 'Bác sĩ — tổng số mạng sống cứu được lớn hơn', 'Phụ thuộc vào hoàn cảnh cụ thể', 'Không cứu ai — bạn không có quyền phán xét'],
    correctAnswer: 2,
    explanation: 'Đây là bài toán đạo đức kinh điển: Chủ nghĩa vị lợi (utilitarian) chọn bác sĩ, chủ nghĩa bình đẳng chọn 5 người. Cả hai đều có cơ sở triết học vững chắc.',
    tags: ['dao-duc', 'triet-hoc'],
    isDebatable: true
  },
  {
    id: 'q32', category: 'tranh-luan', difficulty: 'medium',
    question: 'Nếu bạn phát hiện người bạn thân nhất đã giết người nhưng có lý do chính đáng, bạn làm gì?',
    options: ['Báo cảnh sát ngay', 'Giúp họ trốn thoát', 'Im lặng và đợi họ tự ra đầu thú', 'Thuyết phục họ ra đầu thú'],
    correctAnswer: 3,
    explanation: 'Đây là tình huống không có đáp án hoàn hảo. Thuyết phục ra đầu thú cân bằng giữa tình nghĩa và pháp luật — nhưng câu này luôn gây tranh cãi kịch liệt!',
    tags: ['dao-duc', 'phap-luat'],
    isDebatable: true
  },
  {
    id: 'q33', category: 'tranh-luan', difficulty: 'hard',
    question: 'Bạn là bác sĩ, có thuốc chữa khỏi 100%. Bệnh nhân từ chối điều trị vì niềm tin tôn giáo. Bạn làm gì?',
    options: ['Tôn trọng quyết định của họ hoàn toàn', 'Cưỡng chế điều trị để cứu mạng', 'Thông báo gia đình để can thiệp', 'Để thuốc bên cạnh, để họ tự quyết định lần cuối'],
    correctAnswer: 0,
    explanation: 'Về mặt y đức và pháp lý, quyền từ chối điều trị của người có đủ năng lực nhận thức là quyền cơ bản. Bác sĩ phải tôn trọng dù đau lòng. Đây là ranh giới giữa y đức và quyền tự quyết.',
    tags: ['y-duc', 'ton-giao', 'quyen'],
    isDebatable: true
  },
  {
    id: 'q34', category: 'tranh-luan', difficulty: 'medium',
    question: 'Công ty bạn đang sắp phá sản. Bạn có thông tin nội bộ, nếu bán cổ phiếu ngay sẽ cứu gia đình bạn. Nhưng đó là insider trading bất hợp pháp. Bạn làm gì?',
    options: ['Bán ngay — gia đình là trên hết', 'Không bán — tôn trọng pháp luật dù thiệt', 'Nhờ người thân đứng tên mua bán thay', 'Hỏi ý kiến luật sư trước'],
    correctAnswer: 3,
    explanation: 'Hỏi luật sư — nghe có vẻ thực dụng nhưng đúng đắn nhất! Có thể có cách hợp pháp. Nhờ người thân đứng tên = cũng phạm luật, chỉ tệ hơn!',
    tags: ['phap-luat', 'dao-duc'],
    isDebatable: true
  },

  // ── LOGIC MẸO ──────────────────────────────────────────────────────────────
  {
    id: 'q35', category: 'logic', difficulty: 'easy',
    question: 'Trong một cuộc thi, bạn vượt qua người đứng thứ ba. Bạn đang đứng vị trí mấy?',
    options: ['Thứ nhất', 'Thứ hai', 'Thứ ba', 'Thứ tư'],
    correctAnswer: 2,
    explanation: 'Bạn VỪA vượt qua người thứ ba, tức bạn đang ở vị trí thứ ba ngay bây giờ. Không ai nói bạn vượt qua người CUỐI CÙNG đứng thứ ba!',
    tags: ['logic', 'trick']
  },
  {
    id: 'q36', category: 'logic', difficulty: 'medium',
    question: 'Một người đi bộ mất 1 giờ từ nhà đến chợ. Em gái đi xe đạp mất 30 phút. Nếu cả hai xuất phát cùng lúc, em gái đến trước bao lâu?',
    options: ['30 phút', 'Em gái đến trước 30 phút', 'Không đủ thông tin', 'Họ đến cùng lúc nếu đường khác nhau'],
    correctAnswer: 2,
    explanation: 'Câu hỏi không nói họ đi cùng đường. Nếu em đi đường vòng qua chợ khác, hay anh đi đường tắt... Thiếu thông tin quan trọng về lộ trình!',
    tags: ['logic', 'trick']
  },
  {
    id: 'q37', category: 'troll', difficulty: 'medium',
    question: 'Điều gì ngày càng CỔ hơn khi bạn mua về?',
    options: ['Rượu vang', 'Pho mát', 'Đồng hồ cổ', 'Tất cả đáp án trên đều đúng'],
    correctAnswer: 3,
    explanation: 'Cả ba: Rượu vang và pho mát càng già càng ngon. Đồng hồ cổ càng để lâu càng cổ. Tất cả đều "cổ hơn" theo thời gian sau khi mua!',
    tags: ['logic', 'trick']
  },
  {
    id: 'q38', category: 'logic', difficulty: 'hard',
    question: 'Bạn có 12 viên bi, 1 viên nặng hoặc nhẹ hơn 11 viên còn lại. Dùng cân đĩa TỐI THIỂU mấy lần để tìm ra?',
    options: ['2 lần', '3 lần', '4 lần', '5 lần'],
    correctAnswer: 1,
    explanation: '3 lần là đủ — đây là bài toán thông tin kinh điển. Mỗi lần cân cho 3 kết quả (trái nặng/thăng bằng/phải nặng). 3³=27 > 24 khả năng (12 viên × nặng hoặc nhẹ).',
    tags: ['logic', 'math', 'algorithm']
  },
  {
    id: 'q39', category: 'logic', difficulty: 'medium',
    question: 'Bạn có 2 cái xô: 1 xô 5 lít và 1 xô 3 lít. Làm sao lấy được ĐÚNG 4 lít nước?',
    options: ['Không thể', 'Đổ đầy 5L, đổ sang 3L, đổ 3L đi, đổ 2L còn lại sang 3L, đổ đầy 5L, đổ vào 3L (đã có 2L)', 'Chỉ cần ước lượng bằng mắt', 'Đổ đầy cả 2 xô rồi gộp lại'],
    correctAnswer: 1,
    explanation: 'Đổ đầy 5L → đổ sang 3L (còn 2L trong 5L) → đổ 3L đi → đổ 2L vào 3L → đổ đầy 5L lại → đổ vào 3L (đang có 2L, chứa thêm 1L = đầy) → còn lại ĐÚNG 4L trong 5L!',
    tags: ['logic', 'puzzle', 'math']
  },
  {
    id: 'q40', category: 'troll', difficulty: 'easy',
    question: 'Thứ gì có răng mà không cắn, có lưỡi mà không nói?',
    options: ['Con rắn đang ngủ', 'Cái lược', 'Cái cưa', 'Cái khóa kéo'],
    correctAnswer: 3,
    explanation: 'Khóa kéo (zipper) — có nhiều răng (răng kéo) và có thanh trượt (lưỡi) nhưng không cắn và không nói được!',
    tags: ['riddle', 'troll']
  },

  // ── SINH TỒN NÂNG CAO ──────────────────────────────────────────────────────
  {
    id: 'q41', category: 'sinh-ton', difficulty: 'hard',
    question: 'Bị kẹt trong xe ô tô bị đóng cửa dưới trời nắng 40°C, bạn không có điện thoại. Cách phá kính an toàn nhất?',
    options: ['Đập bằng khuỷu tay vào giữa kính', 'Dùng đầu gối đạp vào góc kính', 'Dùng headrest (tựa đầu ghế) có thanh kim loại đâm vào góc kính', 'Dùng chìa khóa xe cào kính để kính bị yếu'],
    correctAnswer: 2,
    explanation: 'Thanh kim loại của headrest là công cụ phá kính tiêu chuẩn — tập trung lực vào góc nhỏ và đâm mạnh. Khuỷu tay hay đầu gối tập trung lực kém hơn nhiều và dễ bị thương.',
    tags: ['xe-o-to', 'sinh-ton']
  },
  {
    id: 'q42', category: 'sinh-ton', difficulty: 'medium',
    question: 'Bạn cần lọc nước bẩn trong rừng để uống, không có gì cả ngoài vải áo. Thứ tự lọc đúng là?',
    options: ['Lọc qua vải → uống ngay', 'Lọc qua vải → đun sôi → để nguội uống', 'Đun sôi → lọc qua vải → uống', 'Lọc qua vải → thêm than củi → đun sôi'],
    correctAnswer: 1,
    explanation: 'Lọc vải loại cặn lớn, rồi đun sôi (100°C trong 1 phút) diệt vi khuẩn, virus, ký sinh trùng. Đun trước khi lọc làm cặn lại bẩn hơn sau khi đun!',
    tags: ['nuoc', 'rung', 'sinh-ton']
  },
  {
    id: 'q43', category: 'sinh-ton', difficulty: 'hard',
    question: 'Một người bị cháy nắng nặng (da phồng rộp). Điều tuyệt đối KHÔNG được làm là?',
    options: ['Dùng lô hội (aloe vera) bôi lên', 'Tắm nước mát (không lạnh)', 'Chọc vỡ mụn nước phồng', 'Uống nhiều nước'],
    correctAnswer: 2,
    explanation: 'Mụn nước phồng là lớp bảo vệ tự nhiên chống nhiễm trùng. Chọc vỡ = nguy cơ nhiễm trùng nghiêm trọng. Để tự xẹp tự nhiên hoặc để bác sĩ xử lý.',
    tags: ['chay-nang', 'y-te']
  },
  {
    id: 'q44', category: 'sinh-ton', difficulty: 'medium',
    question: 'Bạn bị mắc kẹt dưới tuyết lở. Cách đầu tiên để thoát ra là?',
    options: ['La hét thật to để người cứu hộ nghe thấy', 'Dùng nước bọt để xác định hướng trọng lực, rồi đào về phía ngược lại', 'Đào thẳng lên phía trên', 'Giữ nguyên để tiết kiệm oxy'],
    correctAnswer: 1,
    explanation: 'Trong tuyết lở bạn thường không biết đâu là "lên". Nhổ nước bọt — trọng lực kéo xuống cho biết hướng "xuống". Đào về phía ngược lại. Đào lên nhầm hướng = chết!',
    tags: ['tuyet', 'sinh-ton', 'leo-nui']
  },
  {
    id: 'q45', category: 'sinh-ton', difficulty: 'hard',
    question: 'Bạn đang ở trên thuyền nhỏ giữa biển, không có nước ngọt. Bạn có thể uống gì để sống sót?',
    options: ['Nước biển — pha loãng với nước mưa', 'Nước tiểu của bạn', 'Nước trong cá sống', 'Không uống gì cả'],
    correctAnswer: 2,
    explanation: 'Nước trong mắt cá, cơ thể cá sống có thể uống được. Nước biển gây mất nước nhanh hơn do muối. Nước tiểu cũng chứa chất độc, uống 1-2 lần đầu tạm được nhưng sau đó nguy hiểm.',
    tags: ['bien', 'nuoc', 'sinh-ton']
  },

  // ── TÂM LÝ & KHOA HỌC ─────────────────────────────────────────────────────
  {
    id: 'q46', category: 'tam-ly', difficulty: 'medium',
    question: 'Tại sao ban đêm màu đỏ khó nhìn hơn màu xanh?',
    options: ['Não bộ ưu tiên màu xanh vào ban đêm', 'Tế bào que (rod) không nhạy với màu đỏ, tế bào nón (cone) cần ánh sáng mạnh', 'Màu đỏ có bước sóng ngắn hơn', 'Mắt chúng ta tiến hóa ở rừng nên thích màu xanh'],
    correctAnswer: 1,
    explanation: 'Ban đêm mắt dùng tế bào que (rod) nhạy sáng thấp nhưng không phân biệt màu. Tế bào que ít nhạy nhất với bước sóng đỏ (~700nm). Vì vậy quân đội thường dùng đèn đỏ để không làm hỏng thị giác đêm!',
    tags: ['mat', 'sinh-hoc', 'khoa-hoc']
  },
  {
    id: 'q47', category: 'khoa-hoc', difficulty: 'hard',
    question: 'Tại sao phi công chiến đấu cần suit ép khi bay tốc độ cao?',
    options: ['Để giữ ấm ở độ cao lớn', 'Để ngăn máu dồn về chi dưới khi tăng tốc đứng (g-force), tránh mất ý thức', 'Để bảo vệ khỏi bức xạ', 'Để giảm trọng lượng cơ thể'],
    correctAnswer: 1,
    explanation: 'Khi máy bay kéo lên với g-force cao, máu bị ly tâm về chân, não thiếu máu → G-LOC (mất ý thức do g). Suit ép bóp chân/bụng đẩy máu ngược lên não. Thiếu suit, phi công bất tỉnh sau 4-5g!',
    tags: ['aviation', 'sinh-ly', 'khoa-hoc']
  },
  {
    id: 'q48', category: 'tam-ly', difficulty: 'medium',
    question: 'Tại sao người ta hay mắc "sunk cost fallacy" (hiệu ứng chi phí chìm)?',
    options: ['Họ không biết tính toán', 'Não bộ coi mất mát đau hơn lợi ích — nên muốn "lấy lại" thứ đã mất', 'Họ quá tham lam', 'Đây là chiến lược đúng trong kinh doanh'],
    correctAnswer: 1,
    explanation: 'Loss aversion (sợ mất mát): não cảm nhận mất 100k đau gấp đôi niềm vui được 100k. Nên chúng ta "ném thêm tiền vào đuổi theo tiền đã mất" dù phi lý. Đây là lỗi nhận thức phổ biến nhất!',
    tags: ['tam-ly', 'kinh-te', 'nhan-thuc']
  },
  {
    id: 'q49', category: 'khoa-hoc', difficulty: 'hard',
    question: 'Nếu bạn rơi vào lỗ đen và nhìn ra ngoài, bạn sẽ thấy gì?',
    options: ['Tối đen hoàn toàn', 'Vũ trụ đang quay nhanh xung quanh bạn', 'Toàn bộ lịch sử tương lai của vũ trụ diễn ra trước mắt', 'Ánh sáng sao bị kéo giãn thành vệt dài'],
    correctAnswer: 2,
    explanation: 'Do giãn nở thời gian cực độ — thời gian bên ngoài chạy nhanh hơn vô cùng so với trong lỗ đen. Về lý thuyết bạn sẽ thấy toàn bộ tương lai của vũ trụ "trôi qua" rất nhanh. Hiệu ứng ánh sáng thực tế cũng rất kỳ lạ.',
    tags: ['vu-tru', 'lo-den', 'vat-ly']
  },
  {
    id: 'q50', category: 'tam-ly', difficulty: 'medium',
    question: 'Nghiên cứu nào cho thấy người có QUÁ NHIỀU lựa chọn thường ít hạnh phúc hơn?',
    options: ['Hiệu ứng mù lựa chọn', 'Nghịch lý của sự lựa chọn (Barry Schwartz)', 'Hiệu ứng Pygmalion', 'Thí nghiệm mứt của Iyengar & Lepper'],
    correctAnswer: 3,
    explanation: 'Thí nghiệm mứt Iyengar & Lepper (2000): Quầy 6 loại mứt bán được nhiều hơn quầy 24 loại. Quá nhiều lựa chọn → tê liệt quyết định và hối tiếc sau mua. Áp dụng trong thiết kế sản phẩm và menu!',
    tags: ['tam-ly', 'hanh-vi', 'thi-nghiem']
  },

  // ── THÊM CÂU HỎI HAY ──────────────────────────────────────────────────────
  {
    id: 'q51', category: 'troll', difficulty: 'easy',
    question: 'Cái gì vào nhẹ, ra nặng?',
    options: ['Cái bụng khi ăn', 'Cái đầu khi học', 'Cái túi khi mua sắm', 'Cái lưới khi đánh cá'],
    correctAnswer: 3,
    explanation: 'Cái lưới đánh cá — thả xuống nhẹ, kéo lên nặng vì đầy cá!',
    tags: ['riddle', 'troll']
  },
  {
    id: 'q52', category: 'logic', difficulty: 'medium',
    question: 'Một người có 17 con cừu. Tất cả trừ 9 con chết. Còn bao nhiêu con?',
    options: ['8 con', '9 con', '17 con', '0 con'],
    correctAnswer: 1,
    explanation: '"Tất cả TRỪ 9 con chết" = 9 con vẫn sống. Đọc kỹ là "ngoại trừ 9 con", không phải "trừ đi 9"!',
    tags: ['logic', 'trick', 'ngon-ngu']
  },
  {
    id: 'q53', category: 'sinh-ton', difficulty: 'medium',
    question: 'Bạn cần vượt sa mạc 5 ngày nhưng chỉ có nước cho 3 ngày. Chiến lược ĐÚNG nhất?',
    options: ['Đi cả ngày lẫn đêm để về sớm', 'Chỉ đi ban đêm và sáng sớm, nằm nghỉ ban ngày dưới bóng mát', 'Chia nước đều cho 5 ngày', 'Đi thật nhanh để dùng ít nước hơn'],
    correctAnswer: 1,
    explanation: 'Sa mạc ban ngày: 50°C, mồ hôi 1-2 lít/giờ. Ban đêm: 20-30°C, mất nước chỉ 0.5 lít/giờ. Đi ban đêm giảm nhu cầu nước đến 70%. Đây là kỹ thuật Bedouin cổ truyền!',
    tags: ['sa-mac', 'sinh-ton']
  },
  {
    id: 'q54', category: 'troll', difficulty: 'easy',
    question: 'Trước khi phát hiện ra đỉnh Everest, đỉnh núi nào cao nhất thế giới?',
    options: ['K2', 'Kangchenjunga', 'Everest — nhưng chưa được đo', 'Mauna Kea'],
    correctAnswer: 2,
    explanation: 'Everest vẫn là núi cao nhất TRƯỚC KHI được phát hiện — nó chỉ là chưa được CON NGƯỜI phát hiện và đặt tên, không phải chưa tồn tại!',
    tags: ['trick', 'dia-ly']
  },
  {
    id: 'q55', category: 'khoa-hoc', difficulty: 'hard',
    question: 'Tại sao vết thương trong miệng lành nhanh hơn vết thương ở tay?',
    options: ['Nước bọt chứa enzyme kháng khuẩn và yếu tố tăng trưởng như EGF', 'Nhiệt độ miệng cao hơn', 'Máu lưu thông mạnh hơn trong miệng', 'Vi khuẩn miệng giúp lành vết thương'],
    correctAnswer: 0,
    explanation: 'Nước bọt chứa: EGF (Epidermal Growth Factor), histatin (kháng khuẩn), và nhiều enzyme hỗ trợ tái tạo mô. Niêm mạc miệng cũng phục hồi nhanh hơn da 2-3 lần. Điều này còn giải thích tại sao động vật liếm vết thương!',
    tags: ['sinh-hoc', 'y-hoc', 'khoa-hoc']
  },
  {
    id: 'q56', category: 'tam-ly', difficulty: 'medium',
    question: 'Tại sao nhiều người "mua về rồi không dùng" mà vẫn cảm thấy hài lòng khi mua?',
    options: ['Họ không biết mình sẽ không dùng', 'Hành động MUA kích hoạt dopamine ngay lập tức — não được thỏa mãn trước khi dùng', 'Họ mua để tặng người khác', 'Đây là chiến lược tiết kiệm'],
    correctAnswer: 1,
    explanation: 'Dopamine tăng cao nhất khi KỲ VỌNG, không phải khi NHẬN. Hành động mua = đỉnh dopamine. Sau khi mua, não đã "thỏa mãn" và mất hứng. Marketing khai thác triệt để hiện tượng này!',
    tags: ['tam-ly', 'marketing', 'nao']
  },
  {
    id: 'q57', category: 'logic', difficulty: 'hard',
    question: 'Bạn tham gia game show: 3 cánh cửa, 1 cái có giải thưởng. Bạn chọn cửa số 1. Host mở cửa số 3 (trống). Bạn có nên ĐỔI sang cửa số 2 không?',
    options: ['Không — xác suất bằng nhau 50/50', 'Có — đổi tăng xác suất thắng lên 2/3', 'Không quan trọng — may mắn là yếu tố duy nhất', 'Nên giữ nguyên để tránh hối tiếc'],
    correctAnswer: 1,
    explanation: 'Monty Hall Problem! Nếu KHÔNG đổi: thắng 1/3. Nếu ĐỔI: thắng 2/3. Lý do: khi chọn ban đầu có 1/3 đúng, host luôn mở cửa sai nên cửa còn lại "gánh" xác suất 2/3. Đổi là chiến lược tốt hơn!',
    tags: ['xac-suat', 'logic', 'game-theory']
  },
  {
    id: 'q58', category: 'tranh-luan', difficulty: 'hard',
    question: 'Nếu có thuốc xóa ký ức xấu mà không gây tác dụng phụ, bạn có uống không?',
    options: ['Có — ký ức xấu chỉ gây đau khổ', 'Không — ký ức xấu dạy ta bài học quan trọng', 'Tùy — chỉ xóa trauma nghiêm trọng', 'Không quan trọng — thuốc đó không thể tồn tại'],
    correctAnswer: 2,
    explanation: 'Câu hỏi triết học về bản sắc: Ký ức tạo nên con người bạn. Xóa ký ức = thay đổi bạn là ai. Nhưng trauma nghiêm trọng thực sự cản trở cuộc sống... Không có đáp án đúng tuyệt đối!',
    tags: ['triet-hoc', 'nhan-thuc'],
    isDebatable: true
  },
  {
    id: 'q59', category: 'sinh-ton', difficulty: 'hard',
    question: 'Bạn một mình trong nhà 3 ngày, không có điện thoại, ngã gãy chân. Ưu tiên số 1 là gì?',
    options: ['Nằm yên không cử động tránh đau thêm', 'Di chuyển về gần cửa trước/cửa sổ để người khác phát hiện, đảm bảo có nước', 'Tự nẹp chân rồi đi bộ đến hàng xóm', 'Gào to liên tục mỗi giờ'],
    correctAnswer: 1,
    explanation: 'Ưu tiên: (1) Có thể được phát hiện — gần cửa, cửa sổ. (2) Nước — người có thể nhịn đói 3 tuần nhưng chỉ 3 ngày nhịn nước. (3) Giữ bình tĩnh tiết kiệm sức. Tự đi bộ có thể làm tổn thương thêm mạch máu.',
    tags: ['chan-thuong', 'sinh-ton']
  },
  {
    id: 'q60', category: 'troll', difficulty: 'medium',
    question: '"Tôi nói dối" — câu nói này đúng hay sai?',
    options: ['Đúng — vì tôi đang nói sự thật rằng tôi hay nói dối', 'Sai — vì nếu đúng thì tôi đang nói thật, mâu thuẫn', 'Vừa đúng vừa sai — đây là nghịch lý', 'Không thể xác định được'],
    correctAnswer: 2,
    explanation: 'Đây là Nghịch lý Kẻ Nói Dối (Liar\'s Paradox) nổi tiếng! Nếu câu nói đúng thì tôi nói dối = tôi đang nói thật, mâu thuẫn. Nếu sai thì tôi nói thật = đây là sự dối trá. Không thể có giá trị đúng/sai nhất quán.',
    tags: ['logic', 'triet-hoc', 'nghich-ly']
  },
];

// ─── UTILITIES ─────────────────────────────────────────────────────────────────
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Get questions by category/difficulty for boss theming
export function getQuestionsForBoss(bossTheme: string, difficulty?: string): Question[] {
  let pool = questions.filter(q => q.category === bossTheme || Math.random() > 0.4);
  if (difficulty) pool = pool.filter(q => q.difficulty === difficulty || Math.random() > 0.5);
  return shuffle(pool);
}

export const allQuestions = shuffle(questions);
export const easyQuestions = questions.filter(q => q.difficulty === 'easy');
export const mediumQuestions = questions.filter(q => q.difficulty === 'medium');
export const hardQuestions = questions.filter(q => q.difficulty === 'hard');
