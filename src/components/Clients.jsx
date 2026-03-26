import React from 'react';
import { motion } from 'framer-motion';

import { allClients } from '../data/projectsData';

const Clients = () => {
  const clients = allClients; // Use the full objects to access logos
  
  // Duplicate the list for seamless infinite scroll
  const marqueeClients = [...clients, ...clients, ...clients];

  return (
    <section className="py-24 bg-dark overflow-hidden relative">
      <div className="absolute top-0 left-0 w-64 h-full bg-gradient-to-r from-dark to-transparent z-10" />
      <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-dark to-transparent z-10" />
      
      <div className="container-custom mb-16 relative z-20">
        <div className="text-center">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-black tracking-[0.4em] text-[10px] uppercase mb-4"
          >
            REPUTED CUSTOMERS
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black text-white"
          >
            Trusted by Leaders in Real Estate
          </motion.h2>
        </div>
      </div>

      <div className="relative flex overflow-hidden group">
        <motion.div 
          animate={{ x: [0, -280 * clients.length] }}
          transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex whitespace-nowrap gap-12 md:gap-24 py-8 items-center"
        >
          {marqueeClients.map((client, i) => (
            <div 
              key={i} 
              className="group/item flex flex-col items-center gap-4 transition-all duration-500"
            >
              <div className="w-32 h-32 md:w-48 md:h-48 bg-white/5 rounded-3xl flex items-center justify-center p-6 grayscale hover:grayscale-0 hover:bg-white/10 transition-all duration-500 border border-white/5 hover:border-primary/30">
                <img src={client.logo} alt={client.name} className="max-w-full max-h-full object-contain opacity-50 group-hover/item:opacity-100 transition-opacity" />
              </div>
              <span className="text-white/20 group-hover/item:text-primary font-bold text-[10px] uppercase tracking-widest transition-colors">
                {client.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="relative flex overflow-hidden mt-4">
        <motion.div 
          animate={{ x: [-280 * clients.length, 0] }}
          transition={{ 
            duration: 45, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex whitespace-nowrap gap-12 md:gap-24 py-8 items-center opacity-30"
        >
          { marqueeClients.reverse().map((client, i) => (
             <div 
              key={i} 
              className="w-24 h-24 md:w-32 md:h-32 bg-white/5 rounded-2xl flex items-center justify-center p-4 grayscale"
            >
              <img src={client.logo} alt={client.name} className="max-w-full max-h-full object-contain opacity-30" />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-16 text-center">
         <a href="/projects" className="text-white/40 hover:text-primary text-xs font-black uppercase tracking-widest transition-colors">
            View Full Portfolio +
         </a>
      </div>
    </section>
  );
};

export default Clients;
