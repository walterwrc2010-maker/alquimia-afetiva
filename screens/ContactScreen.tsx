import React from 'react';
import { ScreenName } from '../types';

interface ContactScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

const ContactScreen: React.FC<ContactScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-background-dark min-h-screen p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="w-full max-w-[360px] bg-surface-dark/90 backdrop-blur-md rounded-[2rem] overflow-hidden shadow-2xl relative border border-white/5 flex flex-col items-center">
         <div className="absolute top-6 right-6 z-20">
             <button onClick={() => onNavigate(ScreenName.CART)} className="relative p-2 text-gray-400 hover:text-white transition-colors">
                 <span className="material-symbols-outlined">shopping_cart</span>
                 <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
             </button>
         </div>

         <div className="relative z-10 flex flex-col w-full px-6 py-12 items-center text-center">
             <div className="flex flex-col items-center justify-center mb-8">
                 <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-transparent flex items-center justify-center mb-4 border border-primary/20 shadow-glow">
                     <span className="material-symbols-outlined text-primary text-[32px]">soup_kitchen</span>
                 </div>
                 <h1 className="font-serif text-3xl text-white leading-none mb-2 tracking-wide">Alquimia Afetiva</h1>
                 <span className="font-display text-primary text-xs font-bold tracking-[0.3em] uppercase opacity-90">Cozinha Fit</span>
             </div>

             <div className="mb-10 space-y-3">
                 <h2 className="text-white tracking-tight text-xl font-bold leading-tight">Vamos conversar?</h2>
                 <p className="text-gray-400 text-sm font-normal leading-relaxed px-2">
                     Tem dúvidas sobre o cardápio ou quer garantir suas marmitas da semana? Fale conosco para um atendimento exclusivo.
                 </p>
             </div>

             <div className="w-full mb-8">
                 <button className="group flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 bg-gradient-to-r from-primary to-primary-hover transition-all text-black gap-3 px-6 shadow-glow hover:brightness-110 active:scale-[0.98]">
                     <span className="material-symbols-outlined text-[24px]">chat</span>
                     <span className="text-sm font-bold leading-normal tracking-wide uppercase">Chamar no WhatsApp</span>
                 </button>
             </div>

             <div className="w-full pt-6 border-t border-white/5">
                 <div className="flex items-center justify-center gap-2 text-gray-500 opacity-80">
                     <span className="material-symbols-outlined text-[18px] text-primary">public</span>
                     <span className="text-xs font-medium tracking-wide">Atendimento em todo o Brasil</span>
                 </div>
             </div>
         </div>
      </div>
      
      <button onClick={() => onNavigate(ScreenName.HOME)} className="mt-8 text-gray-500 hover:text-white flex items-center gap-2 text-sm font-medium">
          <span className="material-symbols-outlined">arrow_back</span> Voltar ao início
      </button>
    </div>
  );
};

export default ContactScreen;
