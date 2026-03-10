import React, { useState } from 'react';
import { translations } from '../translations';
import best1 from '../assets/best1.png';
import best2 from '../assets/best2.png';
import best3 from '../assets/best3.png';
import best4 from '../assets/best4.png';

export default function BestSellingSection({ language, theme }) {
  const t = translations[language];
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'fruits', label: t.fruits },
    { id: 'vegetables', label: t.vegetables },
    { id: 'meat', label: t.meat },
    { id: 'milk', label: t.milk },
    { id: 'cakes', label: t.cakes },
    { id: 'drinks', label: t.drinks },
  ];

  const products = [
    {
      id: 1,
      name: language === 'en' ? 'Low Fat Peanut Oil' : language === 'uz' ? 'Past Yog\'li Arohi Yog\'i' : 'Арахисовое масло с низким содержанием жира',
      price: '$20.00',
      originalPrice: '$28.00',
      rating: 5,
      image: best1,
    },
    {
      id: 2,
      name: language === 'en' ? 'Prime Beef' : language === 'uz' ? 'Ustunlik Go\'sti' : 'Премиальная говядина',
      price: '$28.00',
      originalPrice: '$36.00',
      rating: 4,
      image: best2,
    },
    {
      id: 3,
      name: language === 'en' ? 'Mulberry' : language === 'uz' ? 'Tut' : 'Шелковица',
      price: '$20.00',
      originalPrice: '$28.00',
      rating: 4,
      image: best3,
    },
    {
      id: 4,
      name: language === 'en' ? 'Papaya Fruit' : language === 'uz' ? 'Papaya Mevasi' : 'Папайя',
      price: '$35.00',
      originalPrice: '$45.00',
      rating: 5,
      image: best4,
    },
  ];

  return (
    <section className={`${theme === 'dark' ? 'bg-gray-950' : 'bg-white'} transition-colors duration-300 py-16`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <h3 className="text-3xl font-bold">
            — {t.bestSellingProduct} —
          </h3>
          <div className="flex gap-2">
            <button className={`p-2 rounded border ${theme === 'dark' ? 'border-gray-700 hover:bg-gray-800' : 'border-gray-300 hover:bg-gray-100'} transition-colors`}>
              ‹
            </button>
            <button className={`p-2 rounded border border-red-500 bg-red-500 text-white hover:bg-red-600 transition-colors`}>
              ›
            </button>
          </div>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-red-500 text-white'
                  : theme === 'dark'
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className={`rounded-lg p-4 transition-all hover:shadow-lg ${
                theme === 'dark' ? 'bg-gray-900' : 'bg-white border border-gray-200'
              }`}
            >
              <div className={`w-full aspect-square rounded-lg mb-4 overflow-hidden`}>
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>

              <h4 className="font-bold text-sm mb-2 line-clamp-2 h-10">{product.name}</h4>

              <div className="flex gap-1 mb-2">
                {[...Array(product.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
                {[...Array(5 - product.rating)].map((_, i) => (
                  <span key={i} className="text-gray-300">★</span>
                ))}
                <span className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>({product.rating})</span>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className="font-bold text-red-500">${product.price.replace('$', '')}</span>
                <span className={`text-xs line-through ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  ${product.originalPrice.replace('$', '')}
                </span>
              </div>

              <button className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded text-sm font-bold transition-colors">
                {t.buyNow}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
