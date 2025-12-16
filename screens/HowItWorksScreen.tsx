import React from 'react';
import { ScreenName } from '../types';

interface HowItWorksScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

const HowItWorksScreen: React.FC<HowItWorksScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex-1 flex flex-col bg-background-dark min-h-screen">
      <header className="sticky top-0 z-50 flex items-center bg-background-dark/95 backdrop-blur-md px-4 py-4 justify-between border-b border-white/5">
        <button onClick={() => onNavigate(ScreenName.HOME)} className="flex size-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold leading-tight flex-1 text-center pr-10">Como Funciona</h1>
      </header>

      <div className="px-6 py-8 flex flex-col items-center justify-center text-center">
         <div className="mb-6 relative size-24 rounded-full bg-primary/20 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl"></div>
            <span className="material-symbols-outlined text-primary text-[40px]">restaurant_menu</span>
         </div>
         <h2 className="text-2xl font-bold leading-tight mb-2 text-white">Praticidade em <span className="text-primary">4 passos</span></h2>
         <p className="text-gray-400 text-base font-normal leading-relaxed max-w-[280px]">
            Descubra como levar a Alquimia Afetiva para a sua rotina de forma simples.
         </p>
      </div>

      <div className="flex-1 px-5 pb-8">
         <div className="grid grid-cols-[48px_1fr] gap-x-4">
            {[
                { step: '1', title: 'Escolha seu Combo', desc: 'Navegue pelo nosso cardápio variado de 320g e monte seu kit.', icon: 'checklist' },
                { step: '2', title: 'Preparo Artesanal', desc: 'Nossos chefs preparam tudo com ingredientes frescos e utilizam ultra-congelamento.', icon: 'skillet' },
                { step: '3', title: 'Entrega Rápida', desc: 'Receba no conforto de casa em horários agendados.', icon: 'two_wheeler' },
                { step: '4', title: 'Só Aquecer', desc: '5 minutos no microondas e sua refeição saudável está pronta.', icon: 'microwave', last: true }
            ].map((s, i) => (
                <React.Fragment key={i}>
                    <div className="flex flex-col items-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-surface-dark border border-white/10 shadow-lg z-10">
                            <span className="material-symbols-outlined text-primary text-xl">{s.icon}</span>
                        </div>
                        {!s.last && <div className="w-[2px] bg-gradient-to-b from-primary/50 to-primary/5 h-full min-h-[60px]"></div>}
                    </div>
                    <div className="flex flex-col pb-8 pt-1">
                        <h3 className="text-lg font-bold text-white mb-1">{s.step}. {s.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                    </div>
                </React.Fragment>
            ))}
         </div>
      </div>

      <div className="px-5 pb-24">
         <div className="bg-surface-dark rounded-2xl p-4 flex items-start gap-3 border border-primary/20">
             <span className="material-symbols-outlined text-primary mt-1">info</span>
             <div>
                 <h4 className="text-white text-sm font-bold mb-1">Dica da Chef</h4>
                 <p className="text-gray-400 text-xs leading-normal">Você pode armazenar suas marmitas por até 90 dias no congelador sem perder os nutrientes!</p>
             </div>
         </div>
         <button 
            onClick={() => onNavigate(ScreenName.MENU)}
            className="w-full mt-6 flex items-center justify-center gap-2 rounded-full h-14 bg-primary hover:bg-primary-hover text-black text-lg font-bold shadow-glow"
         >
             <span>Ver Cardápio da Semana</span>
             <span className="material-symbols-outlined">arrow_forward</span>
         </button>
      </div>
    </div>
  );
};

export default HowItWorksScreen;
