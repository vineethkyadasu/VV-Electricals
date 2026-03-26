import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import hero1 from '../assets/images/hero1.png';
import hero2 from '../assets/images/hero2.png';
import hero3 from '../assets/images/hero3.png';

const slides = [
  {
    image: hero1,
    title: "SUPER GRADE ELECTRICAL CONTRACTORS",
    subtitle: "Pioneering quality electrical solutions across South India since 1999."
  },
  {
    image: hero2,
    title: "MASTERING HT & LT POWER SYSTEMS",
    subtitle: "Professionalized in substation works, panel engineering, and network line works."
  },
  {
    image: hero3,
    title: "ENERGIZING YOUR INDUSTRIAL VISION",
    subtitle: "Delivering world-class contracting services with integrity and reliability."
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          <div className="absolute inset-0 bg-black/50 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        </motion.div>
      </AnimatePresence>

      <div className="relative h-full flex flex-col justify-center items-center text-center px-4 container-custom">
        <motion.span
          key={`subtitle-${current}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-primary font-bold tracking-[0.3em] text-xs md:text-sm uppercase mb-4"
        >
          {slides[current].subtitle}
        </motion.span>

        <motion.h1
          key={`title-${current}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-white text-4xl md:text-6xl lg:text-7xl font-black mb-8 leading-tight tracking-tight lg:max-w-4xl"
        >
          {slides[current].title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6"
        >
          <button className="btn-primary px-10 py-4 text-lg">
            OUR PROJECTS
          </button>
          <button className="px-10 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-black transition-all duration-300">
            CONTACT US
          </button>
        </motion.div>
      </div>

      {/* Progress Bars */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button 
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1 transition-all duration-500 rounded-full ${index === current ? 'w-12 bg-primary' : 'w-6 bg-white/30 hover:bg-white/50'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
