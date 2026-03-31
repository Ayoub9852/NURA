import React from 'react';
import { products } from '../data';
import { ArrowRight, Star } from 'lucide-react';
import { motion } from 'motion/react';

export function Home({ navigate, addToCart }) {
  const bestsellers = products.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[80vh] bg-[var(--color-bg-secondary)] flex items-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=2000" 
            alt="NŪRA Skincare Serum" 
            className="w-full h-full object-cover object-center opacity-90"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xl bg-white/80 backdrop-blur-sm p-10 md:p-14 rounded-2xl shadow-sm"
          >
            <h1 className="text-5xl md:text-6xl font-heading mb-6 leading-[1.1]">Jouw huid verdient eerlijkheid</h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 font-light">Plantaardige formules. Geen rommel. Gemaakt in Nederland.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('shop')}
                className="bg-[var(--color-text-primary)] text-white px-8 py-4 rounded-full hover:bg-black transition-colors flex items-center justify-center gap-2 uppercase tracking-wider text-sm font-medium"
              >
                Shop Nu <ArrowRight size={16} />
              </button>
              <button 
                onClick={() => navigate('about')}
                className="border border-[var(--color-text-primary)] text-[var(--color-text-primary)] px-8 py-4 rounded-full hover:bg-[var(--color-text-primary)] hover:text-white transition-colors uppercase tracking-wider text-sm font-medium"
              >
                Ontdek Ons Verhaal
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* USP Strip */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="bg-[var(--color-bg-secondary)] py-12 border-y border-gray-200/50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { title: "100% Plantaardig", icon: "🌿" },
              { title: "Gemaakt in NL", icon: "🇳🇱" },
              { title: "Dierproefvrij", icon: "🐰" },
              { title: "Recyclebare Verpakking", icon: "♻️" }
            ].map((usp, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <span className="text-3xl">{usp.icon}</span>
                <span className="text-sm uppercase tracking-widest font-medium text-gray-800">{usp.title}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Bestsellers */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="py-24 max-w-7xl mx-auto px-6"
      >
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading mb-4">Onze Bestsellers</h2>
            <p className="text-gray-600 max-w-md">De favorieten van onze community. Minimalistische formules voor maximaal resultaat.</p>
          </div>
          <button 
            onClick={() => navigate('shop')}
            className="hidden md:flex items-center gap-2 text-[var(--color-accent)] hover:text-[var(--color-text-primary)] transition-colors uppercase tracking-wider text-sm font-medium"
          >
            Bekijk Alles <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bestsellers.map(product => (
            <div key={product.id} className="group cursor-pointer" onClick={() => navigate('product', product.id)}>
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
              <div className="text-center">
                <h3 className="text-lg font-medium mb-1">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{product.shortDescription}</p>
                <p className="text-[var(--color-text-primary)] font-medium">€{product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center md:hidden">
          <button 
            onClick={() => navigate('shop')}
            className="inline-flex items-center gap-2 text-[var(--color-accent)] hover:text-[var(--color-text-primary)] transition-colors uppercase tracking-wider text-sm font-medium"
          >
            Bekijk Alles <ArrowRight size={16} />
          </button>
        </div>
      </motion.section>

      {/* Collection Teaser */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="py-24 bg-[var(--color-bg-secondary)]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl md:text-5xl font-heading mb-6">De Complete Routine</h2>
              <p className="text-lg text-gray-700 mb-8 font-light leading-relaxed">
                Ontdek onze collectie van 7 producten, ontworpen om samen te werken. 
                Geen ingewikkelde 10-stappen plannen, maar een effectieve routine die je huid respecteert en herstelt.
              </p>
              <button 
                onClick={() => navigate('shop')}
                className="bg-[var(--color-text-primary)] text-white px-8 py-4 rounded-full hover:bg-[var(--color-accent)] transition-colors uppercase tracking-wider text-sm font-medium"
              >
                Bekijk Collectie
              </button>
            </div>
            <div className="order-1 md:order-2 rounded-2xl overflow-hidden aspect-square md:aspect-[4/3]">
              <img 
                src="https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="NŪRA Skincare Collectie" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* Ingredient Spotlight */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="py-24 max-w-7xl mx-auto px-6"
      >
        <div className="bg-[var(--color-bg-product)] rounded-3xl overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/2 aspect-square md:aspect-auto">
            <img 
              src="https://images.pexels.com/photos/4465828/pexels-photo-4465828.jpeg?auto=compress&cs=tinysrgb&w=1000" 
              alt="Hyaluronzuur textuur" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center">
            <span className="text-[var(--color-accent-secondary)] uppercase tracking-widest text-sm font-medium mb-4 block">Ingrediënt Spotlight</span>
            <h2 className="text-4xl font-heading mb-6">Hyaluronzuur</h2>
            <p className="text-lg text-gray-700 mb-8 font-light leading-relaxed">
              Trekt tot 1000x het eigen gewicht aan vocht aan. Het is de basis van ons Hydrating Face Serum en zorgt voor een direct vollere, gehydrateerde huid zonder een plakkerig laagje achter te laten.
            </p>
            <button 
              onClick={() => navigate('product', '3')}
              className="self-start border-b border-[var(--color-text-primary)] pb-1 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors uppercase tracking-wider text-sm font-medium"
            >
              Ontdek het Serum
            </button>
          </div>
        </div>
      </motion.section>

      {/* Reviews */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="py-24 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-heading mb-16 text-center">Wat Onze Klanten Zeggen</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "Na twee weken al verschil. Mijn huid voelt rustiger en gehydrateerd.", author: "Sophie, 31", skin: "Gevoelige huid", product: "Hydrating Face Serum" },
              { text: "Eindelijk een SPF die niet vet is en geen witte waas geeft! Mijn nieuwe holy grail.", author: "Anouk, 29", skin: "Gemengde huid", product: "Daily Moisturizer SPF30" },
              { text: "Mijn poriën lijken echt kleiner en ik heb minder last van break-outs. Heel blij mee.", author: "Sanne, 31", skin: "Onzuivere huid", product: "Exfoliating Toner" }
            ].map((review, i) => (
              <div key={i} className="bg-[var(--color-bg-primary)] p-8 rounded-2xl flex flex-col h-full">
                <div className="flex gap-1 text-[var(--color-accent)] mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg font-light italic mb-8 flex-grow">"{review.text}"</p>
                <div>
                  <p className="font-medium">{review.author}</p>
                  <p className="text-sm text-gray-500">{review.skin}</p>
                  <p className="text-xs text-[var(--color-accent-secondary)] mt-2 uppercase tracking-wider">{review.product}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
