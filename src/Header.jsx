import React from 'react';

export default function Header({ language, setLanguage, theme, setTheme, t }) {
  return (
    <header className={`${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'} shadow-md transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold">
              <span className="text-red-500">SOB</span> <span className="font-light">READY</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-8 flex-1 ml-12">
            <a href="#home" className={`hover:text-red-500 transition-colors ${theme === 'dark' ? 'hover:text-red-400' : ''}`}>
              {t.home}
            </a>
            <a href="#category" className={`hover:text-red-500 transition-colors ${theme === 'dark' ? 'hover:text-red-400' : ''}`}>
              {t.category}
            </a>
            <a href="#shop" className={`hover:text-red-500 transition-colors ${theme === 'dark' ? 'hover:text-red-400' : ''}`}>
              {t.shop}
            </a>
            <a href="#blog" className={`hover:text-red-500 transition-colors ${theme === 'dark' ? 'hover:text-red-400' : ''}`}>
              {t.blog}
            </a>
            <a href="#page" className={`hover:text-red-500 transition-colors ${theme === 'dark' ? 'hover:text-red-400' : ''}`}>
              {t.page}
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <div className={`hidden sm:flex items-center ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'} rounded px-3 py-2 transition-colors`}>
              <input
                type="text"
                placeholder={t.search}
                className={`bg-transparent outline-none text-sm w-32 ${theme === 'dark' ? 'text-white placeholder-gray-500' : 'text-gray-800 placeholder-gray-500'}`}
              />
              <button className="text-red-500 ml-2 hover:text-red-600">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" />
                </svg>
              </button>
            </div>

            <div className={`flex items-center gap-2 px-3 py-2 rounded ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'} transition-colors`}>
              <button
                onClick={() => setTheme('light')}
                className={`px-2 py-1 rounded text-xs font-semibold transition-all ${
                  theme === 'light'
                    ? 'bg-white text-gray-800'
                    : theme === 'dark' ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600'
                }`}
              >
                ☀️
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`px-2 py-1 rounded text-xs font-semibold transition-all ${
                  theme === 'dark'
                    ? 'bg-gray-700 text-white'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                🌙
              </button>
            </div>

            <div className={`flex items-center gap-2 px-3 py-2 rounded ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'} transition-colors`}>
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
                      ? 'text-gray-400 hover:text-gray-200'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            <button className={`hover:text-red-500 transition-colors ${theme === 'dark' ? 'hover:text-red-400' : ''}`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
            <button className={`hover:text-red-500 transition-colors ${theme === 'dark' ? 'hover:text-red-400' : ''}`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
