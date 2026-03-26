import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold tracking-widest text-sm uppercase">Get In Touch</span>
            <h2 className="heading-primary mt-2">Let's Energize Your Next Project</h2>
            <p className="text-gray-500 text-lg mb-10 leading-relaxed">
              Whether it's a large-scale industrial electrification or a residential high-rise, 
              V V Electricals is ready to bring quality and safety to your site.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0 shadow-sm">
                  <FiMapPin size={24} />
                </div>
                <div>
                  <h4 className="font-black text-lg text-dark">Our Address</h4>
                  <p className="text-gray-600">First Floor, Shop No. 15, Myhona Square, Varthur-Gujur Main Road, Bengaluru, 560087.</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0 shadow-sm">
                  <FiPhone size={24} />
                </div>
                <div>
                  <h4 className="font-black text-lg text-dark">Call Us</h4>
                  <p className="text-gray-600 font-bold">+91 998 661 1564</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0 shadow-sm">
                  <FiMail size={24} />
                </div>
                <div>
                  <h4 className="font-black text-lg text-dark">Email Us</h4>
                  <p className="text-gray-600">v.velectricals9797@gmail.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gray-50 p-10 rounded-[3rem] shadow-2xl border border-gray-100"
          >
            <h3 className="text-2xl font-black mb-8">Send us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2 ml-1">Your Name</label>
                  <input type="text" className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="V Venkat Reddy" />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2 ml-1">Phone Number</label>
                  <input type="text" className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="+91 99..." />
                </div>
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2 ml-1">Email (Optional)</label>
                <input type="email" className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="example@gmail.com" />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2 ml-1">Project Requirements</label>
                <textarea rows="4" className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="Tell us about your project..."></textarea>
              </div>
              <button className="btn-primary w-full py-5 text-xl tracking-widest shadow-xl">
                SEND MESSAGE
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
