import React, { useState, useEffect, useMemo } from 'react';
import { QUIZ_QUESTIONS, FLASHCARDS_LIST, LESSONS_METADATA, DIFFICULTIES_METADATA } from '../data/quizData';
import { QuizQuestion, StudentProfile, QuizConfig, QuizResult } from '../types';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Lightbulb, 
  Clock, 
  User, 
  GraduationCap, 
  Layers, 
  Filter, 
  Play, 
  Printer, 
  Check, 
  Flame, 
  BookOpen, 
  Volume2,
  VolumeX,
  BookmarkCheck,
  FileCheck,
  Zap,
  HelpCircle,
  Trophy,
  PartyPopper,
  FileSpreadsheet,
  History
} from 'lucide-react';
import { playCorrectSound, playIncorrectEncouragementSound, toggleSound, isSoundEnabled } from '../utils/soundEffects';
import { triggerFlowerBurst, triggerGrandCelebration } from '../utils/confettiEffects';
import { CertificateOfAchievement, getGradeClassification } from './CertificateOfAchievement';
import { saveQuizResultToHistory } from '../utils/historyStorage';
import { exportSingleQuizToExcel, exportAllHistoryToExcel } from '../utils/excelExporter';
import { QuizHistorySection } from './QuizHistorySection';

interface QuizFlashcardSectionProps {
  studentProfile: StudentProfile;
  setStudentProfile: (profile: StudentProfile) => void;
  onNavigateToHistory?: () => void;
}

