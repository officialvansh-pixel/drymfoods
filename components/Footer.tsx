import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <span className="font-serif text-3xl font-bold tracking-tight">
              Drym<span className="text-brand-500">Foods</span>
            </span>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              Bringing the warmth of Indian homestyle cooking to your doorstep. Pure ingredients, authentic taste, and a whole lot of love.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 font-serif">Shop</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-brand-500 transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Combos</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Gift Hampers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 font-serif">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-brand-500 transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Shipping Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 font-serif">Stay Connected</h4>
            <p className="text-gray-400 text-sm mb-4">Join our newsletter for secret recipes and offers.</p>
            <div className="flex">
              <input type="email" placeholder="Your email" className="bg-white/10 border-none text-white text-sm rounded-l-md px-4 py-2 w-full focus:ring-1 focus:ring-brand-500 outline-none" />
              <button className="bg-brand-600 hover:bg-brand-700 px-4 py-2 rounded-r-md text-sm font-bold transition-colors">Join</button>
            </div>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Mail className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2024 Drym Foods Pvt Ltd. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};