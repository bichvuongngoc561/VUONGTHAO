import React, { useState } from 'react';
import { PARTICLES_DATA, TIMELINE_EVENTS } from '../data/textbookData';
import { 
  Target, 
  HelpCircle, 
  Lightbulb, 
  History, 
  Layers, 
  Compass, 
  CheckCircle2, 
  Info,
  Maximize2,
  Scale,
  Zap,
  Sparkles
} from 'lucide-react';

interface OverviewSectionProps {
  onGoToSolution: (id: number) => void;
  onGoToSim: () => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({ onGoToSolution, onGoToSim }) => {
  const [selectedParticle, setSelectedParticle] = useState<string>('Proton');

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Quick Summary Card */}
      <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl border border-blue-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-cyan-400/30">
            <Sparkles className="w-3.5 h-3.5" /> Báo Cáo Phân Tích Toàn Diện
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
            Tóm Tắt Bản Chất Cốt Lõi: Bài 1 - Thành Phần Của Nguyên Tử
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            Tài liệu gồm 4 trang sách (Trang 13 – 16, SGK Hóa học 10 Kết nối tri thức). Bài học trang bị nền tảng về cấu trúc vi mô của vật chất: 
            nguyên tử gồm <strong className="text-cyan-300 font-semibold">Hạt nhân</strong> (proton, neutron) và <strong className="text-cyan-300 font-semibold">Lớp vỏ</strong> (electron); 
            giải thích bản chất của nguyên tử <strong className="text-amber-300 font-semibold">rỗng</strong>, <strong className="text-amber-300 font-semibold">trung hòa về điện</strong> và khối lượng nguyên tử <strong className="text-emerald-300 font-semibold">tập trung hầu hết ở hạt nhân</strong>.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-700/60">
            <div className="flex items-center gap-3 bg-slate-800/60 rounded-xl p-3 border border-slate-700/50">
              <div className="p-2 rounded-lg bg-blue-500/20 text-cyan-400">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Cấu tạo</div>
                <div className="text-sm font-bold text-white">2 phần • 3 loại hạt</div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-800/60 rounded-xl p-3 border border-slate-700/50">
              <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Đơn vị khối lượng</div>
                <div className="text-sm font-bold text-white">1 amu ≈ 1,661 × 10⁻²⁷ kg</div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-800/60 rounded-xl p-3 border border-slate-700/50">
              <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Quy luật số khối</div>
                <div className="text-sm font-bold text-white">A = Z + N (p = e = Z)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target & Objectives (Mục tiêu bài học) */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Mục Tiêu Bài Học (Trang 13)</h3>
            <p className="text-xs text-slate-500">Chuẩn kiến thức và kĩ năng cần đạt sau bài học</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="text-sm text-slate-700 space-y-1">
              <strong className="text-slate-900 font-semibold block">1. Nắm rõ thành phần nguyên tử:</strong>
              <p>Nguyên tử vô cùng nhỏ, gồm 2 phần: <strong>Hạt nhân</strong> (tạo bởi proton p và neutron n) và <strong>Lớp vỏ</strong> (tạo bởi electron e). Nắm vững điện tích, khối lượng của mỗi loại hạt.</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100 flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="text-sm text-slate-700 space-y-1">
              <strong className="text-slate-900 font-semibold block">2. So sánh tương quan khối lượng & kích thước:</strong>
              <p>So sánh được khối lượng của electron với proton/neutron (electron cực nhẹ ≈ 1/1837), và so sánh kích thước của hạt nhân với kích thước nguyên tử (nguyên tử lớn gấp ~10.000 lần hạt nhân).</p>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
          <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-900">
            <strong>Câu hỏi mở đầu bài:</strong> <em>"Nguyên tử gồm các loại hạt cơ bản nào? Các nhà khoa học đã phát hiện ra các loại hạt cơ bản đó như thế nào?"</em>
            <span className="block mt-1 text-slate-700">
              → <strong>Trả lời:</strong> Gồm 3 hạt: <strong>proton</strong>, <strong>neutron</strong> và <strong>electron</strong>. Được phát hiện tuần tự qua các thí nghiệm kinh điển của Thomson (1897 - electron), Rutherford (1911 - hạt nhân; 1918 - proton) và Chadwick (1932 - neutron).
            </span>
          </div>
        </div>
      </section>

