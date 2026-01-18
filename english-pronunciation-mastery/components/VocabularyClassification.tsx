
import React, { useState, useEffect } from 'react';
import { VOCAB_WORDS, getWordCategory } from '../constants';
import { PronunciationType } from '../types';

interface Props {
  onFinish: (score: number) => void;
}

const VocabularyClassification: React.FC<Props> = ({ onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [lastResult, setLastResult] = useState<'correct' | 'incorrect' | null>(null);

  const currentWord = VOCAB_WORDS[currentIdx];
  const progress = ((currentIdx + 1) / VOCAB_WORDS.length) * 100;

  const handleClassification = (type: PronunciationType) => {
    const correctType = getWordCategory(currentWord);
    const isCorrect = type === correctType;
    
    if (isCorrect) setCorrectCount(prev => prev + 1);
    setLastResult(isCorrect ? 'correct' : 'incorrect');

    // Automatically move to next after short delay for better UX
    setTimeout(() => {
      setLastResult(null);
      if (currentIdx < VOCAB_WORDS.length - 1) {
        setCurrentIdx(prev => prev + 1);
      } else {
        onFinish(correctCount + (isCorrect ? 1 : 0));
      }
    }, 400);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow-md p-8 border border-slate-100 text-center">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-slate-500 uppercase tracking-wider text-sm">Phần 2: Phân loại từ</h3>
          <span className="text-indigo-600 font-bold">{currentIdx + 1} / {VOCAB_WORDS.length}</span>
        </div>

        <div className="w-full bg-slate-100 h-2 rounded-full mb-12">
          <div 
            className="bg-indigo-600 h-2 rounded-full transition-all duration-300" 
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mb-12 relative h-32 flex items-center justify-center">
          <div className={`text-5xl font-bold transition-all transform ${lastResult === 'correct' ? 'text-emerald-500 scale-110' : lastResult === 'incorrect' ? 'text-rose-500 animate-shake' : 'text-slate-800'}`}>
            {currentWord}
          </div>
          
          {lastResult && (
            <div className={`absolute top-0 right-0 font-bold text-sm px-3 py-1 rounded-full ${lastResult === 'correct' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
              {lastResult === 'correct' ? 'Chính xác!' : 'Sai rồi!'}
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {(['/s/', '/iz/', '/z/'] as PronunciationType[]).map((type) => (
            <button
              key={type}
              onClick={() => handleClassification(type)}
              disabled={lastResult !== null}
              className="py-6 bg-white border-2 border-slate-200 hover:border-indigo-600 hover:bg-indigo-50 text-slate-700 rounded-2xl font-bold text-2xl transition-all shadow-sm active:bg-indigo-100"
            >
              {type}
            </button>
          ))}
        </div>
        
        <p className="mt-8 text-slate-500 text-sm italic">
          Gợi ý: Chọn cột phát âm tương ứng với từ hiển thị bên trên.
        </p>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default VocabularyClassification;
