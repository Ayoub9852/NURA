import React, { useState } from 'react';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';

export function Cart({ cart, updateQuantity, removeFromCart, navigate }) {
  const [discountCode, setDiscountCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= 50 ? 0 : 4.95;
  const discount = discountApplied ? subtotal * 0.1 : 0; // 10% discount
  const total = subtotal + shipping - discount;

  const handleApplyDiscount = (e) => {
    e.preventDefault();
    if (discountCode.toLowerCase() === 'nura10') {
      setDiscountApplied(true);
    } else {
      alert('Ongeldige kortingscode. Probeer "NURA10"');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-[70vh] flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-[var(--color-bg-secondary)] rounded-full flex items-center justify-center mb-8 text-[var(--color-accent-secondary)]">
          🛍️
        </div>
        <h1 className="text-3xl font-heading mb-4">Je winkelmand is leeg</h1>
        <p className="text-gray-500 mb-8">Tijd om je huidverzorgingsroutine te upgraden.</p>
        <button 
          onClick={() => navigate('shop')}
          className="bg-[var(--color-text-primary)] text-white px-8 py-4 rounded-full hover:bg-[var(--color-accent)] transition-colors uppercase tracking-wider text-sm font-medium"
        >
          Ontdek de Collectie
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <h1 className="text-4xl font-heading mb-12">Winkelmand</h1>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Cart Items - 70% on desktop */}
        <div className="lg:col-span-8">
          <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-gray-200 text-sm uppercase tracking-widest text-gray-500 font-medium">
            <div className="col-span-6">Product</div>
            <div className="col-span-3 text-center">Aantal</div>
            <div className="col-span-2 text-right">Totaal</div>
            <div className="col-span-1"></div>
          </div>

          <div className="divide-y divide-gray-100">
            {cart.map(item => (
              <div key={item.id} className="py-6 flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
                <div className="col-span-6 flex items-center gap-6 w-full">
                  <div className="w-24 h-24 bg-[var(--color-bg-product)] rounded-xl overflow-hidden shrink-0">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg mb-1">{item.name}</h3>
                    <p className="text-gray-500 text-sm mb-2">{item.category}</p>
                    <p className="text-[var(--color-text-primary)] font-medium md:hidden">€{item.price.toFixed(2)}</p>
                  </div>
                </div>

                <div className="col-span-3 flex justify-center w-full md:w-auto mt-4 md:mt-0">
                  <div className="flex items-center justify-between border border-gray-300 rounded-full px-4 py-2 w-32">
                    <button 
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="text-gray-500 hover:text-gray-900 transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="font-medium w-8 text-center text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="text-gray-500 hover:text-gray-900 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div className="col-span-2 text-right hidden md:block">
                  <p className="font-medium">€{(item.price * item.quantity).toFixed(2)}</p>
                </div>

                <div className="col-span-1 flex justify-end w-full md:w-auto mt-4 md:mt-0">
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-2"
                    aria-label="Verwijder product"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary - 30% on desktop */}
        <div className="lg:col-span-4">
          <div className="bg-[var(--color-bg-secondary)] rounded-3xl p-8 sticky top-32">
            <h2 className="text-xl font-heading mb-6">Besteloverzicht</h2>
            
            <div className="space-y-4 mb-8 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotaal</span>
                <span className="font-medium">€{subtotal.toFixed(2)}</span>
              </div>
              
              {discountApplied && (
                <div className="flex justify-between text-[var(--color-accent-secondary)]">
                  <span>Korting (10%)</span>
                  <span className="font-medium">-€{discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-gray-600">Verzending</span>
                <span className="font-medium">{shipping === 0 ? 'Gratis' : `€${shipping.toFixed(2)}`}</span>
              </div>
            </div>

            <div className="border-t border-gray-300 pt-6 mb-8">
              <div className="flex justify-between items-end">
                <span className="text-gray-900 font-medium">Totaal</span>
                <span className="text-2xl font-heading">€{total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-right">Inclusief BTW</p>
            </div>

            <form onSubmit={handleApplyDiscount} className="mb-8">
              <label htmlFor="discount" className="block text-xs uppercase tracking-widest text-gray-500 font-medium mb-2">Kortingscode</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  id="discount"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  placeholder="Bijv. NURA10"
                  className="flex-1 bg-white border border-gray-200 rounded-full px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors"
                  disabled={discountApplied}
                />
                <button 
                  type="submit"
                  disabled={discountApplied || !discountCode}
                  className="bg-[var(--color-text-primary)] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[var(--color-accent)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Toepassen
                </button>
              </div>
              {discountApplied && <p className="text-xs text-[var(--color-accent-secondary)] mt-2">Korting succesvol toegepast!</p>}
            </form>

            <div className="space-y-4">
              <button 
                onClick={() => navigate('checkout')}
                className="w-full bg-[var(--color-text-primary)] text-white py-4 rounded-full flex items-center justify-center gap-2 uppercase tracking-wider text-sm font-medium hover:bg-[var(--color-accent)] transition-colors"
              >
                Naar Checkout <ArrowRight size={16} />
              </button>
              <button 
                onClick={() => navigate('shop')}
                className="w-full bg-transparent border border-[var(--color-text-primary)] text-[var(--color-text-primary)] py-4 rounded-full uppercase tracking-wider text-sm font-medium hover:bg-[var(--color-text-primary)] hover:text-white transition-colors"
              >
                Verder Winkelen
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
