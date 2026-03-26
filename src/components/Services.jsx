import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import service1 from '../assets/images/service1.png';
import service2 from '../assets/images/service2.png';

const Services = () => {
  const serviceList = [
    {
      title: "Electrical HT & LT Works",
      image: service1,
      items: ["Substation Erection (33 KVA)", "Overhead & Underground Lines", "Transformer Installation", "Bay Extensions"]
    },
    {
      title: "Industrial & Panel Solutions",
      image: service2,
      items: ["HT & MV/PCC Panels", "APFC Panel Works", "Industrial Electrification", "Machine Power Connections"]
    },
    {
      title: "Internal Building Electrification",
      icon: "🏢",
      items: ["High-rise Residential", "Tech Parks & Commercial", "Safety & Earthing Systems", "Cable Laying & Tray Work"]
    },
    {
      title: "Approval & Maintenance",
      icon: "⚡",
      items: ["Govt. Approval Assistance", "Testing & Commissioning", "Preventive Maintenance", "Troubleshooting"]
    }
  ];

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest text-sm uppercase">Comprehensive Solutions</span>
          <h2 className="heading-primary mt-2">What We Offer</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceList.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover border border-gray-100 flex flex-col h-full"
            >
              <div className="h-48 relative overflow-hidden bg-dark flex items-center justify-center">
                {service.image ? (
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500" />
                ) : (
                  <span className="text-6xl">{service.icon}</span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-4 left-6 text-white font-bold text-xl">{service.title}</h3>
              </div>
              <div className="p-6 flex-grow">
                <ul className="space-y-3">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start space-x-3 text-gray-600 text-sm">
                      <FiCheck className="text-primary mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
