import React from 'react';
import { ScreenName } from '../types';

interface CartScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

const CartScreen: React.FC<CartScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex-1 flex flex-col bg-background-dark min-h-screen">
       <header className="sticky top-0 z-40 bg-background-dark/95 backdrop-blur-md border-b border-white/5 px-4 py-4">
         <div className="flex items-center justify-between">
           <button onClick={() => onNavigate(ScreenName.MENU)} className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors">
             <span className="material-symbols-outlined">arrow_back</span>
           </button>
           <h1 className="text-lg font-bold text-white pr-10">Seu Carrinho</h1>
           <div></div>
         </div>
       </header>

       <main className="flex-1 overflow-y-auto pb-32 no-scrollbar">
         <div className="px-5 py-6">
            <p className="text-gray-400 text-sm font-medium">Você selecionou <span className="text-white font-bold">3 itens</span> da sua cozinha afetiva favorita.</p>
         </div>

         <div className="flex flex-col gap-3 px-4">
             {/* Item 1 */}
             <div className="flex gap-4 rounded-[1.5rem] bg-surface-dark border border-white/5 p-3">
                 <div className="relative shrink-0 overflow-hidden rounded-xl size-[88px]">
                     <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-AZga4uR-EZ_lCILgpoVaCSFJ8_-eIC2lTm10ur6Q-P-Tf5cG-v-AloVI9mTDyZC8FfPAOjXwPLF5PLjnWR0E8q8Y6g_zHfoEYzkYhYlwRczpACZPJMUflJtu93sLW0HKM78j7hit8Qgjzuq2ukTt6a1BDZoe0a10fP3cueycj0Y6ID7jKmwiCJcgFYOBf4vEnHkfWq06Iw-tqAypnuSJS2x3ZGnX2jp9-q_njkrFAOLAKZK5dtG9UN7phR5UCSzM3Ta9xNoD6UE" className="h-full w-full object-cover" alt="Item" />
                 </div>
                 <div className="flex flex-1 flex-col justify-between py-1">
                     <div className="flex justify-between items-start">
                         <h3 className="text-white text-base font-bold leading-tight">Strogonoff de Frango</h3>
                         <button className="text-gray-500 hover:text-red-400"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                     </div>
                     <p className="text-gray-500 text-xs mt-1 truncate">Arroz integral, frango cubos, molho.</p>
                     <div className="flex items-end justify-between mt-2">
                         <p className="text-primary text-sm font-bold">R$ 22,90</p>
                         <div className="flex items-center bg-black/40 rounded-full p-1 h-8 border border-white/5">
                             <button className="w-6 flex items-center justify-center text-white"><span className="material-symbols-outlined text-[16px]">remove</span></button>
                             <span className="w-6 text-center text-sm font-semibold text-white">2</span>
                             <button className="w-6 flex items-center justify-center bg-primary text-black rounded-full h-6"><span className="material-symbols-outlined text-[16px]">add</span></button>
                         </div>
                     </div>
                 </div>
             </div>

             {/* Item 2 */}
             <div className="flex gap-4 rounded-[1.5rem] bg-surface-dark border border-white/5 p-3">
                 <div className="relative shrink-0 overflow-hidden rounded-xl size-[88px]">
                     <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAc4v2ow2BrVnZMM-QJ8Q_oRV7T8TA_oYmxRxVWIRo_Dy7sz15wlppuab8HV3olEl58BMqCbt2ISwEfXkroNWN2G_eCGAwADHd-GFoFIh02IUARvgU3gSwv0leQHEcevQKj-nz55h8gzzKveF8hKVRWMvX-S1fdoB5TBE7hHueynCzRI5QooucicLZPXX_tDw4d-NfS3VKcipkjr0rxqoyLmoHgCrQD-NgvobitY33zteYRKmQOQiwneXyikRblFr5m7p4PufOBiSc" className="h-full w-full object-cover" alt="Item" />
                 </div>
                 <div className="flex flex-1 flex-col justify-between py-1">
                     <div className="flex justify-between items-start">
                         <h3 className="text-white text-base font-bold leading-tight">Lasanha de Berinjela</h3>
                         <button className="text-gray-500 hover:text-red-400"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                     </div>
                     <p className="text-gray-500 text-xs mt-1 truncate">Berinjela grelhada, carne magra.</p>
                     <div className="flex items-end justify-between mt-2">
                         <p className="text-primary text-sm font-bold">R$ 24,90</p>
                         <div className="flex items-center bg-black/40 rounded-full p-1 h-8 border border-white/5">
                             <button className="w-6 flex items-center justify-center text-white"><span className="material-symbols-outlined text-[16px]">remove</span></button>
                             <span className="w-6 text-center text-sm font-semibold text-white">1</span>
                             <button className="w-6 flex items-center justify-center bg-primary text-black rounded-full h-6"><span className="material-symbols-outlined text-[16px]">add</span></button>
                         </div>
                     </div>
                 </div>
             </div>
         </div>

         {/* Summary */}
         <div className="mt-8 px-6 space-y-3">
             <div className="h-px w-full bg-white/10"></div>
             <div className="flex justify-between items-center text-sm">
                 <span className="text-gray-400">Subtotal</span>
                 <span className="text-white font-medium">R$ 89,60</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                 <span className="text-gray-400">Entrega</span>
                 <span className="text-primary text-xs font-bold bg-primary/10 px-2 py-0.5 rounded-full">Calcular no WhatsApp</span>
             </div>
         </div>

         {/* Upsell */}
         <div className="mt-8 px-6 pb-6">
             <h3 className="text-white text-sm font-bold mb-4">Adicione uma bebida</h3>
             <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                 <div className="shrink-0 w-24 flex flex-col gap-2">
                     <div className="rounded-xl overflow-hidden aspect-square relative bg-white/5">
                         <button className="absolute top-1 right-1 bg-black/50 hover:bg-primary text-white hover:text-black rounded-full p-1"><span className="material-symbols-outlined text-[16px]">add</span></button>
                         <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeDtA7ZY-7LE8WYN8dYxIVmoPg9ygi2u7oaLYO4RfWs25GogoEFdIEqnphjYk2x8BOJFaCrzq1uaGlN08vN-jPYdaiKMtyNU6u2Wkx9aib-97Jtl5pbLc7XDtHUWuyIGDVnzWkyWXkVl6WKsSajaSzk9_zRPbbFMU8_ZIveNNwfzEit5ApKP0tJ9aN5e_UyLzY-GOciSgJQGfBezpQSy8RgVTpi7BVYxVoNFRTh0apPv8nOnZxrhIw_0E0E-mz3DDGyK6WF-Zx0zc" className="h-full w-full object-cover opacity-80" alt="Drink" />
                     </div>
                     <p className="text-xs text-white truncate">Suco Verde</p>
                     <p className="text-xs text-gray-500">R$ 12,00</p>
                 </div>
                 <div className="shrink-0 w-24 flex flex-col gap-2">
                     <div className="rounded-xl overflow-hidden aspect-square relative bg-white/5">
                         <button className="absolute top-1 right-1 bg-black/50 hover:bg-primary text-white hover:text-black rounded-full p-1"><span className="material-symbols-outlined text-[16px]">add</span></button>
                         <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJQGyiJyxK1R71B73gnFoiqPLk-V1ZZwBPH200dU8ZbYZe-RcNA41f8ZzZKM824YTqT-K4z1TMQSHyPM0ToQ8AuBh-GfZg92ZkVIm06Mur0Yjt21C2o7eTu3TarCCwPNANq86cT8kmTapKsIsufb1MmNXeQXNzuz9in1cDoo4kjKfVQ4WHhdh5u4LLZf1bMluAwHmwc-xWzdyOnXA5LlYrVW7wa8JpVig4Oz-fBXzaBAWm0lapG_ZsYNkFmowfgOQTmmTes_6gYKo" className="h-full w-full object-cover opacity-80" alt="Drink" />
                     </div>
                     <p className="text-xs text-white truncate">Chá Hibisco</p>
                     <p className="text-xs text-gray-500">R$ 8,00</p>
                 </div>
             </div>
         </div>
       </main>

       <footer className="absolute bottom-0 left-0 w-full bg-surface-dark border-t border-white/5 p-4 pb-8 backdrop-blur-xl">
          <div className="flex flex-col gap-4">
              <div className="flex justify-between items-end px-2">
                  <span className="text-gray-400 text-sm font-medium">Total estimado</span>
                  <span className="text-white text-2xl font-bold">R$ 89,60</span>
              </div>
              <button 
                onClick={() => onNavigate(ScreenName.LANDING)}
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-black font-bold text-base py-4 px-6 rounded-full transition-all shadow-glow active:scale-[0.98]"
              >
                  <span className="material-symbols-outlined">chat</span>
                  Finalizar pelo WhatsApp
              </button>
          </div>
       </footer>
    </div>
  );
};

export default CartScreen;
