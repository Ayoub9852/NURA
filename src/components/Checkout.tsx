import React, { useState } from 'react';
import { CheckCircle2, CreditCard, Truck, User, ChevronRight } from 'lucide-react';

export function Checkout({ cart, navigate, clearCart }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', zip: '', city: '', country: 'Nederland',
    shipping: 'standard',
    payment: 'ideal'
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingCost = formData.shipping === 'express' ? 8.95 : (subtotal >= 50 ? 0 : 4.95);
  const total = subtotal + shippingCost;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = (e) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
    else {
      setStep(4);
      clearCart();
    }
  };

  if (step === 4) {
    return (
      <div className="pt-32 pb-24 min-h-[70vh] flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-[var(--color-accent-secondary)]/20 rounded-full flex items-center justify-center mb-8 text-[var(--color-accent-secondary)]">
          <CheckCircle2 size={48} />
        </div>
        <h1 className="text-4xl font-heading mb-4 text-center">Bedankt voor je bestelling!</h1>
        <p className="text-gray-500 mb-2">Bestelnummer: <span className="font-medium text-gray-900">#NURA-{new Date().toISOString().slice(0,10).replace(/-/g,'')}</span></p>
        <p className="text-gray-500 mb-12 text-center max-w-md">We hebben een bevestiging gestuurd naar {formData.email}. Je ontvangt een update zodra je pakketje onderweg is.</p>
        <button 
          onClick={() => navigate('home')}
          className="bg-[var(--color-text-primary)] text-white px-8 py-4 rounded-full hover:bg-[var(--color-accent)] transition-colors uppercase tracking-wider text-sm font-medium"
        >
          Terug naar Home
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      {/* Progress Bar */}
      <div className="max-w-3xl mx-auto mb-16">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[var(--color-accent-secondary)] -z-10 transition-all duration-500"
            style={{ width: `${((step - 1) / 2) * 100}%` }}
          ></div>
          
          {[
            { num: 1, label: 'Gegevens', icon: User },
            { num: 2, label: 'Verzending', icon: Truck },
            { num: 3, label: 'Betaling', icon: CreditCard }
          ].map((s) => (
            <div key={s.num} className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                step >= s.num ? 'bg-[var(--color-accent-secondary)] text-white' : 'bg-white border-2 border-gray-200 text-gray-400'
              }`}>
                <s.icon size={18} />
              </div>
              <span className={`text-xs uppercase tracking-widest font-medium ${step >= s.num ? 'text-gray-900' : 'text-gray-400'}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Form Area - 70% on desktop */}
        <div className="lg:col-span-7">
          <form onSubmit={nextStep}>
            {step === 1 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                <h2 className="text-2xl font-heading mb-6">Persoonlijke Gegevens</h2>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 font-medium mb-2">Voornaam</label>
                    <input required type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 font-medium mb-2">Achternaam</label>
                    <input required type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 font-medium mb-2">E-mailadres</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 font-medium mb-2">Telefoonnummer</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors" />
                  </div>
                </div>

                <h3 className="text-lg font-heading mt-12 mb-6">Afleveradres</h3>
                
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-medium mb-2">Straat + Huisnummer</label>
                  <input required type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 font-medium mb-2">Postcode</label>
                    <input required type="text" name="zip" value={formData.zip} onChange={handleInputChange} className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 font-medium mb-2">Woonplaats</label>
                    <input required type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-medium mb-2">Land</label>
                  <select name="country" value={formData.country} onChange={handleInputChange} className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors">
                    <option value="Nederland">Nederland</option>
                    <option value="België">België</option>
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <h2 className="text-2xl font-heading mb-6">Verzendmethode</h2>
                
                <label className={`block border rounded-xl p-6 cursor-pointer transition-colors ${formData.shipping === 'standard' ? 'border-[var(--color-text-primary)] bg-[var(--color-bg-secondary)]' : 'border-gray-200 hover:border-gray-300'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping" value="standard" checked={formData.shipping === 'standard'} onChange={handleInputChange} className="w-4 h-4 text-[var(--color-text-primary)] focus:ring-[var(--color-text-primary)]" />
                      <span className="font-medium">Standaard Verzending</span>
                    </div>
                    <span className="font-medium">{subtotal >= 50 ? 'Gratis' : '€4,95'}</span>
                  </div>
                  <p className="text-sm text-gray-500 ml-7">Levering in 2-3 werkdagen. CO2-neutraal bezorgd via PostNL.</p>
                </label>

                <label className={`block border rounded-xl p-6 cursor-pointer transition-colors ${formData.shipping === 'express' ? 'border-[var(--color-text-primary)] bg-[var(--color-bg-secondary)]' : 'border-gray-200 hover:border-gray-300'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping" value="express" checked={formData.shipping === 'express'} onChange={handleInputChange} className="w-4 h-4 text-[var(--color-text-primary)] focus:ring-[var(--color-text-primary)]" />
                      <span className="font-medium">Express Verzending</span>
                    </div>
                    <span className="font-medium">€8,95</span>
                  </div>
                  <p className="text-sm text-gray-500 ml-7">Voor 23:59 besteld, morgen in huis via DHL Express.</p>
                </label>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <h2 className="text-2xl font-heading mb-6">Betaalmethode</h2>
                
                <label className={`block border rounded-xl p-6 cursor-pointer transition-colors ${formData.payment === 'ideal' ? 'border-[var(--color-text-primary)] bg-[var(--color-bg-secondary)]' : 'border-gray-200 hover:border-gray-300'}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="payment" value="ideal" checked={formData.payment === 'ideal'} onChange={handleInputChange} className="w-4 h-4 text-[var(--color-text-primary)] focus:ring-[var(--color-text-primary)]" />
                      <span className="font-medium">iDEAL</span>
                    </div>
                    <span className="text-xl">🏦</span>
                  </div>
                  {formData.payment === 'ideal' && (
                    <div className="mt-4 ml-7">
                      <select className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors">
                        <option value="">Kies je bank</option>
                        <option value="ing">ING</option>
                        <option value="rabobank">Rabobank</option>
                        <option value="abn">ABN AMRO</option>
                        <option value="sns">SNS Bank</option>
                      </select>
                    </div>
                  )}
                </label>

                <label className={`block border rounded-xl p-6 cursor-pointer transition-colors ${formData.payment === 'creditcard' ? 'border-[var(--color-text-primary)] bg-[var(--color-bg-secondary)]' : 'border-gray-200 hover:border-gray-300'}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="payment" value="creditcard" checked={formData.payment === 'creditcard'} onChange={handleInputChange} className="w-4 h-4 text-[var(--color-text-primary)] focus:ring-[var(--color-text-primary)]" />
                      <span className="font-medium">Creditcard</span>
                    </div>
                    <span className="text-xl">💳</span>
                  </div>
                  {formData.payment === 'creditcard' && (
                    <div className="mt-4 ml-7 grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                        <input type="text" placeholder="Kaartnummer" className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors" />
                      </div>
                      <div>
                        <input type="text" placeholder="MM/JJ" className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors" />
                      </div>
                      <div>
                        <input type="text" placeholder="CVC" className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-text-primary)] transition-colors" />
                      </div>
                    </div>
                  )}
                </label>
              </div>
            )}

            <div className="mt-12 flex justify-between items-center">
              {step > 1 ? (
                <button 
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
                >
                  Terug
                </button>
              ) : (
                <div></div>
              )}
              <button 
                type="submit"
                className="bg-[var(--color-text-primary)] text-white px-8 py-4 rounded-full hover:bg-[var(--color-accent)] transition-colors flex items-center gap-2 uppercase tracking-wider text-sm font-medium"
              >
                {step === 3 ? 'Bestelling Plaatsen' : 'Verder'} <ChevronRight size={16} />
              </button>
            </div>
          </form>
        </div>

        {/* Order Summary - 30% on desktop */}
        <div className="lg:col-span-5">
          <div className="bg-[var(--color-bg-secondary)] rounded-3xl p-8 sticky top-32">
            <h2 className="text-xl font-heading mb-6">Jouw Bestelling</h2>
            
            <div className="space-y-4 mb-8 max-h-[40vh] overflow-y-auto hide-scrollbar pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-16 h-16 bg-[var(--color-bg-product)] rounded-lg overflow-hidden shrink-0 relative">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <span className="absolute top-0 right-0 bg-[var(--color-text-primary)] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-bl-lg">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="font-medium text-sm mb-1">{item.name}</h3>
                    <p className="text-gray-500 text-xs">{item.category}</p>
                  </div>
                  <div className="flex items-center">
                    <p className="font-medium text-sm">€{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 mb-6 text-sm border-t border-gray-200 pt-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotaal</span>
                <span className="font-medium">€{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Verzending</span>
                <span className="font-medium">{shippingCost === 0 ? 'Gratis' : `€${shippingCost.toFixed(2)}`}</span>
              </div>
            </div>

            <div className="border-t border-gray-300 pt-6">
              <div className="flex justify-between items-end">
                <span className="text-gray-900 font-medium">Totaal</span>
                <span className="text-2xl font-heading">€{total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-right">Inclusief BTW</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
