import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiMoreHorizontal, FiUsers } from 'react-icons/fi';
import { allClients } from '../data/projectsData';

const ProjectsPage = () => {
  const ongoing = [
    { title: "Fortune Sonthila Sky Villas", flats: "232 Flats", desc: "Luxury high-rise residential project with comprehensive electrical infrastructure." },
    { title: "Hallmark Skyrena", flats: "678 Flats", desc: "Modern gated community requiring complex LT power distribution." },
    { title: "Ambience Court Yard", flats: "854 Flats", desc: "Large-scale residential electrification with smart systems." },
    { title: "Vamsiram Suvarna Durga Tech Park", flats: "Commercial", desc: "Dedicated feeder works and internal electrification for IT hub." }
  ];

  const completed = [
    { name: "One Golden Mile", category: "Commercial Tech Park" },
    { name: "BSSR Tech Park", category: "IT Infrastructure" },
    { name: "Gowra Palladium", category: "Commercial Square" },
    { name: "Gowra Emerald", category: "Residential Complex" },
    { name: "Mahaveer Gateway", category: "Residential" },
    { name: "Sumadhura Eden Garden", category: "Mega Residential" },
    { name: "Candeur 40", category: "High-rise Housing" },
    { name: "Trendsquares Ambience", category: "Gated Community" }
  ];

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-20">
        <div className="container-custom px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-black tracking-widest uppercase text-xs mb-4 block">Proven Track Record</span>
            <h1 className="text-4xl md:text-6xl font-black text-dark mb-6">Our Diverse Portfolio</h1>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              With over 100+ successfully executed projects, we have have proven our mettle 
              in factories, tech parks, villas, and high-rise commercial buildings.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ongoing Detailed */}
      <section className="section-padding">
        <div className="container-custom">
           <h2 className="text-2xl font-black mb-12 flex items-center">
             <span className="w-10 h-[2px] bg-primary mr-4"></span>
             Major Ongoing Engagements
           </h2>
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {ongoing.map((p, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100 flex gap-8 items-start"
                >
                   <div className="bg-primary text-white p-4 rounded-3xl font-black text-xl shadow-lg shrink-0">
                      {(i+1).toString().padStart(2, '0')}
                   </div>
                   <div>
                       <h3 className="text-2xl font-black mb-2 text-dark">{p.title}</h3>
                       <p className="text-primary font-bold text-xs uppercase tracking-widest mb-4">{p.flats}</p>
                       <p className="text-gray-600 leading-relaxed">{p.desc}</p>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* Completed Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
           <h2 className="text-2xl font-black mb-12 flex items-center justify-end">
             Notable Completed Works
             <span className="w-10 h-[2px] bg-primary ml-4"></span>
           </h2>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {completed.map((p, i) => (
                <div key={i} className="p-8 bg-gray-50 rounded-3xl border border-transparent hover:border-primary/20 hover:bg-white transition-all h-full text-center">
                   <h3 className="font-black text-lg mb-2">{p.name}</h3>
                   <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">{p.category}</p>
                </div>
              ))}
              <div className="p-8 bg-dark text-white rounded-3xl flex flex-col items-center justify-center text-center">
                 <FiMoreHorizontal size={32} className="text-primary mb-2" />
                 <h3 className="font-black text-lg">100+ Projects</h3>
                 <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Successfully Completed</p>
              </div>
           </div>
        </div>
      </section>

      {/* All Clients List */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
           <div className="text-center mb-16 px-4">
              <span className="text-primary font-black tracking-widest uppercase text-xs mb-4 block">Our Portfolio</span>
              <h2 className="text-3xl md:text-5xl font-black text-dark">Our Esteemed Clients & Partners</h2>
              <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
                Building lasting relationships with the industry's most respected developers 
                through consistency, safety, and technical excellence.
              </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4 px-4 auto-rows-[160px]">
              {allClients.map((client, idx) => {
                // Assign different sizes based on index or property
                const isLarge = idx % 7 === 0;
                const isWide = idx % 5 === 0;
                const isTall = idx % 3 === 0 && !isWide;

                return (
                  <motion.div
                    key={client.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className={`relative group rounded-[2rem] overflow-hidden border border-gray-100 bg-white/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 shadow-sm hover:shadow-2xl flex flex-col justify-end p-8 
                      ${isLarge ? 'md:col-span-2 md:row-span-2' : ''} 
                      ${isWide ? 'md:col-span-2' : ''} 
                      ${isTall ? 'md:row-span-2' : ''}`}
                  >
                    <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-all duration-500 transform group-hover:-translate-x-2 group-hover:translate-y-2">
                       <img src={client.logo} alt={client.name} className={`object-contain transition-all duration-500 ${isLarge ? 'w-32 h-32' : 'w-16 h-16'}`} />
                    </div>

                    <div className="relative z-10">
                      <h3 className={`font-black tracking-tighter transition-colors duration-500 group-hover:text-primary leading-none mb-3
                        ${isLarge ? 'text-3xl lg:text-4xl' : 'text-xl'}`}>
                        {client.name}
                      </h3>
                      
                      {client.isGroup && client.subsidiaries && (
                        <div className="flex flex-wrap gap-2 mt-2 opacity-60 group-hover:opacity-100 transition-opacity">
                          {client.subsidiaries.slice(0, isLarge ? 5 : 2).map((sub, sidx) => (
                            <span key={sidx} className="text-[10px] font-bold uppercase tracking-widest bg-gray-100 py-1 px-2 rounded-lg">
                              {sub}
                            </span>
                          ))}
                          {client.subsidiaries.length > (isLarge ? 5 : 2) && (
                            <span className="text-[10px] font-bold text-primary">+{client.subsidiaries.length - (isLarge ? 5 : 2)}</span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                );
              })}
           </div>
        </div>
      </section>

      {/* Stats CTA */}
      <section className="section-padding">
          <div className="container-custom">
              <div className="bg-gradient-to-r from-primary to-primary-dark rounded-[4rem] p-12 md:p-20 text-white shadow-[0_20px_50px_rgba(238,42,36,0.3)] relative overflow-hidden">
                   <div className="relative z-10 text-center max-w-4xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-black mb-8">Trusted by 50+ Top Developers</h2>
                        <p className="text-white/80 text-xl mb-12 italic">
                          "V V Electricals has been our reliable partner for several high-rise residential projects. 
                          Their attention to safety and timeline is commendable."
                        </p>
                        <div className="flex flex-wrap justify-center gap-12 text-sm font-black uppercase tracking-[0.3em]">
                            <div className="flex items-center space-x-2"><FiCheckCircle /> <span>Sumadhura</span></div>
                            <div className="flex items-center space-x-2"><FiCheckCircle /> <span>Mahaveer</span></div>
                            <div className="flex items-center space-x-2"><FiCheckCircle /> <span>Candeur</span></div>
                            <div className="flex items-center space-x-2"><FiCheckCircle /> <span>NG Devs</span></div>
                        </div>
                   </div>
                   <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
              </div>
          </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
