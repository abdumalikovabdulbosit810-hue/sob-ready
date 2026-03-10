import React from 'react';
import { translations } from '../translations';
import icon1 from '../assets/icon1.svg';
import icon2 from '../assets/icon2.svg';
import icon3 from '../assets/icon3.svg';
import icon4 from '../assets/icon4.svg';
import icon5 from '../assets/icon5.svg';
import icon6 from '../assets/icon6.svg';
import icon7 from '../assets/icon7.svg';

export default function CategoriesSection({ language, theme }) {
  const t = translations[language];

  const categories = [
    { id: 1, label: t.fruits, icon: icon1 },
    { id: 2, label: t.vegetables, icon: icon2 },
    { id: 3, label: t.semiFinished, icon: icon3 },
    { id: 4, label: t.bakery, icon: icon4 },
    { id: 5, label: t.meat, icon: icon5 },
    { id: 6, label: t.pasta, icon: icon6 },
    { id: 7, label: t.sweets, icon: icon7 },
  ];

  return (
    <section className={`${theme === 'dark' ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className={`text-center p-4 rounded-lg cursor-pointer transition-all hover:shadow-lg ${
                theme === 'dark'
                  ? 'hover:bg-gray-800'
                  : 'hover:bg-gray-50'
              }`}
            >
              <div className={`w-16 h-16 mx-auto mb-3 rounded-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'} flex items-center justify-center`}>
                <img src={cat.icon} alt={cat.label} className="w-10 h-10" />
              </div>
              <p className="text-sm font-semibold">{cat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
