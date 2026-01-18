
import React, { useState } from 'react';
import { MCQ_DATA } from '../constants';

interface Props {
  onFinish: (score: number) => void;
}

const MultipleChoice: React.FC<Props> = ({ onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const currentQuestion = MCQ_DATA[currentIdx];
  const progress = ((currentIdx + 1) / MCQ_DATA.length) * 100;

  const handleOptionClick = (idx: number) => {
    if (feedback !== null) return;
    
    setSelectedIdx(idx);
    const isCorrect = idx === currentQuestion.correctIndex;
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    if (isCorrect) setCorrectCount(prev => prev + 1);
  };

  const handleNext = () => {
    if (currentIdx < MCQ_DATA.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedIdx(null);
      setFeedback(null);
    } else {
      onFinish(correctCount);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-slate-500 uppercase tracking-wider text-sm">Phần 1: Trắc nghiệm</h3>
          <span className="text-indigo-600 font-bold">{currentIdx + 1} / {MCQ_DATA.length}</span>
        </div>

        <div className="w-full bg-slate-100 h-2 rounded-full mb-8">
          <div 
            className="bg-indigo-600 h-2 rounded-full transition-all duration-300" 
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-xl font-medium text-slate-800 mb-8">
          Chọn từ có phần đuôi <span className="text-indigo-600 font-bold">-s/-es</span> phát âm khác các từ còn lại:
        </p>

        <div className="grid gap-3">
          {currentQuestion.options.map((option, idx) => {
            let btnClass = "w-full p-4 text-left rounded-xl border-2 transition-all font-medium flex justify-between items-center ";
            const label = String.fromCharCode(65 + idx); // A, B, C, D

            if (selectedIdx === idx) {
              if (feedback === 'correct') btnClass += "bg-emerald-50 border-emerald-500 text-emerald-700";
              else btnClass += "bg-rose-50 border-rose-500 text-rose-700";
            } else {
              btnClass += "bg-white border-slate-100 hover:border-indigo-200 text-slate-700";
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionClick(idx)}
                disabled={feedback !== null}
                className={btnClass}
              >
                <span>{label}. {option}</span>
                {selectedIdx === idx && (
                  feedback === 'correct' ? (
                    <span className="text-emerald-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </span>
                  ) : (
                    <span className="text-rose-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </span>
                  )
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex justify-end">
          {feedback !== null && (
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-lg active:scale-95"
            >
              {currentIdx === MCQ_DATA.length - 1 ? 'Kết thúc phần 1' : 'Câu tiếp theo'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MultipleChoice;
