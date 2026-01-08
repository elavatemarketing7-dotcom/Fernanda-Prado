
import React from 'react';
import { EXPERT_DATA } from '../constants';

interface QuizResultProps {
  onGoToSite: () => void;
  answers: string[];
}

export const QuizResult: React.FC<QuizResultProps> = ({ onGoToSite, answers }) => {
  const handleWhatsapp = () => {
    const msg = `Olá Dra. Fernanda! Acabei de fazer o quiz no seu site e meu perfil deu compatível. Meus objetivos são: ${answers.join(', ')}. Gostaria de agendar uma consulta.`;
    window.open(`https://api.whatsapp.com/send/?phone=5513974121592&text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[120] bg-black overflow-y-auto scrollbar-hide">
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-6 text-center animate-in fade-in zoom-in-95 duration-500">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#c5a059]/20 via-transparent to-transparent"></div>
        </div>
        
        {/* Extreme Compact Header */}
        <header className="mb-3 relative z-10 flex flex-col items-center">
          <span className="bg-[#c5a059] text-black px-2.5 py-0.5 rounded-full text-[8px] font-black uppercase tracking-[0.2em] mb-2 inline-block shadow-lg">
            Perfil Compatível
          </span>
          <h1 className="text-2xl font-bold text-white mb-0.5 serif italic leading-tight">Você é a Paciente ideal.</h1>
          <div className="h-[1px] w-8 bg-[#c5a059]/50"></div>
        </header>

        {/* Ultra Compact Hero Photo */}
        <div className="relative w-full max-w-[240px] aspect-[1/1] rounded-2xl overflow-hidden shadow-2xl border border-white/10 mb-4 group z-10">
          <img 
            src={EXPERT_DATA.secondaryHeroImg} 
            alt={EXPERT_DATA.name}
            className="w-full h-full object-cover grayscale-[15%] transition-all duration-700 group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-3 left-0 w-full px-3 text-center">
             <p className="text-[#c5a059] text-[10px] font-medium italic serif tracking-tight">"A naturalidade é a sofisticação máxima."</p>
          </div>
        </div>

        {/* Minimal Message Box */}
        <div className="max-w-[300px] w-full bg-white/5 backdrop-blur-md p-3 rounded-xl mb-4 border border-white/10 z-10">
          <p className="text-gray-300 text-[12px] leading-relaxed font-light">
            O Método da <span className="font-bold text-[#c5a059]">Dra. Fernanda</span> é a solução exata para a naturalidade que você busca.
          </p>
        </div>

        {/* Ultra-Tight Button Stack */}
        <div className="w-full max-w-[280px] space-y-2 z-10">
          <button 
            onClick={handleWhatsapp}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#e0c58e] text-black font-black text-sm shadow-xl active:scale-95 transition-all uppercase tracking-tighter"
          >
            1 - ENVIAR MINHA AVALIAÇÃO
          </button>
          
          <button 
             onClick={handleWhatsapp}
             className="w-full py-3 rounded-xl bg-white/5 border border-[#c5a059]/30 text-[#c5a059] font-bold text-sm active:bg-[#c5a059]/10 transition-colors"
          >
            2 - WHATSAPP AGORA
          </button>

          <button 
            onClick={onGoToSite}
            className="w-full py-1 text-gray-500 font-bold uppercase tracking-[0.2em] text-[9px] hover:text-[#c5a059] transition-colors"
          >
            3 - VER SITE COMPLETO
          </button>
        </div>

        <div className="mt-4 opacity-20">
            <span className="text-[7px] font-black tracking-[0.4em] text-white uppercase italic">Elite Aesthetics • 2024</span>
        </div>
      </div>
    </div>
  );
};
