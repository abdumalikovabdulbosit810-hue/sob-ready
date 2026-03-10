import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CategoriesSection from './components/CategoriesSection';
import NewProductsSection from './components/NewProductsSection';
import SpecialServiceSection from './components/SpecialServiceSection';
import BestSellingSection from './components/BestSellingSection';
import DeliverySection from './components/DeliverySection';

function App() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');

  return (
    <div className={`${theme === 'dark' ? 'bg-gray-950 text-white' : 'bg-white text-gray-900'} min-h-screen transition-colors duration-300`}>
      <Header language={language} setLanguage={setLanguage} theme={theme} setTheme={setTheme} />

      <HeroSection language={language} theme={theme} />

      <CategoriesSection language={language} theme={theme} />

      <NewProductsSection language={language} theme={theme} />

      <SpecialServiceSection language={language} theme={theme} />

      <BestSellingSection language={language} theme={theme} />

      <DeliverySection language={language} theme={theme} />
    </div>
  );
}

export default App;
