import React from 'react';
import { ShieldCheck, Clock, Leaf, HeartHandshake } from 'lucide-react';
import { STORY_IMAGE } from '../constants';

export const WhyUs: React.FC = () => {
  return (
    <section id="story" className="py-20 bg-brand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          <div className="relative mb-12 lg:mb-0">
             <div className="absolute top-0 left-0 -ml-4 -mt-4 w-24 h-24 bg-brand-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
             <div className="absolute bottom-0 right-0 -mr-4 -mb-4 w-24 h-24 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
             <img 
              src={STORY_IMAGE} 
              alt="Fresh Ingredients" 
              className="relative rounded-2xl shadow-2xl w-full h-auto transform rotate-2 hover:rotate-0 transition-transform duration-500" 
            />
          </div>

          <div>
            <h2 className="text-3xl font-serif font-bold text-secondary-900 mb-6">
              Why Drym Foods feels like Home
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              In a world of fast food, we chose slow cooking. Our recipes are not developed in labs, but borrowed from our mother's diaries. We use technology only to seal the freshness, so when you open a pack, it smells like home.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-brand-100 text-brand-600">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Zero Preservatives</h3>
                  <p className="mt-1 text-sm text-gray-500">Natural retort technology keeps food fresh for months.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-brand-100 text-brand-600">
                    <Leaf className="w-6 h-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">100% Clean Label</h3>
                  <p className="mt-1 text-sm text-gray-500">No palm oil, no artificial colors, just honest ingredients.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-brand-100 text-brand-600">
                    <Clock className="w-6 h-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Ready in 2 Mins</h3>
                  <p className="mt-1 text-sm text-gray-500">Just heat hot water or microwave. Hunger solved instantly.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-brand-100 text-brand-600">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Jain Options</h3>
                  <p className="mt-1 text-sm text-gray-500">Dedicated pure vegetarian facility for strict dietary needs.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};