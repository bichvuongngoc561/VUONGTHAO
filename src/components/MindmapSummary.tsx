import React from 'react';
import { Layers, Zap, Scale, History, Printer, CheckCircle2, Bookmark } from 'lucide-react';

export const MindmapSummary: React.FC = () => {
  return (
    <div id="printable-mindmap" className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded bg-blue-100 text-blue-900 text-xs font-bold uppercase">
              Cẩm Nang Học Nhanh 1 Trang
            </span>
            <span className="text-xs text-slate-500">Sơ đồ hệ thống hóa kiến thức Bài 1</span>
          </div>
          <h3 className="text-xl font-bold text-slate-900">
            Sơ Đồ Tư Duy & Bảng Tổng Hợp Trọng Tâm Kiến Thức
          </h3>
        </div>

        <button
          onClick={() => window.print()}
          className="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-sm cursor-pointer"
        >
          <Printer className="w-4 h-4 text-cyan-400" />
          <span>In Sơ Đồ Này</span>
        </button>
      </div>

      {/* Structured Mindmap Tree */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Branch 1: Hạt nhân */}
        <div className="p-4 rounded-xl bg-red-50/60 border border-red-200 space-y-3">
          <div className="flex items-center gap-2 text-red-900 font-bold text-sm">
            <span className="w-3 h-3 rounded-full bg-red-600" />
            <h4>1. HẠT NHÂN NGUYÊN TỬ</h4>
          </div>
          <div className="space-y-2 text-xs text-slate-700">
            <div className="p-2.5 rounded-lg bg-white border border-red-200 space-y-1">
              <strong className="text-red-950 font-bold block">• Proton (p):</strong>
              <p>Điện tích: +1,602 × 10⁻¹⁹ C (+1)</p>
              <p>Khối lượng: 1,673 × 10⁻²⁷ kg ≈ 1 amu</p>
              <p className="text-slate-500 italic">Rutherford phát hiện (1918)</p>
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-red-200 space-y-1">
              <strong className="text-amber-950 font-bold block">• Neutron (n):</strong>
              <p>Điện tích: 0 C (không mang điện)</p>
              <p>Khối lượng: 1,675 × 10⁻²⁷ kg ≈ 1 amu</p>
              <p className="text-slate-500 italic">Chadwick phát hiện (1932)</p>
            </div>
            <div className="text-[11px] text-red-800 font-semibold bg-red-100/60 p-2 rounded">
              Hạt nhân mang điện tích +Z, kích thước siêu nhỏ (~10⁻² pm) nhưng tập trung &gt;99,97% khối lượng!
            </div>
          </div>
        </div>

        {/* Branch 2: Vỏ nguyên tử */}
        <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 space-y-3">
          <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
            <span className="w-3 h-3 rounded-full bg-blue-600" />
            <h4>2. LỚP VỎ NGUYÊN TỬ</h4>
          </div>
          <div className="space-y-2 text-xs text-slate-700">
            <div className="p-2.5 rounded-lg bg-white border border-blue-200 space-y-1">
              <strong className="text-blue-950 font-bold block">• Electron (e):</strong>
              <p>Điện tích: -1,602 × 10⁻¹⁹ C (-1)</p>
              <p>Khối lượng: 9,109 × 10⁻³¹ kg ≈ 0,00055 amu (1/1837 amu)</p>
              <p className="text-slate-500 italic">Thomson phát hiện (1897)</p>
            </div>
            <div className="text-[11px] text-blue-800 font-semibold bg-blue-100/60 p-2 rounded">
              Chuyển động cực nhanh quanh hạt nhân; quyết định kích thước thể tích ngoài và tính chất hóa học.
            </div>
          </div>
        </div>

        {/* Branch 3: Quy tắc & Công thức */}
        <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-3">
          <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
            <span className="w-3 h-3 rounded-full bg-emerald-600" />
            <h4>3. CÔNG THỨC & QUY TẮC VÀNG</h4>
          </div>
          <div className="space-y-2 text-xs text-slate-700">
            <div className="p-2.5 rounded-lg bg-white border border-emerald-200 font-mono space-y-1 text-[11px]">
              <p className="font-bold text-slate-900">1. p = e = Z</p>
              <p className="text-slate-600">(Trung hòa về điện)</p>
              <p className="font-bold text-slate-900 pt-1">2. A = Z + N</p>
              <p className="text-slate-600">(Số khối / Số nucleon)</p>
              <p className="font-bold text-slate-900 pt-1">3. m_NT ≈ m_HN = m_p + m_n</p>
              <p className="text-slate-600">(Bỏ qua khối lượng electron)</p>
            </div>
            <div className="text-[11px] text-emerald-800 font-semibold bg-emerald-100/60 p-2 rounded">
              1 amu = 1/12 m(¹²C) ≈ 1,661 × 10⁻²⁷ kg.
            </div>
          </div>
        </div>
      </div>

      {/* Key Questions Checklist */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-blue-600" /> Tóm Lược Lời Giải 5 Câu Hỏi SGK
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-xs">
          <div className="p-2.5 rounded bg-white border border-slate-200">
            <strong>Câu 1:</strong> Hạt mang điện là <strong>proton (+) và electron (-)</strong>.
          </div>
          <div className="p-2.5 rounded bg-white border border-slate-200">
            <strong>Câu 2:</strong> Hạt α đi thẳng =&gt; NT rỗng; lệch/bật lùi =&gt; Hạt nhân (+) nặng ở tâm.
          </div>
          <div className="p-2.5 rounded bg-white border border-slate-200">
            <strong>Câu 3:</strong> Bóng rổ vs Hạt cát =&gt; NT lớn hơn HN <strong>10.000 lần</strong> (10⁴).
          </div>
          <div className="p-2.5 rounded bg-white border border-slate-200">
            <strong>Câu 4:</strong> m_HN chiếm <strong>99,97%</strong> m_NT và gấp <strong>3675,5 lần</strong> m_vỏ.
          </div>
          <div className="p-2.5 rounded bg-white border border-slate-200">
            <strong>Câu 5:</strong> Aluminium Z=13, A=27 =&gt; <strong>13p, 14n, 13e</strong>.
          </div>
        </div>
      </div>
    </div>
  );
};
