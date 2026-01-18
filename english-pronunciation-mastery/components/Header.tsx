
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-indigo-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
            <span className="font-bold text-xl">P</span>
          </div>
          <h1 className="font-bold text-xl tracking-tight hidden sm:block">Pronunciation Master</h1>
        </div>
        <div className="text-indigo-100 text-sm font-medium">
          Học tốt Tiếng Anh
        </div>
      </div>
    </header>
  );
};

export default Header;
