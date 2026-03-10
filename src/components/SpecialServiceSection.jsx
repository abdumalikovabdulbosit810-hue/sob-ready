import React from 'react';
import { translations } from '../translations';
import serviceImg from '../assets/our1.png';

export default function SpecialServiceSection({ language, theme }) {
  const t = translations[language];

  return (
    <section className={`${theme === 'dark' ? 'bg-gray-950' : 'bg-white'} transition-colors duration-300 py-16`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square rounded-lg overflow-hidden shadow-lg transform rotate-45">
                  <img src={serviceImg} alt="Special service" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden shadow-lg transform -rotate-45">
                  <img src={serviceImg} alt="Fresh beef" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden shadow-lg transform rotate-45 col-span-2">
                  <img src={serviceImg} alt="Service" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-red-500 rounded-full"></div>
            </div>
          </div>

          <div>
            <p className="text-red-500 text-sm font-semibold mb-2">
              {language === 'en' ? 'Exclusive Service' : language === 'uz' ? 'Alohida Xizmat' : 'Специальная служба'}
            </p>
            <h3 className={`text-3xl md:text-4xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {language === 'en' ? 'Our Spiceal Service' : language === 'uz' ? 'Bizning Spiceal Xizmati' : 'Наша специальная служба'}
              <br />
              <span className="text-red-500">
                {language === 'en' ? 'Fresh Beef' : language === 'uz' ? 'Yangi Go\'st' : 'Свежая говядина'}
              </span>
            </h3>
            
            <div className="flex gap-4 mb-6">
              <div>
                <p className={`text-xl font-bold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>$20.00</p>
                <p className={`text-sm line-through ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>$18.00</p>
              </div>
            </div>

            <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-bold transition-colors">
              {t.buyNow || 'BUY NOW'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
