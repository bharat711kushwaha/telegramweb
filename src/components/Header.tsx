import React from 'react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const navItems = ['Home', 'Services', 'About'] as const;

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 sticky top-0 z-50 shadow-lg animate-fadeInDown">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center animate-pulse">
            <span className="text-blue-600 font-bold text-xl">IT</span>
          </div>
          <div>
            <h1 className="text-lg font-bold">TechSolutions</h1>
            <p className="text-xs text-blue-100">Premium IT Services</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-blue-100">Available 24/7</div>
          <div className="text-sm">🟢 Online</div>
        </div>
      </div>
      
      <nav className="mt-4">
        <div className="flex space-x-1 bg-black bg-opacity-20 rounded-lg p-1">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => onNavigate(item.toLowerCase())}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all duration-300 ${
                currentPage === item.toLowerCase()
                  ? 'bg-white text-blue-600 shadow-md'
                  : 'text-white hover:bg-white hover:bg-opacity-20'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Header;