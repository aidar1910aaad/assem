'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'FASHION/BEAUTY', href: '/' },
    { name: 'ADVERTISEMENT', href: '/advertisement' },
    { name: 'RED CARPET/CELEB', href: '/red-carpet' },
    { name: 'GROOMING', href: '/grooming' },
    { name: 'WEDDINGS', href: '/weddings' },
    { name: 'BIO', href: '/bio' },
    { name: 'CONTACT', href: '/contact' },
  ];

  return (
    <header className="w-full bg-white/90 backdrop-blur-sm md:border-b md:border-gray-100">
      <div className="max-w-[1200px] mx-auto px-4 py-6">
        {/* Логотип и мобильная кнопка */}
        <div className="flex items-center justify-between">
          <Link href="/" className="block">
            <div className="cursor-pointer transition-transform duration-150 hover:scale-105">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">ASEM</h1>
              <p className="text-xs md:text-sm text-gray-500">Makeup Artist</p>
            </div>
          </Link>

          {/* Мобильная кнопка меню */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 relative">
              <span className={`absolute top-0 left-0 w-6 h-0.5 bg-gray-800 transition-all duration-200 ${
                isMenuOpen ? 'rotate-45 translate-y-2.5' : ''
              }`}></span>
              <span className={`absolute top-2.5 left-0 w-6 h-0.5 bg-gray-800 transition-all duration-200 ${
                isMenuOpen ? 'opacity-0' : ''
              }`}></span>
              <span className={`absolute top-5 left-0 w-6 h-0.5 bg-gray-800 transition-all duration-200 ${
                isMenuOpen ? '-rotate-45 -translate-y-2.5' : ''
              }`}></span>
            </div>
          </button>
        </div>

        {/* Навигация */}
        <div className={`overflow-hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 md:max-h-none md:opacity-100'
        }`}>
          <nav className="md:block mt-4 md:mt-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-3 md:space-y-0">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-sm md:text-base font-light text-gray-700 hover:text-gray-900 transition-colors duration-200 py-2 md:py-0 border-b border-gray-100 md:border-b-0 last:border-b-0 ${
                    isMenuOpen ? 'opacity-100' : 'opacity-0 md:opacity-100'
                  }`}
                  style={{ transitionDelay: isMenuOpen ? `${index * 30}ms` : '0ms' }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
