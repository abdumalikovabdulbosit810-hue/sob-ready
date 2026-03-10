import React from 'react';
import { translations } from '../translations';
import heroImg from '../assets/img.png';

export default function HeroSection({ language, theme }) {
  const t = translations[language];

  return (
    <section className={`${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-start">
              <h2 className="text-5xl md:text-6xl font-bold leading-tight">
                {t.allYouNeed}
              </h2>
            </div>
            <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} my-6 text-base`}>
              {t.description}
            </p>
            <div className="flex gap-4">
              <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded font-bold transition-colors">
                {t.buyNow}
              </button>
              <button className={`border-2 border-red-500 text-red-500 hover:text-red-600 hover:border-red-600 px-8 py-3 rounded font-bold transition-colors`}>
                {t.seeMore}
              </button>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <img 
              src={heroImg} 
              alt="Hero sushi" 
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
