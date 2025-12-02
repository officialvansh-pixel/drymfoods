import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-brand-50/95 backdrop-blur-md border-b border-brand-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="font-serif text-3xl font-bold text-brand-800 tracking-tight">
              Drym<span className="text-brand-500">Foods</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#" className="text-secondary-900 hover:text-brand-800 font-medium transition-colors">Shop All</a>
            <a href="#" className="text-secondary-900 hover:text-brand-800 font-medium transition-colors">Our Story</a>
            <a href="#" className="text-secondary-900 hover:text-brand-800 font-medium transition-colors">Sustainability</a>
            <a href="#" className="text-secondary-900 hover:text-brand-800 font-medium transition-colors">Wholesale</a>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-secondary-900 hover:text-brand-800 transition-colors">
              <Search className="w-6 h-6" />
            </button>
            <div className="relative">
              <button className="text-secondary-900 hover:text-brand-800 transition-colors">
                <ShoppingBag className="w-6 h-6" />
              </button>
              <span className="absolute -top-1 -right-1 bg-brand-500 text-white text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-secondary-900 hover:text-brand-800 focus:outline-none"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-50 border-t border-brand-100">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#" className="block px-3 py-2 text-lg font-medium text-secondary-900 hover:bg-brand-100 rounded-md">Shop All</a>
            <a href="#" className="block px-3 py-2 text-lg font-medium text-secondary-900 hover:bg-brand-100 rounded-md">Our Story</a>
            <a href="#" className="block px-3 py-2 text-lg font-medium text-secondary-900 hover:bg-brand-100 rounded-md">Sustainability</a>
            <a href="#" className="flex items-center px-3 py-2 text-lg font-medium text-secondary-900 hover:bg-brand-100 rounded-md">
              <ShoppingBag className="w-5 h-5 mr-2" /> Cart (2)
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};