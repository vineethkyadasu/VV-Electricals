import React from 'react';
import { motion } from 'framer-motion';
import { FiTarget, FiEye, FiCheckCircle } from 'react-icons/fi';
import imgIntegrity from '../assets/images/integrity.png';
import imgQuality from '../assets/images/quality.png';
import imgReliability from '../assets/images/reliability.png';
import imgTeamwork from '../assets/images/teamwork.png';

const About = () => {
  const values = [
    { image: imgIntegrity, title: "Integrity", desc: "Honesty and fairness in all our dealings." },
    { image: imgQuality, title: "Quality", desc: "Committed to excellence in every project." },
    { image: imgReliability, title: "Reliability", desc: "A name you can trust for safe and durable solutions." },
    { image: imgTeamwork, title: "Team Work", desc: "Collaborative efforts for superior results." },
  ];

  return (
    <section id="about" className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold tracking-widest text-sm mb-2 block uppercase">A Legacy of Excellence Since 1999</span>
            <h2 className="heading-primary">Who We Are</h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              V V Electricals is a Super Grade Electrical Contracting firm based in Bengaluru. 
              We are dedicated to providing world-class electrical solutions across South India, 
              certified for 33 KVA HT & LT services. Led by <strong>Shri V Venkat Reddy</strong>, 
              our team brings decades of technical expertise and a passion for engineering excellence.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-primary">
                <div className="flex items-center space-x-3 mb-3">
                  <FiTarget className="text-primary" size={24} />
                  <h3 className="font-bold text-xl">Mission</h3>
                </div>
                <p className="text-gray-600 text-sm">To be the first choice for clients by investing in developing methodology and technologies.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-primary">
                <div className="flex items-center space-x-3 mb-3">
                  <FiEye className="text-primary" size={24} />
                  <h3 className="font-bold text-xl">Vision</h3>
                </div>
                <p className="text-gray-600 text-sm">Developing unique business values to increase project success rates exponentially.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {values.map((v, i) => (
              <div key={i} className="group relative overflow-hidden rounded-3xl bg-gray-50 h-64 shadow-sm hover:shadow-2xl transition-all duration-500">
                <img src={v.image} alt={v.title} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent group-hover:from-primary/95 group-hover:via-primary/50 transition-colors duration-500" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                   <h4 className="font-black text-white text-xl mb-1 flex items-center">
                     <span className="w-6 h-[2px] bg-white mr-3 opacity-0 group-hover:opacity-100 group-hover:w-10 transition-all duration-500"></span>
                     {v.title}
                   </h4>
                   <p className="text-white/80 text-sm font-medium leading-tight opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                     {v.desc}
                   </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
