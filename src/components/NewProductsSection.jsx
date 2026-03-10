import React from 'react';
import { translations } from '../translations';
import new1 from '../assets/new1.png';
import new2 from '../assets/new2.png';
import new3 from '../assets/new3.png';
import new4 from '../assets/new4.png';

export default function NewProductsSection({ language, theme }) {
  const t = translations[language];

  const products = [
    {
      id: 1,
      name: language === 'en' ? 'Fresh Vegetable' : language === 'uz' ? 'Yangi Sabzavot' : 'Свежие овощи',
      price: '$30.00',
      originalPrice: '$40.00',
      image: new1,
    },
    {
      id: 2,
      name: language === 'en' ? 'Bakery Bread' : language === 'uz' ? 'Non' : 'Хлеб',
      price: '$30.00',
      originalPrice: '$40.00',
      image: new2,
    },
    {
      id: 3,
      name: language === 'en' ? 'Ice Cream' : language === 'uz' ? 'Muzqaymoq' : 'Мороженое',
      price: '$15.00',
      originalPrice: '$20.00',
      image: new3,
    },
    {
      id: 4,
      name: language === 'en' ? 'Papaya Fruit' : language === 'uz' ? 'Papaya Mevasi' : 'Папайя',
      price: '$35.00',
      originalPrice: '$45.00',
      image: new4,
    },
  ];

  return (
    <section className={`${theme === 'dark' ? 'bg-gray-950' : 'bg-gray-50'} transition-colors duration-300 py-16`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold">— {language === 'en' ? 'New Products' : language === 'uz' ? 'Yangi Mahsulotlar' : 'Новые продукты'} —</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className={`rounded-lg overflow-hidden transition-all hover:shadow-lg ${
                theme === 'dark' ? 'bg-gray-900' : 'bg-white'
              }`}
            >
              <div className="w-full aspect-square overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>

              <div className="p-4">
                <h4 className="font-bold text-sm mb-2 line-clamp-2">{product.name}</h4>

                <div className="flex items-center gap-2 mb-4">
                  <span className="font-bold text-red-500">${product.price.replace('$', '')}</span>
                  <span className={`text-xs line-through ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    ${product.originalPrice.replace('$', '')}
                  </span>
                </div>

                <div className="flex gap-2 justify-center">
                  <button className="p-2 rounded border border-gray-300 hover:border-red-500 hover:text-red-500 transition-colors">+</button>
                  <button className="p-2 rounded border border-gray-300 hover:border-red-500 hover:text-red-500 transition-colors">♡</button>
                  <button className="p-2 rounded border border-gray-300 hover:border-red-500 hover:text-red-500 transition-colors">👁</button>
                  <button className="p-2 rounded border border-gray-300 hover:border-red-500 hover:text-red-500 transition-colors">↗</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
