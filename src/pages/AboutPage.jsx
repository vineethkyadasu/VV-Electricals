import React from 'react';
import { motion } from 'framer-motion';
import Financials from '../components/Financials';
import Clients from '../components/Clients';
import { FiAward, FiShield, FiTrendingUp, FiUsers, FiCheckCircle } from 'react-icons/fi';
import imgIntegrity from '../assets/images/integrity.png';
import imgQuality from '../assets/images/quality.png';
import imgReliability from '../assets/images/reliability.png';
import imgTeamwork from '../assets/images/teamwork.png';

const AboutPage = () => {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-dark py-20 text-white relative overflow-hidden">
        <div className="container-custom relative z-10 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm">About V V Electricals</span>
            <h1 className="text-4xl md:text-6xl font-black mt-4 mb-6">Our Legacy & Vision</h1>
            <p className="text-gray-400 max-w-2xl text-lg">
              Established in 1999, we have grown into a Super Grade Electrical Contracting firm, 
              known for integrity, quality, and technical excellence across South India.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 skew-x-12 transform translate-x-20" />
      </section>

      {/* Full Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="heading-primary">A Tradition of Power</h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                V V Electricals is a professionally managed electrical contracting company engaged in executing complex electrical works for industrial, commercial, and residential sectors. Our journey began with a simple mission: to deliver safe, reliable, and efficient electrical solutions.
              </p>
              <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                Under the visionary leadership of <strong>Shri V Venkat Reddy</strong> (Proprietor), we have successfully completed over 100 projects, collaborating with reputed government organizations like <strong>BESCOM, KPTCL, and TSSPDCL</strong>. Our "Super Grade" status is a testament to our commitment to methodology and technology.
              </p>

              <div className="grid grid-cols-2 gap-8">
                <div className="flex flex-col items-center p-6 bg-gray-50 rounded-3xl text-center">
                   <FiAward className="text-primary mb-4" size={40} />
                   <h3 className="font-bold">Super Grade</h3>
                   <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Certified Contractor</p>
                </div>
                <div className="flex flex-col items-center p-6 bg-gray-50 rounded-3xl text-center">
                   <FiShield className="text-primary mb-4" size={40} />
                   <h3 className="font-bold">Safety First</h3>
                   <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Quality Compliant</p>
                </div>
              </div>
            </div>

            <div className="space-y-12">
               <div>
                  <h3 className="text-2xl font-black mb-4 flex items-center">
                    <span className="w-1.5 h-10 bg-primary mr-4 block rounded-full"></span>
                    Our Mission
                  </h3>
                  <p className="text-gray-600 text-lg">
                    To become the first choice for clients by investing in developing methodology and technologies. We aim to stay ahead of the curve by constant innovation and skill development.
                  </p>
               </div>
               <div>
                  <h3 className="text-2xl font-black mb-4 flex items-center">
                    <span className="w-1.5 h-10 bg-primary mr-4 block rounded-full"></span>
                    Our Vision
                  </h3>
                  <p className="text-gray-600 text-lg">
                    To develop unique business values to increase the success rate of various projects, ensuring that every project we touch becomes a benchmark of reliability.
                  </p>
               </div>
               <div>
                  <h3 className="text-2xl font-black mb-4 flex items-center">
                    <span className="w-1.5 h-10 bg-primary mr-4 block rounded-full"></span>
                    Our Values
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                    {[
                      { image: imgIntegrity, title: "Integrity", desc: "Honesty and fairness" },
                      { image: imgQuality, title: "Quality", desc: "Committed to excellence" },
                      { image: imgReliability, title: "Reliability", desc: "Name you can trust" },
                      { image: imgTeamwork, title: "Team Work", desc: "Collaborative efforts" }
                    ].map((v, i) => (
                      <div key={i} className="group relative overflow-hidden rounded-2xl h-32 bg-gray-100 shadow-sm transition-all duration-500">
                        <img src={v.image} alt={v.title} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="absolute inset-0 p-4 flex flex-col justify-end">
                          <p className="text-white font-black text-sm">{v.title}</p>
                          <p className="text-white/60 text-[10px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity">{v.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
            <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl flex flex-col md:flex-row items-center gap-12 border border-gray-100 italic">
                <div className="w-48 h-48 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden grayscale">
                   <FiUsers size={64} className="text-gray-400" />
                </div>
                <div className="flex-grow">
                   <h3 className="text-3xl font-black text-dark mb-2">Shri V Venkat Reddy</h3>
                   <p className="text-primary font-bold tracking-widest text-sm uppercase mb-4">Proprietor & Principal Engineer</p>
                   <p className="text-gray-600 text-lg max-w-3xl leading-relaxed">
                     "Our commitment to quality and safety is non-negotiable. For over two decades, we have worked tirelessly to energize the growth of industries and residential spaces across South India."
                   </p>
                </div>
            </div>
        </div>
      </section>

      <Financials />
      <Clients />
    </div>
  );
};

export default AboutPage;