      {/* Part I: CÁC LOẠI HẠT CẤU TẠO NÊN NGUYÊN TỬ & BẢNG 1.1 */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-50 text-cyan-700">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-cyan-700 uppercase tracking-wider">Phần I (Trang 13 - 14)</span>
              <h3 className="text-lg font-bold text-slate-900">Các Loại Hạt Cấu Tạo Nên Nguyên Tử</h3>
            </div>
          </div>
          <button 
            onClick={onGoToSim}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-semibold transition cursor-pointer border border-blue-200"
          >
            <Compass className="w-4 h-4" /> Mở Mô Phỏng Thí Nghiệm
          </button>
        </div>

        {/* Core Structure Description */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              <h4 className="font-bold text-slate-900 text-sm sm:text-base">1. Hạt nhân nguyên tử (Nucleus)</h4>
            </div>
            <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5 list-disc list-inside">
              <li>Nằm ở <strong>tâm của nguyên tử</strong>.</li>
              <li>Chứa các hạt <strong>proton (p)</strong> mang điện tích dương và <strong>neutron (n)</strong> không mang điện.</li>
              <li><em>Ngoại lệ:</em> Đồng vị phổ biến nhất của Hydrogen (¹₁H) chỉ có 1 proton, không có neutron.</li>
              <li>Có kích thước vô cùng nhỏ nhưng tập trung <strong>hơn 99,97% khối lượng</strong> nguyên tử.</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span>
              <h4 className="font-bold text-slate-900 text-sm sm:text-base">2. Lớp vỏ nguyên tử (Electron Shell)</h4>
            </div>
            <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5 list-disc list-inside">
              <li>Chứa các <strong>electron (e)</strong> mang điện tích âm.</li>
              <li>Chuyển động <strong>rất nhanh xung quanh hạt nhân</strong> trong không gian nguyên tử.</li>
              <li>Khối lượng electron vô cùng nhỏ (chỉ bằng ~1/1837 khối lượng proton hay neutron).</li>
              <li>Quyết định kích thước thể tích ngoài của nguyên tử và tính chất hóa học.</li>
            </ul>
          </div>
        </div>

        {/* Bảng 1.1 SGK Interactive */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
              <span>Bảng 1.1: Khối lượng, điện tích của các loại hạt cấu tạo nên nguyên tử</span>
              <span className="text-xs font-normal text-slate-500">(SGK Trang 14)</span>
            </h4>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Hạt</th>
                  <th className="p-3 text-center">Kí hiệu</th>
                  <th className="p-3">Khối lượng (kg)</th>
                  <th className="p-3">Khối lượng (amu)</th>
                  <th className="p-3">Điện tích (C)</th>
                  <th className="p-3 text-center">Điện tích tương đối</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PARTICLES_DATA.map((p) => {
                  const isSelected = selectedParticle === p.name;
                  return (
                    <tr 
                      key={p.name}
                      onClick={() => setSelectedParticle(p.name)}
                      className={`transition cursor-pointer ${
                        isSelected 
                          ? 'bg-blue-50/80 font-medium' 
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="p-3 flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${
                          p.name === 'Proton' ? 'bg-red-500' : p.name === 'Neutron' ? 'bg-amber-500' : 'bg-blue-500'
                        }`} />
                        <strong className="text-slate-900">{p.name}</strong>
                      </td>
                      <td className="p-3 text-center font-mono font-bold text-blue-700">{p.symbol}</td>
                      <td className="p-3 font-mono">{p.massKg}</td>
                      <td className="p-3 font-mono text-emerald-700">{p.massAmu}</td>
                      <td className="p-3 font-mono">{p.chargeCoulomb}</td>
                      <td className="p-3 text-center font-bold">
                        <span className={`px-2 py-0.5 rounded text-xs ${
                          p.relativeCharge > 0 
                            ? 'bg-red-100 text-red-700' 
                            : p.relativeCharge < 0 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {p.chargeSign}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Quick interactive detail banner */}
          {selectedParticle && (
            <div className="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-2">
              <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <strong>Chi tiết về hạt {selectedParticle}:</strong> {
                  PARTICLES_DATA.find(p => p.name === selectedParticle)?.description
                } — <em>Phát hiện bởi: {PARTICLES_DATA.find(p => p.name === selectedParticle)?.discoveredBy} (năm {PARTICLES_DATA.find(p => p.name === selectedParticle)?.discoveryYear}).</em>
              </div>
            </div>
          )}
        </div>

        {/* 2 Golden Principles from Page 14 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200">
            <h5 className="font-bold text-amber-900 text-sm flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-amber-600" /> 1. Nguyên tử trung hòa về điện
            </h5>
            <p className="text-xs text-slate-700">
              Trong nguyên tử: <strong>Số proton = Số electron (p = e)</strong>. Vì điện tích mỗi proton (+1) triệt tiêu điện tích mỗi electron (-1), nên toàn bộ nguyên tử không mang điện tích tổng thể.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200">
            <h5 className="font-bold text-emerald-900 text-sm flex items-center gap-2 mb-1">
              <Scale className="w-4 h-4 text-emerald-600" /> 2. Khối lượng tập trung ở hạt nhân
            </h5>
            <p className="text-xs text-slate-700">
              Vì khối lượng electron rất nhỏ không đáng kể so với proton và neutron (m<sub>e</sub> ≈ 1/1837 m<sub>p</sub>), nên: <strong>Khối lượng nguyên tử ≈ Khối lượng hạt nhân</strong> (m<sub>nguyên tử</sub> ≈ m<sub>p</sub> + m<sub>n</sub>).
            </p>
          </div>
        </div>
      </section>

      {/* Historical Milestones Timeline */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Dòng Thời Gian Lịch Sử Phát Hiện Cấu Tạo Nguyên Tử</h3>
            <p className="text-xs text-slate-500">4 thí nghiệm lịch sử quan trọng nêu trong SGK trang 13</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TIMELINE_EVENTS.map((event, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white font-bold text-xs">
                  Năm {event.year}
                </span>
                <span className="text-xs font-medium text-slate-500">{event.scientist}</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900">{event.discovery}</h4>
              <p className="text-xs text-slate-600">{event.details}</p>
              <div className="pt-2 border-t border-slate-200/60 text-[11px] text-blue-800 bg-blue-50/50 p-2 rounded">
                <strong>Ý nghĩa:</strong> {event.significance}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Part II & III: Kích Thước, Khối Lượng, Điện Tích Hạt Nhân & Số Khối */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Section II: Kích Thước và Khối Lượng */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-700">
              <Maximize2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">Phần II (Trang 15)</span>
              <h3 className="text-base font-bold text-slate-900">Kích Thước & Khối Lượng Nguyên Tử</h3>
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-700">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <strong className="text-slate-900 block mb-1">1. Đơn vị kích thước:</strong>
              <ul className="list-disc list-inside space-y-0.5">
                <li>Đường kính nguyên tử: khoảng 10⁻¹⁰ m = 0,1 nm = 100 pm = 1 Å.</li>
                <li>Đường kính hạt nhân: khoảng 10⁻² pm = 10⁻¹⁴ m.</li>
                <li>Ví dụ: Bán kính nguyên tử hydrogen khoảng 53 pm.</li>
                <li><strong>Quy đổi:</strong> 1 pm = 10⁻¹² m; 1 Å = 10⁻¹⁰ m.</li>
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <strong className="text-slate-900 block mb-1">2. Đơn vị khối lượng nguyên tử (amu):</strong>
              <p className="mb-2 font-mono bg-white p-2 rounded border border-slate-200 text-xs">
                1 amu = (1/12) × m(¹²C) = (19,926 × 10⁻²⁶ kg) / 12 ≈ 1,661 × 10⁻²⁷ kg.
              </p>
              <p className="text-slate-600 text-xs">
                Ví dụ: 1 nguyên tử Oxy có khối lượng 2,656 × 10⁻²⁶ kg ⇒ (2,656 × 10⁻²⁶) / (1,661 × 10⁻²⁷) ≈ 15,990 amu.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900">
              <strong>💡 Em có biết:</strong> Trong 1 lít nước chứa khoảng 9 × 10²⁵ nguyên tử O và H. Trong 2 gam Carbon chứa khoảng 10²³ nguyên tử Carbon!
            </div>
          </div>
        </section>

        {/* Section III: Điện Tích Hạt Nhân & Số Khối */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Phần III (Trang 16)</span>
              <h3 className="text-base font-bold text-slate-900">Điện Tích Hạt Nhân & Số Khối</h3>
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-700">
            <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200">
              <strong className="text-emerald-950 font-bold block mb-1">1. Điện tích hạt nhân (Z):</strong>
              <p>
                Số proton trong hạt nhân = số đơn vị điện tích hạt nhân (Z).
              </p>
              <p className="mt-1 font-mono text-xs bg-white/80 p-2 rounded border border-emerald-200">
                Điện tích hạt nhân = +Z<br />
                Số proton (p) = Số electron (e) = Z
              </p>
              <p className="mt-1 text-slate-600 text-xs">
                Ví dụ: Hạt nhân Natri (Na) có 11 proton ⇒ Z = 11, điện tích hạt nhân là +11.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-200">
              <strong className="text-purple-950 font-bold block mb-1">2. Số khối (A) (hay số nucleon):</strong>
              <p>
                Tổng số proton (Z) và tổng số neutron (N) trong hạt nhân:
              </p>
              <div className="my-1.5 text-center font-mono font-bold text-base bg-white/90 py-1.5 rounded border border-purple-200 text-purple-900">
                A = Z + N
              </div>
              <p className="text-slate-600 text-xs">
                Ví dụ: Hạt nhân Na có 11 proton và 12 neutron ⇒ A = 11 + 12 = 23.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Quick Jump to Textbook Questions */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg">
        <div className="max-w-3xl mb-6">
          <h3 className="text-xl font-bold mb-2">Lời Giải Chi Tiết Cả 5 Câu Hỏi SGK (Trang 14, 15, 16)</h3>
          <p className="text-slate-300 text-xs sm:text-sm">
            Hệ thống giải chi tiết từng bước, kèm công thức toán học và giải thích bản chất cho tất cả các câu hỏi trong bài học.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { id: 1, page: 14, label: 'Câu 1 (Trắc nghiệm)', desc: 'Hạt mang điện (p, e)' },
            { id: 2, page: 14, label: 'Câu 2 (Thí nghiệm)', desc: 'Đường đi hạt α lá vàng' },
            { id: 3, page: 15, label: 'Câu 3 (So sánh)', desc: 'Bóng rổ vs Hạt cát' },
            { id: 4, page: 15, label: 'Câu 4 (Tính khối lượng)', desc: 'Nguyên tử Nitrogen' },
            { id: 5, page: 16, label: 'Câu 5 (Xác định p,n,e)', desc: 'Nguyên tử Aluminium' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onGoToSolution(item.id)}
              className="p-3.5 rounded-xl bg-slate-800 hover:bg-blue-600 text-left transition duration-200 border border-slate-700 hover:border-blue-400 group cursor-pointer"
            >
              <div className="text-[10px] font-bold text-cyan-400 group-hover:text-white uppercase tracking-wider mb-1">
                Trang {item.page}
              </div>
              <div className="font-bold text-sm text-white">{item.label}</div>
              <div className="text-xs text-slate-400 group-hover:text-blue-100 mt-1">{item.desc}</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
