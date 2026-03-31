import React from 'react';
import { motion } from 'motion/react';

export function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-heading mb-6">Ons Verhaal</h1>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            Eerlijke huidverzorging begint met transparantie. Geen loze beloftes, geen onnodige toevoegingen.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="aspect-[21/9] rounded-3xl overflow-hidden mb-24"
        >
          <img 
            src="https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=2000" 
            alt="NŪRA Skincare Lab" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-20">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
            <span className="text-[var(--color-accent-secondary)] uppercase tracking-widest text-sm font-medium mb-4 block">Waarom</span>
            <h2 className="text-2xl font-heading mb-4">Ontstaan uit frustratie</h2>
            <p className="text-gray-600 font-light leading-relaxed">
              NŪRA is ontstaan uit frustratie. Eindeloze ingrediëntenlijsten, misleidende claims, en producten die meer beloofden dan ze waarmaken. Wij geloofden dat het eenvoudiger kon.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
            <span className="text-[var(--color-accent-secondary)] uppercase tracking-widest text-sm font-medium mb-4 block">Hoe</span>
            <h2 className="text-2xl font-heading mb-4">Minder is meer</h2>
            <p className="text-gray-600 font-light leading-relaxed">
              Elk product bevat maximaal 12 ingrediënten. Geen parabenen, geen sulfaten, geen synthetische geurstoffen. Alleen wat je huid echt nodig heeft om te functioneren en herstellen.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}>
            <span className="text-[var(--color-accent-secondary)] uppercase tracking-widest text-sm font-medium mb-4 block">Waar</span>
            <h2 className="text-2xl font-heading mb-4">Lokaal geproduceerd</h2>
            <p className="text-gray-600 font-light leading-relaxed">
              Ontwikkeld en geproduceerd in Nederland. Van formulering tot verpakking — alles gebeurt binnen 50km van Rotterdam. Zo houden we de keten kort en transparant.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="bg-[var(--color-bg-secondary)] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              { title: "Transparantie", icon: "🔍", text: "We leggen elk ingrediënt uit. Geen geheimen." },
              { title: "Duurzaamheid", icon: "🌱", text: "Glazen flessen en gerecycled karton. Altijd." },
              { title: "Effectiviteit", icon: "✨", text: "Klinisch bewezen actieve stoffen in de juiste dosering." }
            ].map((value, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-2xl mb-6 shadow-sm">
                  {value.icon}
                </div>
                <h3 className="text-xl font-heading mb-3">{value.title}</h3>
                <p className="text-gray-600 font-light max-w-xs">{value.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
