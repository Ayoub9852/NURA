import React, { useState, useMemo } from 'react';
import { products } from '../data';
import { motion } from 'motion/react';

export function Shop({ navigate, addToCart }) {
  const [activeCategory, setActiveCategory] = useState('Alle');
  const [activeSkinType, setActiveSkinType] = useState('Alle');
  const [sortBy, setSortBy] = useState('bestsellers');

  const categories = ['Alle', 'Reiniging', 'Hydratatie', 'Bescherming', 'Verzorging'];
  const skinTypes = ['Alle', 'Normaal', 'Droog', 'Gevoelig', 'Gemengd', 'Onzuiver'];

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== 'Alle') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (activeSkinType !== 'Alle') {
      result = result.filter(p => p.skinType.includes(activeSkinType) || p.skinType === 'Alle huidtypes');
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'bestsellers':
      default:
        // Mock sorting for bestsellers (just keeping original order or reversing for demo)
        break;
    }

    return result;
  }, [activeCategory, activeSkinType, sortBy]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-heading mb-6">De Collectie</h1>
        <p className="text-lg text-gray-600 font-light">
          Elke formule is ontwikkeld met minimale, effectieve ingrediënten. Kies wat bij jouw huid past.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 shrink-0 space-y-10">
          <div>
            <h3 className="text-sm uppercase tracking-widest font-medium mb-4 text-gray-900">Categorie</h3>
            <ul className="space-y-3">
              {categories.map(cat => (
                <li key={cat}>
                  <button 
                    onClick={() => setActiveCategory(cat)}
                    className={`text-sm transition-colors ${activeCategory === cat ? 'text-[var(--color-accent)] font-medium' : 'text-gray-500 hover:text-gray-900'}`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-widest font-medium mb-4 text-gray-900">Huidtype</h3>
            <ul className="space-y-3">
              {skinTypes.map(type => (
                <li key={type}>
                  <button 
                    onClick={() => setActiveSkinType(type)}
                    className={`text-sm transition-colors ${activeSkinType === type ? 'text-[var(--color-accent)] font-medium' : 'text-gray-500 hover:text-gray-900'}`}
                  >
                    {type}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200">
            <span className="text-sm text-gray-500">{filteredAndSortedProducts.length} producten</span>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-gray-500 uppercase tracking-wider">Sorteer:</label>
              <select 
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
              >
                <option value="bestsellers">Bestsellers</option>
                <option value="price-low">Prijs: Laag - Hoog</option>
                <option value="price-high">Prijs: Hoog - Laag</option>
              </select>
            </div>
          </div>

          {filteredAndSortedProducts.length > 0 ? (
            <motion.div 
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredAndSortedProducts.map(product => (
                <motion.div variants={item} key={product.id} className="group cursor-pointer flex flex-col h-full" onClick={() => navigate('product', product.id)}>
                  <div className="bg-[var(--color-bg-product)] rounded-2xl aspect-[4/5] mb-6 overflow-hidden relative">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm text-[var(--color-text-primary)] px-6 py-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[var(--color-text-primary)] hover:text-white uppercase tracking-wider text-xs font-medium w-[80%]"
                    >
                      Voeg Toe
                    </button>
                  </div>
                  <div className="text-center flex-grow flex flex-col">
                    <h3 className="text-lg font-medium mb-1">{product.name}</h3>
                    <p className="text-gray-500 text-sm mb-3 flex-grow">{product.shortDescription}</p>
                    <p className="text-[var(--color-text-primary)] font-medium">€{product.price.toFixed(2)}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-20">
              <p className="text-lg text-gray-500">Geen producten gevonden met deze filters.</p>
              <button 
                onClick={() => { setActiveCategory('Alle'); setActiveSkinType('Alle'); }}
                className="mt-4 text-[var(--color-accent)] underline underline-offset-4"
              >
                Wis filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
