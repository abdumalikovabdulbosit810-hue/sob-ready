import React from 'react';
import { translations } from '../translations';
import Logo from '../assets/Logo.svg';

export default function Header({ language, setLanguage, theme, setTheme }) {
  const t = translations[language];

  return (
    <header className={`${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'} shadow-md transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img src={Logo} alt="SOB READY Logo" className="h-8" />
          </div>

          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-1 px-2 py-1 rounded ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'} transition-colors`}>
              <button
                onClick={() => setTheme('light')}
                className={`px-2 py-1 rounded text-sm transition-all ${
                  theme === 'light'
                    ? 'bg-white text-gray-800 font-semibold'
                    : 'text-gray-600'
                }`}
              >
                {t.lightMode}
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`px-2 py-1 rounded text-sm transition-all ${
                  theme === 'dark'
                    ? 'bg-gray-700 text-white font-semibold'
                    : 'text-gray-600'
                }`}
              >
                {t.darkMode}
              </button>
            </div>

            <div className={`flex items-center gap-1 px-2 py-1 rounded ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'} transition-colors`}>
              {['en', 'uz', 'ru'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-2 py-1 rounded text-xs font-semibold transition-all ${
                    language === lang
                      ? theme === 'dark'
                        ? 'bg-red-600 text-white'
                        : 'bg-red-500 text-white'
                      : theme === 'dark'
                      ? 'text-gray-400'
                      : 'text-gray-600'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
