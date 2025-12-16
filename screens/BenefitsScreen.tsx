import React from 'react';
import { ScreenName } from '../types';

interface BenefitsScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

const BenefitsScreen: React.FC<BenefitsScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex-1 flex flex-col bg-background-dark min-h-screen">
      <div className="flex items-center px-5 py-4 justify-between sticky top-0 z-40 bg-background-dark/80 backdrop-blur-xl border-b border-white/5">
        <button onClick={() => onNavigate(ScreenName.MENU)} className="flex size-10 items-center justify-center rounded-full bg-white/5 text-white cursor-pointer hover:bg-white/10">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-lg font-extrabold text-white">Alquimia Afetiva</span>
        </div>
        <button onClick={() => onNavigate(ScreenName.CART)} className="flex size-10 items-center justify-center rounded-full bg-white/5 text-white">
          <span className="material-symbols-outlined">shopping_bag</span>
        </button>
      </div>

      <div className="pb-32 overflow-y-auto">
        {/* Hero Image */}
        <div className="px-4 pt-4 pb-8">
            <div className="w-full relative rounded-[2rem] overflow-hidden shadow-2xl group border border-white/5">
                <div 
                    className="bg-gray-800 aspect-[4/3] w-full bg-center bg-cover"
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC04CWpcLiMzu5UM0Sq5lRE8zK3K31qYVqlI2gLJ4K8ALzDNaSZDukoxePXODDLs-rlhQbOQa8nZ6fYRYtvVA0HFio4VlR6U48m1iP7WI7tbTb9-PeDpTqZ8kZ9WCmMPUTAhJwbxX9o5dwojxSOTbkpfH9FxnxPvPwIvakd4Q1_flCJtX5VkKdFMYry77K84m9dF3RXp6c5NCCivmwEN9bpIne_y-VZlIF7IRThEwlckScgOiW-1mMiCH-hvEw2xkny40C-NIddoNw")' }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent"></div>
                <div className="absolute inset-x-0 bottom-0 p-6 z-10">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase bg-brand-orange rounded-full">
                            <span className="material-symbols-outlined text-[14px]">local_fire_department</span> Best Seller
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1 text-[10px] font-bold tracking-wider text-black uppercase bg-primary rounded-full">
                            <span className="material-symbols-outlined text-[14px]">scale</span> 320g
                        </span>
                    </div>
                    <h2 className="text-white text-3xl font-extrabold leading-tight mb-2">
                        Marmitas Fit <span className="text-primary">Equilibradas</span>
                    </h2>
                    <p className="text-gray-300 text-sm font-medium leading-relaxed opacity-90">
                        O equilíbrio perfeito de sabor e saúde para transformar sua rotina.
                    </p>
                </div>
            </div>
        </div>

        {/* Intro Text */}
        <div className="px-6 mb-10">
            <h1 className="text-white text-3xl font-extrabold leading-tight mb-4">
                Nutrição que <br/><span className="text-primary">Abraça você.</span>
            </h1>
            <p className="text-gray-400 text-sm font-medium leading-relaxed">
                Descubra como a <span className="text-white font-bold">Alquimia Afetiva</span> revoluciona seu dia: refeições que unem <span className="text-primary">saúde</span>, sabor caseiro inigualável e a praticidade que você precisa.
            </p>
        </div>

        {/* Benefits Grid */}
        <div className="px-6 mb-5 flex items-center gap-3">
            <div className="h-6 w-1.5 bg-primary rounded-full shadow-glow"></div>
            <h2 className="text-white text-xl font-bold">Por que escolher Alquimia?</h2>
        </div>

        <div className="px-4 grid grid-cols-1 gap-4">
            {[
                { icon: 'scale', color: 'text-primary', bg: 'bg-primary/10', title: 'Porção Ideal de 320g', desc: 'A medida exata para saciar sem pesar. Perfeita para reeducação alimentar.' },
                { icon: 'microwave', color: 'text-blue-400', bg: 'bg-blue-500/10', title: 'Praticidade Total', desc: 'Do freezer para o micro-ondas. Tenha uma refeição saudável pronta em minutos.' },
                { icon: 'fitness_center', color: 'text-purple-400', bg: 'bg-purple-500/10', title: 'Foco no Fitness', desc: 'Macros balanceados para potencializar treinos e auxiliar no emagrecimento.' },
                { icon: 'favorite', color: 'text-brand-orange', bg: 'bg-brand-orange/10', title: 'Cozinha com Afeto', desc: 'Ingredientes frescos e tempero caseiro inconfundível. Comida de verdade.' }
            ].map((item, i) => (
                <div key={i} className="p-5 rounded-2xl bg-surface-card border border-white/5 flex items-start gap-4 hover:bg-white/5 transition-colors">
                    <div className={`flex items-center justify-center size-12 rounded-xl ${item.bg} ${item.color} shrink-0 ring-1 ring-white/5`}>
                        <span className="material-symbols-outlined text-[26px]">{item.icon}</span>
                    </div>
                    <div>
                        <h3 className="text-white text-lg font-bold mb-1">{item.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                </div>
            ))}
        </div>

        {/* Testimonials */}
        <div className="mt-12 py-10 bg-white/5 border-y border-white/5 backdrop-blur-sm">
            <div className="px-6 flex items-end justify-between mb-8">
                <div>
                    <span className="text-xs font-bold text-brand-orange tracking-widest uppercase mb-1 block">Depoimentos</span>
                    <h2 className="text-white text-2xl font-extrabold leading-none">Quem provou,<br/>amou!</h2>
                </div>
                <div className="flex flex-col items-end">
                    <div className="flex text-amber-400">
                        {[1,2,3,4,5].map(s => <span key={s} className="material-symbols-outlined text-[18px] fill-current">star</span>)}
                    </div>
                    <span className="text-[10px] font-bold text-gray-400 mt-1">4.9 de 5 estrelas</span>
                </div>
            </div>
            
            <div className="flex overflow-x-auto px-6 gap-4 no-scrollbar snap-x">
                 {[
                     { text: "As marmitas de 320g são a medida certa! Finalmente consegui manter minha dieta sem sentir fome.", author: "Júlia Silva", initials: "JS", color: "from-brand-orange to-red-500" },
                     { text: "A praticidade de ter comida saudável pronta em 5 minutos salvou minha rotina. O tempero é caseiro mesmo.", author: "Rafael Melo", initials: "RM", color: "from-primary to-green-600" }
                 ].map((t, i) => (
                    <div key={i} className="snap-center shrink-0 w-[280px] bg-surface-card p-6 rounded-2xl border border-white/5 relative">
                        <span className="material-symbols-outlined absolute top-4 right-4 text-4xl text-white/5 rotate-180">format_quote</span>
                        <p className="text-gray-300 text-sm italic mb-6 relative z-10">"{t.text}"</p>
                        <div className="mt-auto flex items-center gap-3">
                            <div className={`size-9 rounded-full bg-gradient-to-br ${t.color} text-white flex items-center justify-center font-bold text-xs`}>{t.initials}</div>
                            <div>
                                <p className="text-xs font-bold text-white">{t.author}</p>
                                <div className="flex items-center gap-1 opacity-70">
                                    <span className="material-symbols-outlined text-[12px] text-primary">verified</span>
                                    <p className="text-[10px] text-gray-500">Cliente Verificado</p>
                                </div>
                            </div>
                        </div>
                    </div>
                 ))}
            </div>
        </div>

        {/* Quality Badges */}
        <div className="px-4 py-10 flex flex-col items-center justify-center text-center opacity-60">
            <div className="flex items-center gap-6 mb-3">
                 {[
                     {icon: 'verified', label: 'Garantia'},
                     {icon: 'eco', label: 'Natural'},
                     {icon: 'local_shipping', label: 'Rápido'}
                 ].map((q, i) => (
                     <React.Fragment key={i}>
                         <div className="flex flex-col items-center gap-1">
                             <span className="material-symbols-outlined text-primary text-2xl">{q.icon}</span>
                             <span className="text-[10px] uppercase font-bold text-gray-400">{q.label}</span>
                         </div>
                         {i < 2 && <div className="h-8 w-px bg-white/10"></div>}
                     </React.Fragment>
                 ))}
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold mt-2">Qualidade Alquimia Afetiva</p>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-dark via-background-dark/95 to-transparent pt-12 z-50">
         <button onClick={() => onNavigate(ScreenName.MENU)} className="w-full bg-primary hover:bg-primary-hover text-black font-bold text-lg h-14 rounded-full flex items-center justify-center gap-3 shadow-glow ring-1 ring-white/10 active:scale-[0.98] transition-transform">
             <span className="material-symbols-outlined">restaurant_menu</span>
             <span>Ver Cardápio Completo</span>
         </button>
      </div>
    </div>
  );
};

export default BenefitsScreen;
