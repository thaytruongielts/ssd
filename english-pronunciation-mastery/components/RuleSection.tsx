
import React from 'react';
import { RULES_DATA } from '../constants';

interface Props {
  onNext: () => void;
}

const RuleSection: React.FC<Props> = ({ onNext }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-md p-8 border border-slate-100">
        <h2 className="text-2xl font-bold text-indigo-700 mb-6 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Quy tắc "Vàng" (Rule of thumb)
        </h2>
        
        <div className="grid gap-6">
          {RULES_DATA.map((rule, idx) => (
            <div key={idx} className="p-5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="text-3xl font-bold text-indigo-600 min-w-[60px]">{rule.sound}</div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-800 mb-1">{rule.rule}</p>
                  <p className="text-indigo-600 text-sm font-medium italic mb-2">Thần chú: {rule.mnemonic}</p>
                  <div className="flex flex-wrap gap-2">
                    {rule.examples.split(', ').map((ex, i) => (
                      <span key={i} className="px-2 py-0.5 bg-white border border-slate-200 rounded text-sm text-slate-600">{ex}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <button 
            onClick={onNext}
            className="group flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all"
          >
            Đã hiểu, vào luyện tập!
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RuleSection;
