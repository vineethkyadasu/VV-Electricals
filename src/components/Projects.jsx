import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const ongoingProjects = [
    { title: "Fortune Sonthila Sky Villas", details: "232 Flats, High-end Residential" },
    { title: "Hallmark Skyrena", details: "678 Flats, Luxury Apartments" },
    { title: "Ambience Court Yard", details: "854 Flats, Gated Community" },
    { title: "Vamsiram Suvarna Durga", details: "Tech Park, Hitech City IT Hub" }
  ];

  const completedProjects = [
    { title: "One Golden Mile", category: "Commercial" },
    { title: "BSSR Tech Park", category: "Industrial" },
    { title: "Gowra Palladium", category: "Commercial" },
    { title: "Gowra Emerald", category: "Residential" },
  ];

  return (
    <section id="projects" className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest text-sm uppercase">Our Portfolio</span>
            <h2 className="heading-primary mt-2">Delivering Excellence in 100+ Projects</h2>
          </div>
          <div className="hidden md:block">
            <button className="btn-primary">VIEW ALL PROJECTS</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Ongoing Projects */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-black text-dark flex items-center mb-6">
                <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm mr-3">↑</span>
                MAJOR ONGOING PROJECTS
            </h3>
            {ongoingProjects.map((p, i) => (
              <div key={i} className="flex items-center group cursor-pointer p-4 rounded-2xl hover:bg-gray-50 transition-all">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center font-black text-primary text-xl mr-6 group-hover:bg-primary group-hover:text-white transition-all">
                  0{i + 1}
                </div>
                <div>
                  <h4 className="font-bold text-lg text-dark group-hover:text-primary transition-all">{p.title}</h4>
                  <p className="text-gray-500 text-sm italic">{p.details}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Completed Projects */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-black text-dark flex items-center mb-6">
                <span className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm mr-3">✓</span>
                NOTABLE COMPLETED PROJECTS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {completedProjects.map((p, i) => (
                <div key={i} className="bg-gray-50 p-6 rounded-3xl border border-transparent hover:border-primary/30 hover:bg-white hover:shadow-xl transition-all h-full flex flex-col justify-center">
                    <h4 className="font-bold text-dark group-hover:text-primary uppercase text-sm tracking-widest">{p.category}</h4>
                    <p className="text-lg font-black mt-2 leading-tight">{p.title}</p>
                </div>
              ))}
            </div>
            <div className="p-8 bg-gradient-to-br from-primary to-primary-dark rounded-3xl text-white shadow-xl mt-8">
                <h4 className="font-bold text-2xl mb-2">And 100+ More...</h4>
                <p className="text-white/80 text-sm">Including residential complexes, industrial plants, and commercial tech parks throughout South India.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
