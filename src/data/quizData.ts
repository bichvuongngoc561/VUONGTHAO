import { QuizQuestion, Flashcard } from '../types';

export const LESSONS_METADATA = [
  { id: 'all', title: 'Tổng hợp Chương 1: Cấu tạo nguyên tử (Bài 1, 2, 3)', shortTitle: 'Tất cả các bài' },
  { id: 'bai1', title: 'Bài 1: Thành phần của nguyên tử', shortTitle: 'Bài 1: Thành phần nguyên tử' },
  { id: 'bai2', title: 'Bài 2: Nguyên tố hóa học & Đồng vị', shortTitle: 'Bài 2: Nguyên tố & Đồng vị' },
  { id: 'bai3', title: 'Bài 3: Cấu trúc lớp vỏ electron nguyên tử', shortTitle: 'Bài 3: Lớp vỏ electron' },
];

export const DIFFICULTIES_METADATA = [
  { id: 'all', label: 'Tổng hợp 3 mức độ (Đề chuẩn hỗn hợp)', badge: 'Toàn diện' },
  { id: 'Nhận biết', label: 'Mức 1: Nhận biết (Kiến thức cơ bản, định nghĩa)', badge: 'Nhận biết' },
  { id: 'Thông hiểu', label: 'Mức 2: Thông hiểu (Bản chất hiện tượng, giải thích)', badge: 'Thông hiểu' },
  { id: 'Vận dụng', label: 'Mức 3: Vận dụng (Tính toán số hạt, đồng vị, cấu hình e)', badge: 'Vận dụng' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ==========================================
  // BÀI 1: THÀNH PHẦN CỦA NGUYÊN TỬ (Trang 13 - 16)
  // ==========================================
  {
    id: 101,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Trong nguyên tử, những hạt mang điện tích là:',
    options: [
      'Proton và hạt alpha',
      'Proton và neutron',
      'Proton và electron',
      'Electron và neutron'
    ],
    correctIndex: 2,
    explanation: 'Proton mang điện tích dương (+1), electron mang điện tích âm (-1). Neutron không mang điện tích (điện tích = 0).',
    difficulty: 'Nhận biết'
  },
  {
    id: 102,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Hạt electron được nhà khoa học J. J. Thomson phát hiện vào năm 1897 thông qua thí nghiệm nào sau đây?',
    options: [
      'Thí nghiệm bắn phá lá vàng mỏng bằng hạt alpha',
      'Thí nghiệm phóng điện qua chất khí trong ống tia âm cực (ống Crookes)',
      'Thí nghiệm tán xạ ánh sáng qua lăng kính',
      'Thí nghiệm dùng hạt alpha bắn phá lá kim loại Beryllium'
    ],
    correctIndex: 1,
    explanation: 'J. J. Thomson phát hiện ra hạt electron năm 1897 khi nghiên cứu chùm tia âm cực phóng ra từ cực âm sang cực dương.',
    difficulty: 'Nhận biết'
  },
  {
    id: 103,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Hạt neutron được James Chadwick phát hiện vào năm nào và có đặc tính điện tích như thế nào?',
    options: [
      'Năm 1911, mang điện tích dương +1',
      'Năm 1918, mang điện tích âm -1',
      'Năm 1932, không mang điện tích (điện tích = 0)',
      'Năm 1897, mang điện tích dương +2'
    ],
    correctIndex: 2,
    explanation: 'Năm 1932, J. Chadwick dùng hạt alpha bắn phá hạt nhân Beryllium và phát hiện ra hạt không mang điện gọi là neutron.',
    difficulty: 'Nhận biết'
  },
  {
    id: 104,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Đơn vị khối lượng nguyên tử (amu) có giá trị xấp xỉ bằng bao nhiêu kilôgam?',
    options: [
      '1,661 × 10⁻²⁴ kg',
      '1,661 × 10⁻²⁷ kg',
      '9,109 × 10⁻³¹ kg',
      '1,602 × 10⁻¹⁹ kg'
    ],
    correctIndex: 1,
    explanation: '1 amu = 1/12 khối lượng nguyên tử Carbon-12 = (19,926 × 10⁻²⁶ kg) / 12 ≈ 1,661 × 10⁻²⁷ kg.',
    difficulty: 'Nhận biết'
  },
  {
    id: 105,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Đường kính của nguyên tử khoảng 10⁻¹⁰ m (tương đương 100 pm hay 1 Å), trong khi đường kính hạt nhân chỉ khoảng:',
    options: [
      '10⁻² pm (tương đương 10⁻¹⁴ m)',
      '10 pm (tương đương 10⁻¹¹ m)',
      '1 pm (tương đương 10⁻¹² m)',
      '0,1 pm (tương đương 10⁻¹³ m)'
    ],
    correctIndex: 0,
    explanation: 'Đường kính hạt nhân khoảng 10⁻⁴ Å = 10⁻² pm = 10⁻¹⁴ m, nhỏ hơn đường kính nguyên tử khoảng 10.000 lần.',
    difficulty: 'Nhận biết'
  },
  {
    id: 106,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Trong thí nghiệm bắn phá lá vàng mỏng của Rutherford (1911), hiện tượng hầu hết hạt alpha đi thẳng chứng tỏ điều gì?',
    options: [
      'Nguyên tử có cấu tạo hoàn toàn đặc khít',
      'Nguyên tử có cấu tạo rỗng, các electron rất nhẹ không cản được hạt alpha',
      'Hạt nhân nguyên tử mang điện tích âm',
      'Khối lượng hạt electron nặng gấp nhiều lần hạt alpha'
    ],
    correctIndex: 1,
    explanation: 'Hơn 99% hạt alpha truyền thẳng qua lá vàng mỏng mà không bị lệch chứng tỏ phần lớn không gian nguyên tử là rỗng.',
    difficulty: 'Thông hiểu'
  },
  {
    id: 107,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Tại sao khối lượng của nguyên tử được coi xấp xỉ bằng khối lượng của hạt nhân nguyên tử?',
    options: [
      'Vì số lượng hạt proton và neutron luôn nhiều gấp đôi số electron',
      'Vì khối lượng electron (me ≈ 9,109 × 10⁻³¹ kg) rất nhỏ bé, chỉ chiếm ~0,03% tổng khối lượng nguyên tử',
      'Vì electron bay ở lớp vỏ với tốc độ ánh sáng nên không có khối lượng',
      'Vì hạt nhân nằm ở trung tâm nên hút toàn bộ khối lượng xung quanh vào trong'
    ],
    correctIndex: 1,
    explanation: 'Khối lượng me ≈ 1/1837 mp. Khối lượng lớp vỏ quá nhỏ so với hạt nhân nên khối lượng nguyên tử tập trung hầu hết ở hạt nhân.',
    difficulty: 'Thông hiểu'
  },
  {
    id: 108,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Trong thí nghiệm lá vàng của Rutherford, một số rất ít hạt alpha bị lệch một góc lớn hoặc bật ngược trở lại là do:',
    options: [
      'Bị hút mạnh bởi các electron mang điện tích âm ở lớp vỏ',
      'Va chạm trực diện hoặc đi rất gần hạt nhân mang điện dương lớn và mật độ vật chất cực kỳ đậm đặc ở tâm',
      'Bị các phân tử không khí trong phòng cản trở',
      'Bị lực ma sát giữa lá vàng và chùm tia alpha làm đổi hướng'
    ],
    correctIndex: 1,
    explanation: 'Lực đẩy tĩnh điện Coulomb giữa hạt alpha (+2) và hạt nhân vàng (+79) đậm đặc làm hạt alpha bị lệch hướng lớn hoặc bật ngược.',
    difficulty: 'Thông hiểu'
  },
  {
    id: 109,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Nếu phóng đại kích thước nguyên tử bằng một quả bóng rổ (đường kính 30 cm) thì hạt nhân tương đương hạt cát (đường kính 0,003 cm). Kích thước nguyên tử lớn hơn hạt nhân bao nhiêu lần?',
    options: [
      '1.000 lần (10³)',
      '10.000 lần (10⁴)',
      '100.000 lần (10⁵)',
      '1.000.000 lần (10⁶)'
    ],
    correctIndex: 1,
    explanation: 'Tỉ số kích thước = 30 cm / 0,003 cm = 30 / (3 × 10⁻³) = 10.000 lần (10⁴ lần).',
    difficulty: 'Thông hiểu'
  },
  {
    id: 110,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Nguyên tử Aluminium (Nhôm) có điện tích hạt nhân bằng +13 và số khối A = 27. Số hạt p, n, e lần lượt là:',
    options: [
      'p = 13, n = 13, e = 14',
      'p = 13, n = 14, e = 13',
      'p = 14, n = 13, e = 14',
      'p = 27, n = 14, e = 13'
    ],
    correctIndex: 1,
    explanation: 'Điện tích hạt nhân +13 => Z = p = e = 13. Số neutron n = A - Z = 27 - 13 = 14 hạt.',
    difficulty: 'Vận dụng'
  },
  {
    id: 111,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Một nguyên tử nguyên tố X có tổng số hạt cơ bản (p, n, e) là 40. Trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 12. Kí hiệu số proton và số neutron của X là:',
    options: [
      'p = 13, n = 14',
      'p = 12, n = 16',
      'p = 13, n = 13',
      'p = 14, n = 12'
    ],
    correctIndex: 0,
    explanation: 'Hệ phương trình: (2p + n = 40) và (2p - n = 12). Cộng 2 vế => 4p = 52 => p = 13 (Al). Suy ra n = 40 - 2(13) = 14.',
    difficulty: 'Vận dụng'
  },
  {
    id: 112,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Một nguyên tử Oxy có khối lượng thực tế bằng 2,656 × 10⁻²⁶ kg. Khối lượng của nguyên tử Oxy theo đơn vị amu là xấp xỉ:',
    options: [
      '12,000 amu',
      '15,990 amu',
      '16,500 amu',
      '32,000 amu'
    ],
    correctIndex: 1,
    explanation: 'm (amu) = (2,656 × 10⁻²⁶ kg) / (1,661 × 10⁻²⁷ kg/amu) ≈ 15,990 amu.',
    difficulty: 'Vận dụng'
  },
  {
    id: 113,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Nguyên tử Nitrogen có 7 proton, 7 neutron và 7 electron. Tỉ lệ khối lượng của hạt nhân so với khối lượng toàn bộ nguyên tử là khoảng:',
    options: [
      '50,00%',
      '90,00%',
      '99,97%',
      '99,00%'
    ],
    correctIndex: 2,
    explanation: 'm_HN = 7×(1,673 + 1,675)×10⁻²⁷ = 23,436×10⁻²⁷ kg. m_NT = 23,442×10⁻²⁷ kg. Tỉ lệ = 23,436 / 23,442 ≈ 99,973%.',
    difficulty: 'Vận dụng'
  },
  {
    id: 114,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Khối lượng hạt nhân của nguyên tử Nitrogen (gồm 7p, 7n) nặng gấp khoảng bao nhiêu lần khối lượng của lớp vỏ electron (7e)?',
    options: [
      'Khoảng 100 lần',
      'Khoảng 1.837 lần',
      'Khoảng 3.676 lần',
      'Khoảng 10.000 lần'
    ],
    correctIndex: 2,
    explanation: 'm_HN / m_vỏ = (7 × 1,673×10⁻²⁷ + 7 × 1,675×10⁻²⁷) / (7 × 9,109×10⁻³¹) ≈ 23,436×10⁻²⁷ / 6,376×10⁻³⁰ ≈ 3.675,5 lần.',
    difficulty: 'Vận dụng'
  },
  {
    id: 115,
    lessonId: 'bai1',
    lessonName: 'Bài 1: Thành phần của nguyên tử',
    question: 'Khẳng định nào sau đây là KHÔNG ĐÚNG khi nói về thành phần cấu tạo nguyên tử?',
    options: [
      'Tất cả các nguyên tử đều có chứa cả 3 loại hạt: proton, neutron và electron',
      'Trong mọi nguyên tử trung hòa về điện, số proton luôn bằng số electron',
      'Điện tích của một proton về độ lớn bằng đúng điện tích của một electron',
      'Hạt nhân nằm ở tâm nguyên tử và mang điện tích dương'
    ],
    correctIndex: 0,
    explanation: 'Khẳng định A sai vì đồng vị phổ biến nhất của Hydrogen (¹₁H) chỉ có 1 proton và 1 electron, hoàn toàn không có neutron.',
    difficulty: 'Thông hiểu'
  },

  // ==========================================
  // BÀI 2: NGUYÊN TỐ HÓA HỌC & ĐỒNG VỊ
  // ==========================================
  {
    id: 201,
    lessonId: 'bai2',
    lessonName: 'Bài 2: Nguyên tố hóa học & Đồng vị',
    question: 'Nguyên tố hóa học là tập hợp các nguyên tử có cùng:',
    options: [
      'Số neutron trong hạt nhân',
      'Số khối A',
      'Điện tích hạt nhân (cùng số proton Z)',
      'Tổng số hạt cơ bản (p + n + e)'
    ],
    correctIndex: 2,
    explanation: 'Nguyên tố hóa học là tập hợp các nguyên tử có cùng số proton trong hạt nhân (cùng số đơn vị điện tích hạt nhân Z).',
    difficulty: 'Nhận biết'
  },
  {
    id: 202,
    lessonId: 'bai2',
    lessonName: 'Bài 2: Nguyên tố hóa học & Đồng vị',
    question: 'Đồng vị là các nguyên tử của cùng một nguyên tố hóa học, chúng có:',
    options: [
      'Cùng số neutron nhưng khác số proton',
      'Cùng số proton (cùng Z) nhưng khác số neutron (khác số khối A)',
      'Cùng số khối A nhưng khác số proton',
      'Cùng số electron nhưng khác số proton'
    ],
    correctIndex: 1,
    explanation: 'Các đồng vị của cùng 1 nguyên tố có cùng số Z (cùng vị trí trong bảng tuần hoàn), nhưng khác số neutron N dẫn tới số khối A khác nhau.',
    difficulty: 'Nhận biết'
  },
  {
    id: 203,
    lessonId: 'bai2',
    lessonName: 'Bài 2: Nguyên tố hóa học & Đồng vị',
    question: 'Kí hiệu nguyên tử được viết theo dạng ᴬ_Z X. Trong đó:',
    options: [
      'A là số proton, Z là số neutron',
      'A là số khối (Z + N), Z là số hiệu nguyên tử (số proton)',
      'A là nguyên tử khối tính bằng gam, Z là điện tích hạt nhân',
      'A là số electron lớp ngoài cùng, Z là chu kì'
    ],
    correctIndex: 1,
    explanation: 'Ở kí hiệu ᴬ_Z X: A nằm ở phía trên bên trái là Số khối; Z nằm ở phía dưới bên trái là Số hiệu nguyên tử (số proton = số electron).',
    difficulty: 'Nhận biết'
  },
  {
    id: 204,
    lessonId: 'bai2',
    lessonName: 'Bài 2: Nguyên tố hóa học & Đồng vị',
    question: 'Công thức tính nguyên tử khối trung bình của một nguyên tố gồm 2 đồng vị A₁ (chiếm x%) và A₂ (chiếm y%) là:',
    options: [
      'Ā = (A₁ + A₂) / 2',
      'Ā = (A₁ × x + A₂ × y) / 100',
      'Ā = (A₁ × y + A₂ × x) / 100',
      'Ā = (A₁ × A₂) / (x + y)'
    ],
    correctIndex: 1,
    explanation: 'Nguyên tử khối trung bình Ā = (A₁ × x + A₂ × y + ...) / 100 (với x + y = 100%).',
    difficulty: 'Nhận biết'
  },
  {
    id: 205,
    lessonId: 'bai2',
    lessonName: 'Bài 2: Nguyên tố hóa học & Đồng vị',
    question: 'Trong tự nhiên, nguyên tố Hydrogen có 3 đồng vị chính là Protium (¹₁H), Deuterium (²₁H hay D) và Tritium (³₁H hay T). Số neutron trong hạt nhân của 3 đồng vị này lần lượt là:',
    options: [
      '1, 2, 3',
      '0, 1, 2',
      '1, 1, 1',
      '0, 2, 3'
    ],
    correctIndex: 1,
    explanation: 'Số n = A - Z: Đối với ¹₁H: n = 1 - 1 = 0; ²₁H: n = 2 - 1 = 1; ³₁H: n = 3 - 1 = 2.',
    difficulty: 'Thông hiểu'
  },
  {
    id: 206,
    lessonId: 'bai2',
    lessonName: 'Bài 2: Nguyên tố hóa học & Đồng vị',
    question: 'Cặp nguyên tử nào sau đây là đồng vị của nhau?',
    options: [
      '¹²₆X và ¹⁴₇Y',
      '³⁹₁₉K và ⁴⁰₁₉K',
      '⁴⁰₁₈Ar và ⁴⁰₂₀Ca',
      '¹⁴₆C và ¹⁴₇N'
    ],
    correctIndex: 1,
    explanation: '³⁹₁₉K và ⁴⁰₁₉K có cùng số hiệu nguyên tử Z = 19 (cùng là nguyên tố Potassium - Kali) nhưng khác số khối (39 và 40).',
    difficulty: 'Thông hiểu'
  },
  {
    id: 207,
    lessonId: 'bai2',
    lessonName: 'Bài 2: Nguyên tố hóa học & Đồng vị',
    question: 'Vì sao các đồng vị của cùng một nguyên tố hóa học có tính chất hóa học cơ bản giống nhau?',
    options: [
      'Vì chúng có cùng khối lượng nguyên tử',
      'Vì chúng có cấu hình electron lớp vỏ giống nhau (cùng số electron và proton)',
      'Vì chúng có cùng số lượng hạt neutron trong hạt nhân',
      'Vì chúng đều phân rã phóng xạ với tốc độ như nhau'
    ],
    correctIndex: 1,
    explanation: 'Tính chất hóa học của nguyên tố chủ yếu do lớp vỏ electron (đặc biệt là electron hóa trị) quyết định, mà các đồng vị có cùng số electron.',
    difficulty: 'Thông hiểu'
  },
  {
    id: 208,
    lessonId: 'bai2',
    lessonName: 'Bài 2: Nguyên tố hóa học & Đồng vị',
    question: 'Trong tự nhiên, Chlorine (Clo) có 2 đồng vị bền là ³⁵₁₇Cl (chiếm 75,77%) và ³⁷₁₇Cl (chiếm 24,23%). Nguyên tử khối trung bình của Chlorine là:',
    options: [
      '35,00',
      '35,48',
      '36,00',
      '36,50'
    ],
    correctIndex: 1,
    explanation: 'Ā = (35 × 75,77 + 37 × 24,23) / 100 = (2651,95 + 896,51) / 100 = 3548,46 / 100 ≈ 35,48 (hoặc làm tròn 35,5).',
    difficulty: 'Vận dụng'
  },
  {
    id: 209,
    lessonId: 'bai2',
    lessonName: 'Bài 2: Nguyên tố hóa học & Đồng vị',
    question: 'Nguyên tố Copper (Đồng) có nguyên tử khối trung bình là 63,54. Trong tự nhiên Copper có 2 đồng vị là ⁶³Cu và ⁶⁵Cu. Phần trăm số nguyên tử của đồng vị ⁶³Cu là:',
    options: [
      '27,0%',
      '73,0%',
      '50,0%',
      '63,5%'
    ],
    correctIndex: 1,
    explanation: 'Gọi % của ⁶³Cu là x. Ta có: [63x + 65(100 - x)] / 100 = 63,54 => -2x + 6500 = 6354 => 2x = 146 => x = 73%.',
    difficulty: 'Vận dụng'
  },
  {
    id: 210,
    lessonId: 'bai2',
    lessonName: 'Bài 2: Nguyên tố hóa học & Đồng vị',
    question: 'Nguyên tử của nguyên tố M có 19 proton, 20 neutron. Kí hiệu nguyên tử của nguyên tố M là:',
    options: [
      '²⁰₁₉M',
      '³⁹₁₉M',
      '³⁹₂₀M',
      '¹⁹₂₀M'
    ],
    correctIndex: 1,
    explanation: 'Z = p = 19; Số khối A = Z + N = 19 + 20 = 39. Kí hiệu nguyên tử là ³⁹₁₉M (nguyên tố Kali).',
    difficulty: 'Vận dụng'
  },

  // ==========================================
  // BÀI 3: CẤU TRÚC LỚP VỎ ELECTRON NGUYÊN TỬ
  // ==========================================
  {
    id: 301,
    lessonId: 'bai3',
    lessonName: 'Bài 3: Cấu trúc lớp vỏ electron nguyên tử',
    question: 'Số electron tối đa có trong lớp thứ n (với n ≤ 4) được tính theo công thức nào?',
    options: [
      '2n',
      '2n²',
      'n²',
      '2n + 1'
    ],
    correctIndex: 1,
    explanation: 'Số electron tối đa của lớp thứ n là 2n² (Lớp 1: 2 e; Lớp 2: 8 e; Lớp 3: 18 e; Lớp 4: 32 e).',
    difficulty: 'Nhận biết'
  },
  {
    id: 302,
    lessonId: 'bai3',
    lessonName: 'Bài 3: Cấu trúc lớp vỏ electron nguyên tử',
    question: 'Các phân lớp electron được kí hiệu bằng các chữ cái thường lần lượt là:',
    options: [
      'K, L, M, N',
      's, p, d, f',
      'α, β, γ, δ',
      '1s, 2s, 2p, 3s'
    ],
    correctIndex: 1,
    explanation: 'Các phân lớp electron được kí hiệu bằng các chữ cái s, p, d, f với số electron bão hòa tối đa lần lượt là 2, 6, 10, 14.',
    difficulty: 'Nhận biết'
  },
  {
    id: 303,
    lessonId: 'bai3',
    lessonName: 'Bài 3: Cấu trúc lớp vỏ electron nguyên tử',
    question: 'Số electron tối đa có thể chứa trong các phân lớp s, p, d, f lần lượt là:',
    options: [
      '2, 8, 18, 32',
      '2, 6, 10, 14',
      '1, 3, 5, 7',
      '2, 4, 6, 8'
    ],
    correctIndex: 1,
    explanation: 'Phân lớp s chứa tối đa 2e (1 AO), p chứa tối đa 6e (3 AO), d chứa tối đa 10e (5 AO), f chứa tối đa 14e (7 AO).',
    difficulty: 'Nhận biết'
  },
  {
    id: 304,
    lessonId: 'bai3',
    lessonName: 'Bài 3: Cấu trúc lớp vỏ electron nguyên tử',
    question: 'Orbital nguyên tử (AO) là:',
    options: [
      'Đường quỹ đạo hình tròn cố định mà electron quay xung quanh hạt nhân',
      'Khu vực không gian xung quanh hạt nhân mà tại đó xác suất tìm thấy electron là lớn nhất (khoảng 90%)',
      'Vùng chân không tuyệt đối nằm giữa hạt nhân và lớp vỏ electron',
      'Khu vực tập trung toàn bộ điện tích dương của nguyên tử'
    ],
    correctIndex: 1,
    explanation: 'Theo mô hình hiện đại, AO là khu vực không gian bao quanh hạt nhân mà tại đó xác suất có mặt của electron đạt khoảng 90%.',
    difficulty: 'Thông hiểu'
  },
  {
    id: 305,
    lessonId: 'bai3',
    lessonName: 'Bài 3: Cấu trúc lớp vỏ electron nguyên tử',
    question: 'Orbital s và orbital p có hình dạng không gian đặc trưng lần lượt là:',
    options: [
      'Hình cầu và hình số 8 nổi (hình quả tạ đôi)',
      'Hình elip và hình cánh quạt',
      'Hình số 8 nổi và hình cầu',
      'Hình đĩa dẹt và hình vòng nhẫn'
    ],
    correctIndex: 0,
    explanation: 'AO s có dạng hình cầu đối xứng tâm; AO p có dạng hình số 8 nổi định hướng theo các trục tọa độ px, py, pz.',
    difficulty: 'Thông hiểu'
  },
  {
    id: 306,
    lessonId: 'bai3',
    lessonName: 'Bài 3: Cấu trúc lớp vỏ electron nguyên tử',
    question: 'Nguyên tử Sodium (Natri) có số hiệu Z = 11. Cấu hình electron của nguyên tử Sodium là:',
    options: [
      '1s² 2s² 2p⁶ 3s¹',
      '1s² 2s² 2p⁷',
      '1s² 2s² 2p⁶ 3p¹',
      '1s² 2s⁶ 2p³'
    ],
    correctIndex: 0,
    explanation: 'Z = 11: Điền lần lượt theo mức năng lượng 1s² 2s² 2p⁶ 3s¹ (hay viết gọn là [Ne] 3s¹).',
    difficulty: 'Vận dụng'
  },
  {
    id: 307,
    lessonId: 'bai3',
    lessonName: 'Bài 3: Cấu trúc lớp vỏ electron nguyên tử',
    question: 'Cấu hình electron của nguyên tử Iron (Sắt, Z = 26) là:',
    options: [
      '1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶',
      '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²',
      '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸',
      '[Ar] 4s¹ 3d⁷'
    ],
    correctIndex: 1,
    explanation: 'Thứ tự mức năng lượng: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶. Viết lại theo thứ tự lớp electron từ trong ra ngoài: [Ar] 3d⁶ 4s².',
    difficulty: 'Vận dụng'
  },
  {
    id: 308,
    lessonId: 'bai3',
    lessonName: 'Bài 3: Cấu trúc lớp vỏ electron nguyên tử',
    question: 'Nguyên tử có cấu hình electron lớp ngoài cùng là 3s² 3p⁴. Nguyên tố này là phi kim, kim loại hay khí hiếm? Có bao nhiêu electron lớp ngoài cùng?',
    options: [
      'Kim loại, có 2 electron ngoài cùng',
      'Phi kim, có 6 electron ngoài cùng',
      'Khí hiếm, có 8 electron ngoài cùng',
      'Phi kim, có 4 electron ngoài cùng'
    ],
    correctIndex: 1,
    explanation: 'Lớp ngoài cùng là lớp thứ 3 (n=3) có 2 + 4 = 6 electron (nguyên tố Sulfur - Lưu huỳnh). Có 6e ngoài cùng nên là phi kim.',
    difficulty: 'Vận dụng'
  },
  {
    id: 309,
    lessonId: 'bai3',
    lessonName: 'Bài 3: Cấu trúc lớp vỏ electron nguyên tử',
    question: 'Nguyên tử của nguyên tố X có phân mức năng lượng cao nhất là 3p⁴. Tổng số electron trong nguyên tử X là:',
    options: [
      '14',
      '15',
      '16',
      '17'
    ],
    correctIndex: 2,
    explanation: 'Cấu hình electron đầy đủ: 1s² 2s² 2p⁶ 3s² 3p⁴ => Tổng số e = 2 + 2 + 6 + 2 + 4 = 16 (Lưu huỳnh, S).',
    difficulty: 'Vận dụng'
  },
  {
    id: 310,
    lessonId: 'bai3',
    lessonName: 'Bài 3: Cấu trúc lớp vỏ electron nguyên tử',
    question: 'Nguyên tử nào sau đây có lớp vỏ electron ngoài cùng đạt cấu hình bền vững của khí hiếm?',
    options: [
      'Neon (Z = 10): 1s² 2s² 2p⁶',
      'Carbon (Z = 6): 1s² 2s² 2p²',
      'Magnesium (Z = 12): 1s² 2s² 2p⁶ 3s²',
      'Oxygen (Z = 8): 1s² 2s² 2p⁴'
    ],
    correctIndex: 0,
    explanation: 'Neon (Z = 10) có 8 electron ở lớp ngoài cùng (2s² 2p⁶), đạt cấu hình bát tử bền vững của khí hiếm.',
    difficulty: 'Thông hiểu'
  }
];

export const FLASHCARDS_LIST: Flashcard[] = [
  {
    id: 1,
    category: 'Bài 1: Hạt cơ bản',
    front: 'Proton (p) có điện tích và khối lượng bằng bao nhiêu?',
    back: '• Điện tích: +1,602 × 10⁻¹⁹ C (+1 đvđt tương đối)\n• Khối lượng: 1,673 × 10⁻²⁷ kg ≈ 1 amu\n• Vị trí: Trong hạt nhân\n• Do Rutherford phát hiện (1918)',
    hint: 'Mang điện tích dương'
  },
  {
    id: 2,
    category: 'Bài 1: Hạt cơ bản',
    front: 'Electron (e) có điện tích và khối lượng bằng bao nhiêu?',
    back: '• Điện tích: -1,602 × 10⁻¹⁹ C (-1 đvđt tương đối)\n• Khối lượng: 9,109 × 10⁻³¹ kg ≈ 0,00055 amu (1/1837 amu)\n• Vị trí: Ở lớp vỏ nguyên tử\n• Do J. J. Thomson phát hiện (1897)',
    hint: 'Chuyển động ở lớp vỏ'
  },
  {
    id: 3,
    category: 'Bài 1: Hạt cơ bản',
    front: 'Neutron (n) có đặc điểm gì đặc biệt?',
    back: '• Điện tích: 0 C (không mang điện, trung hòa)\n• Khối lượng: 1,675 × 10⁻²⁷ kg ≈ 1 amu\n• Vị trí: Trong hạt nhân\n• Do Chadwick phát hiện (1932)',
    hint: 'Không mang điện'
  },
  {
    id: 4,
    category: 'Bài 1: Công thức',
    front: 'Mối liên hệ giữa Điện tích hạt nhân, Số proton, Số electron và Số khối A?',
    back: '• Điện tích hạt nhân = +Z\n• Số p = Số e = Z (do nguyên tử trung hòa về điện)\n• Số khối A = Z + N (tổng số proton + số neutron)',
    hint: 'A = Z + N'
  },
  {
    id: 5,
    category: 'Bài 1: Đơn vị đo',
    front: '1 amu bằng bao nhiêu kg? Định nghĩa như thế nào?',
    back: '1 amu = 1/12 khối lượng nguyên tử Carbon-12\n1 amu ≈ 1,661 × 10⁻²⁷ kg',
    hint: 'Chuẩn Carbon-12'
  },
  {
    id: 6,
    category: 'Bài 1: Thí nghiệm lịch sử',
    front: 'Thí nghiệm bắn phá lá vàng của Rutherford cho thấy điều gì?',
    back: '1. Hầu hết hạt α đi thẳng => Nguyên tử có cấu tạo RỖNG.\n2. Một số ít bị lệch/bật lại => Hạt nhân ở TÂM mang điện DƯƠNG, kích thước siêu nhỏ nhưng tập trung hầu hết khối lượng.',
    hint: 'Hạt alpha và lá vàng'
  },
  {
    id: 7,
    category: 'Bài 2: Đồng vị',
    front: 'Thế nào là Đồng vị? Cho ví dụ tiêu biểu?',
    back: 'Đồng vị là các nguyên tử có cùng số proton Z nhưng khác số neutron N (dẫn đến số khối A khác nhau).\nVí dụ: ³⁵₁₇Cl và ³⁷₁₇Cl; ¹₁H, ²₁H, ³₁H.',
    hint: 'Cùng Z, khác N và A'
  },
  {
    id: 8,
    category: 'Bài 3: Cấu hình e',
    front: 'Số electron tối đa trong các phân lớp s, p, d, f là bao nhiêu?',
    back: '• Phân lớp s: tối đa 2 electron\n• Phân lớp p: tối đa 6 electron\n• Phân lớp d: tối đa 10 electron\n• Phân lớp f: tối đa 14 electron',
    hint: 'Dãy số: 2, 6, 10, 14'
  }
];
