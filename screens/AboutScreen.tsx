import React from 'react';
import { ScreenName } from '../types';

interface AboutScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

const AboutScreen: React.FC<AboutScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex-1 flex flex-col bg-background-dark min-h-screen">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-20%] w-[80%] h-[50%] bg-primary/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-20%] w-[80%] h-[50%] bg-brand-orange/5 rounded-full blur-[100px]"></div>
      </div>

      <header className="sticky top-0 z-20 flex items-center justify-between bg-background-dark/85 backdrop-blur-md p-4 border-b border-white/5">
        <button onClick={() => onNavigate(ScreenName.HOME)} className="flex size-10 items-center justify-center rounded-full bg-surface-dark hover:bg-white/10 text-white border border-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-white text-sm font-bold tracking-wide uppercase opacity-90">Sobre a Marca</h2>
        <div className="w-10"></div>
      </header>

      <main className="relative z-10 flex flex-col gap-10 px-6 py-8 pb-32">
        {/* Logo Area */}
        <section className="flex flex-col items-center gap-6">
            <div className="relative group">
                <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-primary/20 to-transparent opacity-60 blur-2xl"></div>
                <div className="relative size-36 overflow-hidden rounded-full border border-white/10 bg-surface-dark flex items-center justify-center p-1.5 ring-1 ring-white/5">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white">
                         <img alt="Logo" className="object-cover w-full h-full scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEjl-BTkW_xQY2kIO0xENNT2GkY_4s6oyZC4WUulQERqe6_vqIcLsxPeKQVqN9siI4O4JmUPADoSdi1ORgXKxENZolprY_xg6LHAAS3Anhbkmz3tL1J4Hd-Ltd3g4WzNgICfe575hagHvyX-ROmO_ruZUT4eGRfP-mYxgeb71aEVLTOP0viE1lycIyV6c9DRYfzslRbDcs-IBQC5mCbsL4XGCIdQXyaBncgjUmhJ205W0d0Oi6oH72s4B1mD0Ybac1a4MQuSyNO6M" />
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center text-center gap-1">
                <h1 className="text-3xl font-bold tracking-tight text-white leading-none">
                    Alquimia Afetiva
                </h1>
                <span className="text-primary text-sm font-medium tracking-wide">Cozinha Fit</span>
                <div className="flex flex-wrap justify-center gap-2 mt-3">
                    {['Saudável', 'Afetivo', 'Prático'].map(tag => (
                        <span key={tag} className="inline-flex items-center rounded-full bg-surface-card px-3 py-1 text-[10px] font-bold text-gray-300 border border-white/5">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </section>

        {/* Story */}
        <section className="flex flex-col gap-5 text-center max-w-sm mx-auto">
            <h2 className="text-2xl font-bold leading-tight text-white">
                Saúde, Afeto <br/> <span className="text-primary">& Praticidade</span>
            </h2>
            <div className="text-gray-400 text-[15px] leading-relaxed font-light space-y-4">
                <p>A <strong className="text-white font-medium">Alquimia Afetiva</strong> nasceu da união essencial entre saúde, afeto e praticidade. Acreditamos que comer bem é um gesto de carinho consigo mesmo.</p>
                <div className="h-px w-16 bg-white/10 mx-auto"></div>
                <p>Oferecemos marmitas fit congeladas de <span className="text-white font-semibold">320g</span>, preparadas com ingredientes selecionados, temperos equilibrados e um cuidado especial.</p>
            </div>
        </section>

        {/* Pillars */}
        <section className="grid grid-cols-1 gap-3">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Nossos Pilares</h3>
            {[
                { icon: 'nutrition', title: 'Ingredientes Selecionados', desc: 'Frescor e qualidade garantida.', color: 'text-primary' },
                { icon: 'favorite', title: 'Feito com Afeto', desc: 'Cuidado humano em cada etapa.', color: 'text-brand-orange' },
                { icon: 'soup_kitchen', title: 'Praticidade Real', desc: 'Refeições prontas para aquecer.', color: 'text-blue-300' }
            ].map((p, i) => (
                <div key={i} className="group relative overflow-hidden rounded-2xl bg-surface-card p-4 border border-white/5 hover:bg-white/5 transition-colors">
                    <div className="relative flex items-center gap-4">
                        <div className={`flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/5 ${p.color}`}>
                             <span className="material-symbols-outlined text-[24px]">{p.icon}</span>
                        </div>
                        <div className="flex flex-col">
                            <h4 className="text-base font-bold text-white">{p.title}</h4>
                            <p className="text-xs text-gray-400 mt-0.5">{p.desc}</p>
                        </div>
                    </div>
                </div>
            ))}
        </section>

        {/* Essence Slider (Static) */}
        <section className="flex flex-col gap-4">
             <div className="flex justify-between items-end">
                <h3 className="text-lg font-bold text-white">Nossa Essência</h3>
                <span className="text-xs text-primary flex items-center gap-1">Deslize <span className="material-symbols-outlined text-[14px]">arrow_forward</span></span>
             </div>
             <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-6 px-6 snap-x">
                 {[
                     "https://lh3.googleusercontent.com/aida-public/AB6AXuDov0d23VEoCLslAuhZxqTE_CforCYaONeqCYC_DE6zD_1hl5xdAHymnCN0PCOxoiYqNy4GbTjiOfHSY3NpyGkFwZijgTnFfNMisksthd986jDqYW7X29cliHQja7GK88shZ3piHVCi9iBC6CF87OANxVJ71G_b6pmJaBUOI553MyO_T8gtcfQ4nqYDqM9k3su4wNkhOXNBxOtgTqhZ9oK3F9BMuFVS6QJGm0wkAAzuWL6kiECtY8x0j9zeclrYCNBSzOtGMbiu_-8",
                     "https://lh3.googleusercontent.com/aida-public/AB6AXuCC7WQk21P4-sPKdHLwhV9JY-Jlmc5IPJGnV2Wp2dh-Yru0ow6QE8mn0zpK1rzBivzvFXAJ8PtHAvJg9femsQIZ0jxcwrB12lSa4UW0E3AP3sazKaMnhr0tKFk0rttUNe_W-MCaLG9E4tC3ZvnXe7k1_ReB_rfEuDf4tJXhRC6gFDS7rfBGaMNlB6Deg2C9gbb522NjUiDuC2HsAmv_IqjeOHJYbPVXTQpZM-cERkY1fECC2QSS8uxYXyt8m5vqddthiFpbNxGCKqM",
                     "https://lh3.googleusercontent.com/aida-public/AB6AXuDWNVBxs_afXqOKbLeZbsb6Lr5NZJIEyh_68WdNlJGT7rq5VIJJo5tJSwblq5kSira-9HFtt3UZkqDgzrYh1XGsK44037_Ub6KPeqKkw9ehj0HhLeSdgsObuxNTBSa5squNUjuIndTF9aF8avxyL1Oz6UUrJDtVLpR3OTl4FoCeoNUYa5Um1I_EnwlkWd7eaX9a7TlhJy3PMluMUngBvXtAui75VfAsNUk8kBKYuiNLxACBBtVyEECugm-MkrwGfy_JuYzX_-Ne0UI"
                 ].map((img, i) => (
                     <div key={i} className="snap-center shrink-0 w-[70vw] h-[200px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden shadow-lg border border-white/5" style={{ backgroundImage: `url("${img}")` }}>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                        <div className="absolute bottom-4 left-4">
                             <h4 className="text-white font-bold text-lg">{i === 0 ? 'O Produto' : i === 1 ? 'Cuidado' : 'Valores'}</h4>
                        </div>
                     </div>
                 ))}
             </div>
        </section>
      </main>
    </div>
  );
};

export default AboutScreen;
