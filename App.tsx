import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductList } from './components/ProductList';
import { WhyUs } from './components/WhyUs';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { MummyBot } from './components/MummyBot';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <WhyUs />
        <ProductList />
        <Testimonials />
        
        {/* Call to Action Bar */}
        <div className="bg-brand-800 py-12">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
             <h2 className="text-2xl font-serif font-bold text-white mb-4">Ready to taste home?</h2>
             <p className="text-brand-100 mb-8 max-w-2xl mx-auto">Free shipping on all orders above ₹500. Try our trial pack today.</p>
             <button className="bg-white text-brand-900 hover:bg-brand-50 font-bold py-3 px-8 rounded-full shadow-lg transition-transform hover:scale-105">
               Order Your Trial Pack
             </button>
           </div>
        </div>
      </main>
      <Footer />
      <MummyBot />
    </div>
  );
}

export default App;