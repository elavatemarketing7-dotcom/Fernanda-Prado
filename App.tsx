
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
      <div className="fixed inset-0 bg-[#000] flex flex-col items-center overflow-y-auto scrollbar-hide">
        {/* Compact Hero Image for Mobile */}
        <div className="relative w-full h-[35vh] min-h-[280px] overflow-hidden">
          <img 
            src={EXPERT_DATA.mainHeroImg} 
            className="w-full h-full object-cover grayscale-[20%] brightness-75" 
            alt={EXPERT_DATA.name} 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
          
          <div className="absolute bottom-4 left-0 w-full text-center px-4">
            <h1 className="text-3xl font-bold text-white tracking-tight italic serif">Dra. {EXPERT_DATA.name}</h1>
            <p className="text-[#c5a059] uppercase tracking-[0.4em] text-[9px] mt-1 font-black">Harmonização Facial de Elite</p>
          </div>
        </div>
        
        {/* Compact Content Container */}
        <div className="w-full max-w-sm px-4 pb-8 -mt-8 relative z-10 animate-in slide-in-from-bottom-6 duration-700">
          <div className="bg-black/70 backdrop-blur-2xl p-6 rounded-[2rem] border border-white/10 shadow-2xl flex flex-col gap-3">
            <p className="text-gray-300 text-xs italic font-light leading-relaxed text-center mb-2 px-2">
              "Minha missão é revelar a sua melhor versão com naturalidade e elegância."
            </p>

            <button 
              onClick={handleStartQuiz}
              className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#e0c58e] text-black font-black text-base shadow-[0_8px_20px_rgba(197,160,89,0.3)] active:scale-[0.98] transition-transform flex items-center justify-between group"
            >
              <span className="tracking-tight uppercase">Iniciar Avaliação</span>
              <span className="text-lg group-hover:translate-x-1 transition-transform">✨</span>
            </button>
            
            <button 
              onClick={handleGoToSite}
              className="w-full py-4 px-6 rounded-xl border border-[#c5a059]/40 text-[#c5a059] font-bold text-base backdrop-blur-sm active:bg-[#c5a059]/10 transition-colors uppercase"
            >
              Acessar Site Direto
            </button>

            <button 
              onClick={handleWhatsappDirect}
              className="w-full py-3 px-6 rounded-xl bg-white/5 border border-white/5 text-white/90 font-bold text-sm flex items-center justify-center gap-2 active:bg-white/10 transition-colors uppercase"
            >
              Chamar no WhatsApp
            </button>
          </div>

          <div className="mt-6 flex flex-col items-center gap-1 opacity-60">
            <p className="text-[8px] text-gray-500 font-bold uppercase tracking-[0.5em] text-center">Exclusividade • Sofisticação • Arte</p>
            <div className="h-[1px] w-12 bg-[#c5a059]/30"></div>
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