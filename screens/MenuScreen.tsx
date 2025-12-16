import React, { useState } from 'react';
import { ScreenName, MenuItem } from '../types';

interface MenuScreenProps {
  onNavigate: (screen: ScreenName) => void;
  onAddToCart: (item: MenuItem) => void;
  cartCount: number;
}

const MenuScreen: React.FC<MenuScreenProps> = ({ onNavigate, onAddToCart, cartCount }) => {
  const [activeCategory, setActiveCategory] = useState<'traditional' | 'protein' | 'detox' | 'lowcarb'>('traditional');

  const categories = [
    { id: 'traditional', label: 'Tradicionais' },
    { id: 'protein', label: 'Proteicas' },
    { id: 'detox', label: 'Leves e Detox' },
    { id: 'lowcarb', label: 'Low Carb' },
  ];

  // Mock data tailored to the visual inputs
  const items: MenuItem[] = [
    {
        id: 1,
        title: 'Frango Grelhado & Brócolis',
        description: '150g peito de frango grelhado, 100g arroz integral, 80g brócolis e cenoura no vapor.',
        price: 20.90,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmSgobGwQwZkCJU4udGsIcZZ3qOAUNkVJLcx7URRSeZWJYXzJvZtPofWAKG8wXQAfetFJfdT6vA_h2GcjRCFwojqXL4zznfMaxj81o3b8rIWiYSTPBMXi2KdeefBOlb1bs_Ttaj0KrGIQLr4yRa7_NWThltKi_ZqhRHEZb4VPblPuJj6ud4dlCVhZv_nh1OSg69sMFy_R-xxA80_bFH9sub1ZoUiEX1Wpn25FKGB3MH0gQh-rH56F2Uc_cF2bTdVOCpl0CeRBzVeg',
        weight: '320g',
        category: 'traditional'
    },
    {
        id: 2,
        title: 'Fettuccine Integral & Frango',
        description: '150g fettuccine integral ao sugo, 100g frango grelhado em tiras, 70g mix de legumes.',
        price: 24.90,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgS8Zc8ItDRSry3CQCitWFpB5bYfKEhS7kkMy09LdPtJm1UZdd9T3iZThugNOU0k8xTYXRMoUCyz_37eETjJPCucsRvW2h7rE0NZJtt0A2mJCZ8D6gygdaylIvaC8eufGY-r_gJN0Zucd5-CNr1BwqXaOwoUeEKLzWNPzoKRqKU5wEPrQdClY9f7I2noOelsj8dUYiOqJ4e5AEku0DOlVNv2Lk2yrWVvVWeBtkxUjhIfRP37gCLmoxNqDowh8HB8cZFmHmbU-Cfpc',
        weight: '320g',
        category: 'traditional'
    },
    {
        id: 3,
        title: 'Carne Magra & Batata Doce',
        description: '140g patinho moído temperado, 100g batata doce cozida, 80g legumes salteados.',
        price: 25.90,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBO8RXK44J918KvsX17tTgZcrFCQfG4ZzwJ1bXC-y-nF5QPxmyQWuGQ0lWyYs9C3N_mXiaF-PNq5nw1Ko08n7yPVDD09FwGFrQoMTjmlCxEEqFD0MsflVoP0FyUqIlyn2j5m1KXC68ovPdnDWrQIW60k2SF_rkHb2a50VcyucNQOVECMLR2_yp5DpgsYcGQ1B5vYhkR1Fz4tandGrN3cV8bA50_M3T2uoj3523ELXforzbahVdG1voy7_IyzN8AAh6Rdgl7AOZzSv4',
        weight: '320g',
        category: 'protein',
        tags: ['High Protein']
    },
    {
        id: 4,
        title: 'Tilápia com Legumes',
        description: '140g tilápia grelhada, 90g mix de legumes na manteiga ghee, 90g purê de mandioquinha.',
        price: 34.90,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3AX_jVQuRZwnAQ7Ft2Blm9AjyjCNPc8dD6Ppb2j7rEIAivUyrRXLiEpLaOxiL6zmZuKs0NVztvgB3D5D5a75u0bqZI7uaIm6VILzvTsv8LQln7A-Q7dY_G4MXeRKPzMd-al2i_3e3g23X7D47i7knBDHrVDNLwfw2yrbwGSq3mPVYCSRy4Ey2852Ps0YSHwbeCl_k-6nQO1cWEK2rEo59jTivqLRb5CK_5czetRpebOvsejWiChN0TSPY-jWH4v7F9_JUeAlCGyo',
        weight: '320g',
        category: 'lowcarb',
        isBestSeller: true
    },
    {
        id: 5,
        title: 'Detox de Frango & Abóbora',
        description: '130g frango desfiado com ervas finas, 100g purê de abóbora cabotiá, 90g mix de legumes.',
        price: 19.90,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmSgobGwQwZkCJU4udGsIcZZ3qOAUNkVJLcx7URRSeZWJYXzJvZtPofWAKG8wXQAfetFJfdT6vA_h2GcjRCFwojqXL4zznfMaxj81o3b8rIWiYSTPBMXi2KdeefBOlb1bs_Ttaj0KrGIQLr4yRa7_NWThltKi_ZqhRHEZb4VPblPuJj6ud4dlCVhZv_nh1OSg69sMFy_R-xxA80_bFH9sub1ZoUiEX1Wpn25FKGB3MH0gQh-rH56F2Uc_cF2bTdVOCpl0CeRBzVeg', // Reusing similar image for demo
        weight: '320g',
        category: 'detox'
    }
  ];

  const filteredItems = items.filter(i => i.category === activeCategory);

  return (
    <div className="flex-1 flex flex-col pb-24 bg-background-dark">
      <header className="sticky top-0 z-50 flex items-center justify-between px-5 py-4 bg-background-dark/95 backdrop-blur-xl border-b border-white/5">
        <button onClick={() => onNavigate(ScreenName.HOME)} className="flex items-center justify-center size-10 rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-white">arrow_back</span>
        </button>
        <div className="flex flex-col items-center">
            <h1 className="text-lg font-extrabold text-white">Alquimia Afetiva</h1>
            <span className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase mt-0.5">Cozinha Fit</span>
        </div>
        <button 
            onClick={() => onNavigate(ScreenName.CART)}
            className="relative flex items-center justify-center size-10 rounded-full hover:bg-white/10 transition-colors"
        >
            <span className="material-symbols-outlined text-white">shopping_cart</span>
            {cartCount > 0 && <span className="absolute top-1 right-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-extrabold text-black">{cartCount}</span>}
        </button>
      </header>

      {/* Search */}
      <div className="px-5 mt-4">
         <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
            <input 
                type="text" 
                placeholder="Buscar marmitas (ex: frango, low carb)" 
                className="w-full h-12 pl-12 pr-4 bg-surface-dark border border-white/10 rounded-2xl text-white text-sm focus:ring-1 focus:ring-primary focus:border-primary placeholder-gray-500"
            />
         </div>
      </div>

      {/* Categories */}
      <div className="sticky top-[76px] z-40 bg-background-dark py-4 pl-5 border-b border-transparent">
         <div className="flex gap-3 overflow-x-auto no-scrollbar pr-5">
            {categories.map(cat => (
                <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id as any)}
                    className={`snap-start flex h-9 shrink-0 items-center justify-center rounded-full px-5 transition-all text-xs font-bold uppercase tracking-wide ${
                        activeCategory === cat.id 
                        ? 'bg-primary text-black shadow-glow' 
                        : 'bg-surface-dark border border-white/10 text-gray-300'
                    }`}
                >
                    {cat.label}
                </button>
            ))}
         </div>
      </div>

      {/* Product List */}
      <div className="px-5 pt-4 flex flex-col gap-6">
        <div className="flex items-center justify-between">
           <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-primary block shadow-glow"></span>
              {categories.find(c => c.id === activeCategory)?.label}
           </h3>
           <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Ver tudo</span>
        </div>

        {filteredItems.map(item => (
            <div key={item.id} className="group flex flex-col overflow-hidden rounded-2xl bg-surface-dark border border-white/5 hover:border-white/10 transition-all">
                <div 
                    className="relative h-48 w-full overflow-hidden cursor-pointer"
                    onClick={() => onNavigate(ScreenName.PRODUCT_DETAIL)}
                >
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent"></div>
                    <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                        <span className="text-[10px] font-extrabold uppercase text-white flex items-center gap-1">
                            <span className="material-symbols-outlined text-primary text-sm">scale</span> {item.weight}
                        </span>
                    </div>
                    {item.tags?.includes('High Protein') && (
                        <div className="absolute bottom-3 right-3 bg-primary text-black px-2 py-1 rounded text-[10px] font-bold uppercase shadow-lg">High Protein</div>
                    )}
                    {item.isBestSeller && (
                        <div className="absolute top-3 right-3 bg-gradient-to-r from-primary to-primary-hover px-3 py-1 rounded-full text-[10px] font-extrabold text-white flex items-center gap-1 shadow-lg">
                           <span className="material-symbols-outlined text-[14px]">star</span> Premium
                        </div>
                    )}
                </div>
                <div className="p-5 flex flex-col gap-4">
                    <div>
                        <h4 onClick={() => onNavigate(ScreenName.PRODUCT_DETAIL)} className="text-lg font-bold text-white leading-tight mb-1.5 cursor-pointer hover:text-primary transition-colors">{item.title}</h4>
                        <p className="text-xs font-medium text-primary italic mb-2">"Sabor e saúde em equilíbrio."</p>
                        <p className="text-xs leading-relaxed text-gray-400">{item.description}</p>
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                        <div className="flex flex-col">
                            <span className="text-[10px] text-gray-500 uppercase font-bold">Preço</span>
                            <span className="text-xl font-extrabold text-white">R$ {item.price.toFixed(2).replace('.', ',')}</span>
                        </div>
                        <button 
                            onClick={() => onAddToCart(item)}
                            className="flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-black px-5 py-2.5 rounded-full text-xs font-bold transition-all active:scale-95"
                        >
                            <span className="material-symbols-outlined text-[18px]">add</span>
                            ADICIONAR
                        </button>
                    </div>
                </div>
            </div>
        ))}
      </div>

      {/* Floating Total if items in cart (Visual only for now) */}
      {cartCount > 0 && (
         <div className="fixed bottom-24 left-5 right-5 z-40">
             <button onClick={() => onNavigate(ScreenName.CART)} className="w-full bg-primary text-black h-16 rounded-full shadow-2xl shadow-primary/20 flex items-center justify-between px-2 pr-6 active:scale-[0.98] transition-transform">
                <div className="flex items-center gap-3">
                    <div className="bg-black/20 flex items-center justify-center size-12 rounded-full backdrop-blur-sm">
                        <span className="text-base font-bold">{cartCount}</span>
                    </div>
                    <div className="flex flex-col items-start leading-tight">
                        <span className="text-xs font-bold opacity-70 uppercase">Total</span>
                        <span className="text-sm font-extrabold">Ver Sacola</span>
                    </div>
                </div>
                <span className="text-lg font-extrabold">R$ {(cartCount * 24.90).toFixed(2).replace('.', ',')}</span>
             </button>
         </div>
      )}
    </div>
  );
};

export default MenuScreen;
