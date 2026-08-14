import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { OverviewSection } from './components/OverviewSection';
import { TextbookSolutionsSection } from './components/TextbookSolutionsSection';
import { RutherfordExperiment } from './components/RutherfordExperiment';
import { ThomsonExperiment } from './components/ThomsonExperiment';
import { AtomBuilder } from './components/AtomBuilder';
import { AtomicCalculator } from './components/AtomicCalculator';
import { QuizFlashcardSection } from './components/QuizFlashcardSection';
import { QuizHistorySection } from './components/QuizHistorySection';
import { MindmapSummary } from './components/MindmapSummary';
import { StudentProfile } from './types';
import { FlaskConical, Award, Sparkles, User, BookOpen } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('quiz');
  const [selectedSolutionId, setSelectedSolutionId] = useState<number>(1);
  const [activeLabTab, setActiveLabTab] = useState<'rutherford' | 'thomson'>('rutherford');

  // Student Profile state
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem('gash_chem10_profile');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return { name: 'Nguyễn Văn A', className: '10A1' };
  });

  const handleUpdateProfile = (profile: StudentProfile) => {
    setStudentProfile(profile);
    try {
      localStorage.setItem('gash_chem10_profile', JSON.stringify(profile));
    } catch (e) {
      // ignore
    }
  };

  const handleGoToSolution = (id: number) => {
    setSelectedSolutionId(id);
    setActiveTab('solutions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToSim = () => {
    setActiveTab('simulations');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased flex flex-col selection:bg-orange-500 selection:text-white">
      {/* Top Header with Blue & Orange Theme */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onPrint={handlePrint}
        studentProfile={studentProfile}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Tab 1: Quiz & Revision Center (Trắc nghiệm, Mức độ, Bài học, Học sinh, Lớp học, Âm thanh & Tung hoa) */}
        {activeTab === 'quiz' && (
          <div className="animate-fadeIn">
            <QuizFlashcardSection 
              studentProfile={studentProfile}
              setStudentProfile={handleUpdateProfile}
              onNavigateToHistory={() => setActiveTab('history')}
            />
          </div>
        )}

        {/* Tab: Quiz History & Excel Export */}
        {activeTab === 'history' && (
          <div className="animate-fadeIn">
            <QuizHistorySection 
              onStartNewQuiz={() => setActiveTab('quiz')}
            />
          </div>
        )}

        {/* Tab 2: Overview & Theory */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            <OverviewSection
              onGoToSolution={handleGoToSolution}
              onGoToSim={handleGoToSim}
            />
            <MindmapSummary />
          </div>
        )}

        {/* Tab 3: Textbook Solutions (5 Questions) */}
        {activeTab === 'solutions' && (
          <div className="animate-fadeIn">
            <TextbookSolutionsSection selectedQuestionId={selectedSolutionId} />
          </div>
        )}

        {/* Tab 4: Interactive Simulations */}
        {activeTab === 'simulations' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between bg-slate-800/90 p-2 rounded-2xl border border-blue-500/30 max-w-md mx-auto shadow-lg">
              <button
                onClick={() => setActiveLabTab('rutherford')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                  activeLabTab === 'rutherford'
                    ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <FlaskConical className="w-4 h-4" />
                <span>Thí Nghiệm Rutherford (1911)</span>
              </button>
              <button
                onClick={() => setActiveLabTab('thomson')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                  activeLabTab === 'thomson'
                    ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <FlaskConical className="w-4 h-4" />
                <span>Thí Nghiệm Thomson (1897)</span>
              </button>
            </div>

            {activeLabTab === 'rutherford' ? (
              <RutherfordExperiment />
            ) : (
              <ThomsonExperiment />
            )}
          </div>
        )}

        {/* Tab 5: Interactive 2D Atom Builder */}
        {activeTab === 'atom-model' && (
          <div className="animate-fadeIn">
            <AtomBuilder />
          </div>
        )}

        {/* Tab 6: Calculator & Unit Converter */}
        {activeTab === 'calculator' && (
          <div className="animate-fadeIn">
            <AtomicCalculator />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-black text-slate-200">GIA SƯ HÓA HỌC LỚP 10</span>
            <span>•</span>
            <span className="text-orange-400 font-bold">Tác giả: Vương Thảo</span>
          </div>
          <div className="text-slate-400">
            Chương trình GDPT Hóa Học 10 • Kết nối tri thức với cuộc sống
          </div>
        </div>
      </footer>
    </div>
  );
}
