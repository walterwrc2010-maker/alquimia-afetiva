import React, { useState } from 'react';
import { ScreenName, MenuItem } from './types';
import Navigation from './components/Navigation';
import HomeScreen from './screens/HomeScreen';
import MenuScreen from './screens/MenuScreen';
import BenefitsScreen from './screens/BenefitsScreen';
import CartScreen from './screens/CartScreen';
import AboutScreen from './screens/AboutScreen';
import HowItWorksScreen from './screens/HowItWorksScreen';
import ContactScreen from './screens/ContactScreen';
import LandingScreen from './screens/LandingScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>(ScreenName.HOME);
  const [cartItems, setCartItems] = useState<MenuItem[]>([]);

  const handleNavigate = (screen: ScreenName) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (item: MenuItem) => {
    setCartItems(prev => [...prev, item]);
    // Optionally trigger a toast or small animation here
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case ScreenName.HOME:
        return <HomeScreen onNavigate={handleNavigate} />;
      case ScreenName.MENU:
        return <MenuScreen onNavigate={handleNavigate} onAddToCart={handleAddToCart} cartCount={cartItems.length} />;
      case ScreenName.PRODUCT_DETAIL:
        return <BenefitsScreen onNavigate={handleNavigate} />;
      case ScreenName.CART:
        return <CartScreen onNavigate={handleNavigate} />;
      case ScreenName.ABOUT:
        return <AboutScreen onNavigate={handleNavigate} />;
      case ScreenName.HOW_IT_WORKS:
        return <HowItWorksScreen onNavigate={handleNavigate} />;
      case ScreenName.CONTACT:
        return <ContactScreen onNavigate={handleNavigate} />;
      case ScreenName.LANDING:
        return <LandingScreen onNavigate={handleNavigate} />;
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-dark font-display text-white max-w-lg mx-auto shadow-2xl relative border-x border-white/5 overflow-hidden">
      {renderScreen()}
      <Navigation 
        currentScreen={currentScreen} 
        onNavigate={handleNavigate} 
        cartCount={cartItems.length} 
      />
    </div>
  );
};

export default App;
