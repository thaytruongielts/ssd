
import React, { useState, useMemo } from 'react';
import { AppSection } from './types';
import Header from './components/Header';
import RuleSection from './components/RuleSection';
import MultipleChoice from './components/MultipleChoice';
import VocabularyClassification from './components/VocabularyClassification';
import Results from './components/Results';

const App: React.FC = () => {
  const [section, setSection] = useState<AppSection>(AppSection.INTRO);
  const [mcqScore, setMcqScore] = useState(0);
  const [vocabScore, setVocabScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const navigateTo = (next: AppSection) => {
    setSection(next);
    window.scrollTo(0, 0);
  };

  const handleFinishMCQ = (score: number) => {
    setMcqScore(score);
    navigateTo(AppSection.CLASSIFICATION);
  };

  const handleFinishVocab = (score: number) => {
    setVocabScore(score);
    setIsFinished(true);
    navigateTo(AppSection.RESULTS);
  };

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 mt-8">
        {section === AppSection.INTRO && (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-indigo-50">
            <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Luyện Phát Âm Đuôi -s/-es</h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Chào mừng bạn đến với ứng dụng luyện tập phát âm. Ứng dụng gồm 2 phần: Trắc nghiệm (50 câu) và Phân loại từ vựng (150 từ). Hãy bắt đầu bằng cách ôn lại quy tắc nhé!
            </p>
            <button 
              onClick={() => navigateTo(AppSection.RULES)}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-indigo-200"
            >
              Bắt đầu ngay
            </button>
          </div>
        )}

        {section === AppSection.RULES && (
          <RuleSection onNext={() => navigateTo(AppSection.MCQ)} />
        )}

        {section === AppSection.MCQ && (
          <MultipleChoice onFinish={handleFinishMCQ} />
        )}

        {section === AppSection.CLASSIFICATION && (
          <VocabularyClassification onFinish={handleFinishVocab} />
        )}

        {section === AppSection.RESULTS && (
          <Results mcqScore={mcqScore} vocabScore={vocabScore} onRestart={() => window.location.reload()} />
        )}
      </main>
    </div>
  );
};

export default App;
