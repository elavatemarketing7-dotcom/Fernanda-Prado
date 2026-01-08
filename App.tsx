
import React, { useState } from 'react';
import { ViewState } from './types.ts';
import { QuizOverlay } from './components/QuizOverlay.tsx';
import { AnalyzingLoader } from './components/AnalyzingLoader.tsx';
import { QuizResult } from './components/QuizResult.tsx';
import { LandingPage } from './components/LandingPage.tsx';
import { EXPERT_DATA } from './constants.ts';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('intro');
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);

  const handleStartQuiz = () => setView('quiz');
  const handleGoToSite = () => setView('site');
  const handleWhatsappDirect = () => window.open(EXPERT_DATA.whatsapp, '_blank');

  const onQuizComplete = (answers: string[]) => {
    setQuizAnswers(answers);
    setView('loading');
  };

  const onLoadingFinished = () => {
    setView('result');
  };

  if (view === 'intro') {
    return (
      <div className="fixed inset-0 bg-[#000] flex flex-col items-center justify-center overflow-y-auto scrollbar-hide">
        {/* Full Height Centered Hero Photo */}
        <div className="absolute inset-0 z-0">
          <img 
            src={EXPERT_DATA.mainHeroImg} 
            className="w-full h-full object-cover grayscale-[10%] brightness-[0.4] lg:brightness-[0.6] transition-all duration-1000" 
            alt={EXPERT_DATA.name} 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black"></div>
        </div>
        
        {/* Centralized Content Overlay */}
        <div className="relative z-10 w-full max-w-2xl px-6 py-12 flex flex-col items-center text-center animate-in fade-in zoom-in-95 duration-1000">
          <div className="mb-10 lg:mb-14">
            <span className="text-[#c5a059] uppercase tracking-[0.5em] text-[10px] lg:text-xs font-black mb-4 block animate-pulse">Especialista Elite</span>
            <h1 className="text-5xl lg:text-8xl font-bold text-white tracking-tight italic serif leading-none">
              Dra. {EXPERT_DATA.name}
            </h1>
            <div className="h-px w-24 bg-[#c5a059]/50 mx-auto mt-6"></div>
          </div>

          <div className="bg-black/40 backdrop-blur-md p-8 lg:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl flex flex-col gap-5 w-full max-w-md">
            <p className="text-gray-200 text-sm lg:text-lg italic font-light leading-relaxed mb-4">
              "A arte da harmonização facial focada na sua <span className="text-[#c5a059] font-medium">essência e naturalidade</span>."
            </p>

            <button 
              onClick={handleStartQuiz}
              className="w-full py-5 px-8 rounded-2xl bg-gradient-to-r from-[#c5a059] to-[#e0c58e] text-black font-black text-lg shadow-[0_15px_40px_rgba(197,160,89,0.4)] active:scale-[0.98] transition-all flex items-center justify-center gap-4 group"
            >
              <span className="tracking-tight uppercase">Iniciar Minha Avaliação</span>
              <span className="text-xl group-hover:translate-x-1 transition-transform">✨</span>
            </button>
            
            <button 
              onClick={handleGoToSite}
              className="w-full py-5 px-8 rounded-2xl border border-white/20 text-white font-bold text-base backdrop-blur-sm hover:bg-white/10 active:scale-[0.98] transition-all uppercase tracking-widest"
            >
              Acessar Site Direto
            </button>

            <button 
              onClick={handleWhatsappDirect}
              className="w-full py-4 px-8 rounded-2xl bg-transparent border-b border-transparent hover:border-[#c5a059]/40 text-gray-400 font-bold text-[10px] lg:text-xs flex items-center justify-center gap-2 transition-all uppercase tracking-[0.3em]"
            >
              Chamar no WhatsApp
            </button>
          </div>

          <div className="mt-12 flex flex-col items-center gap-3 opacity-40">
            <p className="text-[9px] lg:text-[11px] text-white font-bold uppercase tracking-[0.6em] text-center">Luxo • Precisão • Exclusividade</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#000] text-white overflow-x-hidden">
      {view === 'quiz' && <QuizOverlay onComplete={onQuizComplete} onClose={handleGoToSite} />}
      {view === 'loading' && <AnalyzingLoader onFinished={onLoadingFinished} />}
      {view === 'result' && <QuizResult answers={quizAnswers} onGoToSite={handleGoToSite} />}
      {(view === 'site' || view === 'result') && <LandingPage />}
    </main>
  );
};

export default App;
