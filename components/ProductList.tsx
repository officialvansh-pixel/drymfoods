import React, { useState } from 'react';
import { PRODUCTS, CATEGORIES } from '../constants';
import { Heart, Plus, Minus, Flame } from 'lucide-react';
import { Product } from '../types';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity(q => q + 1);
  const decrement = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  return (
    <div className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 left-4 z-10 bg-brand-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
          {product.badge}
        </div>
      )}

      {/* Image */}
      <div className="aspect-w-3 aspect-h-2 w-full overflow-hidden bg-gray-200">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Info */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 font-serif leading-tight">{product.name}</h3>
          <span className="flex-shrink-0 flex items-center text-sm font-medium text-brand-800 bg-brand-50 px-2 py-1 rounded ml-2">
            ₹{product.price}
          </span>
        </div>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 min-h-[40px] flex-grow">
          {product.description}
        </p>

        {/* Tags */}
        <div className="flex space-x-2 mb-6 text-xs text-gray-500">
          <span className={`${product.isVegetarian ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'} px-2 py-1 rounded-full border border-current`}>
            {product.isVegetarian ? 'Veg' : 'Non-Veg'}
          </span>
          <span className="bg-gray-100 px-2 py-1 rounded-full flex items-center gap-1">
            <Flame className="w-3 h-3 text-orange-500" />
            {product.spiceLevel}
          </span>
        </div>

        {/* Action Row */}
        <div className="flex items-stretch gap-3 mt-auto">
          {/* Quantity Selector */}
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-11 flex-shrink-0">
             <button 
               onClick={decrement}
               className="w-8 h-full flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors focus:outline-none"
               type="button"
               aria-label="Decrease quantity"
             >
               <Minus className="w-3.5 h-3.5" />
             </button>
             <span className="w-8 text-center text-sm font-semibold text-gray-900 select-none">
               {quantity}
             </span>
             <button 
               onClick={increment}
               className="w-8 h-full flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors focus:outline-none"
               type="button"
               aria-label="Increase quantity"
             >
               <Plus className="w-3.5 h-3.5" />
             </button>
          </div>

          {/* Add to Cart Button */}
          <button className="flex-1 bg-brand-800 hover:bg-brand-900 text-white rounded-lg font-medium flex items-center justify-center transition-colors h-11 px-2 text-sm sm:text-base shadow-sm active:transform active:scale-95">
            Add to Cart
          </button>
          
          {/* Wishlist Button */}
          <button className="w-11 h-11 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-400 hover:text-red-500 flex items-center justify-center transition-colors flex-shrink-0">
            <Heart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

const SPICE_LEVELS = [
  { name: 'All Spices', value: 'all' },
  { name: 'Mild', value: 'Mild' },
  { name: 'Medium', value: 'Medium' },
  { name: 'Spicy', value: 'Spicy' },
];

export const ProductList: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSpiceLevel, setActiveSpiceLevel] = useState('all');

  const filteredProducts = PRODUCTS.filter(product => {
    const categoryMatch = activeCategory === 'all' || product.category === activeCategory;
    const spiceMatch = activeSpiceLevel === 'all' || product.spiceLevel === activeSpiceLevel;
    return categoryMatch && spiceMatch;
  });

  return (
    <section id="shop" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-secondary-900 mb-4">Our Menu</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From hearty main courses to light snacks, we have something for every hunger pang.
          </p>
          
          {/* Categories Tab */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.value
                    ? 'bg-brand-800 text-white shadow-md'
                    : 'bg-brand-50 text-brand-900 hover:bg-brand-100'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Spice Level Filter */}
          <div className="flex flex-wrap justify-center gap-4 mt-6 items-center animate-fade-in">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Spice Level</span>
            <div className="flex bg-gray-50 rounded-full p-1 border border-gray-100">
              {SPICE_LEVELS.map((spice) => (
                <button
                  key={spice.value}
                  onClick={() => setActiveSpiceLevel(spice.value)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activeSpiceLevel === spice.value
                      ? 'bg-white text-brand-800 shadow-sm border border-gray-100'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {spice.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-brand-50 inline-block p-6 rounded-full mb-4">
              <Flame className="w-8 h-8 text-brand-300" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">No products found</h3>
            <p className="text-gray-500 mt-1">Try selecting a different category or spice level.</p>
            <button 
              onClick={() => { setActiveCategory('all'); setActiveSpiceLevel('all'); }}
              className="mt-4 text-brand-600 hover:text-brand-800 font-medium text-sm underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
