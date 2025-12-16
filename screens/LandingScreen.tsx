import React from 'react';
import { ScreenName } from '../types';

interface LandingScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

const LandingScreen: React.FC<LandingScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark min-h-screen justify-between relative">
       <header className="w-full px-6 py-6 flex items-center justify-between relative z-10">
           <div className="flex items-center gap-3">
               <div className="bg-primary/10 p-2 rounded-xl">
                   <span className="material-symbols-outlined text-primary text-[26px]">spa</span>
               </div>
               <div className="flex flex-col">
                   <h2 className="text-white text-xl font-extrabold tracking-tight leading-none">Alquimia Afetiva</h2>
                   <span className="text-primary text-[11px] font-bold uppercase tracking-[0.15em] pt-0.5">Cozinha Fit</span>
               </div>
           </div>
           <button onClick={() => onNavigate(ScreenName.HOME)} className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white shadow-sm active:scale-95">
               <span className="material-symbols-outlined text-[22px]">close</span>
           </button>
       </header>

       <main className="flex-1 flex flex-col items-center justify-start px-6 pb-6 w-full max-w-md mx-auto pt-4">
           <div className="relative w-full mb-8 group">
               <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full transform scale-90 translate-y-4"></div>
               <div className="relative w-full aspect-square rounded-[2.5rem] overflow-hidden border-4 border-white/10 shadow-2xl">
                   <div 
                     className="w-full h-full bg-center bg-no-repeat bg-cover transform transition-transform duration-700 group-hover:scale-105" 
                     style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA23WbXqtKvEavNZhcvTrt0Hj6FWH38ECGxfrUqydho6SGLn82R3as0gKXzdu5gAZJMEmAD-KBCDO1P_9A2_HLnseYG0281piZ-L6M9EOvIBs0zzA3OuH8RBV338TTxhGTwLedf9sxYv41ldkKH6F8RTp2payP9uKeeoOYUXyegeyIv7_6tmp_t-npLDVtkAaVCutnDefZzwDQFyee2WHEzJ6Jx_v1aVlBo-N_Bg898fcGnLDWx8lFMR0DLO5CbBjNROnmZibsHsqo")'}}
                   >
                       <div className="absolute inset-0 bg-gradient-to-t from-background-dark/60 to-transparent opacity-40"></div>
                   </div>
               </div>
               <div className="absolute -bottom-5 right-6 bg-[#1a2e1a] px-5 py-2.5 rounded-full shadow-xl border border-primary/20 flex items-center gap-2 z-10">
                   <span className="material-symbols-outlined text-primary text-base">ac_unit</span>
                   <span className="text-xs font-bold text-white uppercase tracking-wider">Ultracongelado</span>
               </div>
           </div>

           <div className="text-center space-y-4 mb-8">
               <h1 className="text-white text-3xl font-extrabold leading-[1.15] tracking-tight">
                   Saúde e sabor <br/>
                   <span className="text-primary">na sua porta.</span>
               </h1>
               <p className="text-gray-300 text-base font-medium leading-relaxed max-w-[320px] mx-auto">
                   Simplifique sua rotina. Refeições de 320g, nutritivas e preparadas com afeto para alimentar seus objetivos.
               </p>
           </div>

           <div className="grid grid-cols-2 gap-3 w-full">
               <div className="bg-white/5 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 border border-white/5 shadow-sm">
                   <span className="material-symbols-outlined text-primary text-2xl">local_shipping</span>
                   <span className="text-sm font-semibold text-gray-200">Entrega Rápida</span>
               </div>
               <div className="bg-white/5 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 border border-white/5 shadow-sm">
                   <span className="material-symbols-outlined text-primary text-2xl">nutrition</span>
                   <span className="text-sm font-semibold text-gray-200">100% Natural</span>
               </div>
           </div>
       </main>

       <div className="w-full px-6 pb-12 pt-10 bg-[#050f05] rounded-t-[2.5rem] shadow-[0_-15px_60px_rgba(0,0,0,0.4)] z-20 border-t border-white/5 relative mt-4">
           <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-white/10 rounded-full"></div>
           <div className="max-w-md mx-auto flex flex-col items-center gap-7">
               <div className="text-center space-y-3">
                   <h2 className="text-2xl font-bold text-white leading-tight">Pronto para transformar<br/>sua alimentação?</h2>
                   <p className="text-gray-400 text-sm font-medium leading-relaxed max-w-[280px] mx-auto">Cardápio saudável, prático e delicioso a um clique de distância.</p>
               </div>
               <button className="group w-full relative flex items-center justify-center gap-3 bg-primary hover:bg-[#0fdc0f] active:scale-[0.98] transition-all duration-200 text-[#050f05] rounded-2xl h-16 px-6 shadow-glow overflow-hidden">
                   <span className="material-symbols-outlined text-[26px] group-hover:scale-110 transition-transform relative z-10">chat</span>
                   <span className="text-base font-bold uppercase tracking-wide relative z-10">Fazer pedido pelo WhatsApp</span>
               </button>
           </div>
       </div>
    </div>
  );
};

export default LandingScreen;
