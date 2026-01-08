
import React, { useState, useEffect } from 'react';

export const AnalyzingLoader: React.FC<{ onFinished: () => void }> = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinished, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onFinished]);

  return (
    <div className="fixed inset-0 z-[110] bg-black flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-xs text-center relative">
        <div className="w-24 h-24 border-2 border-[#c5a059]/20 border-t-[#c5a059] rounded-full animate-spin mx-auto mb-10 shadow-[0_0_20px_rgba(197,160,89,0.2)]"></div>
        <h2 className="text-2xl font-bold text-white mb-2 serif italic">Analisando Perfil</h2>
        <p className="text-gray-500 mb-10 text-sm tracking-wide">Aguarde enquanto desenhamos sua melhor versão...</p>
        
        <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden mb-4">
          <div className="bg-gradient-to-r from-[#c5a059] to-[#e0c58e] h-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="text-[10px] text-[#c5a059] font-bold uppercase tracking-[0.3em]">{progress}% Concluído</span>
      </div>
    </div>
  );
};
