
import React, { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Page, NavItem } from '../types';
import { NAV_ITEMS, COLORS, LOGO_URL } from '../constants';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md shadow-sm">
      {/* Top Bar */}
      <div className="hidden md:flex bg-gray-50 py-1 px-8 justify-between text-xs text-gray-600 border-b">
        <div className="flex gap-4">
          <span className="flex items-center gap-1"><Phone size={14} /> +212 5XX XX XX XX</span>
          <span className="flex items-center gap-1"><Mail size={14} /> contact@ecolelesemeraudes.ma</span>
        </div>
        <div>Situé à Casablanca, Maroc</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex-shrink-0 flex items-center cursor-pointer gap-3" onClick={() => onPageChange(Page.Home)}>
            {LOGO_URL && !logoError ? (
              <img
                src={LOGO_URL}
                alt="Ecole Les Emeraudes"
                className="h-20 w-auto object-contain block"
                onError={() => setLogoError(true)}
                onLoad={() => console.log("Logo loaded successfully")}
                loading="eager"
              />
            ) : (
              <div className="flex flex-col">
                <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase leading-none">ECOLE</span>
                <div className="flex gap-0.5 mt-0.5">
                  {['L', 'E', 'S', ' ', 'E', 'M', 'E', 'R', 'A', 'U', 'D', 'E', 'S'].map((char, i) => (
                    <span
                      key={i}
                      className="font-kids text-xl font-bold"
                      style={{
                        color: [COLORS.pink, COLORS.lime, COLORS.orange, COLORS.blue, COLORS.red, COLORS.yellow][i % 6],
                        marginRight: char === ' ' ? '4px' : '0'
                      }}
                    >
                      {char}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.page}
                onClick={() => onPageChange(item.page)}
                className={`text-sm font-semibold transition-colors uppercase tracking-wide py-2 border-b-2 ${currentPage === item.page
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-blue-500'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in fade-in slide-in-from-top-4">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  onPageChange(item.page);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-4 text-base font-medium rounded-md ${currentPage === item.page
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
