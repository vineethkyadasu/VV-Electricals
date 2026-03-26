import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiZap, FiSettings, FiActivity, FiShield, FiBox } from 'react-icons/fi';
import service1 from '../assets/images/service1.png';
import service2 from '../assets/images/service2.png';

const ServicesPage = () => {
  const fullServices = [
    {
      title: "Electrical HT & LT Works",
      description: "Complete end-to-end solutions for high tension and low tension electrical networks.",
      image: service1,
      subItems: [
        "Substation Erection (33 KVA class)",
        "Overhead & Underground Line works",
        "Transformer (DTR) installation",
        "Bay Extensions and feeder maintenance",
        "HT/LT Cable laying and Jointing"
      ]
    },
    {
      title: "Panel Designing & Installation",
      description: "Expertise in designing and erecting high-efficiency control and distribution panels.",
      image: service2,
      subItems: [
        "HT Panels & Load Break Switch (LBS)",
        "MV/PCC (Power Control Center) panels",
        "APFC (Automatic Power Factor Correction) panels",
        "Distribution Boards & Control Panels",
        "Relay & Metering Panel installation"
      ]
    },
    {
      title: "Industrial & Commercial Electrification",
      description: "Scalable electrical infrastructure for factories, tech parks, and high-rise buildings.",
      icon: <FiZap size={40} />,
      subItems: [
        "Industrial Plant electrification",
        "Commercial Building wiring systems",
        "High-rise Residential electrification",
        "Earthing systems & Lightning protection",
        "Lighting & Power distribution layout"
      ]
    },
    {
      title: "Operation & Maintenance (O&M)",
      description: "Ensuring 99.9% uptime for your electrical systems through proactive maintenance.",
      icon: <FiActivity size={40} />,
      subItems: [
        "Preventive Maintenance services",
        "Troubleshooting & Breakdown repairs",
        "Electrical Load verification",
        "System performance auditing",
        "24/7 technical support assistance"
      ]
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Header */}
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="container-custom px-4">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">What We Do</span>
            <h1 className="text-4xl md:text-5xl font-black text-dark mb-6">Innovative Electrical Engineering Solutions</h1>
            <p className="text-gray-500 text-lg leading-relaxed">
              From power generation and transmission to distribution and maintenance, 
              we provide holistic electrical services tailored to the needs of modern infrastructure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {fullServices.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 rounded-[2.5rem] overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-gray-100"
              >
                <div className="h-64 relative overflow-hidden bg-dark flex items-center justify-center">
                  {service.image ? (
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000" />
                  ) : (
                    <div className="text-white bg-primary p-6 rounded-3xl shadow-xl">
                       {service.icon}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <h2 className="absolute bottom-8 left-8 text-white text-3xl font-black">{service.title}</h2>
                </div>
                
                <div className="p-10">
                  <p className="text-gray-600 mb-8 font-medium">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-1 gap-4">
                    {service.subItems.map((item, i) => (
                      <div key={i} className="flex items-center p-3 bg-white rounded-xl shadow-sm border border-gray-100 group-hover:bg-gray-50 transition-colors">
                        <FiCheck className="text-primary mr-3 shrink-0" />
                        <span className="text-gray-800 font-bold text-sm tracking-tight">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Test Lab Promo */}
      <section className="section-padding bg-primary text-white">
          <div className="container-custom">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                  <div className="max-w-2xl">
                    <h2 className="text-3xl md:text-5xl font-black mb-6">Our In-House Test Lab</h2>
                    <p className="text-white/80 text-lg mb-8 leading-relaxed">
                      Quality and safety are at the core of our operations. 
                      We maintain a state-of-the-art in-house testing facility equipped with modern calibration tools 
                      to ensure every panel and system we deliver meets stringent performance standards.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center space-x-2"><FiShield className="text-white" /> <span>Panel Testing</span></div>
                        <div className="flex items-center space-x-2"><FiActivity className="text-white" /> <span>Load Verification</span></div>
                        <div className="flex items-center space-x-2"><FiSettings className="text-white" /> <span>System Check</span></div>
                        <div className="flex items-center space-x-2"><FiBox className="text-white" /> <span>Equipment Audit</span></div>
                    </div>
                  </div>
                  <div className="w-full lg:w-1/3 bg-white/10 p-10 rounded-[3rem] backdrop-blur-md border border-white/20">
                     <h3 className="text-xl font-bold mb-4">Quality Assurance</h3>
                     <p className="text-sm italic text-white/70">"Every installation undergoes a 7-point safety check before commissioning."</p>
                  </div>
              </div>
          </div>
      </section>
    </div>
  );
};

export default ServicesPage;
