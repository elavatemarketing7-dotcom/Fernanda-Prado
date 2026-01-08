
import React, { useState } from 'react';
import { EXPERT_DATA, SOCIAL_PROOFS, HEART_GALLERY, TESTIMONIALS } from '../constants.ts';

export const LandingPage: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const whatsappRedirect = () => window.open(EXPERT_DATA.whatsapp, '_blank');

  return (
    <div className="w-full overflow-x-hidden bg-black text-white">
      {/* Lightbox */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-[200] bg-black/98 flex items-center justify-center p-4 cursor-pointer backdrop-blur-xl"
          onClick={() => setSelectedImg(null)}
        >
          <div className="relative p-2 bg-[#c5a059]/10 rounded-2xl border border-[#c5a059]/30">
            <img src={selectedImg} className="max-w-full max-h-[90vh] rounded-xl shadow-[0_0_50px_rgba(197,160,89,0.3)] animate-in zoom-in-95" />
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex flex-col justify-center">
        <div className="absolute top-0 right-0 w-full h-full overflow-hidden">
          <img 
            src={EXPERT_DATA.mainHeroImg} 
            className="w-full h-full object-cover grayscale-[40%] brightness-50 lg:grayscale-[20%] lg:brightness-100"
            alt={EXPERT_DATA.name}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent lg:bg-gradient-to-r lg:from-black lg:via-black/60 lg:to-transparent"></div>
        </div>

        <div className="relative z-10 p-6 lg:p-20 max-w-7xl mx-auto w-full flex flex-col justify-end h-full">
          <div className="max-w-2xl animate-in slide-in-from-left duration-1000">
             <span className="text-[#c5a059] font-black tracking-[0.4em] uppercase text-xs mb-6 block">Premium Aesthetics</span>
             <h1 className="text-5xl lg:text-8xl font-bold text-white mb-6 leading-[1] serif italic">
                Dra. Fernanda Prado.
             </h1>
             <p className="text-lg lg:text-2xl text-gray-300 mb-10 leading-relaxed font-light italic serif">
                Redefinindo a beleza com <span className="text-[#c5a059] font-medium">luxo, naturalidade e precisão</span>.
             </p>
             
             <button 
              onClick={whatsappRedirect}
              className="btn-premium w-full lg:max-w-md py-5 lg:py-6 px-10 rounded-2xl text-black font-black text-lg lg:text-xl flex items-center justify-center gap-3 shadow-[0_15px_40px_rgba(197,160,89,0.4)]"
             >
                AGENDAR CONSULTA ELITE
             </button>
             <p className="text-center lg:text-left text-[10px] text-[#c5a059] mt-4 font-black uppercase tracking-[0.3em] italic">Vagas Limitadas • Praia Grande</p>
          </div>
        </div>
      </section>

      {/* Video Presentation Section */}
      <section className="bg-[#050505] py-20 lg:py-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c5a059]/30 to-transparent"></div>
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 aspect-[9/16] max-w-[280px] lg:max-w-sm mx-auto rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden shadow-[0_0_60px_rgba(197,160,89,0.2)] border-2 border-[#c5a059]/20 relative group">
            <video 
              src={EXPERT_DATA.videoUrl} 
              autoPlay muted loop playsInline
              className="w-full h-full object-cover grayscale-[20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-3xl lg:text-6xl font-bold mb-8 lg:text-white italic serif leading-tight">"A beleza real nasce de um olhar sensível."</h2>
            <p className="text-base lg:text-xl text-gray-400 leading-relaxed mb-8 font-light italic">
              Descubra como a beleza pode ser realçada com técnica, sensibilidade e propósito. Resultados naturais e transformadores que respeitam sua identidade.
            </p>
            <div className="flex justify-center lg:justify-start">
               <div className="h-[1px] w-24 lg:w-32 bg-[#c5a059]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Am I */}
      <section className="py-20 lg:py-32 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative order-2 lg:order-1 group max-w-sm mx-auto lg:max-w-none">
             <div className="absolute -inset-4 lg:-inset-6 border border-[#c5a059]/20 rounded-[2rem] lg:rounded-[3rem]"></div>
             <img src={EXPERT_DATA.secondaryHeroImg} className="relative rounded-[1.5rem] lg:rounded-[2.5rem] shadow-2xl w-full object-cover aspect-[4/5] grayscale-[20%]" />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl lg:text-7xl font-bold mb-8 text-white serif italic">Excelência em cada traço.</h2>
            <p className="text-base lg:text-xl text-gray-400 leading-relaxed mb-10 font-light">
              Minha missão é elevar sua autoestima através de procedimentos minimamente invasivos que priorizam a <span className="text-[#c5a059] font-medium italic">harmonia genuína</span>. Nada de exageros, apenas a sua melhor versão.
            </p>
            <ul className="space-y-6 lg:space-y-8">
              {[
                "Atendimento Exclusivo e Privativo",
                "Técnicas de Harmonização sem Estigmas",
                "Bioestimuladores de última geração",
                "Foco em Longevidade e Gerenciamento de Pele"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 lg:gap-6 group">
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-full border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] font-black text-xs lg:text-base">
                    ✓
                  </div>
                  <span className="text-gray-200 font-medium text-base lg:text-lg italic serif">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Results Gallery */}
      <section className="bg-[#050505] py-20 lg:py-32 px-6 relative">
        <div className="max-w-7xl mx-auto text-center mb-12 lg:mb-20">
          <h2 className="text-4xl lg:text-7xl font-bold text-white mb-4 lg:mb-6 serif italic">O Poder do Antes & Depois.</h2>
          <p className="text-[#c5a059] uppercase tracking-[0.4em] text-[9px] font-black">Galeria de Resultados Reais</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6 max-w-7xl mx-auto">
          {SOCIAL_PROOFS.map((url, i) => (
            <div 
              key={i} 
              className="aspect-square rounded-xl lg:rounded-2xl overflow-hidden cursor-pointer group relative shadow-2xl border border-white/5"
              onClick={() => setSelectedImg(url)}
            >
              <img src={url} className="w-full h-full object-cover grayscale-[30%] lg:group-hover:grayscale-0 transition-all duration-700" />
            </div>
          ))}
        </div>
        <p className="text-center text-[9px] text-gray-600 mt-12 italic tracking-widest uppercase">Os resultados variam conforme a anatomia individual.</p>
      </section>

      {/* Why Trust Cards */}
      <section className="py-20 lg:py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
           {[
             { title: "Discrição Absoluta", desc: "Seu tratamento é um segredo nosso. Foco em privacidade total." },
             { title: "Olhar Artístico", desc: "Mais que injetar, eu desenho e esculpo sua face com arte." },
             { title: "Segurança de Elite", desc: "Protocolos hospitalares de segurança em ambiente de luxo." },
             { title: "Suporte 24/7", desc: "Acompanhamento próximo no pós-procedimento imediato." },
             { title: "Materiais Premium", desc: "Trabalhamos apenas com o topo da pirâmide estética mundial." },
             { title: "Efeito 'O que você fez?'", desc: "Aquele resultado que todos notam que você está linda, mas ninguém sabe o que mudou." }
           ].map((card, i) => (
             <div key={i} className="bg-white/5 border border-white/10 p-8 lg:p-10 rounded-[2rem] lg:rounded-[2.5rem] hover:bg-white/10 transition-all">
               <div className="w-10 h-[1px] bg-[#c5a059] mb-6 lg:mb-8"></div>
               <h3 className="text-xl lg:text-2xl font-bold mb-4 text-[#c5a059] serif italic">{card.title}</h3>
               <p className="text-sm lg:text-base text-gray-400 leading-relaxed font-light">{card.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-32 bg-[#080808] relative px-6">
        <div className="max-w-7xl mx-auto mb-12">
           <h2 className="text-4xl font-bold text-center mb-4 serif italic">Vozes da Satisfação</h2>
           <p className="text-center text-[#c5a059] uppercase tracking-[0.3em] text-[9px] mb-12 font-black">Feedback de nossas Pacientes</p>
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="rounded-2xl overflow-hidden shadow-2xl border border-white/5">
                  <img src={t} className="w-full grayscale-[10%]" />
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Lifestyle Scroll */}
      <section className="py-20 lg:py-32 bg-black border-y border-white/5 overflow-hidden">
        <div className="flex overflow-x-auto whitespace-nowrap scrollbar-hide gap-4 lg:gap-6 px-6">
          {HEART_GALLERY.map((img, i) => (
            <div key={i} className="h-[300px] lg:h-[450px] aspect-[3/4] rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden shadow-2xl inline-block border border-white/10 shrink-0">
              <img src={img} className="w-full h-full object-cover grayscale-[20%]" />
            </div>
          ))}
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[300px] lg:h-[350px] w-full relative">
         <iframe 
          title="Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116524.32131972827!2d-46.46740667500366!3d-24.032644265449764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce1829e16d4a67%3A0x6a05353594892797!2sPraia%20Grande%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: 'grayscale(0.5) contrast(1.1) brightness(0.8)' }} 
          loading="lazy"
        ></iframe>
      </section>

      {/* Footer */}
      <footer className="py-20 lg:py-24 px-6 bg-black text-center relative">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-[#c5a059] to-transparent"></div>
         <div className="mb-10 mt-6">
            <span className="signature text-5xl lg:text-6xl text-[#c5a059]">{EXPERT_DATA.name}</span>
            <p className="text-gray-500 mt-4 font-black tracking-[0.4em] uppercase text-[9px]">Especialista em Harmonização Facial • Praia Grande/SP</p>
         </div>
         <div className="flex justify-center gap-8 lg:gap-12 mb-12">
            <a href={EXPERT_DATA.instagram} target="_blank" className="text-gray-400 text-[9px] font-bold uppercase tracking-widest">Instagram</a>
            <a href={EXPERT_DATA.whatsapp} target="_blank" className="text-gray-400 text-[9px] font-bold uppercase tracking-widest">WhatsApp</a>
         </div>
         <p className="text-[8px] text-gray-700 uppercase tracking-[0.5em]">© 2024 Dra. Fernanda Prado</p>
      </footer>
    </div>
  );
};