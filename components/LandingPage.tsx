
import React, { useState } from 'react';
import { EXPERT_DATA, SOCIAL_PROOFS, HEART_GALLERY, TESTIMONIALS } from '../constants.ts';

export const LandingPage: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const whatsappRedirect = () => window.open(EXPERT_DATA.whatsapp, '_blank');

  return (
    <div className="w-full overflow-x-hidden bg-black text-white">
      {/* Floating WhatsApp Button - Premium Style */}
      <button 
        onClick={whatsappRedirect}
        className="fixed bottom-6 right-6 z-[150] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all animate-bounce"
        aria-label="Chamar no WhatsApp"
      >
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </button>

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

      {/* Hero Section - Perfectly Centered Composition */}
      <section className="relative min-h-[100vh] flex flex-col items-center justify-center text-center px-6">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src={EXPERT_DATA.mainHeroImg} 
            className="w-full h-full object-cover grayscale-0 brightness-[0.4] lg:brightness-[0.5] transition-all duration-1000"
            alt={EXPERT_DATA.name}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto w-full animate-in fade-in slide-in-from-bottom-8 duration-1000">
             <span className="text-[#c5a059] font-black tracking-[0.5em] uppercase text-[10px] lg:text-xs mb-8 block bg-white/5 w-fit mx-auto px-6 py-2 rounded-full backdrop-blur-sm border border-white/10">
               Elite Aesthetics • High Standard
             </span>
             <h1 className="text-6xl lg:text-[10rem] font-bold text-white mb-8 leading-[0.85] serif italic">
                Dra. Fernanda Prado.
             </h1>
             <p className="text-xl lg:text-3xl text-gray-200 mb-12 leading-relaxed font-light italic serif max-w-2xl mx-auto">
                Redefinindo os padrões de beleza com <span className="text-[#c5a059] font-medium italic">luxo, naturalidade e precisão absoluta</span>.
             </p>
             
             <div className="flex flex-col items-center gap-6">
               <button 
                onClick={whatsappRedirect}
                className="btn-premium w-full max-w-md py-6 lg:py-7 px-12 rounded-2xl text-black font-black text-xl lg:text-2xl flex items-center justify-center gap-4 shadow-[0_25px_60px_rgba(197,160,89,0.5)] active:scale-95 transition-all"
               >
                  AGENDAR CONSULTA ELITE
               </button>
               <div className="flex items-center gap-3">
                 <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                 <p className="text-[10px] lg:text-xs text-[#c5a059] font-black uppercase tracking-[0.4em] italic">Vagas exclusivas disponíveis para este mês</p>
               </div>
             </div>
        </div>
      </section>

      {/* Video Presentation Section - Centered Focus */}
      <section className="bg-[#050505] py-24 lg:py-40 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          <div className="w-full aspect-[9/16] max-w-[320px] lg:max-w-md rounded-[3rem] lg:rounded-[4rem] overflow-hidden shadow-[0_0_80px_rgba(197,160,89,0.25)] border-2 border-[#c5a059]/20 relative group mb-16">
            <video 
              src={EXPERT_DATA.videoUrl} 
              autoPlay muted loop playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
          <div>
            <h2 className="text-4xl lg:text-7xl font-bold mb-10 text-white italic serif leading-tight">"A beleza real nasce de um olhar sensível."</h2>
            <p className="text-lg lg:text-2xl text-gray-400 leading-relaxed mb-10 font-light italic max-w-3xl mx-auto">
              Descubra como a beleza pode ser realçada com técnica, sensibilidade e propósito. Resultados que respeitam sua identidade única.
            </p>
            <div className="h-[1px] w-32 bg-[#c5a059] mx-auto"></div>
          </div>
        </div>
      </section>

      {/* Who Am I - Centered Narrative */}
      <section className="py-24 lg:py-40 px-6 max-w-5xl mx-auto text-center">
        <div className="mb-20 relative inline-block">
           <div className="absolute -inset-6 border border-[#c5a059]/20 rounded-[3rem] lg:rounded-[4rem]"></div>
           <img 
            src={EXPERT_DATA.secondaryHeroImg} 
            className="relative rounded-[2rem] lg:rounded-[3rem] shadow-2xl w-full max-w-lg mx-auto object-cover aspect-[4/5] brightness-110" 
           />
        </div>
        <div>
          <h2 className="text-5xl lg:text-8xl font-bold mb-10 text-white serif italic">Excelência em cada detalhe.</h2>
          <p className="text-lg lg:text-2xl text-gray-400 leading-relaxed mb-16 font-light max-w-3xl mx-auto">
            Minha missão é elevar sua autoestima através de procedimentos minimamente invasivos que priorizam a <span className="text-[#c5a059] font-medium italic">harmonia genuína</span>. Nada de exageros, apenas a sofisticação da sua melhor versão.
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto text-left mb-16">
            {[
              "Atendimento Exclusivo e Privativo",
              "Técnicas de Harmonização sem Estigmas",
              "Bioestimuladores de última geração",
              "Foco em Gerenciamento de Pele"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-6 group bg-white/5 p-6 rounded-2xl border border-white/5">
                <div className="w-12 h-12 rounded-full border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] font-black text-xl">
                  ✓
                </div>
                <span className="text-gray-200 font-medium text-lg italic serif">{item}</span>
              </div>
            ))}
          </div>
          
          <button 
            onClick={whatsappRedirect}
            className="w-full max-w-md py-5 px-10 rounded-2xl bg-white/5 border border-[#c5a059]/40 text-[#c5a059] font-bold text-lg hover:bg-[#c5a059]/10 transition-all uppercase tracking-widest mx-auto block mb-4"
          >
            Falar com a Dra. no WhatsApp
          </button>
        </div>
      </section>

      {/* Results Gallery - Symmetrical Grid */}
      <section className="bg-[#050505] py-24 lg:py-40 px-6 relative">
        <div className="max-w-7xl mx-auto text-center mb-16 lg:mb-24">
          <h2 className="text-5xl lg:text-8xl font-bold text-white mb-6 serif italic">O Poder da Transformação.</h2>
          <p className="text-[#c5a059] uppercase tracking-[0.5em] text-xs font-black">Galeria de Resultados Exclusivos</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8 max-w-7xl mx-auto">
          {SOCIAL_PROOFS.map((url, i) => (
            <div 
              key={i} 
              className="aspect-square rounded-2xl lg:rounded-[2.5rem] overflow-hidden cursor-pointer group relative shadow-2xl border border-white/5 bg-white/5"
              onClick={() => setSelectedImg(url)}
            >
              <img src={url} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" />
            </div>
          ))}
        </div>
        <p className="text-center text-[10px] text-gray-600 mt-16 italic tracking-[0.4em] uppercase">Os resultados são únicos e variam conforme a anatomia individual.</p>
      </section>

      {/* Why Trust Cards - Symmetric Grid */}
      <section className="py-24 lg:py-40 px-6 bg-black">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 text-center">
           {[
             { title: "Discrição Absoluta", desc: "Seu tratamento é um segredo nosso. Foco em privacidade total e ambiente acolhedor." },
             { title: "Olhar Artístico", desc: "Mais que injetar, eu desenho e esculpo sua face com arte e sensibilidade anatômica." },
             { title: "Segurança de Elite", desc: "Protocolos hospitalares de segurança máxima em ambiente de puro luxo." },
             { title: "Suporte 24/7", desc: "Acompanhamento próximo e humanizado no pós-procedimento imediato." },
             { title: "Materiais Premium", desc: "Trabalhamos apenas com o topo da pirâmide estética mundial. Apenas marcas líderes." },
             { title: "Efeito 'O que você fez?'", desc: "Aquele resultado que todos notam que você está radiante, mas ninguém sabe o que mudou." }
           ].map((card, i) => (
             <div key={i} className="bg-white/5 border border-white/10 p-12 rounded-[3rem] hover:bg-white/10 transition-all group flex flex-col items-center">
               <div className="w-16 h-[2px] bg-[#c5a059] mb-10 group-hover:w-24 transition-all"></div>
               <h3 className="text-2xl lg:text-4xl font-bold mb-6 text-[#c5a059] serif italic">{card.title}</h3>
               <p className="text-base lg:text-xl text-gray-400 leading-relaxed font-light">{card.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-40 bg-[#080808] relative px-6">
        <div className="max-w-6xl mx-auto text-center">
           <h2 className="text-5xl lg:text-8xl font-bold mb-6 serif italic">Vozes da Satisfação</h2>
           <p className="text-[#c5a059] uppercase tracking-[0.4em] text-xs mb-16 font-black">Feedback Real de nossas Pacientes</p>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="rounded-3xl lg:rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 bg-white/5 hover:scale-[1.02] transition-all duration-500">
                  <img src={t} className="w-full h-auto object-cover" alt={`Depoimento ${i + 1}`} />
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Lifestyle Scroll */}
      <section className="py-24 lg:py-40 bg-black border-y border-white/5 overflow-hidden">
        <div className="flex overflow-x-auto whitespace-nowrap scrollbar-hide gap-8 lg:gap-12 px-12">
          {HEART_GALLERY.map((img, i) => (
            <div key={i} className="h-[400px] lg:h-[650px] aspect-[3/4] rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden shadow-2xl inline-block border border-white/10 shrink-0 bg-white/5">
              <img src={img} className="w-full h-full object-cover brightness-110" />
            </div>
          ))}
        </div>
      </section>

      {/* Pre-Map WhatsApp CTA Section - NEW ADDITION */}
      <section className="py-24 lg:py-32 bg-[#050505] text-center px-6 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
           <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#c5a059] via-transparent to-transparent"></div>
        </div>
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-4xl lg:text-7xl font-bold mb-8 serif italic">Inicie sua Jornada.</h2>
          <p className="text-lg lg:text-2xl text-gray-400 mb-12 leading-relaxed font-light italic">
            Pronta para a melhor versão de si mesma? Agende sua avaliação VIP diretamente com a <span className="text-[#c5a059] font-medium">Dra. Fernanda Prado</span> via WhatsApp.
          </p>
          <button 
            onClick={whatsappRedirect}
            className="btn-premium w-full max-w-md py-6 px-12 rounded-2xl text-black font-black text-xl lg:text-2xl flex items-center justify-center gap-4 shadow-[0_25px_60px_rgba(197,160,89,0.4)] hover:scale-105 active:scale-95 transition-all uppercase tracking-widest mx-auto block"
          >
            FALAR NO WHATSAPP AGORA
          </button>
          <p className="text-[10px] text-gray-600 mt-8 font-black uppercase tracking-[0.4em]">Sua beleza merece esse cuidado especial.</p>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] lg:h-[600px] w-full relative">
         <iframe 
          title="Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116524.32131972827!2d-46.46740667500366!3d-24.032644265449764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce1829e16d4a67%3A0x6a05353594892797!2sPraia%20Grande%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: 'grayscale(0.5) contrast(1.1) brightness(0.7)' }} 
          loading="lazy"
        ></iframe>
      </section>

      {/* Footer - Symmetrical Ending */}
      <footer className="py-32 lg:py-48 px-6 bg-black text-center relative">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-[#c5a059] to-transparent"></div>
         <div className="mb-16 mt-12">
            <span className="signature text-7xl lg:text-[10rem] text-[#c5a059]">Dra. {EXPERT_DATA.name}</span>
            <p className="text-gray-400 mt-10 font-black tracking-[0.6em] uppercase text-xs lg:text-sm italic">Harmonização Facial de Elite • Praia Grande/SP</p>
         </div>
         <div className="flex justify-center gap-12 lg:gap-24 mb-20">
            <a href={EXPERT_DATA.instagram} target="_blank" className="text-gray-500 text-[10px] lg:text-xs font-bold uppercase tracking-[0.5em] hover:text-[#c5a059] transition-colors">Instagram</a>
            <a href={EXPERT_DATA.whatsapp} target="_blank" className="text-gray-500 text-[10px] lg:text-xs font-bold uppercase tracking-[0.5em] hover:text-[#c5a059] transition-colors">WhatsApp VIP</a>
         </div>
         <p className="text-[10px] text-gray-800 uppercase tracking-[0.7em] font-medium">© 2024 Dra. Fernanda Prado • Luxo & Naturalidade</p>
      </footer>
    </div>
  );
};
