
import React, { useState } from 'react';
import { EXPERT_DATA, SOCIAL_PROOFS, HEART_GALLERY, TESTIMONIALS } from '../constants';

export const LandingPage: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const whatsappRedirect = () => window.open(EXPERT_DATA.whatsapp, '_blank');

  return (
    <div className="w-full overflow-hidden bg-black text-white">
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
             <h1 className="text-6xl lg:text-8xl font-bold text-white mb-6 leading-[1] serif italic">
                Dra. Fernanda Prado.
             </h1>
             <p className="text-xl lg:text-2xl text-gray-300 mb-10 leading-relaxed font-light italic serif">
                Redefinindo a beleza com <span className="text-[#c5a059] font-medium">luxo, naturalidade e precisão</span>.
             </p>
             
             <button 
              onClick={whatsappRedirect}
              className="btn-premium w-full lg:max-w-md py-6 px-10 rounded-2xl text-black font-black text-xl flex items-center justify-center gap-3 shadow-[0_15px_40px_rgba(197,160,89,0.4)]"
             >
                AGENDAR CONSULTA ELITE
             </button>
             <p className="text-center lg:text-left text-[10px] text-[#c5a059] mt-4 font-black uppercase tracking-[0.3em] italic">Vagas Limitadas • Praia Grande</p>
          </div>
        </div>
      </section>

      {/* Video Presentation Section */}
      <section className="bg-[#050505] py-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c5a059]/30 to-transparent"></div>
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <div className="w-full lg:w-1/2 aspect-[9/16] max-w-sm rounded-[3rem] overflow-hidden shadow-[0_0_60px_rgba(197,160,89,0.2)] border-2 border-[#c5a059]/20 relative group">
            <video 
              src={EXPERT_DATA.videoUrl} 
              autoPlay muted loop playsInline
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-4xl lg:text-6xl font-bold mb-10 text-white italic serif leading-tight">"A beleza real nasce de um olhar sensível."</h2>
            <p className="text-xl text-gray-400 leading-relaxed mb-10 font-light italic">
              Descubra como a beleza pode ser realçada com técnica, sensibilidade e propósito. Resultados naturais e transformadores que respeitam sua identidade.
            </p>
            <div className="flex justify-center lg:justify-start">
               <div className="h-[1px] w-32 bg-[#c5a059]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Am I */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1 group">
             <div className="absolute -inset-6 border border-[#c5a059]/20 rounded-[3rem] transition-all duration-700 group-hover:inset-0 group-hover:border-[#c5a059]/40"></div>
             <img src={EXPERT_DATA.secondaryHeroImg} className="relative rounded-[2.5rem] shadow-2xl w-full object-cover aspect-[4/5] grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000" />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-5xl lg:text-7xl font-bold mb-10 text-white serif italic">Excelência em cada traço.</h2>
            <p className="text-xl text-gray-400 leading-relaxed mb-10 font-light">
              Minha missão é elevar sua autoestima através de procedimentos minimamente invasivos que priorizam a <span className="text-[#c5a059] font-medium italic">harmonia genuína</span>. Nada de exageros, apenas a sua melhor versão.
            </p>
            <ul className="space-y-8">
              {[
                "Atendimento Exclusivo e Privativo",
                "Técnicas de Harmonização sem Estigmas",
                "Bioestimuladores de última geração",
                "Foco em Longevidade e Gerenciamento de Pele"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-full border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] font-black group-hover:bg-[#c5a059] group-hover:text-black transition-all">
                    ✓
                  </div>
                  <span className="text-gray-200 font-medium text-lg italic serif">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Results Gallery */}
      <section className="bg-[#050505] py-32 px-6 relative">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-5xl lg:text-7xl font-bold text-white mb-6 serif italic">O Poder do Antes & Depois.</h2>
          <p className="text-[#c5a059] uppercase tracking-[0.4em] text-[10px] font-black">Galeria de Resultados Reais</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {SOCIAL_PROOFS.map((url, i) => (
            <div 
              key={i} 
              className="aspect-square rounded-2xl overflow-hidden cursor-pointer group relative shadow-2xl border border-white/5"
              onClick={() => setSelectedImg(url)}
            >
              <img src={url} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all flex items-end justify-center pb-6">
                <span className="text-[#c5a059] font-black uppercase tracking-widest text-xs">Ampliar</span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-[10px] text-gray-600 mt-16 italic tracking-widest uppercase">Os resultados variam conforme a anatomia individual.</p>
      </section>

      {/* Why Trust Cards */}
      <section className="py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10">
           {[
             { title: "Discrição Absoluta", desc: "Seu tratamento é um segredo nosso. Foco em privacidade total." },
             { title: "Olhar Artístico", desc: "Mais que injetar, eu desenho e esculpo sua face com arte." },
             { title: "Segurança de Elite", desc: "Protocolos hospitalares de segurança em ambiente de luxo." },
             { title: "Suporte 24/7", desc: "Acompanhamento próximo no pós-procedimento imediato." },
             { title: "Materiais Premium", desc: "Trabalhamos apenas com o topo da pirâmide estética mundial." },
             { title: "Efeito 'O que você fez?'", desc: "Aquele resultado que todos notam que você está linda, mas ninguém sabe o que mudou." }
           ].map((card, i) => (
             <div key={i} className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] hover:bg-white/10 transition-all group hover:-translate-y-2 duration-500">
               <div className="w-12 h-[1px] bg-[#c5a059] mb-8 group-hover:w-20 transition-all"></div>
               <h3 className="text-2xl font-bold mb-4 text-[#c5a059] serif italic">{card.title}</h3>
               <p className="text-gray-400 leading-relaxed font-light">{card.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-[#080808] relative">
        <div className="max-w-7xl mx-auto px-6 mb-20">
           <h2 className="text-5xl font-bold text-center mb-4 serif italic">Vozes da Satisfação</h2>
           <p className="text-center text-[#c5a059] uppercase tracking-[0.3em] text-[10px] mb-16 font-black">Feedback de nossas Pacientes</p>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="rounded-3xl overflow-hidden shadow-2xl border border-white/5 group hover:border-[#c5a059]/30 transition-all duration-500">
                  <img src={t} className="w-full grayscale-[20%] group-hover:grayscale-0 transition-all" />
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Process Step by Step */}
      <section className="py-32 px-6 bg-black">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-20 serif italic">A Experiência Dra. Fernanda</h2>
          <div className="space-y-16">
            {[
              { step: "I", title: "Acolhimento Digital", desc: "O primeiro contato via WhatsApp, onde você expressa seus desejos e tiramos dúvidas iniciais." },
              { step: "II", title: "Consulta Presencial", desc: "Um momento de 60 minutos focado apenas em você, em nossa clínica na Praia Grande." },
              { step: "III", title: "O Procedimento", desc: "A execução da arte, com máximo conforto, anestesia local e técnicas refinadas." }
            ].map((item, i) => (
              <div key={i} className="flex gap-10 items-start group">
                <span className="text-7xl lg:text-8xl font-black text-[#c5a059] leading-none serif italic transition-all group-hover:text-[#e0c58e] opacity-90 drop-shadow-[0_5px_15px_rgba(197,160,89,0.2)] min-w-[80px] lg:min-w-[120px]">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-3xl font-bold mb-4 serif italic text-[#c5a059]">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-xl font-light italic">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lifestyle Scroll */}
      <section className="py-32 bg-black border-y border-white/5">
        <div className="flex overflow-x-auto whitespace-nowrap scrollbar-hide gap-6 px-6">
          {HEART_GALLERY.map((img, i) => (
            <div key={i} className="h-[450px] aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl inline-block border border-white/10 shrink-0 group">
              <img src={img} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      {/* Final Decision CTA */}
      <section className="py-40 px-6 bg-[#050505] text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-[#c5a059]/10 via-transparent to-transparent"></div>
        <div className="max-w-3xl mx-auto relative z-10">
           <h2 className="text-6xl lg:text-8xl font-bold mb-10 serif italic">Pronta para o inesquecível?</h2>
           <p className="text-2xl text-gray-400 mb-16 leading-relaxed font-light italic">
             O tempo não para, mas a sua beleza pode ser atemporal. Reserve seu espaço na agenda mais concorrida da Baixada Santista.
           </p>
           <button 
             onClick={whatsappRedirect}
             className="btn-premium w-full max-w-lg mx-auto py-7 rounded-[2rem] text-black font-black text-2xl shadow-[0_20px_60px_rgba(197,160,89,0.3)] uppercase tracking-widest"
           >
             RESERVAR MINHA VAGA
           </button>
           <p className="mt-10 text-[10px] text-[#c5a059] font-black uppercase tracking-[0.5em] italic">Consultório Exclusivo em Praia Grande - SP</p>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[350px] w-full relative group">
         <div className="absolute top-0 left-0 w-full h-12 bg-gradient-to-b from-[#050505] to-transparent z-10"></div>
         <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-black to-transparent z-10"></div>
         
         <iframe 
          title="Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116524.32131972827!2d-46.46740667500366!3d-24.032644265449764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce1829e16d4a67%3A0x6a05353594892797!2sPraia%20Grande%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
          width="100%" 
          height="100%" 
          style={{ 
            border: 0, 
            filter: 'contrast(1.1) brightness(0.9) grayscale(0.5)' 
          }} 
          className="transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-100"
          loading="lazy"
        ></iframe>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 bg-black text-center relative">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-[#c5a059] to-transparent"></div>
         <div className="mb-12 mt-10">
            <span className="signature text-6xl text-[#c5a059]">{EXPERT_DATA.name}</span>
            <p className="text-gray-500 mt-6 font-black tracking-[0.4em] uppercase text-[10px]">Especialista em Harmonização Facial • Praia Grande/SP</p>
         </div>
         <div className="flex justify-center gap-12 mb-16">
            <a href={EXPERT_DATA.instagram} target="_blank" className="text-gray-400 hover:text-[#c5a059] transition-all uppercase tracking-widest text-[10px] font-bold">Instagram</a>
            <a href={EXPERT_DATA.whatsapp} target="_blank" className="text-gray-400 hover:text-[#c5a059] transition-all uppercase tracking-widest text-[10px] font-bold">WhatsApp</a>
         </div>
         <div className="h-[1px] w-full max-w-xs bg-white/5 mx-auto mb-10"></div>
         <p className="text-[9px] text-gray-700 uppercase tracking-[0.5em]">Developed for Luxury • © 2024 Dra. Fernanda Prado</p>
      </footer>
    </div>
  );
};
