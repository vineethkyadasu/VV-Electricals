import React from 'react';
import { motion } from 'framer-motion';

const Financials = () => {
  const financialData = [
    { year: "2020-21", turnover: "560.10" },
    { year: "2021-22", turnover: "746.85" },
    { year: "2022-23", turnover: "1,274.27" },
    { year: "2023-24", turnover: "1,539.50" },
  ];

  return (
    <section className="section-padding bg-dark text-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold tracking-widest text-sm uppercase">Financial Stability</span>
            <h2 className="text-3xl md:text-5xl font-black mt-2 mb-6">Sustainable Growth</h2>
            <p className="text-gray-400 text-lg mb-8">
              Our consistent year-on-year growth is a testament to our reliability, quality of service, and the trust our clients place in us. 
              We've experienced over 170% growth in turnover over the last 4 years.
            </p>
            
            <div className="flex items-center space-x-8">
                <div>
                   <h3 className="text-primary text-5xl font-black">100+</h3>
                   <p className="text-gray-400 uppercase tracking-widest text-xs mt-2 font-bold">Projects Completed</p>
                </div>
                <div className="w-[1px] h-16 bg-gray-700" />
                <div>
                   <h3 className="text-white text-5xl font-black">25+</h3>
                   <p className="text-gray-400 uppercase tracking-widest text-xs mt-2 font-bold">Years Experience</p>
                </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm shadow-2xl"
          >
            <h3 className="text-xl font-bold mb-6 flex justify-between items-center">
              Annual Turnover <span className="text-xs text-primary font-bold">(In Lakhs INR)</span>
            </h3>
            <div className="space-y-6">
              {financialData.map((item, index) => (
                <div key={index} className="relative">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-gray-300 font-bold">{item.year}</span>
                    <span className="text-primary font-black text-lg">₹ {item.turnover}</span>
                  </div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(parseFloat(item.turnover.replace(',', '')) / 1539.5) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-primary to-primary-dark rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs text-gray-500 italic text-center">* Data verified as per audited statements.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Financials;
