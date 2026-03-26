import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiClock, FiFileText } from 'react-icons/fi';

const ContactPage = () => {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gray-50 py-20 relative overflow-hidden">
        <div className="container-custom px-4 text-center">
            <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-black tracking-widest uppercase text-xs mb-4 block">Connect With Us</span>
              <h1 className="text-4xl md:text-6xl font-black text-dark mb-6 whitespace-nowrap">Let's Work Together</h1>
              <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                Ready to power your next project? Reach out to our team of experts 
                for consultations, quotes, or service inquiries.
              </p>
            </motion.div>
        </div>
      </section>

      {/* Main Info */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Info Cards */}
            <div className="lg:col-span-1 space-y-6">
               <div className="p-10 bg-white rounded-[3rem] shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow group">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                     <FiPhone size={28} />
                  </div>
                  <h3 className="text-xl font-black mb-2">Our Phone</h3>
                  <p className="text-primary font-black text-2xl tracking-tighter">+91 998 661 1564</p>
                  <p className="text-gray-400 text-xs font-black uppercase mt-4 tracking-widest">Available 9am - 6pm</p>
               </div>

               <div className="p-10 bg-white rounded-[3rem] shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow group">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                     <FiMail size={28} />
                  </div>
                  <h3 className="text-xl font-black mb-2">Our Email</h3>
                  <p className="text-gray-800 font-bold break-words">v.velectricals9797@gmail.com</p>
                  <p className="text-gray-400 text-xs font-black uppercase mt-4 tracking-widest">24/7 Service Enquiries</p>
               </div>

               <div className="p-10 bg-dark text-white rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
                  <div className="relative z-10">
                    <FiFileText size={40} className="text-primary mb-6" />
                    <h3 className="text-xl font-black mb-2">Registration Info</h3>
                    <p className="text-gray-400 text-sm mb-1">GSTIN: 29ADDPV8163DIZ7</p>
                    <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mt-4">V V ELECTRICALS</p>
                  </div>
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary opacity-10 rounded-full -translate-y-12 translate-x-12 blur-3xl group-hover:opacity-30 transition-opacity" />
               </div>
            </div>

            {/* Form & Map */}
            <div className="lg:col-span-2 space-y-8">
               <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-gray-100">
                  <h3 className="text-3xl font-black mb-8">Send an Enquiry</h3>
                  <form className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <input className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl font-bold focus:ring-2 focus:ring-primary transition-all" placeholder="Full Name" />
                        <input className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl font-bold focus:ring-2 focus:ring-primary transition-all" placeholder="Company Name" />
                     </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <input className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl font-bold focus:ring-2 focus:ring-primary transition-all" placeholder="Phone Number" />
                        <input className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl font-bold focus:ring-2 focus:ring-primary transition-all" placeholder="Email Address" />
                     </div>
                     <textarea rows="5" className="w-full px-8 py-5 bg-gray-50 border-none rounded-[2rem] font-bold focus:ring-2 focus:ring-primary transition-all" placeholder="Tell us about your project electrification needs..."></textarea>
                     <button className="btn-primary w-full py-6 text-xl tracking-widest shadow-20px">SUBMIT ENQUIRY</button>
                  </form>
               </div>

               <div className="p-10 bg-white rounded-[3rem] shadow-xl border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
                   <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                      <FiMapPin size={24} className="text-primary" />
                   </div>
                   <div>
                       <h4 className="font-black text-lg">Main Office Address</h4>
                       <p className="text-gray-500">First Floor, Shop No. 15, Myhona Square, Varthur-Gujur Main Road, Vinayakanagara, Bengaluru Urban, Karnataka - 560087.</p>
                   </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
