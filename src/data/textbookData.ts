import { ParticleInfo, TextbookQuestion } from '../types';

export const PARTICLES_DATA: ParticleInfo[] = [
  {
    name: 'Proton',
    symbol: 'p',
    massKg: '1,673 × 10⁻²⁷ kg',
    massAmu: '≈ 1 amu (1,0073 amu)',
    exactMassAmu: 1.0073,
    chargeCoulomb: '+1,602 × 10⁻¹⁹ C',
    relativeCharge: 1,
    chargeSign: '+1',
    discoveredBy: 'E. Rutherford',
    discoveryYear: 1918,
    location: 'Trong hạt nhân nguyên tử',
    description: 'Hạt mang điện tích dương đơn vị (+1), tạo nên điện tích hạt nhân Z. Khối lượng xấp xỉ 1 amu, gần bằng neutron.'
  },
  {
    name: 'Neutron',
    symbol: 'n',
    massKg: '1,675 × 10⁻²⁷ kg',
    massAmu: '≈ 1 amu (1,0087 amu)',
    exactMassAmu: 1.0087,
    chargeCoulomb: '0 C',
    relativeCharge: 0,
    chargeSign: '0',
    discoveredBy: 'J. Chadwick',
    discoveryYear: 1932,
    location: 'Trong hạt nhân nguyên tử (trừ ¹₁H)',
    description: 'Hạt trung hòa về điện (không mang điện), liên kết cùng proton tạo nên hạt nhân nguyên tử. Khối lượng xấp xỉ 1 amu.'
  },
  {
    name: 'Electron',
    symbol: 'e',
    massKg: '9,109 × 10⁻³¹ kg',
    massAmu: '≈ 0,00055 amu (1/1837 amu)',
    exactMassAmu: 0.0005486,
    chargeCoulomb: '-1,602 × 10⁻¹⁹ C',
    relativeCharge: -1,
    chargeSign: '-1',
    discoveredBy: 'J. J. Thomson',
    discoveryYear: 1897,
    location: 'Lớp vỏ nguyên tử',
    description: 'Hạt mang điện tích âm đơn vị (-1), chuyển động cực nhanh xung quanh hạt nhân. Khối lượng cực nhỏ (chỉ bằng ~1/1837 proton).'
  }
];

export const TIMELINE_EVENTS = [
  {
    year: '1897',
    scientist: 'J. J. Thomson (Anh)',
    discovery: 'Phát hiện hạt Electron (e)',
    details: 'Thí nghiệm phóng điện qua không khí loãng. Chùm tia âm cực bị lệch về phía cực dương của điện trường, chứng minh mang điện tích âm.',
    significance: 'Bác bỏ quan niệm cổ xưa rằng nguyên tử là hạt không thể phân chia được.'
  },
  {
    year: '1911',
    scientist: 'E. Rutherford (New Zealand)',
    discovery: 'Phát hiện Hạt nhân nguyên tử & Cấu tạo rỗng',
    details: 'Bắn phá lá vàng mỏng bằng chùm hạt α. Hầu hết hạt đi xuyên thẳng, số ít lệch góc lớn, một số rất ít bật ngược trở lại.',
    significance: 'Đưa ra mô hình hành tinh nguyên tử: hạt nhân ở tâm mang điện dương, electron quay quanh, nguyên tử có cấu tạo rỗng.'
  },
  {
    year: '1918',
    scientist: 'E. Rutherford và cộng sự',
    discovery: 'Phát hiện hạt Proton (p)',
    details: 'Dùng hạt α bắn phá hạt nhân nguyên tử nitrogen (N) đã làm bật ra các hạt mang điện tích dương là proton.',
    significance: 'Xác định thành phần cơ bản mang điện tích dương của hạt nhân nguyên tử.'
  },
  {
    year: '1932',
    scientist: 'J. Chadwick (Anh - cộng sự Rutherford)',
    discovery: 'Phát hiện hạt Neutron (n)',
    details: 'Bắn phá hạt nhân beryllium (Be) bằng hạt α, phát hiện chùm bức xạ không mang điện tích gồm các hạt neutron.',
    significance: 'Hoàn thiện bức tranh về cấu tạo nguyên tử gồm 3 loại hạt: p, n, e.'
  }
];

