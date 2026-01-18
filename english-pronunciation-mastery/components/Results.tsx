
import React from 'react';
import { MCQ_DATA, VOCAB_WORDS } from '../constants';

interface Props {
  mcqScore: number;
  vocabScore: number;
  onRestart: () => void;
}

const Results: React.FC<Props> = ({ mcqScore, vocabScore, onRestart }) => {
  const totalCorrect = mcqScore + vocabScore;
  const totalQuestions = MCQ_DATA.length + VOCAB_WORDS.length;
  const finalGrade = (10 * totalCorrect / totalQuestions).toFixed(2);

  const getMessage = (grade: number) => {
    if (grade >= 9) return "Xuất sắc! Bạn đã nắm vững kiến thức.";
    if (grade >= 7) return "Rất tốt! Bạn hiểu bài khá chắc.";
    if (grade >= 5) return "Khá ổn, nhưng cần ôn tập kỹ hơn.";
    return "Bạn cần ôn lại quy tắc phát âm nhé.";
  };

  const gradeValue = parseFloat(finalGrade);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-indigo-50">
        <div className="bg-indigo-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-2">Hoàn thành bài luyện tập!</h2>
          <div className="text-6xl font-black mt-4">{finalGrade}<span className="text-2xl font-medium">/10</span></div>
        </div>

        <div className="p-8 space-y-6">
          <div className="text-center mb-8">
            <p className="text-xl text-slate-700 font-medium">{getMessage(gradeValue)}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <p className="text-slate-500 text-sm font-semibold uppercase mb-1">Trắc nghiệm</p>
              <p className="text-3xl font-bold text-indigo-600">{mcqScore}/{MCQ_DATA.length}</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <p className="text-slate-500 text-sm font-semibold uppercase mb-1">Phân loại</p>
              <p className="text-3xl font-bold text-indigo-600">{vocabScore}/{VOCAB_WORDS.length}</p>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100">
            <button
              onClick={onRestart}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg active:scale-[0.98]"
            >
              Luyện tập lại
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
