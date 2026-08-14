import React from 'react';
import { Atom, BookOpen, CheckCircle2, FlaskConical, Calculator, Award, Printer, GraduationCap, Sparkles, FileSpreadsheet } from 'lucide-react';
import { StudentProfile } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onPrint: () => void;
  studentProfile: StudentProfile;
}

export const Header: React.FC<HeaderProps> = ({ 
  activeTab, 
  setActiveTab, 
  onPrint,
  studentProfile
}) => {
  const tabs = [
    { id: 'quiz', label: 'Phòng Luyện Thi & Trắc Nghiệm', icon: Award, badge: 'Tối đa 30 câu' },
    { id: 'history', label: 'Lịch Sử Làm Bài & Xuất Excel', icon: FileSpreadsheet, badge: 'File .xlsx' },
    { id: 'overview', label: 'Tổng Quan & Lý Thuyết', icon: BookOpen },
    { id: 'solutions', label: 'Lời Giải Chi Tiết SGK (Câu 1-5)', icon: CheckCircle2, badge: 'Chuẩn SGK' },
    { id: 'simulations', label: 'Thí Nghiệm Mô Phỏng (Lab)', icon: FlaskConical },
    { id: 'atom-model', label: 'Mô Hình Nguyên Tử 2D', icon: Atom },
    { id: 'calculator', label: 'Máy Tính & Đổi Đơn Vị', icon: Calculator },
  ];

  return (
    <header className="bg-gradient-to-r from-blue-900 via-slate-900 to-blue-950 text-white border-b border-blue-600/40 sticky top-0 z-40 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Logo & App Title & Author */}
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20 ring-2 ring-orange-400/40 shrink-0">
              <Atom className="w-7 h-7 text-white animate-spin-slow" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider rounded-lg bg-blue-600/40 text-blue-200 border border-blue-400/40 shadow-sm">
                  HÓA HỌC 10 • KẾT NỐI TRI THỨC
                </span>
                <span className="px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider rounded-lg bg-orange-500 text-white border border-orange-400 shadow-md">
                  TÁC GIẢ: VƯƠNG THẢO
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2 mt-0.5">
                GIA SƯ HÓA HỌC LỚP 10
              </h1>
            </div>
          </div>

          {/* Right Header Controls: Student Profile Badge & Print */}
          <div className="flex flex-wrap items-center gap-2.5 self-end md:self-auto">
            {/* Student Profile Quick View */}
            <button
              onClick={() => setActiveTab('quiz')}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-slate-800/90 hover:bg-slate-700/90 border border-blue-500/30 text-xs transition cursor-pointer shadow-md"
              title="Nhấp để xem/đổi thông tin học sinh hoặc làm bài thi"
            >
              <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-blue-600 to-orange-500 text-white flex items-center justify-center font-black shadow-sm">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-slate-400 font-semibold leading-tight">Học sinh:</div>
                <div className="text-xs font-black text-white leading-tight truncate max-w-[140px]">
                  {studentProfile.name || 'Nguyễn Văn A'} • <span className="text-orange-400">{studentProfile.className || '10A1'}</span>
                </div>
              </div>
            </button>

            <button
              id="print-summary-btn"
              onClick={onPrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition shadow-sm cursor-pointer"
              title="In phiếu kết quả hoặc tóm tắt lý thuyết"
            >
              <Printer className="w-4 h-4 text-orange-400" />
              <span className="hidden sm:inline">Xuất In / PDF</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-2 overflow-x-auto pb-2.5 scrollbar-thin scrollbar-thumb-blue-600" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-orange-500 text-white shadow-lg shadow-orange-500/20 ring-1 ring-white/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                    isActive ? 'bg-white/20 text-white' : 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
