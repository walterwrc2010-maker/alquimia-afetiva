import React from 'react';
import { ScreenName } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex-1 flex flex-col pb-24">
      {/* Header */}
      <header className="flex items-center justify-between p-5 sticky top-0 z-40 bg-background-dark/80 backdrop-blur-md">
        <div className="flex flex-col items-start leading-none">
          <h2 className="text-white text-xl font-extrabold tracking-tight">Alquimia Afetiva</h2>
          <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase mt-0.5">Cozinha Fit</span>
        </div>
        <button onClick={() => onNavigate(ScreenName.HOW_IT_WORKS)} className="flex items-center justify-center rounded-full h-10 w-10 bg-white/10 text-white hover:bg-white/20 transition-colors shadow-sm">
           <span className="material-symbols-outlined">info</span>
        </button>
      </header>

      <main className="flex flex-col gap-6 px-4">
        {/* Hero Card */}
        <div className="relative w-full rounded-[2.5rem] overflow-hidden bg-surface-card shadow-2xl min-h-[500px] flex flex-col justify-end group border border-white/5">
          <div className="absolute inset-0 z-0">
             <img 
                alt="Healthy food bowl" 
                className="w-full h-full object-cover opacity-90 scale-105 group-hover:scale-110 transition-transform duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAewJbSKPDHYJ3aORET0fYJJ9wd4cT2N102e8f_grzsXKRiaFS2uxGzDeoNbQcrTs4E2WndJtdAl8Sf6D1tkKw7ynlSIZJMgECOBKDMugJUipyP321kqEDHnDuqy306vdlGPs6jdghF-Mznz5pUN6HKKUUYzrgm0Vccl4IJH8CR1R-63zSsLWo_IaH4jAvCVNXEg9GejwmT3icJ1R9h4tY3h4lG6YKDjePlvAFhHN2r5a0no0n4MM9J6XzjWo6fmLaI8xy6sYdtgug"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent"></div>
          </div>
          
          <div className="relative z-10 p-6 pb-8 flex flex-col gap-4 items-start">
             <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-1.5">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-black">
                   <span className="material-symbols-outlined text-[14px]">local_dining</span>
                </span>
                <span className="text-white text-[10px] font-bold uppercase tracking-wider">Cozinha Fit Artesanal</span>
             </div>

             <h1 className="text-white text-[38px] font-extrabold leading-[1.05] tracking-tight mt-2">
               Alimentação saudável com <span className="text-primary font-serif italic pr-1">afeto</span>.
             </h1>
             
             <p className="text-gray-300 text-sm font-medium leading-relaxed max-w-[90%]">
               Marmitas fit congeladas de 320g. Sabores autênticos que nutrem o corpo e a alma.
             </p>

             <button 
                onClick={() => onNavigate(ScreenName.MENU)}
                className="w-full mt-4 flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-black font-bold h-14 rounded-2xl transition-all shadow-glow active:scale-95"
             >
                <span className="material-symbols-outlined">restaurant_menu</span>
                Peça agora
             </button>

             {/* Social Proof */}
             <div className="flex items-center gap-3 mt-2 bg-black/30 backdrop-blur-sm p-2 pr-4 rounded-full border border-white/5">
                <div className="flex -space-x-2">
                   <img className="h-7 w-7 rounded-full ring-2 ring-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqsOcP99vtFOObU_WSW089etQOKaOVtsolmZKzf_5_PcMt0d27dXRmzasMTjb55WBSAp435_bNTDrQ5ewgyKYn_jBnSjc2VJnwZZx359VmMdPLWDi8LOzCF5P83knBJ0-1_Pst7qBBVywFtWRA-pa22k3N1Wpwnj6B9cwmQqtA5ucU-uvF8UmNrn6uKSOhmzyd7yIpwfVo2O9VGgrZyxN6enpkJ7vnE8cb3TEwPtrowmCXPnS-TEwxGFpH1IlXFkorXwv5G_9rSkY" alt="User 1" />
                   <img className="h-7 w-7 rounded-full ring-2 ring-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0mZu_AYu4sNk7qxDgss78vEDpnqjWEUS5KvB0v6B86Rz_12VYn8AyJPfHalr_lgLZGYRiDXdORijFWRm8gKp_htyqXzWPTH6-aCluk4iFqE6jdMqM7eV5Yoss5iwMPFGZYVZj3iFTaYeTzgC5KMOGmJDGaHqJ038fThadEbb6wO2jd7NmPy86Jt4uC70hANvbpJBxo9im7QZY-A0wbBWF0qfXIWjCCRUXvy8KNPJ5Mq2mrRHK4Lx3tqZA21VfUsWytAsGqklTSKk" alt="User 2" />
                   <div className="h-7 w-7 rounded-full ring-2 ring-background-dark bg-surface-dark flex items-center justify-center text-[9px] font-bold text-white">+2k</div>
                </div>
                <span className="text-xs text-white/90 font-medium">clientes satisfeitos</span>
             </div>
          </div>
        </div>

        {/* Feature Pills */}
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
           {['100% Natural', 'Ultracongelado', 'Chef Especialista'].map((feature, i) => (
             <div key={i} className="flex h-12 shrink-0 items-center justify-center gap-x-2 rounded-2xl bg-surface-dark border border-white/5 px-5 shadow-sm">
                <span className="text-lg">{i === 0 ? '🍃' : i === 1 ? '❄️' : '👩‍🍳'}</span>
                <p className="text-white text-xs font-bold">{feature}</p>
             </div>
           ))}
        </div>

        {/* Highlights */}
        <div>
           <div className="flex items-center justify-between mb-4">
              <h3 className="text-white text-lg font-bold">Destaques da Semana</h3>
              <button onClick={() => onNavigate(ScreenName.MENU)} className="text-primary text-xs font-bold hover:underline">Ver tudo</button>
           </div>
           
           <div className="flex flex-col gap-3">
              <div 
                onClick={() => onNavigate(ScreenName.PRODUCT_DETAIL)}
                className="flex items-center p-3 rounded-[1.25rem] bg-surface-dark border border-white/5 gap-4 active:scale-[0.98] transition-transform cursor-pointer"
              >
                  <div className="h-24 w-24 shrink-0 rounded-2xl overflow-hidden bg-gray-800">
                     <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA23IsFlSDYNHUh5m9vnudtaYRiFcRphIZYqsYKlm76Sph4OvwcEKDBtIeDsAWypVKjvCzj_xCTNe0hGP5g-Dq4TBAyqiNDPayPqZ0HeYGV3PNu53Mt7VGruEV2FVyOaf6ZU5dUcQQl798Y-FbhTs1Cgx_oPL9iDaZAXzPzlcd4-FyF1fQGXRomxv5NojmQNjZELr9BE5uiZwrlDByqG3XAGds6rG9ZDI_ijJCNk04BskA2cJVK1YnbWYiruqX__gY7fYyKyNPpdqA" className="h-full w-full object-cover" alt="Meal" />
                  </div>
                  <div className="flex flex-col flex-1 gap-1">
                     <h4 className="text-base font-bold text-white leading-tight">Frango com Batata Doce</h4>
                     <p className="text-[10px] font-medium text-gray-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">scale</span> 320g • 350kcal
                     </p>
                     <div className="flex items-center justify-between mt-auto">
                        <span className="text-primary text-base font-bold">R$ 22,90</span>
                        <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-white"><span className="material-symbols-outlined text-[18px]">add</span></div>
                     </div>
                  </div>
              </div>

              <div 
                onClick={() => onNavigate(ScreenName.PRODUCT_DETAIL)}
                className="flex items-center p-3 rounded-[1.25rem] bg-surface-dark border border-white/5 gap-4 active:scale-[0.98] transition-transform cursor-pointer"
              >
                  <div className="h-24 w-24 shrink-0 rounded-2xl overflow-hidden bg-gray-800">
                     <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuABOwKTsHUiN6vhk0R3kw7WI8uQRlegGwcGCz5xU3z_TyEHSjB8AC2nYZCCBlveVp0TjQqqf8vGk2vxFF2zZjLYwhBtrq4w2TvOwTRPhnduIqnMCvjrTrJ6GHFhBPKxBG3uGcadQEj1MU42ftjRa3aOKJdsiVXKjoOgWxsR7A9HMuOIxkBsN-B9rzrZCGqHKBAp4UcsSJTltpJjhps92CCIFVR0dseG7o5UgHN6TfyYV7Ra0LYgBPTdNNFRpD66nF0DYVHb21OHrjQ" className="h-full w-full object-cover" alt="Meal" />
                  </div>
                  <div className="flex flex-col flex-1 gap-1">
                     <h4 className="text-base font-bold text-white leading-tight">Escondidinho de Abóbora</h4>
                     <p className="text-[10px] font-medium text-gray-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">scale</span> 320g • 280kcal
                     </p>
                     <div className="flex items-center justify-between mt-auto">
                        <span className="text-primary text-base font-bold">R$ 24,90</span>
                        <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-white"><span className="material-symbols-outlined text-[18px]">add</span></div>
                     </div>
                  </div>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
};

export default HomeScreen;
