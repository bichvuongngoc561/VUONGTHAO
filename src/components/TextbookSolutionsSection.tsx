import React, { useState } from 'react';
import { TEXTBOOK_SOLUTIONS } from '../data/textbookData';
import { 
  CheckCircle2, 
  HelpCircle, 
  ChevronRight, 
  BookOpen, 
  Calculator, 
  Sparkles, 
  Copy, 
  Check, 
  ArrowRight,
  RefreshCw
} from 'lucide-react';

interface TextbookSolutionsProps {
  selectedQuestionId?: number;
}

export const TextbookSolutionsSection: React.FC<TextbookSolutionsProps> = ({ selectedQuestionId = 1 }) => {
  const [activeQuestionId, setActiveQuestionId] = useState<number>(selectedQuestionId);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Dynamic sandbox states for Question 5
  const [customZ, setCustomZ] = useState<number>(13);
  const [customA, setCustomA] = useState<number>(27);

  // Dynamic sandbox states for Question 3
  const [ballDiameter, setBallDiameter] = useState<number>(30);
  const [sandDiameter, setSandDiameter] = useState<number>(0.003);

  const activeQuestion = TEXTBOOK_SOLUTIONS.find(q => q.id === activeQuestionId) || TEXTBOOK_SOLUTIONS[0];

  const handleCopy = (id: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-xl border border-blue-800/40">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2 border border-cyan-400/30">
              <BookOpen className="w-3.5 h-3.5" /> Lời Giải Chi Tiết Chuẩn SGK
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              Giải Toàn Bộ 5 Bài Tập Trong SGK (Trang 14, 15, 16)
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Phân tích đề bài, phương pháp giải, lời giải chi tiết từng bước và bài học rút ra.
            </p>
          </div>

          {/* Question Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {TEXTBOOK_SOLUTIONS.map(q => (
              <button
                key={q.id}
                id={`btn-question-${q.id}`}
                onClick={() => setActiveQuestionId(q.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeQuestionId === q.id
                    ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
                }`}
              >
                <span>Câu {q.id}</span>
                <span className="text-[10px] opacity-75 font-normal">Tr.{q.page}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Active Question Solution Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
        {/* Question Header & Meta */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-800 text-xs font-extrabold uppercase">
                Câu {activeQuestion.id} • Trang {activeQuestion.page} SGK
              </span>
              <span className="text-xs text-slate-500">
                {activeQuestion.type === 'multiple-choice' && 'Trắc nghiệm'}
                {activeQuestion.type === 'experiment-analysis' && 'Phân tích thí nghiệm'}
                {activeQuestion.type === 'scale-calculation' && 'Bài toán so sánh tỉ lệ'}
                {activeQuestion.type === 'mass-calculation' && 'Bài toán tính khối lượng'}
                {activeQuestion.type === 'subatomic-calculation' && 'Tìm số hạt proton, neutron, electron'}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              {activeQuestion.title}
            </h3>
          </div>

          <button
            onClick={() => handleCopy(activeQuestion.id, `${activeQuestion.title}\n\nĐề bài:\n${activeQuestion.originalText}\n\nLời giải:\n${activeQuestion.steps.map(s => s.title + '\n' + s.content).join('\n\n')}\n\nKết luận:\n${activeQuestion.finalAnswer}`)}
            className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
          >
            {copiedId === activeQuestion.id ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Đã sao chép</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-500" />
                <span>Sao chép lời giải</span>
              </>
            )}
          </button>
        </div>

        {/* Original Textbook Prompt */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-blue-600" /> Đề bài trong SGK:
          </div>
          <p className="text-slate-800 font-medium text-sm sm:text-base whitespace-pre-line leading-relaxed">
            {activeQuestion.originalText}
          </p>

          {/* Multiple choice options rendering */}
          {activeQuestion.options && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-200">
              {activeQuestion.options.map((opt) => (
                <div
                  key={opt.label}
                  className={`p-3 rounded-lg border text-xs sm:text-sm font-medium flex items-center justify-between ${
                    opt.isCorrect
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 ring-2 ring-emerald-500/20'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <div>
                    <strong className="font-bold mr-2">{opt.label}.</strong>
                    <span>{opt.text}</span>
                  </div>
                  {opt.isCorrect && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-600 text-white shrink-0">
                      Đáp án đúng
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Step-by-Step Breakdown */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" /> Hướng Dẫn & Lời Giải Từng Bước:
          </h4>

          <div className="space-y-3">
            {activeQuestion.steps.map((step, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 space-y-2">
                <div className="text-sm font-bold text-blue-900 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">
                    {idx + 1}
                  </span>
                  <span>{step.title}</span>
                </div>

                {step.formula && (
                  <div className="p-2.5 rounded-lg bg-blue-50/80 border border-blue-200 text-blue-950 font-mono text-xs sm:text-sm font-semibold">
                    {step.formula}
                  </div>
                )}

                <p className="text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed pl-7">
                  {step.content}
                </p>

                {step.note && (
                  <div className="ml-7 p-2 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                    {step.note}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Final Answer Banner */}
        <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 border border-emerald-300">
          <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Kết Luận Chung:
          </div>
          <div className="text-sm sm:text-base font-bold text-emerald-950 whitespace-pre-line leading-relaxed">
            {activeQuestion.finalAnswer}
          </div>
        </div>

        {/* Takeaway / Ghi nhớ */}
        <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 text-xs sm:text-sm text-slate-700 flex items-start gap-3">
          <span className="p-1 rounded bg-slate-200 text-slate-800 font-bold shrink-0 text-xs">Ghi nhớ</span>
          <p className="italic">{activeQuestion.takeaway}</p>
        </div>

        {/* Interactive Custom Sandbox for specific questions */}
        {activeQuestion.id === 5 && (
          <div className="mt-6 p-5 rounded-xl bg-blue-50/60 border border-blue-200 space-y-4">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-700" />
              <h5 className="font-bold text-slate-900 text-sm">
                Thử Nghiệm Tính Toán Với Nguyên Tử Khác (Áp dụng công thức Câu 5)
              </h5>
            </div>
            <p className="text-xs text-slate-600">
              Nhập điện tích hạt nhân (+Z) và số khối (A) để tự động tính số hạt proton (p), neutron (n) và electron (e):
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Điện tích hạt nhân (+Z) / Số proton:
                </label>
                <input
                  type="number"
                  value={customZ}
                  onChange={(e) => setCustomZ(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-3 py-2 text-sm bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                  min={1}
                  max={118}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Số khối (A):
                </label>
                <input
                  type="number"
                  value={customA}
                  onChange={(e) => setCustomA(Math.max(customZ, parseInt(e.target.value) || customZ))}
                  className="w-full px-3 py-2 text-sm bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                  min={customZ}
                />
              </div>
            </div>

            <div className="p-3 bg-white rounded-lg border border-blue-200 text-xs sm:text-sm font-mono grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded bg-red-50 text-red-700 border border-red-200">
                <div className="text-[10px] text-slate-500 font-sans font-bold">Proton (p)</div>
                <div className="text-base font-extrabold">{customZ}</div>
              </div>
              <div className="p-2 rounded bg-amber-50 text-amber-700 border border-amber-200">
                <div className="text-[10px] text-slate-500 font-sans font-bold">Neutron (n = A - Z)</div>
                <div className="text-base font-extrabold">{Math.max(0, customA - customZ)}</div>
              </div>
              <div className="p-2 rounded bg-blue-50 text-blue-700 border border-blue-200">
                <div className="text-[10px] text-slate-500 font-sans font-bold">Electron (e = p)</div>
                <div className="text-base font-extrabold">{customZ}</div>
              </div>
            </div>
          </div>
        )}

        {activeQuestion.id === 3 && (
          <div className="mt-6 p-5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-4">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-amber-700" />
              <h5 className="font-bold text-slate-900 text-sm">
                Mô Phỏng Tỉ Lệ Kích Thước (Tương Tự Câu 3)
              </h5>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Đường kính vật thể mô phỏng nguyên tử (cm):
                </label>
                <input
                  type="number"
                  value={ballDiameter}
                  onChange={(e) => setBallDiameter(parseFloat(e.target.value) || 1)}
                  className="w-full px-3 py-2 text-sm bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                  step="1"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Đường kính hạt nhân mô phỏng (cm):
                </label>
                <input
                  type="number"
                  value={sandDiameter}
                  onChange={(e) => setSandDiameter(parseFloat(e.target.value) || 0.001)}
                  className="w-full px-3 py-2 text-sm bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                  step="0.001"
                />
              </div>
            </div>

            <div className="p-3 bg-white rounded-lg border border-amber-300 text-xs sm:text-sm font-mono text-center">
              <span className="text-slate-600 font-sans">Kích thước nguyên tử lớn hơn hạt nhân: </span>
              <strong className="text-amber-700 font-extrabold text-base">
                {sandDiameter > 0 ? (ballDiameter / sandDiameter).toLocaleString('vi-VN') : 0} lần
              </strong>
            </div>
          </div>
        )}
      </div>

      {/* Quick Navigation Footer */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => setActiveQuestionId(Math.max(1, activeQuestionId - 1))}
          disabled={activeQuestionId === 1}
          className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
            activeQuestionId === 1
              ? 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400'
              : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 shadow-sm cursor-pointer'
          }`}
        >
          Câu trước
        </button>

        <span className="text-xs text-slate-500 font-medium">
          Câu {activeQuestionId} / {TEXTBOOK_SOLUTIONS.length}
        </span>

        <button
          onClick={() => setActiveQuestionId(Math.min(TEXTBOOK_SOLUTIONS.length, activeQuestionId + 1))}
          disabled={activeQuestionId === TEXTBOOK_SOLUTIONS.length}
          className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
            activeQuestionId === TEXTBOOK_SOLUTIONS.length
              ? 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400'
              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/30 cursor-pointer'
          }`}
        >
          <span>Câu tiếp theo</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