export const TEXTBOOK_SOLUTIONS: TextbookQuestion[] = [
  {
    id: 1,
    page: 14,
    title: 'Câu 1: Các loại hạt mang điện trong nguyên tử',
    originalText: 'Nguyên tử chứa những hạt mang điện là:\nA. proton và hạt α.\nB. proton và neutron.\nC. proton và electron.\nD. electron và neutron.',
    type: 'multiple-choice',
    options: [
      { label: 'A', text: 'proton và hạt α', isCorrect: false },
      { label: 'B', text: 'proton và neutron', isCorrect: false },
      { label: 'C', text: 'proton và electron', isCorrect: true },
      { label: 'D', text: 'electron và neutron', isCorrect: false }
    ],
    steps: [
      {
        title: 'Bước 1: Phân tích điện tích của từng loại hạt trong nguyên tử',
        content: 'Theo lý thuyết cấu tạo nguyên tử:\n• Hạt Proton (p): mang điện tích dương (+1,602 × 10⁻¹⁹ C hay quy ước +1).\n• Hạt Electron (e): mang điện tích âm (-1,602 × 10⁻¹⁹ C hay quy ước -1).\n• Hạt Neutron (n): không mang điện (điện tích bằng 0 C).'
      },
      {
        title: 'Bước 2: Loại trừ các phương án',
        content: '• Hạt α (alpha) là hạt nhân He²⁺, không phải thành phần cấu tạo nguyên tử thông thường.\n• Neutron không mang điện, nên các phương án chứa neutron (B, D) đều sai.'
      },
      {
        title: 'Bước 3: Kết luận',
        content: 'Trong nguyên tử, các hạt mang điện là proton (mang điện dương) và electron (mang điện âm).'
      }
    ],
    finalAnswer: 'Đáp án đúng là: C. proton và electron.',
    takeaway: 'Ghi nhớ: Nguyên tử gồm 3 loại hạt nhưng chỉ có 2 loại hạt mang điện là Proton (+) và Electron (-).'
  },
  {
    id: 2,
    page: 14,
    title: 'Câu 2: Nhận xét về đường đi của hạt α trong thí nghiệm Rutherford',
    originalText: 'Quan sát hình ảnh mô phỏng kết quả thí nghiệm bắn phá lá vàng thực hiện bởi E. Rutherford (Hình 1.3) và nhận xét về đường đi của các hạt α.',
    type: 'experiment-analysis',
    steps: [
      {
        title: 'Hiện tượng 1: Hầu hết các hạt α (hơn 99%) truyền thẳng qua lá vàng mà không bị lệch hướng',
        content: '• Giải thích: Phần lớn không gian bên trong nguyên tử là chân không (rỗng), các electron có kích thước và khối lượng quá bé nên không cản trở đường đi của chùm hạt α có khối lượng và động năng lớn.',
        note: '=> Rút ra kết luận: Nguyên tử có cấu tạo rỗng.'
      },
      {
        title: 'Hiện tượng 2: Một số ít hạt α bị lệch hướng với các góc khác nhau',
        content: '• Giải thích: Khi hạt α (mang điện tích dương +2) bay đến gần hạt nhân nguyên tử (cũng mang điện tích dương +Z), lực đẩy tĩnh điện Coulomb giữa hai điện tích cùng dấu đã làm bẻ cong quỹ đạo bay của hạt α.',
        note: '=> Rút ra kết luận: Ở tâm nguyên tử có hạt nhân mang điện tích dương.'
      },
      {
        title: 'Hiện tượng 3: Một số rất ít hạt α (khoảng 1 trong 8000 hạt) bị lệch góc lớn hoặc bật ngược trở lại',
        content: '• Giải thích: Do hạt α va chạm trực diện hoặc rất gần với hạt nhân nguyên tử có mật độ vật chất cực kỳ đậm đặc và khối lượng rất lớn so với hạt α.',
        note: '=> Rút ra kết luận: Hạt nhân có kích thước vô cùng nhỏ nhưng tập trung hầu như toàn bộ khối lượng của nguyên tử.'
      }
    ],
    finalAnswer: 'Tóm lại: Hầu hết hạt α đi thẳng (nguyên tử rỗng); một số ít bị lệch hướng (hạt nhân tích điện dương đẩy hạt α); một số rất ít bị bật ngược lại (hạt nhân vô cùng nhỏ nhưng rất nặng và đậm đặc ở tâm).',
    takeaway: 'Thí nghiệm lá vàng của Rutherford là bước ngoặt chứng minh nguyên tử có cấu tạo rỗng và hạt nhân mang điện dương tập trung ở tâm.'
  },
  {
    id: 3,
    page: 15,
    title: 'Câu 3: So sánh kích thước nguyên tử vàng với hạt nhân',
    originalText: 'Nếu phóng đại một nguyên tử vàng lên 1 tỉ (10⁹) lần thì kích thước của nó tương đương một quả bóng rổ (có đường kính 30 cm) và kích thước của hạt nhân tương đương một hạt cát (có đường kính 0,003 cm). Hãy cho biết kích thước nguyên tử vàng lớn hơn so với hạt nhân bao nhiêu lần?',
    type: 'scale-calculation',
    steps: [
      {
        title: 'Bước 1: Tóm tắt đề bài',
        content: '• Đường kính nguyên tử vàng (phóng đại): d_nguyên_tử = 30 cm\n• Đường kính hạt nhân (phóng đại): d_hạt_nhân = 0,003 cm = 3 × 10⁻³ cm'
      },
      {
        title: 'Bước 2: Thiết lập tỉ lệ kích thước',
        formula: 'Tỉ số = d_nguyên_tử / d_hạt_nhân = 30 / 0,003',
        content: 'Thực hiện phép chia:\n30 / 0,003 = 30 / (3 × 10⁻³) = 10 / 10⁻³ = 10.000 (lần) = 10⁴ (lần).'
      },
      {
        title: 'Bước 3: Đánh giá ý nghĩa vật lý',
        content: 'Kích thước nguyên tử lớn hơn hạt nhân khoảng 10.000 lần. Điều này minh họa cực kỳ trực quan rằng thể tích của hạt nhân chỉ chiếm một phần vô cùng bé (khoảng 1 / 10¹² thể tích nguyên tử), khẳng định nguyên tử có cấu tạo hầu như hoàn toàn rỗng!'
      }
    ],
    finalAnswer: 'Kích thước nguyên tử vàng lớn hơn so với hạt nhân là 10.000 lần (10⁴ lần).',
    takeaway: 'Nếu nguyên tử to như một sân vận động bóng đá, thì hạt nhân nguyên tử chỉ nhỏ như một hạt đậu nằm giữa tâm sân khấu.'
  },
  {
    id: 4,
    page: 15,
    title: 'Câu 4: Tính và so sánh khối lượng hạt nhân, vỏ và nguyên tử Nitrogen (N)',
    originalText: 'Một loại nguyên tử nitrogen có 7 proton và 7 neutron trong hạt nhân. Dựa vào Bảng 1.1, hãy tính và so sánh:\na) Khối lượng hạt nhân với khối lượng nguyên tử.\nb) Khối lượng hạt nhân với khối lượng vỏ nguyên tử.',
    type: 'mass-calculation',
    steps: [
      {
        title: 'Bước 1: Xác định số lượng từng loại hạt của nguyên tử Nitrogen',
        content: '• Số hạt proton: p = 7\n• Số hạt neutron: n = 7\n• Vì nguyên tử trung hòa về điện nên số hạt electron: e = p = 7.'
      },
      {
        title: 'Bước 2: Tính khối lượng các phần theo đơn vị kg (hoặc amu)',
        content: 'Theo Bảng 1.1 SGK:\n• m_p = 1,673 × 10⁻²⁷ kg (≈ 1,0073 amu)\n• m_n = 1,675 × 10⁻²⁷ kg (≈ 1,0087 amu)\n• m_e = 9,109 × 10⁻³¹ kg (≈ 0,00055 amu)\n\n1) Khối lượng hạt nhân:\nm_hạt_nhân = (7 × 1,673 × 10⁻²⁷) + (7 × 1,675 × 10⁻²⁷)\n             = 7 × (1,673 + 1,675) × 10⁻²⁷ = 7 × 3,348 × 10⁻²⁷ = 23,436 × 10⁻²⁷ kg (≈ 14,112 amu)\n\n2) Khối lượng vỏ nguyên tử:\nm_vỏ = 7 × m_e = 7 × 9,109 × 10⁻³¹ kg = 63,763 × 10⁻³¹ kg = 0,0063763 × 10⁻²⁷ kg (≈ 0,00385 amu)\n\n3) Khối lượng nguyên tử:\nm_nguyên_tử = m_hạt_nhân + m_vỏ = 23,436 × 10⁻²⁷ + 0,0063763 × 10⁻²⁷ = 23,4423763 × 10⁻²⁷ kg.'
      },
      {
        title: 'Bước 3: So sánh theo yêu cầu câu hỏi',
        content: 'a) So sánh khối lượng hạt nhân với khối lượng nguyên tử:\n• Tỉ lệ: m_hạt_nhân / m_nguyên_tử = (23,436 × 10⁻²⁷) / (23,4423763 × 10⁻²⁷) ≈ 0,99973 = 99,973%.\n=> Nhận xét: Khối lượng hạt nhân chiếm tới 99,973% khối lượng nguyên tử. Do đó, khối lượng nguyên tử coi như bằng khối lượng hạt nhân (m_nguyên_tử ≈ m_hạt_nhân).\n\nb) So sánh khối lượng hạt nhân với khối lượng vỏ nguyên tử:\n• Tỉ lệ: m_hạt_nhân / m_vỏ = (23,436 × 10⁻²⁷ kg) / (6,3763 × 10⁻³⁰ kg) ≈ 3675,5 lần.\n=> Nhận xét: Khối lượng hạt nhân lớn gấp khoảng 3676 lần so với khối lượng vỏ nguyên tử.'
      }
    ],
    finalAnswer: 'a) m_hạt_nhân chiếm 99,97% m_nguyên_tử (gần như toàn bộ).\nb) m_hạt_nhân gấp 3675,5 lần m_vỏ nguyên tử.',
    takeaway: 'Quy tắc vàng: Khối lượng electron quá bé nên khi tính khối lượng nguyên tử, ta có thể bỏ qua khối lượng của lớp vỏ electron!'
  },
  {
    id: 5,
    page: 16,
    title: 'Câu 5: Xác định số p, n, e của nguyên tử Aluminium (Al)',
    originalText: 'Aluminium (nhôm) là kim loại phổ biến nhất trên vỏ Trái Đất, được sử dụng trong các ngành xây dựng, ngành điện hoặc sản xuất đồ gia dụng. Hạt nhân của nguyên tử aluminium có điện tích bằng +13 và số khối bằng 27. Tính số proton, số neutron và số electron có trong nguyên tử aluminium.',
    type: 'subatomic-calculation',
    steps: [
      {
        title: 'Bước 1: Xác định số proton (p)',
        formula: 'Điện tích hạt nhân = +Z => Z = 13',
        content: 'Hạt nhân nguyên tử aluminium có điện tích bằng +13, nghĩa là số đơn vị điện tích hạt nhân Z = 13.\nVì mỗi hạt proton mang 1 đơn vị điện tích dương (+1) nên:\nSố proton (p) = Z = 13.'
      },
      {
        title: 'Bước 2: Xác định số electron (e)',
        formula: 'Trong nguyên tử trung hòa về điện: e = p = Z',
        content: 'Vì nguyên tử aluminium trung hòa về điện nên tổng số hạt electron ở vỏ phải bằng số hạt proton trong hạt nhân:\nSố electron (e) = p = 13.'
      },
      {
        title: 'Bước 3: Xác định số neutron (n)',
        formula: 'A = Z + N => N = A - Z',
        content: 'Đề bài cho số khối A = 27.\nTheo công thức liên hệ giữa số khối, số proton và số neutron: A = Z + N\n=> Số neutron (n hay N) = A - Z = 27 - 13 = 14.'
      }
    ],
    finalAnswer: 'Trong nguyên tử Aluminium (Nhôm):\n• Số proton (p) = 13\n• Số electron (e) = 13\n• Số neutron (n) = 14',
    takeaway: 'Công thức ghi nhớ cốt lõi: Điện tích hạt nhân (+Z) -> p = e = Z. Số khối A = Z + N -> N = A - Z.'
  }
];
