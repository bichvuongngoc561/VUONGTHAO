import React, { useRef, useState } from 'react';
import { QuizResult } from '../types';
import { 
  Award, 
  Sparkles, 
  Download, 
  Printer, 
  Maximize2, 
  X, 
  CheckCircle2, 
  PartyPopper, 
  ShieldCheck, 
  Atom, 
  Star, 
  Flame, 
  Calendar, 
  Check, 
  GraduationCap,
  FileSpreadsheet
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { playCorrectSound, playIncorrectEncouragementSound } from '../utils/soundEffects';
import { triggerFlowerBurst, triggerGrandCelebration } from '../utils/confettiEffects';
import { exportSingleQuizToExcel } from '../utils/excelExporter';

interface CertificateProps {
  quizResult: QuizResult;
  onRetake?: () => void;
}

export type GradeRank = 'XUẤT SẮC' | 'TỐT' | 'KHÁ' | 'ĐẠT' | 'CHƯA ĐẠT';

export interface GradeMeta {
  rank: GradeRank;
  subTitle: string;
  badgeText: string;
  colorClass: string;
  borderClass: string;
  gradientBadge: string;
  sealColor: string;
  glowColor: string;
  motivationQuote: string;
  praiseTitle: string;
}

export function getGradeClassification(score: number): GradeMeta {
  if (score >= 9.0) {
    return {
      rank: 'XUẤT SẮC',
      subTitle: 'HIGH DISTINCTION • GOLD HONORS',
      badgeText: 'HẠNG XUẤT SẮC (≥ 9.0 ĐIỂM)',
      colorClass: 'text-amber-400',
      borderClass: 'border-amber-400',
      gradientBadge: 'from-amber-400 via-yellow-300 to-amber-500 text-slate-950',
      sealColor: 'border-amber-400 bg-amber-500/20 text-amber-300',
      glowColor: 'shadow-amber-500/30',
      praiseTitle: 'Thành Tích Xuất Sắc Vượt Trội!',
      motivationQuote: 'Em đã xuất sắc làm chủ bản chất nguyên tử và các định luật hóa học cơ bản. Sự kiên trì và tư duy sắc bén của em là tấm gương sáng ngời!'
    };
  } else if (score >= 8.0) {
    return {
      rank: 'TỐT',
      subTitle: 'DISTINCTION • SILVER MERIT',
      badgeText: 'HẠNG TỐT (8.0 – 8.9 ĐIỂM)',
      colorClass: 'text-blue-400',
      borderClass: 'border-blue-400',
      gradientBadge: 'from-blue-400 via-cyan-300 to-blue-500 text-slate-950',
      sealColor: 'border-blue-400 bg-blue-500/20 text-blue-300',
      glowColor: 'shadow-blue-500/30',
      praiseTitle: 'Kết Quả Học Tập Rất Tốt!',
      motivationQuote: 'Nắm vững kiến thức trọng tâm, giải quyết bài tập nhanh nhạy và chính xác. Hãy tiếp tục giữ vững phong độ đỉnh cao này ở các chuyên đề tiếp theo!'
    };
  } else if (score >= 6.5) {
    return {
      rank: 'KHÁ',
      subTitle: 'CREDIT • BRONZE ACHIEVEMENT',
      badgeText: 'HẠNG KHÁ (6.5 – 7.9 ĐIỂM)',
      colorClass: 'text-orange-400',
      borderClass: 'border-orange-400',
      gradientBadge: 'from-orange-400 via-amber-300 to-orange-500 text-slate-950',
      sealColor: 'border-orange-400 bg-orange-500/20 text-orange-300',
      glowColor: 'shadow-orange-500/30',
      praiseTitle: 'Nỗ Lực Tích Cực & Tiến Bộ!',
      motivationQuote: 'Em đã nắm được phần lớn kiến thức nền tảng. Chỉ cần rèn thêm kỹ năng tính toán số hạt và phân tích thực nghiệm, em sẽ sớm bứt phá lên Hạng Xuất Sắc!'
    };
  } else if (score >= 5.0) {
    return {
      rank: 'ĐẠT',
      subTitle: 'PROFICIENCY PASS • CERTIFIED',
      badgeText: 'HẠNG ĐẠT (5.0 – 6.4 ĐIỂM)',
      colorClass: 'text-emerald-400',
      borderClass: 'border-emerald-400',
      gradientBadge: 'from-emerald-400 via-teal-300 to-emerald-500 text-slate-950',
      sealColor: 'border-emerald-400 bg-emerald-500/20 text-emerald-300',
      glowColor: 'shadow-emerald-500/30',
      praiseTitle: 'Đã Hoàn Thành Mục Tiêu Cơ Bản!',
      motivationQuote: 'Chúc mừng em đã vượt qua bài khảo sát đạt chuẩn. Hãy xem lại phần giải thích chi tiết các câu sai để bồi dưỡng thêm kiến thức cho bài thi sắp tới!'
    };
  } else {
    return {
      rank: 'CHƯA ĐẠT',
      subTitle: 'EFFORT & REINFORCEMENT REQUIRED',
      badgeText: 'CHƯA ĐẠT (< 5.0 ĐIỂM)',
      colorClass: 'text-rose-400',
      borderClass: 'border-rose-400',
      gradientBadge: 'from-rose-400 via-pink-300 to-rose-500 text-slate-950',
      sealColor: 'border-rose-400 bg-rose-500/20 text-rose-300',
      glowColor: 'shadow-rose-500/30',
      praiseTitle: 'Hãy Tự Tin & Cố Gắng Thêm Nhé!',
      motivationQuote: 'Thất bại chỉ là bước đệm để thành công. Hãy đọc lại cẩm nang tóm tắt lý thuyết, lật thẻ Flashcards 5 phút và làm lại đề thi để chinh phục điểm 10 nhé!'
    };
  }
}

export const CertificateOfAchievement: React.FC<CertificateProps> = ({
  quizResult,
  onRetake
}) => {
  const certificateRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const gradeMeta = getGradeClassification(quizResult.score10);

  // Unique Certificate Serial Number
  const certId = `CHEM10-VT-${quizResult.completedAt.replace(/[^0-9]/g, '').slice(-8) || '20261001'}`;

  // Download Certificate as 16:9 Image PNG
  const handleDownloadPNG = async () => {
    if (!certificateRef.current) return;
    try {
      setIsDownloading(true);
      const dataUrl = await toPng(certificateRef.current, {
        quality: 1.0,
        pixelRatio: 2.5, // Ultra crisp high-definition image
      });
      const link = document.createElement('a');
      link.download = `Chung_Nhan_Hoa10_${quizResult.studentName.replace(/\s+/g, '_')}_${gradeMeta.rank}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to export certificate image:', err);
      alert('Đã có lỗi khi xuất ảnh chứng nhận. Bạn có thể sử dụng tính năng In (Ctrl+P) hoặc chụp ảnh màn hình.');
    } finally {
      setIsDownloading(false);
    }
  };

  // Re-trigger celebration
  const handleCelebrateAgain = () => {
    playCorrectSound();
    if (quizResult.score10 >= 7.0) {
      triggerGrandCelebration();
    } else {
      triggerFlowerBurst();
    }
  };

  // Dedicated 16:9 certificate component renderer
  const renderCertificateContent = (isModal: boolean = false) => (
    <div 
      className={`relative w-full aspect-[16/9] bg-gradient-to-br from-slate-950 via-[#07132c] to-[#040d1f] text-white rounded-3xl p-5 sm:p-8 md:p-10 flex flex-col justify-between overflow-hidden shadow-2xl border-4 ${gradeMeta.borderClass} ${gradeMeta.glowColor} print:aspect-[16/9] print:m-0 print:p-6 print:border-4 print:text-black print:bg-white`}
      style={{
        boxShadow: isModal ? '0 25px 60px -15px rgba(0, 0, 0, 0.9)' : undefined
      }}
    >
      {/* Background Decorative Atomic Pattern & Ambient Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* Ornate Double Border & Guilloche Corner Accents */}
      <div className="absolute inset-2 sm:inset-3 md:inset-4 border border-amber-400/40 rounded-2xl pointer-events-none" />
      <div className="absolute inset-3 sm:inset-4 md:inset-5 border border-dashed border-blue-400/30 rounded-xl pointer-events-none" />

      {/* 4 Corner Ornaments */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-5 h-5 border-t-2 border-l-2 border-amber-400 pointer-events-none" />
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 w-5 h-5 border-t-2 border-r-2 border-amber-400 pointer-events-none" />
      <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 w-5 h-5 border-b-2 border-l-2 border-amber-400 pointer-events-none" />
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-5 h-5 border-b-2 border-r-2 border-amber-400 pointer-events-none" />

      {/* ========================================================================= */}
      {/* 1. TOP HEADER SECTION                                                     */}
      {/* ========================================================================= */}
      <div className="relative z-10 flex items-center justify-between border-b border-amber-400/30 pb-2 sm:pb-3.5">
        <div className="flex items-center space-x-2.5 sm:space-x-3.5">
          <div className="w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-orange-500 flex items-center justify-center shadow-lg ring-2 ring-amber-400/60 shrink-0">
            <Atom className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white animate-spin-slow" />
          </div>
          <div>
            <div className="text-[9px] sm:text-[11px] md:text-xs font-black uppercase tracking-widest text-blue-300 flex items-center gap-1.5">
              <span>HỆ THỐNG GIA SƯ HÓA HỌC LỚP 10</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline text-orange-400">GDPT 2018</span>
            </div>
            <div className="text-[10px] sm:text-xs md:text-sm font-bold text-slate-300">
              Bộ Sách Kết Nối Tri Thức Với Cuộc Sống
            </div>
          </div>
        </div>

        {/* Certificate Serial & Author Badge */}
        <div className="text-right">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-500/20 border border-orange-400/50 text-[9px] sm:text-[10px] md:text-xs font-bold text-orange-300 shadow-sm">
            <GraduationCap className="w-3 h-3" />
            <span>Tác giả: Vương Thảo</span>
          </div>
          <div className="text-[8px] sm:text-[9px] md:text-[10px] font-mono text-slate-400 mt-0.5">
            MÃ SỐ: <span className="text-amber-300 font-bold">{certId}</span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MAIN CENTER BODY (TITLE, STUDENT NAME, RANK, SCORE)                    */}
      {/* ========================================================================= */}
      <div className="relative z-10 text-center my-auto py-1 sm:py-2 space-y-1.5 sm:space-y-2 md:space-y-3">
        {/* Certificate Headline */}
        <div className="space-y-0.5">
          <div className="text-[9px] sm:text-[11px] md:text-xs font-extrabold uppercase tracking-[0.25em] text-amber-300">
            ★ GIẤY CHỨNG NHẬN THÀNH TÍCH HỌC TẬP ★
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase drop-shadow-lg font-serif">
            CHỨNG NHẬN NĂNG LỰC
          </h2>
          <div className="text-[8px] sm:text-[10px] md:text-xs tracking-widest text-slate-400 font-mono">
            {gradeMeta.subTitle}
          </div>
        </div>

        {/* Recipient Introduction */}
        <div className="text-[10px] sm:text-xs md:text-sm text-slate-300 italic">
          Trân trọng chứng nhận và biểu dương học sinh:
        </div>

        {/* Student Name Display */}
        <div className="relative inline-block px-6 sm:px-10 py-1 sm:py-2">
          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          <h3 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-black text-amber-300 tracking-wide font-sans drop-shadow-md">
            {quizResult.studentName}
          </h3>
          <div className="text-[10px] sm:text-xs md:text-sm font-bold text-orange-400 mt-0.5">
            LỚP: {quizResult.className} • TRƯỜNG THPT
          </div>
        </div>

        {/* Exam Information & Rank Box */}
        <div className="max-w-2xl mx-auto text-[9px] sm:text-[11px] md:text-xs text-slate-200 leading-relaxed px-2">
          Đã xuất sắc hoàn thành bài khảo sát năng lực kiến thức{' '}
          <strong className="text-white">"{quizResult.lessonTitle}"</strong> ({quizResult.difficultyTitle}) với kết quả được ghi nhận chính thức:
        </div>

        {/* Performance Highlighting Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pt-1">
          {/* Classification Badge */}
          <div className={`px-3 sm:px-5 py-1 sm:py-1.5 rounded-full bg-gradient-to-r ${gradeMeta.gradientBadge} font-black text-[11px] sm:text-sm md:text-base tracking-wider uppercase shadow-lg ring-2 ring-white/40 flex items-center gap-1.5`}>
            <Award className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            <span>XẾP LOẠI: {gradeMeta.rank}</span>
          </div>

          {/* Score Pill */}
          <div className="px-3 sm:px-4 py-1 rounded-full bg-slate-900/90 border border-amber-400/50 text-white font-mono font-black text-[11px] sm:text-sm shadow-md flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-current" />
            <span>ĐIỂM: <strong className="text-amber-300 text-sm sm:text-base">{quizResult.score10}</strong> / 10.0</span>
          </div>

          {/* Accuracy & Correct Answers */}
          <div className="px-3 sm:px-4 py-1 rounded-full bg-slate-900/90 border border-blue-400/50 text-white text-[10px] sm:text-xs font-semibold shadow-md flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Đúng: <strong>{quizResult.correctAnswers}/{quizResult.totalQuestions} câu</strong> ({Math.round((quizResult.correctAnswers / quizResult.totalQuestions) * 100)}%)</span>
          </div>
        </div>

        {/* Motivational Citation */}
        <div className="max-w-xl mx-auto pt-1">
          <p className="text-[8px] sm:text-[10px] md:text-xs text-slate-300 italic font-medium leading-tight">
            "{gradeMeta.motivationQuote}"
          </p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. FOOTER SIGNATURES & OFFICIAL VERIFIED SEAL                             */}
      {/* ========================================================================= */}
      <div className="relative z-10 flex items-end justify-between border-t border-amber-400/30 pt-2 sm:pt-3">
        {/* Left: Issue Date & System Certification */}
        <div className="text-left space-y-0.5">
          <div className="text-[8px] sm:text-[9px] md:text-[10px] text-slate-400 flex items-center gap-1">
            <Calendar className="w-3 h-3 text-orange-400" />
            <span>Ngày hoàn thành: <strong className="text-slate-200 font-mono">{quizResult.completedAt}</strong></span>
          </div>
          <div className="text-[8px] sm:text-[9px] md:text-[10px] text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>Bảo chứng bởi: <strong className="text-slate-200">Gia sư Hóa học 10</strong></span>
          </div>
        </div>

        {/* Center: Official Gold/Color Embossed Seal (Tỉ lệ 16:9 sắc nét) */}
        <div className="flex flex-col items-center">
          <div className={`w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full border-2 border-dashed ${gradeMeta.sealColor} flex flex-col items-center justify-center p-1 text-center shadow-lg relative shrink-0`}>
            <div className="absolute inset-1 rounded-full border border-amber-400/40 pointer-events-none" />
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-amber-300 animate-pulse" />
            <div className="text-[6px] sm:text-[7px] md:text-[8px] font-black uppercase tracking-tighter leading-tight mt-0.5">
              CHỨNG NHẬN
            </div>
            <div className="text-[7px] sm:text-[9px] md:text-[10px] font-black text-amber-300 uppercase leading-none">
              {gradeMeta.rank}
            </div>
            <div className="text-[5px] sm:text-[6px] md:text-[7px] font-mono text-slate-300 mt-0.5">
              VERIFIED
            </div>
          </div>
        </div>

        {/* Right: Tutor Signature */}
        <div className="text-right space-y-0.5">
          <div className="text-[8px] sm:text-[9px] md:text-[10px] text-slate-400 font-semibold">
            GIA SƯ CHUYÊN MÔN
          </div>
          <div className="font-serif italic text-base sm:text-xl md:text-2xl text-amber-300 tracking-wider font-bold leading-none py-0.5">
            Vương Thảo
          </div>
          <div className="text-[8px] sm:text-[9px] md:text-[10px] text-orange-400 font-black tracking-wide">
            ThS. VƯƠNG THẢO
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Top Trophy Banner & Motivational Header */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-blue-600 rounded-3xl p-6 sm:p-7 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-amber-300/40">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center ring-2 ring-white/40 shrink-0 shadow-lg">
            <Award className="w-8 h-8 text-yellow-300 animate-bounce" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase px-2.5 py-0.5 rounded-full bg-slate-950/40 text-amber-200 border border-white/20">
                CHỨNG NHẬN ĐỘC BẢN 16:9
              </span>
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-white text-slate-950 shadow-sm">
                XẾP LOẠI: {gradeMeta.rank}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
              {gradeMeta.praiseTitle}
            </h3>
            <p className="text-xs sm:text-sm text-amber-100 font-medium">
              Chứng nhận chính thức được thiết kế chuẩn tỉ lệ 16:9 bắt mắt, vinh danh nỗ lực học tập của em!
            </p>
          </div>
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-stretch sm:self-auto">
          <button
            onClick={() => exportSingleQuizToExcel(quizResult)}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm border border-emerald-400/50 shadow-lg flex items-center justify-center gap-2 transition cursor-pointer"
            title="Tải bảng điểm và bài làm chi tiết ra file Excel (.xlsx)"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Tải File Excel (.xlsx)</span>
          </button>

          <button
            onClick={handleDownloadPNG}
            disabled={isDownloading}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-2xl bg-slate-950 hover:bg-slate-900 text-amber-300 hover:text-amber-200 font-black text-xs sm:text-sm border border-amber-400/50 shadow-lg flex items-center justify-center gap-2 transition cursor-pointer"
            title="Lưu ảnh chất lượng cao để khoe phụ huynh, bạn bè hoặc nộp cho giáo viên"
          >
            <Download className="w-4 h-4" />
            <span>{isDownloading ? 'Đang xuất ảnh...' : 'Tải Ảnh 16:9 (PNG)'}</span>
          </button>

          <button
            onClick={() => setIsFullscreen(true)}
            className="p-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs border border-white/30 transition cursor-pointer shadow"
            title="Phóng to toàn màn hình xem chứng nhận 16:9"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          <button
            onClick={handleCelebrateAgain}
            className="p-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition cursor-pointer shadow-md"
            title="Bắn pháo hoa và phát lại âm thanh chúc mừng"
          >
            <PartyPopper className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main 16:9 Certificate Preview Container */}
      <div className="bg-slate-900/90 rounded-3xl p-4 sm:p-6 md:p-8 border border-blue-500/30 shadow-2xl space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
          <span className="font-bold flex items-center gap-1.5 text-slate-300">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Bản xem trước Giấy Chứng Nhận Tỉ Lệ 16:9 (Chuẩn Độ Phân Giải Cao):
          </span>
          <span className="font-mono text-[11px] bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
            Aspect Ratio 16:9
          </span>
        </div>

        {/* The Capture Reference Container */}
        <div ref={certificateRef} className="w-full max-w-5xl mx-auto">
          {renderCertificateContent(false)}
        </div>

        {/* Bottom Helper Instructions & Classification Guidelines Reference */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5 pt-4 text-center">
          <div className={`p-2.5 rounded-xl border text-[11px] font-bold ${quizResult.score10 >= 9.0 ? 'bg-amber-950/80 border-amber-400 text-amber-300 ring-2 ring-amber-400/50' : 'bg-slate-800/60 border-slate-700 text-slate-400'}`}>
            <div className="text-xs font-black">XUẤT SẮC</div>
            <div>Từ 9.0 trở lên</div>
          </div>
          <div className={`p-2.5 rounded-xl border text-[11px] font-bold ${quizResult.score10 >= 8.0 && quizResult.score10 < 9.0 ? 'bg-blue-950/80 border-blue-400 text-blue-300 ring-2 ring-blue-400/50' : 'bg-slate-800/60 border-slate-700 text-slate-400'}`}>
            <div className="text-xs font-black">TỐT</div>
            <div>Từ 8.0 – 8.9 điểm</div>
          </div>
          <div className={`p-2.5 rounded-xl border text-[11px] font-bold ${quizResult.score10 >= 6.5 && quizResult.score10 < 8.0 ? 'bg-orange-950/80 border-orange-400 text-orange-300 ring-2 ring-orange-400/50' : 'bg-slate-800/60 border-slate-700 text-slate-400'}`}>
            <div className="text-xs font-black">KHÁ</div>
            <div>Từ 6.5 – 7.9 điểm</div>
          </div>
          <div className={`p-2.5 rounded-xl border text-[11px] font-bold ${quizResult.score10 >= 5.0 && quizResult.score10 < 6.5 ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300 ring-2 ring-emerald-400/50' : 'bg-slate-800/60 border-slate-700 text-slate-400'}`}>
            <div className="text-xs font-black">ĐẠT</div>
            <div>Từ 5.0 – 6.4 điểm</div>
          </div>
          <div className={`p-2.5 rounded-xl border text-[11px] font-bold ${quizResult.score10 < 5.0 ? 'bg-rose-950/80 border-rose-400 text-rose-300 ring-2 ring-rose-400/50' : 'bg-slate-800/60 border-slate-700 text-slate-400'}`}>
            <div className="text-xs font-black">CHƯA ĐẠT</div>
            <div>Dưới 5.0 điểm</div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal (Tỉ lệ 16:9 Toàn Màn Hình) */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8 animate-fadeIn">
          <div className="w-full max-w-6xl flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-amber-300 text-sm font-black">
              <Award className="w-5 h-5" />
              <span>CHỨNG NHẬN NĂNG LỰC HÓA HỌC 10 (16:9 TOÀN MÀN HÌNH)</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleDownloadPNG}
                className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-black flex items-center gap-1.5 transition cursor-pointer hover:bg-amber-300 shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Tải Ảnh PNG</span>
              </button>
              <button
                onClick={() => setIsFullscreen(false)}
                className="p-2 rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition cursor-pointer"
                title="Đóng chế độ toàn màn hình"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="w-full max-w-5xl">
            {renderCertificateContent(true)}
          </div>
        </div>
      )}
    </div>
  );
};