export const QuizFlashcardSection: React.FC<QuizFlashcardSectionProps> = ({
  studentProfile,
  setStudentProfile,
  onNavigateToHistory
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'config' | 'quiz' | 'result' | 'flashcards' | 'history'>('config');
  const [soundActive, setSoundActive] = useState<boolean>(true);

  // Configuration State
  const [config, setConfig] = useState<QuizConfig & { mode: 'instant' | 'exam' }>({
    studentName: studentProfile.name || 'Nguyễn Văn A',
    className: studentProfile.className || '10A1',
    selectedLesson: 'all',
    selectedDifficulty: 'all',
    questionCount: 15,
    mode: 'instant', // 'instant': Phản hồi & Tung hoa tức thì; 'exam': Thi tính giờ nộp bài
  });

  // Keep student profile synced
  useEffect(() => {
    if (studentProfile.name && studentProfile.name !== config.studentName) {
      setConfig(prev => ({ ...prev, studentName: studentProfile.name, className: studentProfile.className }));
    }
  }, [studentProfile]);

  // Active Quiz State
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<{ [qId: number]: number }>({});
  const [answeredState, setAnsweredState] = useState<{ [qId: number]: { isCorrect: boolean; feedbackMsg: string } }>({});
  const [markedForReview, setMarkedForReview] = useState<{ [qId: number]: boolean }>({});
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  // Result State
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'correct' | 'incorrect'>('all');

  // Flashcards State
  const [currentCardIdx, setCurrentCardIdx] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [selectedCardCategory, setSelectedCardCategory] = useState<string>('all');
  const [masteredCards, setMasteredCards] = useState<{ [id: number]: boolean }>({});

  // Timer Effect
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && activeSubTab === 'quiz') {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, activeSubTab]);

  // Toggle Sound handler
  const handleToggleSound = () => {
    const nextState = toggleSound();
    setSoundActive(nextState);
  };

  // Format time (mm:ss)
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Start a new Quiz based on configuration
  const handleStartQuiz = () => {
    const finalName = config.studentName.trim() || 'Học sinh Hóa 10';
    const finalClass = config.className.trim() || 'Lớp 10';
    setStudentProfile({ name: finalName, className: finalClass });

    // Filter questions
    let pool = [...QUIZ_QUESTIONS];

    if (config.selectedLesson !== 'all') {
      pool = pool.filter(q => q.lessonId === config.selectedLesson);
    }

    if (config.selectedDifficulty !== 'all') {
      pool = pool.filter(q => q.difficulty === config.selectedDifficulty);
    }

    // Shuffle pool
    const shuffled = [...pool].sort(() => Math.random() - 0.5);

    // Limit count to chosen questionCount (max 30)
    const targetCount = Math.min(config.questionCount, shuffled.length, 30);
    const selected = shuffled.slice(0, targetCount);

    if (selected.length === 0) {
      alert('Không tìm thấy câu hỏi phù hợp với bộ lọc hiện tại. Vui lòng chọn lại!');
      return;
    }

    setActiveQuestions(selected);
    setCurrentQuestionIdx(0);
    setUserAnswers({});
    setAnsweredState({});
    setMarkedForReview({});
    setTimerSeconds(0);
    setIsTimerRunning(true);
    setActiveSubTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Select option handler with Sound & Confetti feedback
  const handleSelectOption = (questionId: number, optionIdx: number) => {
    const currentQ = activeQuestions.find(q => q.id === questionId) || activeQuestions[currentQuestionIdx];
    const isCorrect = currentQ.correctIndex === optionIdx;

    setUserAnswers(prev => ({
      ...prev,
      [questionId]: optionIdx
    }));

    setAnsweredState(prev => ({
      ...prev,
      [questionId]: {
        isCorrect,
        feedbackMsg: isCorrect 
          ? '🎉 CHÍNH XÁC! Em đã chọn đáp án hoàn toàn chuẩn xác!' 
          : '🌱 CỐ LÊN EM NHÉ! Đáp án chưa đúng, hãy xem phân tích giải thích để khắc phục!'
      }
    }));

    // Trigger Audio & Visual Effects
    if (isCorrect) {
      playCorrectSound(); // Âm thanh chúc mừng mạnh mẽ, hoành tráng
      triggerFlowerBurst(); // Tung bông tung hoa rực rỡ sắc màu
    } else {
      playIncorrectEncouragementSound(); // Âm thanh nhẹ nhàng khích lệ
    }
  };

  const toggleMarkForReview = (questionId: number) => {
    setMarkedForReview(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  // Submit quiz and calculate result
  const handleSubmitQuiz = () => {
    const unansweredCount = activeQuestions.filter(q => userAnswers[q.id] === undefined).length;
    
    if (unansweredCount > 0) {
      const confirmSubmit = window.confirm(
        `Bạn còn ${unansweredCount} câu chưa trả lời. Bạn có chắc chắn muốn nộp bài ngay bây giờ không?`
      );
      if (!confirmSubmit) return;
    }

    setIsTimerRunning(false);

    // Calculate score
    let correctCount = 0;
    activeQuestions.forEach(q => {
      if (userAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });

    const score10 = Number(((correctCount / activeQuestions.length) * 10).toFixed(1));

    const lessonObj = LESSONS_METADATA.find(l => l.id === config.selectedLesson);
    const diffObj = DIFFICULTIES_METADATA.find(d => d.id === config.selectedDifficulty);

    const result: QuizResult = {
      id: `VT-${Date.now().toString().slice(-6)}`,
      studentName: config.studentName.trim() || 'Học sinh Hóa 10',
      className: config.className.trim() || 'Lớp 10',
      lessonTitle: lessonObj ? lessonObj.title : 'Chương 1: Cấu tạo nguyên tử',
      difficultyTitle: diffObj ? diffObj.label : 'Tổng hợp 3 mức độ',
      totalQuestions: activeQuestions.length,
      correctAnswers: correctCount,
      score10,
      timeSpentSeconds: timerSeconds,
      completedAt: new Date().toLocaleString('vi-VN'),
      userAnswers: { ...userAnswers },
      questions: [...activeQuestions],
    };

    // Automatically persist to test history
    const savedRecord = saveQuizResultToHistory(result);
    setQuizResult(savedRecord);
    setActiveSubTab('result');

    // Victory celebration sounds & grand confetti
    if (score10 >= 7.0) {
      playCorrectSound();
      triggerGrandCelebration();
    } else {
      playIncorrectEncouragementSound();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Tutor's evaluation based on score
  const getTutorRemarks = (score: number) => {
    if (score >= 9.0) {
      return {
        grade: 'XUẤT SẮC',
        color: 'text-amber-400',
        bgColor: 'bg-amber-950/60 border-amber-700/60',
        comment: 'Tuyệt vời! Em đã nắm cực kỳ vững chắc toàn bộ kiến thức về cấu tạo nguyên tử, bản chất các hạt p-n-e, quy tắc khối lượng và số khối. Hãy tiếp tục phát huy phong độ này ở các bài tiếp theo nhé!',
        tips: 'Mẹo ôn tiếp: Luyện thêm các bài tập tính khối lượng nguyên tử trung bình nâng cao và cấu hình electron của ion kim loại chuyển tiếp.'
      };
    } else if (score >= 8.0) {
      return {
        grade: 'TỐT',
        color: 'text-blue-400',
        bgColor: 'bg-blue-950/60 border-blue-700/60',
        comment: 'Rất tốt! Em hiểu sâu sắc các hiện tượng thực nghiệm của Rutherford, Thomson và vận dụng giải nhanh hệ thức A = Z + N.',
        tips: 'Mẹo ôn tiếp: Chú ý kỹ các câu hỏi về đơn vị amu, cách đổi đơn vị kích thước siêu vi (pm, Å, nm) để không bị mất điểm sót.'
      };
    } else if (score >= 6.5) {
      return {
        grade: 'KHÁ',
        color: 'text-orange-400',
        bgColor: 'bg-orange-950/60 border-orange-700/60',
        comment: 'Khá tốt! Em đã nắm được các khái niệm nền tảng nhưng cần rèn thêm về phần tính toán số hạt và phân tích thí nghiệm chuyên sâu.',
        tips: 'Mẹo ôn tiếp: Xem lại mục Tổng Quan Lý Thuyết và thực hành thêm với Thí nghiệm Rutherford ảo trên app.'
      };
    } else if (score >= 5.0) {
      return {
        grade: 'ĐẠT',
        color: 'text-emerald-400',
        bgColor: 'bg-emerald-950/60 border-emerald-700/60',
        comment: 'Em đã đạt yêu cầu cơ bản về kiến thức hạt nhân và lớp vỏ nguyên tử. Hãy củng cố thêm các công thức để đạt điểm cao hơn.',
        tips: 'Mẹo ôn tiếp: Đọc kĩ mục Cẩm nang tóm tắt 1 trang và lật thẻ Flashcards 5 phút mỗi ngày.'
      };
    } else {
      return {
        grade: 'CHƯA ĐẠT',
        color: 'text-rose-400',
        bgColor: 'bg-rose-950/60 border-rose-700/60',
        comment: 'Em chưa đạt yêu cầu của bài khảo sát. Đừng nản lòng nhé, hãy ôn lại lý thuyết trọng tâm và làm lại đề thi để tiến bộ vượt bậc!',
        tips: 'Mẹo ôn tiếp: Đọc kĩ mục Tổng quan lý thuyết, thực hành thí nghiệm mô phỏng và lật Flashcards 10 phút trước khi làm lại đề.'
      };
    }
  };

  // Filtered flashcards
  const filteredFlashcards = useMemo(() => {
    if (selectedCardCategory === 'all') return FLASHCARDS_LIST;
    return FLASHCARDS_LIST.filter(c => c.category.includes(selectedCardCategory));
  }, [selectedCardCategory]);

  const currentCard = filteredFlashcards[currentCardIdx] || FLASHCARDS_LIST[0];

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner with Author & App Info - Bright Blue & Orange Theme */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-orange-600 rounded-3xl p-6 sm:p-8 text-white shadow-2xl border border-blue-400/30 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-72 h-72 bg-blue-400/20 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-black uppercase tracking-wider backdrop-blur-sm border border-white/30 shadow-sm">
                <Award className="w-3.5 h-3.5 text-yellow-300" /> GIA SƯ HÓA HỌC LỚP 10
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-black uppercase tracking-wider border border-orange-300 shadow-md">
                <User className="w-3.5 h-3.5" /> TÁC GIẢ: VƯƠNG THẢO
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5 fill-current" /> ÂM THANH & TUNG HOA
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-md">
              Hệ Thống Ôn Tập & Khảo Sát Năng Lực Hóa 10
            </h2>
            <p className="text-blue-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Trang bị âm thanh chúc mừng hoành tráng và pháo hoa rực rỡ khi trả lời đúng, kèm âm thanh nhẹ nhàng khích lệ khi trả lời sai. Tùy chọn bài học, mức độ và tối đa 30 câu hỏi chuẩn GDPT.
            </p>
          </div>

          {/* Sub Tab Switcher & Sound Control */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 self-start md:self-auto shrink-0">
            {/* Sound Toggle */}
            <button
              onClick={handleToggleSound}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md ${
                soundActive 
                  ? 'bg-amber-400 text-slate-950 hover:bg-amber-300' 
                  : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
              }`}
              title={soundActive ? 'Âm thanh đang BẬT (Nhấp để tắt)' : 'Âm thanh đang TẮT (Nhấp để bật)'}
            >
              {soundActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{soundActive ? 'Âm thanh: BẬT' : 'Âm thanh: TẮT'}</span>
            </button>

            {/* Sub Tab Buttons */}
            <div className="flex bg-slate-900/90 p-1.5 rounded-2xl border border-blue-400/40 shadow-xl">
              <button
                onClick={() => setActiveSubTab('config')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeSubTab === 'config' || activeSubTab === 'quiz' || activeSubTab === 'result'
                    ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Luyện Thi Trắc Nghiệm
              </button>
              <button
                onClick={() => {
                  setActiveSubTab('flashcards');
                  setCurrentCardIdx(0);
                  setIsFlipped(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeSubTab === 'flashcards'
                    ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Thẻ Ghi Nhớ Flashcards
              </button>
              <button
                onClick={() => setActiveSubTab('history')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeSubTab === 'history'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md'
                    : 'text-emerald-400 hover:text-white'
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Lịch Sử & Xuất Excel</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. CONFIGURATION VIEW (Ô NHẬP TÊN, LỚP, CHỌN BÀI, MỨC ĐỘ, SỐ LƯỢNG)       */}
      {/* ========================================================================= */}
      {activeSubTab === 'config' && (
        <div className="bg-slate-800/95 rounded-3xl p-6 sm:p-8 shadow-2xl border border-blue-500/30 space-y-8">
          <div className="border-b border-slate-700/80 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-black text-white flex items-center gap-2.5">
                <Filter className="w-5 h-5 text-orange-400" />
                Thiết Lập Thông Tin Học Sinh & Cấu Hình Đề Thi
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Điền họ tên, lớp học, chọn bài ôn tập, mức độ nhận thức và số câu hỏi theo mong muốn của em.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-xl bg-orange-500/20 text-orange-300 border border-orange-500/40">
                Ngân hàng: {QUIZ_QUESTIONS.length} câu hỏi chuẩn
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column: Student Information Inputs & Lesson */}
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-blue-500/30 space-y-4 shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-black text-orange-400">
                    <User className="w-4 h-4" />
                    <h4>Thông Tin Học Sinh</h4>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-blue-600/30 text-blue-300 border border-blue-500/40">
                    Bắt buộc
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-200 mb-1.5">
                      Họ và tên học sinh: <span className="text-orange-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={config.studentName}
                      onChange={(e) => setConfig({ ...config, studentName: e.target.value })}
                      placeholder="Ví dụ: Nguyễn Thị Mai Anh"
                      className="w-full px-4 py-2.5 bg-slate-800 rounded-xl border border-blue-400/40 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 font-semibold placeholder:text-slate-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-200 mb-1.5">
                      Lớp học: <span className="text-orange-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={config.className}
                      onChange={(e) => setConfig({ ...config, className: e.target.value })}
                      placeholder="Ví dụ: 10A1, 10 Hóa, 10 Chuyên..."
                      className="w-full px-4 py-2.5 bg-slate-800 rounded-xl border border-blue-400/40 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 font-semibold placeholder:text-slate-500"
                    />
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1">
                  <GraduationCap className="w-3.5 h-3.5 text-orange-400" />
                  <span>Thông tin này sẽ được in trên <strong>Phiếu Kết Quả & Đánh Giá Năng Lực</strong> của em.</span>
                </div>
              </div>

              {/* Lesson Selection */}
              <div className="space-y-3">
                <label className="block text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-400" />
                  1. Chọn Bài Học Cần Ôn Tập:
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {LESSONS_METADATA.map((lesson) => {
                    const isSelected = config.selectedLesson === lesson.id;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => setConfig({ ...config, selectedLesson: lesson.id as any })}
                        className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-r from-blue-700/60 to-blue-900/60 border-orange-400 text-white shadow-lg ring-2 ring-orange-400/50'
                            : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <div className="font-bold text-xs sm:text-sm">{lesson.title}</div>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Difficulty & Question Count & Sound Preview */}
            <div className="space-y-6">
              {/* Difficulty Selection */}
              <div className="space-y-3">
                <label className="block text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-orange-400" />
                  2. Chọn Mức Độ Nhận Thức:
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {DIFFICULTIES_METADATA.map((diff) => {
                    const isSelected = config.selectedDifficulty === diff.id;
                    return (
                      <button
                        key={diff.id}
                        type="button"
                        onClick={() => setConfig({ ...config, selectedDifficulty: diff.id as any })}
                        className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-r from-orange-600/40 to-amber-600/40 border-orange-400 text-white shadow-lg ring-2 ring-orange-400/50'
                            : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-xs sm:text-sm">{diff.label}</div>
                        </div>
                        <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${
                          isSelected ? 'bg-orange-500 text-white shadow' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {diff.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Number of Questions (Max 30) */}
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-blue-500/30 space-y-4 shadow-md">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-orange-400" />
                    3. Số Lượng Câu Hỏi (Tối đa 30 câu):
                  </label>
                  <span className="text-xl font-black text-orange-400 font-mono px-3.5 py-1 rounded-xl bg-orange-950/80 border border-orange-600 shadow-inner">
                    {config.questionCount} Câu
                  </span>
                </div>

                {/* Slider */}
                <input
                  type="range"
                  min={5}
                  max={30}
                  step={5}
                  value={config.questionCount}
                  onChange={(e) => setConfig({ ...config, questionCount: parseInt(e.target.value) || 15 })}
                  className="w-full h-2.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />

                {/* Quick Presets */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {[5, 10, 15, 20, 25, 30].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setConfig({ ...config, questionCount: num })}
                      className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold font-mono transition cursor-pointer ${
                        config.questionCount === num
                          ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black shadow-md'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                      }`}
                    >
                      {num} câu
                    </button>
                  ))}
                </div>

                {/* Audio Experience Test Box */}
                <div className="pt-3 border-t border-slate-700/80 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-300 font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-400" /> Thử hiệu ứng âm thanh:
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playCorrectSound();
                        triggerFlowerBurst();
                      }}
                      className="px-2.5 py-1 rounded-lg bg-blue-600/80 hover:bg-blue-500 text-white text-[11px] font-bold border border-blue-400/40 transition cursor-pointer flex items-center gap-1 shadow"
                    >
                      <span>🎉 Thử Đúng & Tung Hoa</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => playIncorrectEncouragementSound()}
                      className="px-2.5 py-1 rounded-lg bg-orange-600/80 hover:bg-orange-500 text-white text-[11px] font-bold border border-orange-400/40 transition cursor-pointer flex items-center gap-1 shadow"
                    >
                      <span>🌱 Thử Khích Lệ</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action: Start Quiz */}
          <div className="pt-4 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-300 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Gia sư: <strong>Vương Thảo</strong> • Đề thi tự động chấm điểm và lập phiếu phân tích chuẩn xác.</span>
            </div>

            <button
              onClick={handleStartQuiz}
              className="w-full sm:w-auto px-9 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-orange-500 hover:from-blue-500 hover:to-orange-400 text-white font-black text-sm sm:text-base shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2.5 transition transform hover:-translate-y-0.5 cursor-pointer border border-white/20"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Bắt Đầu Làm Bài Thi ({config.questionCount} Câu)</span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. ACTIVE QUIZ TEST MODE (ĐANG LÀM BÀI VỚI ÂM THANH & TUNG HOA TỨC THÌ)    */}
      {/* ========================================================================= */}
      {activeSubTab === 'quiz' && activeQuestions.length > 0 && (
        <div className="space-y-6">
          {/* Top Bar: Progress, Timer & Profile */}
          <div className="bg-slate-800/95 rounded-2xl p-4 sm:p-5 border border-blue-500/30 flex flex-wrap items-center justify-between gap-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-orange-500 flex items-center justify-center text-white font-black shadow-md">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Thí sinh làm bài:</div>
                <div className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                  <span>{config.studentName}</span>
                  <span className="text-xs px-2 py-0.5 rounded-lg bg-orange-500/20 text-orange-300 border border-orange-500/30">
                    {config.className}
                  </span>
                </div>
              </div>
            </div>

            {/* Timer */}
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-900 border border-blue-500/30 shadow-inner">
              <Clock className="w-4 h-4 text-orange-400 animate-pulse" />
              <span className="text-xs text-slate-300 font-semibold">Thời gian:</span>
              <span className="font-mono text-base font-black text-orange-400">
                {formatTime(timerSeconds)}
              </span>
            </div>

            {/* Sound Quick Toggle & Submit Button */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleToggleSound}
                className={`p-2 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  soundActive 
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md' 
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                }`}
                title={soundActive ? 'Âm thanh: ĐANG BẬT' : 'Âm thanh: ĐANG TẮT'}
              >
                {soundActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <div className="text-right hidden sm:block">
                <div className="text-xs text-slate-400">Đã trả lời:</div>
                <div className="text-xs font-black text-orange-400 font-mono">
                  {Object.keys(userAnswers).length} / {activeQuestions.length} câu
                </div>
              </div>

              <button
                onClick={handleSubmitQuiz}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs sm:text-sm shadow-lg shadow-emerald-600/30 transition cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Nộp Bài Thi</span>
              </button>
            </div>
          </div>

          {/* Question Navigator Grid (1..N) */}
          <div className="bg-slate-800/90 rounded-2xl p-4 border border-blue-500/20 shadow-md">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-black text-slate-200 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-blue-400" />
                Bảng Danh Sách Câu Hỏi:
              </span>
              <div className="flex items-center gap-3 text-[11px] text-slate-300 font-medium">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Đã trả lời
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500" /> Đánh dấu
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" /> Chưa chọn
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-1">
              {activeQuestions.map((q, idx) => {
                const isCurrent = currentQuestionIdx === idx;
                const isAnswered = userAnswers[q.id] !== undefined;
                const isMarked = markedForReview[q.id];

                let btnClass = 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500';
                if (isCurrent) {
                  btnClass = 'ring-2 ring-orange-400 bg-gradient-to-r from-blue-600 to-orange-500 text-white font-black border-orange-400 shadow-md';
                } else if (isMarked) {
                  btnClass = 'bg-orange-950/80 border-orange-500 text-orange-300 font-bold';
                } else if (isAnswered) {
                  btnClass = 'bg-emerald-950/80 border-emerald-500 text-emerald-300 font-bold';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestionIdx(idx)}
                    className={`w-8 h-8 rounded-xl text-xs font-mono border transition flex items-center justify-center cursor-pointer ${btnClass}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Active Question Box */}
          {activeQuestions[currentQuestionIdx] && (() => {
            const currentQ = activeQuestions[currentQuestionIdx];
            const isAnswered = userAnswers[currentQ.id] !== undefined;
            const currentAnswer = userAnswers[currentQ.id];
            const isMarked = markedForReview[currentQ.id];
            const answerState = answeredState[currentQ.id];

            return (
              <div className="bg-slate-800/95 rounded-3xl p-6 sm:p-8 border border-blue-500/30 space-y-6 shadow-2xl">
                {/* Question Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/80 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="px-3.5 py-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-black font-mono shadow">
                      CÂU {currentQuestionIdx + 1} / {activeQuestions.length}
                    </span>
                    <span className="px-2.5 py-1 rounded-xl bg-slate-700 text-slate-200 text-xs font-semibold">
                      {currentQ.lessonName}
                    </span>
                    <span className={`text-xs px-2.5 py-1 rounded-xl font-bold ${
                      currentQ.difficulty === 'Nhận biết'
                        ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-700'
                        : currentQ.difficulty === 'Thông hiểu'
                        ? 'bg-blue-950/90 text-blue-300 border border-blue-700'
                        : 'bg-orange-950/90 text-orange-300 border border-orange-700'
                    }`}>
                      Mức độ: {currentQ.difficulty}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleMarkForReview(currentQ.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                      isMarked
                        ? 'bg-orange-500 text-slate-950 shadow-md'
                        : 'bg-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    <BookmarkCheck className="w-3.5 h-3.5" />
                    <span>{isMarked ? 'Đã Đánh Dấu Xem Lại' : 'Đánh Dấu Xem Lại'}</span>
                  </button>
                </div>

                {/* Question Text */}
                <div className="text-base sm:text-lg font-extrabold text-white leading-relaxed">
                  {currentQ.question}
                </div>

                {/* 4 Options */}
                <div className="space-y-3">
                  {currentQ.options.map((optText, optIdx) => {
                    const isSelected = currentAnswer === optIdx;
                    const isCorrect = optIdx === currentQ.correctIndex;
                    
                    let optionStyle = 'bg-slate-900/70 border-slate-700 text-slate-200 hover:bg-slate-800 hover:border-blue-400';
                    let badgeStyle = 'bg-slate-800 text-slate-400 border border-slate-600';

                    if (isAnswered) {
                      if (isSelected) {
                        if (isCorrect) {
                          optionStyle = 'bg-emerald-950/80 border-emerald-400 text-emerald-100 font-bold ring-2 ring-emerald-500/40 shadow-lg shadow-emerald-900/20';
                          badgeStyle = 'bg-emerald-500 text-slate-950 font-black';
                        } else {
                          optionStyle = 'bg-rose-950/80 border-rose-400 text-rose-100 font-semibold ring-2 ring-rose-500/40';
                          badgeStyle = 'bg-rose-500 text-white font-black';
                        }
                      } else if (isCorrect) {
                        optionStyle = 'bg-emerald-950/40 border-emerald-600/60 text-emerald-300 font-semibold';
                        badgeStyle = 'bg-emerald-600 text-white';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(currentQ.id, optIdx)}
                        className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all flex items-center gap-3 cursor-pointer ${optionStyle}`}
                      >
                        <span className={`w-8 h-8 rounded-xl font-black flex items-center justify-center shrink-0 text-xs font-mono ${badgeStyle}`}>
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="flex-1 leading-relaxed">{optText}</span>
                        {isAnswered && isSelected && isCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Feedback Message & Explanation Box */}
                {isAnswered && answerState && (
                  <div className={`p-4 sm:p-5 rounded-2xl border transition-all animate-fadeIn space-y-2.5 ${
                    answerState.isCorrect
                      ? 'bg-gradient-to-r from-emerald-950/90 to-teal-950/90 border-emerald-500/70 text-emerald-100 shadow-xl'
                      : 'bg-gradient-to-r from-orange-950/90 to-amber-950/90 border-orange-500/70 text-orange-100 shadow-xl'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="font-black text-sm flex items-center gap-2">
                        {answerState.isCorrect ? (
                          <>
                            <PartyPopper className="w-5 h-5 text-yellow-300 animate-bounce" />
                            <span className="text-emerald-300">{answerState.feedbackMsg}</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-5 h-5 text-orange-300" />
                            <span className="text-orange-300">{answerState.feedbackMsg}</span>
                          </>
                        )}
                      </div>

                      {answerState.isCorrect && (
                        <button
                          type="button"
                          onClick={() => {
                            playCorrectSound();
                            triggerFlowerBurst();
                          }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600/80 hover:bg-emerald-500 text-white text-[11px] font-bold transition cursor-pointer shadow"
                        >
                          🎊 Bắn Thêm Hoa!
                        </button>
                      )}
                    </div>

                    <div className="pt-2 border-t border-white/10 text-xs text-slate-200 leading-relaxed">
                      <strong className="text-white">💡 Lời giải thích từ Gia sư Vương Thảo:</strong> {currentQ.explanation}
                    </div>
                  </div>
                )}

                {/* Navigation Footers */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-700/80">
                  <button
                    onClick={() => setCurrentQuestionIdx(Math.max(0, currentQuestionIdx - 1))}
                    disabled={currentQuestionIdx === 0}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                      currentQuestionIdx === 0
                        ? 'opacity-40 cursor-not-allowed text-slate-500 bg-slate-800'
                        : 'bg-slate-700 hover:bg-slate-600 text-white cursor-pointer'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Câu Trước</span>
                  </button>

                  <span className="text-xs text-slate-400 font-mono">
                    {currentQuestionIdx + 1} / {activeQuestions.length}
                  </span>

                  {currentQuestionIdx < activeQuestions.length - 1 ? (
                    <button
                      onClick={() => setCurrentQuestionIdx(currentQuestionIdx + 1)}
                      className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-500 hover:to-orange-400 text-white transition flex items-center gap-1.5 shadow-md shadow-orange-500/20 cursor-pointer"
                    >
                      <span>Câu Tiếp Theo</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmitQuiz}
                      className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white transition flex items-center gap-1.5 shadow-lg shadow-emerald-600/30 cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Hoàn Thành & Nộp Bài</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. RESULT VIEW & PRINTABLE REPORT CARD (PHIẾU KẾT QUẢ ĐÁNH GIÁ NĂNG LỰC)  */}
      {/* ========================================================================= */}
      {activeSubTab === 'result' && quizResult && (() => {
        const remarks = getTutorRemarks(quizResult.score10);

        // Filtered questions for review
        const reviewQuestions = quizResult.questions.filter(q => {
          const isCorrect = quizResult.userAnswers[q.id] === q.correctIndex;
          if (reviewFilter === 'correct') return isCorrect;
          if (reviewFilter === 'incorrect') return !isCorrect;
          return true;
        });

        return (
          <div className="space-y-8">
            {/* Action Bar (Print, New Quiz) */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-800/95 p-4 rounded-2xl border border-blue-500/30 print:hidden shadow-lg">
              <div className="text-xs text-slate-200">
                Chúc mừng em <strong className="text-orange-400">{quizResult.studentName}</strong> ({quizResult.className}) đã hoàn thành bài thi!
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => exportSingleQuizToExcel(quizResult)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow border border-emerald-400/40"
                  title="Tải bài làm này ra file Excel (.xlsx)"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-200" />
                  <span>Xuất Excel (.xlsx)</span>
                </button>
                <button
                  onClick={() => setActiveSubTab('history')}
                  className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-600 shadow"
                  title="Xem toàn bộ lịch sử các bài làm đã thực hiện"
                >
                  <History className="w-4 h-4 text-orange-400" />
                  <span>Xem Lịch Sử</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-600 shadow"
                  title="In phiếu điểm này hoặc lưu dưới dạng PDF"
                >
                  <Printer className="w-4 h-4 text-orange-400" />
                  <span>In / Lưu PDF</span>
                </button>
                <button
                  onClick={() => setActiveSubTab('config')}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-500 hover:to-orange-400 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-md shadow-orange-500/20"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Làm Đề Khác</span>
                </button>
              </div>
            </div>

            {/* 16:9 Eye-Catching Certificate of Achievement */}
            <CertificateOfAchievement
              quizResult={quizResult}
              onRetake={() => setActiveSubTab('config')}
            />

            {/* Official Report Card (Printable Area) */}
            <div id="printable-quiz-card" className="bg-slate-900 rounded-3xl p-6 sm:p-10 border border-blue-500/30 shadow-2xl space-y-8 print:bg-white print:text-black print:border-none print:shadow-none print:p-2">
              {/* Report Header */}
              <div className="border-b border-slate-800 pb-6 print:border-black flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-blue-300 bg-blue-950/80 px-3 py-1 rounded-full border border-blue-700">
                      GIA SƯ HÓA HỌC LỚP 10
                    </span>
                    <span className="text-xs text-orange-400 font-black">TÁC GIẢ: VƯƠNG THẢO</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white print:text-black">
                    PHIẾU KẾT QUẢ ĐÁNH GIÁ NĂNG LỰC HÓA HỌC 10
                  </h3>
                  <p className="text-xs text-slate-300 print:text-slate-600 mt-1">
                    Nội dung: {quizResult.lessonTitle} • Mức độ: {quizResult.difficultyTitle}
                  </p>
                </div>

                <div className="text-right sm:self-center">
                  <div className="text-xs text-slate-400 print:text-slate-600">Ngày hoàn thành:</div>
                  <div className="text-xs font-mono font-bold text-white print:text-black">{quizResult.completedAt}</div>
                  <div className="text-xs text-slate-400 print:text-slate-600 mt-0.5">
                    Thời gian làm bài: {formatTime(quizResult.timeSpentSeconds)}
                  </div>
                </div>
              </div>

              {/* Student Info Box */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-800/90 p-5 rounded-2xl border border-blue-500/30 print:bg-slate-100 print:text-black">
                <div>
                  <span className="text-xs text-slate-400 print:text-slate-600 block">Họ và tên học sinh:</span>
                  <strong className="text-base text-white print:text-black font-black">{quizResult.studentName}</strong>
                </div>
                <div>
                  <span className="text-xs text-slate-400 print:text-slate-600 block">Lớp học:</span>
                  <strong className="text-base text-orange-400 print:text-orange-700 font-black">{quizResult.className}</strong>
                </div>
                <div>
                  <span className="text-xs text-slate-400 print:text-slate-600 block">Xếp loại kết quả:</span>
                  <strong className={`text-base font-black ${remarks.color} print:text-emerald-700`}>{remarks.grade}</strong>
                </div>
              </div>

              {/* Score Highlight Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-950/90 to-slate-900 border border-blue-600/60 text-center space-y-1 print:border-slate-300 print:bg-white shadow-lg">
                  <span className="text-xs text-blue-300 print:text-slate-600 font-bold uppercase tracking-wider">
                    Điểm Số Thang 10
                  </span>
                  <div className="text-4xl sm:text-5xl font-black text-blue-400 font-mono print:text-blue-900">
                    {quizResult.score10}
                  </div>
                  <span className="text-[11px] text-slate-400 print:text-slate-500">Thang điểm 10.0</span>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-br from-orange-950/90 to-slate-900 border border-orange-600/60 text-center space-y-1 print:border-slate-300 print:bg-white shadow-lg">
                  <span className="text-xs text-orange-300 print:text-slate-600 font-bold uppercase tracking-wider">
                    Số Câu Trả Lời Đúng
                  </span>
                  <div className="text-4xl sm:text-5xl font-black text-orange-400 font-mono print:text-orange-700">
                    {quizResult.correctAnswers} / {quizResult.totalQuestions}
                  </div>
                  <span className="text-[11px] text-slate-400 print:text-slate-500">
                    Độ chính xác: {Math.round((quizResult.correctAnswers / quizResult.totalQuestions) * 100)}%
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 text-center space-y-1 print:border-slate-300 print:bg-white shadow-lg">
                  <span className="text-xs text-slate-300 print:text-slate-600 font-bold uppercase tracking-wider">
                    Thời Gian Làm Bài
                  </span>
                  <div className="text-3xl sm:text-4xl font-black text-amber-400 font-mono print:text-purple-900 pt-1">
                    {formatTime(quizResult.timeSpentSeconds)}
                  </div>
                  <span className="text-[11px] text-slate-400 print:text-slate-500">
                    ~{Math.round(quizResult.timeSpentSeconds / quizResult.totalQuestions)} giây / câu
                  </span>
                </div>
              </div>

              {/* Tutor's Remarks Card */}
              <div className={`p-6 rounded-2xl border ${remarks.bgColor} space-y-3 print:bg-slate-50 print:border-slate-300 shadow-md`}>
                <div className="flex items-center gap-2 text-sm font-bold text-orange-300 print:text-orange-800">
                  <Sparkles className="w-4 h-4" />
                  <span>Lời Nhận Xét & Lộ Trình Từ Gia Sư Vương Thảo:</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 print:text-slate-800 leading-relaxed font-medium">
                  {remarks.comment}
                </p>
                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs text-blue-300 print:text-blue-900 print:bg-white print:border-slate-200">
                  <strong>💡 {remarks.tips}</strong>
                </div>
              </div>
            </div>

            {/* Detailed Question Review Section */}
            <div className="bg-slate-800/95 rounded-3xl p-6 sm:p-8 border border-blue-500/30 space-y-6 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-700/80 pb-4">
                <div>
                  <h4 className="text-lg font-black text-white flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-orange-400" />
                    Xem Lại Chi Tiết Từng Câu Hỏi & Lời Giải Thích
                  </h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Học hỏi từ các câu sai và củng cố phương pháp giải thích chuẩn.
                  </p>
                </div>

                {/* Filter buttons */}
                <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-700 text-xs">
                  <button
                    onClick={() => setReviewFilter('all')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                      reviewFilter === 'all' ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Tất cả ({quizResult.totalQuestions})
                  </button>
                  <button
                    onClick={() => setReviewFilter('correct')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                      reviewFilter === 'correct' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Đúng ({quizResult.correctAnswers})
                  </button>
                  <button
                    onClick={() => setReviewFilter('incorrect')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                      reviewFilter === 'incorrect' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Sai ({quizResult.totalQuestions - quizResult.correctAnswers})
                  </button>
                </div>
              </div>

              {/* Review Question List */}
              <div className="space-y-4">
                {reviewQuestions.map((q) => {
                  const userAnswerIdx = quizResult.userAnswers[q.id];
                  const isCorrect = userAnswerIdx === q.correctIndex;
                  const originalIndex = quizResult.questions.findIndex(item => item.id === q.id) + 1;

                  return (
                    <div
                      key={q.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        isCorrect
                          ? 'bg-slate-900/70 border-emerald-700/50'
                          : 'bg-slate-900/90 border-rose-700/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-white text-xs font-mono font-bold">
                            Câu {originalIndex}
                          </span>
                          <span className="text-xs text-slate-300">
                            {q.lessonName} • Mức độ: <strong className="text-orange-400">{q.difficulty}</strong>
                          </span>
                        </div>

                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-bold bg-emerald-950/60 px-2.5 py-0.5 rounded-lg border border-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Đúng
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs text-rose-400 font-bold bg-rose-950/60 px-2.5 py-0.5 rounded-lg border border-rose-700">
                            <XCircle className="w-3.5 h-3.5" /> Sai
                          </span>
                        )}
                      </div>

                      <h5 className="font-bold text-white text-sm sm:text-base mb-3 leading-relaxed">
                        {q.question}
                      </h5>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs mb-3">
                        {q.options.map((opt, oIdx) => {
                          const isUserPicked = userAnswerIdx === oIdx;
                          const isTrueOption = oIdx === q.correctIndex;

                          let optStyle = 'bg-slate-800/80 border-slate-700 text-slate-400';
                          if (isTrueOption) {
                            optStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold';
                          } else if (isUserPicked && !isCorrect) {
                            optStyle = 'bg-rose-950/80 border-rose-500 text-rose-200 line-through';
                          }

                          return (
                            <div key={oIdx} className={`p-2.5 rounded-xl border flex items-center gap-2 ${optStyle}`}>
                              <span className="font-bold font-mono shrink-0">
                                {String.fromCharCode(65 + oIdx)}.
                              </span>
                              <span>{opt}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Explanation box */}
                      <div className="p-3.5 rounded-xl bg-blue-950/60 border border-blue-800/60 text-xs text-slate-200 space-y-1">
                        <div className="font-bold text-orange-400 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Giải thích chi tiết:</span>
                        </div>
                        <p className="leading-relaxed text-slate-300">{q.explanation}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })()}

      {/* ========================================================================= */}
      {/* 4. FLASHCARDS VIEW (THẺ GHI NHỚ LẬT MẶT)                                 */}
      {/* ========================================================================= */}
      {activeSubTab === 'flashcards' && (
        <div className="bg-slate-800/95 rounded-3xl p-6 sm:p-8 shadow-2xl border border-blue-500/30 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-700/80 pb-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-black uppercase border border-orange-500/40">
                Thẻ Ghi Nhớ Nhanh Hóa 10
              </span>
              <h3 className="text-xl font-black text-white mt-1">
                Lật Thẻ Ôn Kiến Thức Trọng Tâm (Flashcards)
              </h3>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <select
                value={selectedCardCategory}
                onChange={(e) => {
                  setSelectedCardCategory(e.target.value);
                  setCurrentCardIdx(0);
                  setIsFlipped(false);
                }}
                className="px-3 py-2 text-xs bg-slate-900 text-white rounded-xl border border-blue-400/40 focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold cursor-pointer"
              >
                <option value="all">Tất cả chủ đề ({FLASHCARDS_LIST.length} thẻ)</option>
                <option value="Bài 1">Bài 1: Thành phần nguyên tử</option>
                <option value="Bài 2">Bài 2: Đồng vị</option>
                <option value="Bài 3">Bài 3: Cấu hình electron</option>
              </select>
            </div>
          </div>

          {/* Flashcard Box */}
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Chủ đề: <strong className="text-orange-400">{currentCard.category}</strong></span>
              <button
                onClick={() => setShowHint(!showHint)}
                className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 cursor-pointer"
              >
                <Lightbulb className="w-4 h-4" />
                <span>{showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}</span>
              </button>
            </div>

            {showHint && currentCard.hint && (
              <div className="p-3 bg-amber-950/70 border border-amber-500/60 rounded-2xl text-xs text-amber-300 animate-fadeIn">
                <strong>Gợi ý:</strong> {currentCard.hint}
              </div>
            )}

            {/* Card Surface */}
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className={`min-h-[260px] rounded-3xl p-8 flex flex-col justify-center items-center text-center cursor-pointer transition-all duration-300 border shadow-2xl relative select-none ${
                isFlipped
                  ? 'bg-gradient-to-br from-orange-950 via-slate-900 to-blue-950 text-white border-orange-400 ring-2 ring-orange-500/30'
                  : 'bg-gradient-to-br from-slate-900 via-blue-950/60 to-slate-900 text-white border-blue-500/40 hover:border-orange-400'
              }`}
            >
              <span className={`text-[10px] uppercase tracking-widest font-black mb-3 px-3 py-1 rounded-full border shadow-sm ${
                isFlipped 
                  ? 'bg-orange-500 text-slate-950 border-orange-400' 
                  : 'bg-blue-600 text-white border-blue-400'
              }`}>
                {isFlipped ? 'MẶT SAU: ĐÁP ÁN & CÔNG THỨC' : 'MẶT TRƯỚC: CÂU HỎI (NHẤP ĐỂ LẬT)'}
              </span>

              <div className="text-base sm:text-lg font-bold whitespace-pre-line leading-relaxed max-w-lg">
                {isFlipped ? currentCard.back : currentCard.front}
              </div>

              <span className="text-[11px] text-slate-400 mt-4 opacity-75">
                (Nhấp vào thẻ để lật mặt)
              </span>
            </div>

            {/* Flashcard Navigation */}
            <div className="flex justify-between items-center pt-2">
              <button
                onClick={() => {
                  setCurrentCardIdx(Math.max(0, currentCardIdx - 1));
                  setIsFlipped(false);
                  setShowHint(false);
                }}
                disabled={currentCardIdx === 0}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  currentCardIdx === 0
                    ? 'opacity-40 cursor-not-allowed bg-slate-900 text-slate-600'
                    : 'bg-slate-700 hover:bg-slate-600 text-white cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Thẻ Trước</span>
              </button>

              <span className="text-xs font-mono font-bold text-slate-400">
                {currentCardIdx + 1} / {filteredFlashcards.length}
              </span>

              <button
                onClick={() => {
                  setCurrentCardIdx(Math.min(filteredFlashcards.length - 1, currentCardIdx + 1));
                  setIsFlipped(false);
                  setShowHint(false);
                }}
                disabled={currentCardIdx === filteredFlashcards.length - 1}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  currentCardIdx === filteredFlashcards.length - 1
                    ? 'opacity-40 cursor-not-allowed bg-slate-900 text-slate-600'
                    : 'bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-500 hover:to-orange-400 text-white cursor-pointer shadow-md shadow-orange-500/20'
                }`}
              >
                <span>Thẻ Kế Tiếp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. HISTORY & EXCEL EXPORT VIEW                                             */}
      {/* ========================================================================= */}
      {activeSubTab === 'history' && (
        <QuizHistorySection onStartNewQuiz={() => setActiveSubTab('config')} />
      )}
    </div>
  );
};
