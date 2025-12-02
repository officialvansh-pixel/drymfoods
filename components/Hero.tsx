import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../constants';

export const Hero: React.FC = () => {
  return (
    <div className="relative bg-brand-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-brand-50 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <span className="inline-block py-1 px-3 rounded-full bg-brand-100 text-brand-800 text-sm font-semibold mb-4 tracking-wide uppercase">
                India's #1 Comfort Food
              </span>
              <h1 className="text-4xl tracking-tight font-extrabold text-secondary-900 sm:text-5xl md:text-6xl font-serif">
                <span className="block xl:inline">Ghar Ka Swaad,</span>{' '}
                <span className="block text-brand-800 xl:inline">Delivered to You.</span>
              </h1>
              <p className="mt-3 text-base text-gray-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 font-sans leading-relaxed">
                Missing Maa ke haath ka khana? Drym Foods brings you authentic, homestyle meals made with pure ingredients and zero preservatives. Just heat, eat, and feel at home.
              </p>
              <div className="mt-8 sm:mt-10 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <a href="#shop" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-800 hover:bg-brand-900 md:py-4 md:text-lg md:px-10 transition-all shadow-lg hover:shadow-xl">
                    Order Now
                  </a>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <a href="#story" className="w-full flex items-center justify-center px-8 py-3 border border-brand-200 text-base font-medium rounded-md text-brand-900 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-all group">
                    Our Story <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full brightness-95"
          src={HERO_IMAGE}
          alt="Homestyle Indian food spread"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-50 to-transparent lg:via-brand-50/20 lg:to-transparent"></div>
      </div>
    </div>
  );
};