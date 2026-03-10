import React from 'react';
import freshImg from '../assets/fresh.jpg';

export default function DeliverySection({ language, theme }) {
  return (
    <section className={`${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300 py-16`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex justify-center">
            <div className={`w-full aspect-square rounded-lg overflow-hidden`}>
              <img src={freshImg} alt="Delivery" className="w-full h-full object-cover" />
            </div>
          </div>

          <div>
            <h3 className={`text-3xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {language === 'en' ? 'Fresh Product Directly To Your Door With Free Delivery' : language === 'uz' ? 'Yangi Mahsulot To\'g\'ridan-to\'g\'ri Eshikka' : 'Свежий продукт прямо к вам'}
            </h3>
            
            <p className={`mb-6 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {language === 'en' ? 'Free delivery for all orders with fresh food guarantee.' : language === 'uz' ? 'Barcha buyurtmalar uchun bepul yetkazib berish.' : 'Бесплатная доставка для всех.'}
            </p>

            <div className="flex gap-6 mb-8">
              <div className="flex items-center gap-2">
                <span className="text-red-500 font-bold">✓</span>
                <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                  {language === 'en' ? 'Free Delivery' : language === 'uz' ? 'Bepul yetkazib berish' : 'Бесплатная доставка'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-red-500 font-bold">✓</span>
                <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                  {language === 'en' ? 'Fresh Food' : language === 'uz' ? 'Yangi taom' : 'Свежая еда'}
                </span>
              </div>
            </div>

            <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded font-bold transition-colors">
              {language === 'en' ? 'Find Now' : language === 'uz' ? 'Hozir toping' : 'Найти'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
