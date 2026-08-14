import React, { useState, useEffect } from 'react';
import { QuizHistoryItem, QuizResult } from '../types';
import { getQuizHistory, deleteHistoryItem, clearAllQuizHistory } from '../utils/historyStorage';
import { exportAllHistoryToExcel, exportSingleQuizToExcel } from '../utils/excelExporter';
import { getGradeClassification } from './CertificateOfAchievement';
import { CertificateOfAchievement } from './CertificateOfAchievement';
import { 
  FileSpreadsheet, 
  History, 
  Download, 
  Trash2, 
  Eye, 
  Search, 
  Filter, 
  Award, 
  Trophy, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  GraduationCap, 
  BookOpen, 
  Sparkles, 
  RefreshCw, 
  X,
  Printer
} from 'lucide-react';

interface QuizHistorySectionProps {
  onStartNewQuiz?: () => void;
}

export const QuizHistorySection: React.FC<QuizHistorySectionProps> = ({ onStartNewQuiz }) => {
  const [historyList, setHistoryList] = useState<QuizHistoryItem[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterRank, setFilterRank] = useState<string>('all');
  const [selectedItemForModal, setSelectedItemForModal] = useState<QuizHistoryItem | null>(null);

  // Load history on mount
  const reloadHistory = () => {
    const data = getQuizHistory();
    setHistoryList(data);
  };

  useEffect(() => {
    reloadHistory();
  }, []);

  // Handle delete item
  const handleDeleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Bạn có chắc chắn muốn xóa bản ghi bài làm này không?')) {
      const updated = deleteHistoryItem(id);
      setHistoryList(updated);
      if (selectedItemForModal?.id === id) {
        setSelectedItemForModal(null);
      }
    }
  };

  // Handle clear all
  const handleClearAll = () => {
    if (historyList.length === 0) return;
    if (window.confirm('Bạn có chắc chắn muốn xóa TOÀN BỘ lịch sử bài làm không? Thao tác này không thể hoàn tác.')) {
      clearAllQuizHistory();
      setHistoryList([]);
      setSelectedItemForModal(null);
    }
  };

  // Export all to Excel
  const handleExportAllExcel = () => {
    exportAllHistoryToExcel(filteredList);
  };

  // Filtered List
  const filteredList = historyList.filter(item => {
    const matchSearch = 
      item.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.lessonTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.id && item.id.toLowerCase().includes(searchTerm.toLowerCase()));

    const gradeMeta = getGradeClassification(item.score10);
    const matchRank = filterRank === 'all' || gradeMeta.rank === filterRank;

    return matchSearch && matchRank;
  });

  // Analytics
  const totalAttempts = historyList.length;
  const avgScore = totalAttempts > 0 
    ? Number((historyList.reduce((acc, cur) => acc + cur.score10, 0) / totalAttempts).toFixed(1))
    : 0;
  const highestScore = totalAttempts > 0 ? Math.max(...historyList.map(h => h.score10)) : 0;
  const excellentCount = historyList.filter(h => h.score10 >= 9.0).length;

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}p ${secs < 10 ? '0' : ''}${secs}s`;
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner with Excel Export Callout */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-blue-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                <FileSpreadsheet className="w-3.5 h-3.5" />
                HỆ THỐNG QUẢN LÝ ĐIỂM & XUẤT EXCEL
              </span>
              <span className="px-3 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-400/40 text-xs font-black">
                {historyList.length} Bài Đã Lưu
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
              <History className="w-7 h-7 text-orange-400" />
              Lịch Sử Làm Bài & Báo Cáo Năng Lực Học Sinh
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Tất cả các lượt làm bài khảo sát của học sinh đều được tự động lưu trữ an toàn. Thầy cô và học sinh có thể tải về file Excel chuẩn 3 Sheet (Tổng hợp điểm, Chi tiết từng câu hỏi và Báo cáo năng lực).
            </p>
          </div>

          {/* Action Buttons Toolbar */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              onClick={handleExportAllExcel}
              disabled={historyList.length === 0}
              className="flex-1 md:flex-none px-5 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-xs sm:text-sm shadow-xl shadow-emerald-600/30 border border-emerald-400/50 flex items-center justify-center gap-2.5 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              title="Xuất toàn bộ danh sách kết quả bài làm ra file Excel (.xlsx)"
            >
              <FileSpreadsheet className="w-5 h-5 text-white" />
              <span>Xuất File Excel (.xlsx)</span>
            </button>

            {historyList.length > 0 && (
              <button
                onClick={handleClearAll}
                className="px-4 py-3.5 rounded-2xl bg-slate-800 hover:bg-rose-900/40 text-rose-300 hover:text-rose-200 font-bold text-xs border border-rose-500/30 transition cursor-pointer flex items-center gap-1.5"
                title="Xóa toàn bộ lịch sử bài làm"
              >
                <Trash2 className="w-4 h-4" />
                <span className="hidden sm:inline">Xóa Lịch Sử</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Analytics Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-800/90 border border-blue-500/30 shadow-lg flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-400/40 text-blue-400 flex items-center justify-center font-black">
            <History className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Tổng Lượt Làm Bài</div>
            <div className="text-2xl font-black text-white font-mono mt-0.5">{totalAttempts}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-800/90 border border-amber-500/30 shadow-lg flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-400 flex items-center justify-center font-black">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Điểm Trung Bình</div>
            <div className="text-2xl font-black text-amber-300 font-mono mt-0.5">{avgScore} <span className="text-xs text-slate-400 font-normal">/ 10</span></div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-800/90 border border-orange-500/30 shadow-lg flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-400/40 text-orange-400 flex items-center justify-center font-black">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Điểm Cao Nhất</div>
            <div className="text-2xl font-black text-orange-400 font-mono mt-0.5">{highestScore} <span className="text-xs text-slate-400 font-normal">/ 10</span></div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-800/90 border border-emerald-500/30 shadow-lg flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center font-black">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Hạng Xuất Sắc (≥9.0)</div>
            <div className="text-2xl font-black text-emerald-400 font-mono mt-0.5">{excellentCount} <span className="text-xs text-slate-400 font-normal">bài</span></div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-800/90 rounded-2xl p-4 sm:p-5 border border-slate-700 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm theo tên, lớp hoặc bài học..."
            className="w-full pl-10 pr-4 py-2 bg-slate-900 rounded-xl border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder:text-slate-500 font-medium"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter by Rank */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-bold text-slate-300 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-orange-400" /> Lọc xếp loại:
          </span>
          {['all', 'XUẤT SẮC', 'TỐT', 'KHÁ', 'ĐẠT', 'CHƯA ĐẠT'].map((rank) => (
            <button
              key={rank}
              onClick={() => setFilterRank(rank)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer ${
                filterRank === rank
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-700'
              }`}
            >
              {rank === 'all' ? 'Tất cả' : rank}
            </button>
          ))}
        </div>
      </div>

      {/* Main History Table / Empty State */}
      {filteredList.length === 0 ? (
        <div className="bg-slate-800/80 rounded-3xl p-12 text-center border border-slate-700 space-y-4 shadow-xl">
          <div className="w-16 h-16 rounded-3xl bg-slate-900 border border-slate-700 text-slate-400 flex items-center justify-center mx-auto shadow-inner">
            <History className="w-8 h-8 text-orange-400" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white">Chưa có bài làm nào trong lịch sử</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              {searchTerm || filterRank !== 'all' 
                ? 'Không tìm thấy bài làm nào khớp với bộ lọc hiện tại.'
                : 'Khi học sinh hoàn thành các đề trắc nghiệm, kết quả và bài làm chi tiết sẽ tự động hiển thị ở đây.'}
            </p>
          </div>
          {onStartNewQuiz && (
            <button
              onClick={onStartNewQuiz}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-orange-500 text-white text-xs sm:text-sm font-black shadow-lg hover:opacity-90 transition cursor-pointer"
            >
              Bắt Đầu Luyện Thi Ngay
            </button>
          )}
        </div>
      ) : (
        <div className="bg-slate-800/90 rounded-3xl border border-blue-500/30 shadow-2xl overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-700 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300">
              Hiển thị <strong>{filteredList.length}</strong> bài làm
            </span>
            <button
              onClick={handleExportAllExcel}
              className="text-xs font-black text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Tải file Excel danh sách này</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-900/90 text-slate-300 font-bold uppercase text-[11px] border-b border-slate-700 tracking-wider">
                <tr>
                  <th className="px-4 py-3.5">STT</th>
                  <th className="px-4 py-3.5">Học Sinh & Lớp</th>
                  <th className="px-4 py-3.5">Bài Khảo Sát</th>
                  <th className="px-4 py-3.5 text-center">Kết Quả</th>
                  <th className="px-4 py-3.5 text-center">Điểm Số</th>
                  <th className="px-4 py-3.5 text-center">Xếp Loại</th>
                  <th className="px-4 py-3.5 text-center">Thời Gian</th>
                  <th className="px-4 py-3.5 text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60">
                {filteredList.map((item, idx) => {
                  const gradeMeta = getGradeClassification(item.score10);
                  const accuracy = Math.round((item.correctAnswers / item.totalQuestions) * 100);

                  return (
                    <tr 
                      key={item.id || idx}
                      onClick={() => setSelectedItemForModal(item)}
                      className="hover:bg-slate-700/40 transition cursor-pointer"
                    >
                      {/* STT */}
                      <td className="px-4 py-3.5 font-mono text-slate-400 font-semibold">
                        {idx + 1}
                      </td>

                      {/* Student & Class */}
                      <td className="px-4 py-3.5">
                        <div className="font-black text-white flex items-center gap-2">
                          <GraduationCap className="w-4 h-4 text-orange-400 shrink-0" />
                          <span>{item.studentName}</span>
                        </div>
                        <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                          Lớp: <span className="text-orange-300 font-bold">{item.className}</span> • Mã: <span className="font-mono text-slate-400">{item.id}</span>
                        </div>
                      </td>

                      {/* Lesson & Difficulty */}
                      <td className="px-4 py-3.5">
                        <div className="font-bold text-slate-200 line-clamp-1 max-w-[220px]">
                          {item.lessonTitle}
                        </div>
                        <div className="text-[11px] text-blue-300 font-medium mt-0.5">
                          {item.difficultyTitle}
                        </div>
                      </td>

                      {/* Correct / Total */}
                      <td className="px-4 py-3.5 text-center">
                        <div className="font-mono font-bold text-slate-200">
                          {item.correctAnswers}/{item.totalQuestions}
                        </div>
                        <div className="text-[10px] text-emerald-400 font-semibold">
                          ({accuracy}%)
                        </div>
                      </td>

                      {/* Score */}
                      <td className="px-4 py-3.5 text-center">
                        <span className="text-base font-black text-amber-300 font-mono">
                          {item.score10}
                        </span>
                        <span className="text-[10px] text-slate-400 block">/ 10.0</span>
                      </td>

                      {/* Rank Badge */}
                      <td className="px-4 py-3.5 text-center">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase shadow-sm border ${gradeMeta.borderClass} ${gradeMeta.sealColor}`}>
                          {gradeMeta.rank}
                        </span>
                      </td>

                      {/* Time & Date */}
                      <td className="px-4 py-3.5 text-center">
                        <div className="text-[11px] text-slate-300 font-mono">
                          {formatDuration(item.timeSpentSeconds)}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          {item.completedAt}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => setSelectedItemForModal(item)}
                            className="p-2 rounded-xl bg-blue-600/30 hover:bg-blue-600 text-blue-300 hover:text-white transition cursor-pointer border border-blue-400/40"
                            title="Xem chi tiết bài làm & Giấy chứng nhận 16:9"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => exportSingleQuizToExcel(item)}
                            className="p-2 rounded-xl bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white transition cursor-pointer border border-emerald-400/40"
                            title="Tải file Excel (.xlsx) riêng bài làm này"
                          >
                            <FileSpreadsheet className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => handleDeleteItem(item.id, e)}
                            className="p-2 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white transition cursor-pointer border border-rose-500/30"
                            title="Xóa bài làm này"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* DETAILED MODAL: VIEW ATTEMPT & 16:9 CERTIFICATE & EXCEL EXPORT             */}
      {/* ========================================================================= */}
      {selectedItemForModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
          <div className="bg-slate-900 rounded-3xl border border-blue-500/40 shadow-2xl max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden my-auto">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-orange-500 text-white flex items-center justify-center font-black">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-white">
                    Chi Tiết Bài Khảo Sát • {selectedItemForModal.studentName} ({selectedItemForModal.className})
                  </h3>
                  <div className="text-xs text-slate-400">
                    Mã bài thi: <span className="font-mono text-amber-400 font-bold">{selectedItemForModal.id}</span> • Nộp lúc: {selectedItemForModal.completedAt}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => exportSingleQuizToExcel(selectedItemForModal)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow"
                  title="Tải bài làm này ra Excel"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Tải Excel</span>
                </button>
                <button
                  onClick={() => setSelectedItemForModal(null)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-8">
              {/* 16:9 Certificate View */}
              <div className="space-y-3">
                <div className="text-xs font-black uppercase tracking-wider text-amber-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Giấy Chứng Nhận Tỉ Lệ 16:9 Vinh Danh:
                </div>
                <CertificateOfAchievement quizResult={selectedItemForModal} />
              </div>

              {/* Detailed Question By Question Answer Sheet */}
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <h4 className="text-sm font-black text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-orange-400" />
                  Bảng Chi Tiết Từng Câu Hỏi Của Học Sinh:
                </h4>

                <div className="space-y-3">
                  {selectedItemForModal.questions.map((q, idx) => {
                    const userSelectedIdx = selectedItemForModal.userAnswers[q.id];
                    const isAnswered = userSelectedIdx !== undefined;
                    const isCorrect = isAnswered && userSelectedIdx === q.correctIndex;
                    const optionLetters = ['A', 'B', 'C', 'D'];

                    return (
                      <div 
                        key={q.id}
                        className={`p-4 rounded-2xl border ${
                          isCorrect 
                            ? 'bg-emerald-950/20 border-emerald-600/40' 
                            : 'bg-rose-950/20 border-rose-600/40'
                        } space-y-2`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-xs font-bold text-white flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-slate-800 text-orange-300 font-mono text-[11px]">
                              Câu {idx + 1}
                            </span>
                            <span>{q.question}</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase shrink-0 ${
                            isCorrect 
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40' 
                              : 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
                          }`}>
                            {isCorrect ? 'ĐÚNG' : 'SAI'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                          <div className={`p-2 rounded-xl border ${isCorrect ? 'bg-emerald-900/30 border-emerald-500/40 text-emerald-200' : 'bg-rose-900/30 border-rose-500/40 text-rose-200'}`}>
                            <span className="font-semibold text-slate-400 block text-[10px]">Học sinh đã chọn:</span>
                            <strong>
                              {isAnswered 
                                ? `${optionLetters[userSelectedIdx]}. ${q.options[userSelectedIdx]}` 
                                : 'Chưa trả lời'}
                            </strong>
                          </div>

                          <div className="p-2 rounded-xl bg-slate-800/80 border border-blue-500/30 text-blue-200">
                            <span className="font-semibold text-slate-400 block text-[10px]">Đáp án đúng chuẩn:</span>
                            <strong className="text-emerald-300">
                              {optionLetters[q.correctIndex]}. {q.options[q.correctIndex]}
                            </strong>
                          </div>
                        </div>

                        <div className="text-[11px] text-slate-300 bg-slate-900/80 p-2.5 rounded-xl border border-slate-700/60 leading-relaxed">
                          <strong className="text-orange-400">Giải thích:</strong> {q.explanation}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
