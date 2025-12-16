import React from 'react';
import { ScreenName } from '../types';

interface NavigationProps {
  currentScreen: ScreenName;
  onNavigate: (screen: ScreenName) => void;
  cartCount: number;
}

const Navigation: React.FC<NavigationProps> = ({ currentScreen, onNavigate, cartCount }) => {
  // We hide the bottom nav on detailed screens like ProductDetail or Cart for immersive feel
  if (currentScreen === ScreenName.PRODUCT_DETAIL || currentScreen === ScreenName.CART || currentScreen === ScreenName.LANDING) {
    return null;
  }

  const navItems = [
    { id: ScreenName.HOME, icon: 'home', label: 'Início' },
    { id: ScreenName.MENU, icon: 'restaurant_menu', label: 'Cardápio' },
    { id: ScreenName.ABOUT, icon: 'spa', label: 'Sobre' },
    { id: ScreenName.CONTACT, icon: 'chat', label: 'Contato' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background-dark/95 backdrop-blur-xl border-t border-white/5 pb-6 pt-2">
      <div className="flex justify-around items-end px-2 relative">
        
        {/* Floating Cart Button (Center) */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2">
           <button 
             onClick={() => onNavigate(ScreenName.CART)}
             className="flex items-center justify-center h-14 w-14 rounded-full bg-primary text-[#0a0f0a] shadow-[0_8px_20px_rgba(19,236,19,0.3)] border-[4px] border-background-dark hover:scale-105 transition-transform active:scale-95 relative"
           >
              <span className="material-symbols-outlined text-[28px]">shopping_cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-background-dark">
                  {cartCount}
                </span>
              )}
           </button>
        </div>

        {navItems.map((item, index) => {
            // Add a gap in the middle for the cart button
            const isMiddleRight = index === 2;
            const style = isMiddleRight ? { marginLeft: '2rem' } : {};

            return (
              <button
                key={item.id}
                style={style}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-1 flex-col items-center gap-1 group transition-colors ${
                  currentScreen === item.id ? 'text-primary' : 'text-gray-500 hover:text-white'
                }`}
              >
                <span className={`material-symbols-outlined text-[26px] transition-transform ${currentScreen === item.id ? 'scale-110 font-medium' : 'font-light'}`}>
                  {item.icon}
                </span>
                <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
              </button>
            )
        })}
      </div>
    </div>
  );
};

export default Navigation;
