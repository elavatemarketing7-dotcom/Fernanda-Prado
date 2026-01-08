
import React, { useState } from 'react';
import { EXPERT_DATA, QUIZ_QUESTIONS } from '../constants.ts';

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
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
         <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#c5a059]/10 to-transparent"></div>
      </div>

      <div className="w-full max-w-md flex flex-col h-full justify-between py-6 relative z-10">
        
        {/* Floating Hero Frame - More prominent and apparent */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative w-24 h-24 lg:w-32 lg:h-32 mb-3">
            <div className="absolute inset-0 border-2 border-[#c5a059]/60 rounded-full scale-110 animate-pulse"></div>
            <div className="absolute inset-0 border border-white/20 rounded-full scale-125"></div>
            <img 
              src={EXPERT_DATA.mainHeroImg} 
              alt={EXPERT_DATA.name}
              className="w-full h-full object-cover rounded-full border-2 border-white/20 shadow-[0_0_30px_rgba(197,160,89,0.5)] z-10 relative"
            />
          </div>
          <div className="text-center">
            <h2 className="text-lg font-bold tracking-tight text-white uppercase tracking-[0.3em]">
              Dra. {EXPERT_DATA.name}
            </h2>
            <div className="flex items-center justify-center gap-2 mt-1">
              <div className="h-px w-4 bg-[#c5a059]/50"></div>
              <span className="text-[9px] text-[#c5a059] font-black uppercase tracking-[0.4em]">Avaliação Especializada</span>
              <div className="h-px w-4 bg-[#c5a059]/50"></div>
            </div>
          </div>
        </div>

        {/* Quiz Content */}
        <div className="flex-1 flex flex-col justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="mb-8 text-center">
            <div className="flex justify-between items-center mb-3 px-1">
              <span className="text-[10px] font-black text-[#c5a059] uppercase tracking-widest">Pergunta {currentStep + 1} de {QUIZ_QUESTIONS.length}</span>
              <span className="text-[10px] font-bold text-gray-400">{Math.round(progress)}% Analisado</span>
            </div>
            <div className="w-full bg-white/10 h-[3px] rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-[#c5a059] to-[#e0c58e] h-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(197,160,89,0.5)]" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <h3 className="text-3xl lg:text-4xl font-semibold mb-8 text-white leading-tight serif italic text-center">
            {QUIZ_QUESTIONS[currentStep].text}
          </h3>

          <div className="space-y-4">
            {QUIZ_QUESTIONS[currentStep].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionSelect(option)}
                className="w-full py-5 px-6 rounded-2xl bg-white/5 border border-white/10 text-left font-medium text-gray-200 hover:border-[#c5a059]/60 hover:bg-white/10 active:scale-[0.98] transition-all flex justify-between items-center group text-base"
              >
                <span className="group-hover:text-[#c5a059] transition-colors">{option}</span>
                <div className="w-8 h-8 rounded-full border border-[#c5a059]/30 flex items-center justify-center group-active:bg-[#c5a059] group-active:text-black transition-all">
                   <span className="text-sm">→</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Compact Footer Action */}
        <div className="mt-8 text-center">
          <button 
            onClick={onClose}
            className="text-[10px] text-gray-600 font-black uppercase tracking-[0.4em] py-3 px-6 hover:text-gray-400 transition-colors"
          >
            Pular Avaliação e ver site
          </button>
        </div>
      </div>
    </div>
  );
};
