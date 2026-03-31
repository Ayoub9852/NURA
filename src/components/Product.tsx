import React, { useState } from 'react';
import { products } from '../data';
import { ChevronRight, Star, Minus, Plus, Check } from 'lucide-react';
import { motion } from 'motion/react';

export function Product({ productId, navigate, addToCart }) {
  const product = products.find(p => p.id === productId);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('ingredients');
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="text-2xl font-heading mb-4">Product niet gevonden</h1>
        <button onClick={() => navigate('shop')} className="text-[var(--color-accent)] underline">Terug naar shop</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <button onClick={() => navigate('home')} className="hover:text-gray-900 transition-colors">Home</button>
        <ChevronRight size={14} />
        <button onClick={() => navigate('shop')} className="hover:text-gray-900 transition-colors">Shop</button>
        <ChevronRight size={14} />
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Images - 60% on desktop */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7 flex flex-col gap-4"
        >
          <div className="bg-[var(--color-bg-product)] rounded-3xl overflow-hidden aspect-square relative">
            <img 
              src={product.images[activeImage]} 
              alt={product.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-colors ${activeImage === idx ? 'border-[var(--color-text-primary)]' : 'border-transparent'}`}
              >
                <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Product Info - 40% on desktop */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col"
        >
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-[var(--color-bg-secondary)] text-[var(--color-accent-secondary)] text-xs uppercase tracking-widest font-medium rounded-full mb-4">
              {product.skinType}
            </span>
            <h1 className="text-4xl font-heading mb-2">{product.name}</h1>
            <p className="text-2xl font-medium text-gray-900 mb-6">€{product.price.toFixed(2)}</p>
            <p className="text-gray-600 font-light leading-relaxed mb-8">
              {product.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex items-center justify-between border border-gray-300 rounded-full px-4 py-3 sm:w-32">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                <Minus size={18} />
              </button>
              <span className="font-medium w-8 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                <Plus size={18} />
              </button>
            </div>
            
            <button 
              onClick={handleAddToCart}
              className={`flex-1 rounded-full py-4 px-8 flex items-center justify-center gap-2 uppercase tracking-wider text-sm font-medium transition-all duration-300 ${
                added 
                  ? 'bg-[var(--color-accent-secondary)] text-white' 
                  : 'bg-[var(--color-text-primary)] text-white hover:bg-[var(--color-accent)]'
              }`}
            >
              {added ? (
                <><Check size={18} /> Toegevoegd</>
              ) : (
                'Voeg Toe aan Winkelmand'
              )}
            </button>
          </div>

          <div className="text-sm text-gray-500 space-y-2 mb-12">
            <p>✓ Gratis verzending vanaf €50</p>
            <p>✓ 30 dagen bedenktijd</p>
            <p>✓ CO2-neutraal bezorgd</p>
          </div>

          {/* Tabs */}
          <div className="border-t border-gray-200 pt-8">
            <div className="flex gap-8 border-b border-gray-200 mb-6">
              {['ingredients', 'usage', 'reviews'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-sm uppercase tracking-wider font-medium transition-colors relative ${
                    activeTab === tab ? 'text-[var(--color-text-primary)]' : 'text-gray-400 hover:text-gray-700'
                  }`}
                >
                  {tab === 'ingredients' ? 'Ingrediënten' : tab === 'usage' ? 'Gebruik' : 'Reviews'}
                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--color-text-primary)]" />
                  )}
                </button>
              ))}
            </div>

            <div className="min-h-[200px]">
              {activeTab === 'ingredients' && (
                <div className="animate-in fade-in duration-300">
                  <div className="space-y-6">
                    {product.activeIngredients.map((ing, idx) => (
                      <div key={idx} className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-[var(--color-bg-secondary)] flex items-center justify-center shrink-0 text-[var(--color-accent-secondary)]">
                          🌿
                        </div>
                        <div>
                          <h4 className="font-medium mb-1">{ing.name}</h4>
                          <p className="text-sm text-gray-600 font-light">{ing.description}</p>
                        </div>
                      </div>
                    ))}
                    <div className="pt-4">
                      <h4 className="text-xs uppercase tracking-widest text-gray-500 mb-2">Volledige lijst</h4>
                      <p className="text-xs text-gray-400 leading-relaxed">{product.ingredients.join(', ')}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'usage' && (
                <div className="animate-in fade-in duration-300">
                  <p className="text-gray-600 font-light leading-relaxed">{product.usage}</p>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="animate-in fade-in duration-300 space-y-6">
                  {product.reviews.map((review, idx) => (
                    <div key={idx} className="border-b border-gray-100 pb-6 last:border-0">
                      <div className="flex gap-1 text-[var(--color-accent)] mb-2">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} size={14} fill={j < review.rating ? "currentColor" : "none"} />
                        ))}
                      </div>
                      <p className="text-gray-700 font-light mb-3">"{review.text}"</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span className="font-medium text-gray-900">{review.name}</span>
                        <span>•</span>
                        <span>{review.skinType}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
