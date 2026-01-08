
import React, { useState } from 'react';
import { EXPERT_DATA, QUIZ_QUESTIONS } from '../constants';

interface QuizOverlayProps {
  onComplete: (answers: string[]) => void;
  onClose: () => void;
}

export const QuizOverlay: React.FC<QuizOverlayProps> = ({ onComplete, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const progress = ((currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

  const handleOptionSelect = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
         <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#c5a059]/10 to-transparent"></div>
      </div>

      <div className="w-full max-w-sm flex flex-col h-full justify-between py-4 sm:py-8 relative z-10">
        
        {/* Compact Floating Hero Frame */}
        <div className="flex flex-col items-center mb-4 sm:mb-6">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 mb-2">
            <div className="absolute inset-0 border border-[#c5a059]/40 rounded-full scale-110 animate-pulse"></div>
            <img 
              src={EXPERT_DATA.mainHeroImg} 
              alt={EXPERT_DATA.name}
              className="w-full h-full object-cover rounded-full border border-white/10 shadow-[0_0_15px_rgba(197,160,89,0.3)]"
            />
          </div>
          <h2 className="text-sm font-bold tracking-tight text-white uppercase tracking-[0.2em] text-center">
            {EXPERT_DATA.name}
          </h2>
          <span className="text-[8px] text-[#c5a059] font-black uppercase tracking-[0.3em] mt-0.5">Sua Avaliação Elite</span>
        </div>

        {/* Quiz Content - Compacted */}
        <div className="flex-1 flex flex-col justify-center animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="mb-6 sm:mb-8 text-center">
            <div className="flex justify-between items-center mb-2 px-1">
              <span className="text-[9px] font-black text-[#c5a059] uppercase tracking-widest">Passo {currentStep + 1} de {QUIZ_QUESTIONS.length}</span>
              <span className="text-[9px] font-bold text-gray-500">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-white/5 h-[2px] rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-[#c5a059] to-[#e0c58e] h-full transition-all duration-700 ease-out" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <h3 className="text-2xl sm:text-3xl font-semibold mb-6 sm:mb-8 text-white leading-tight serif italic text-center">
            {QUIZ_QUESTIONS[currentStep].text}
          </h3>

          <div className="space-y-3 sm:space-y-4">
            {QUIZ_QUESTIONS[currentStep].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionSelect(option)}
                className="w-full py-4 sm:py-5 px-5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 text-left font-medium text-gray-200 hover:border-[#c5a059]/60 hover:bg-white/10 active:scale-[0.97] transition-all flex justify-between items-center group text-sm sm:text-base"
              >
                {option}
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-[#c5a059]/30 flex items-center justify-center group-hover:bg-[#c5a059] group-hover:text-black transition-all">
                   <span className="text-xs sm:text-sm">→</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Compact Footer Action */}
        <div className="mt-6 text-center">
          <button 
            onClick={onClose}
            className="text-[9px] sm:text-[10px] text-gray-600 font-black uppercase tracking-[0.3em] hover:text-[#c5a059] transition-colors py-2 px-4"
          >
            Pular e ver site direto
          </button>
        </div>
      </div>
    </div>
  );
};
