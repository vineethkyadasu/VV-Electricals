import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark pt-20 pb-10 text-white">
      <div className="container-custom px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 border-b border-white/5 pb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg">
                <span className="text-white font-black text-xl">VV</span>
              </div>
              <h1 className="text-2xl font-black tracking-tighter">V V ELECTRICALS</h1>
            </div>
            <p className="text-gray-400 max-w-md leading-relaxed mb-6">
              A Super Grade Electrical Contracting company professionally managed and engaged in executing 
              high-impact electrical works for industrial, commercial, and residential sectors since 1999.
            </p>
            <div className="flex space-x-4">
                <p className="text-xs text-gray-500 font-bold tracking-widest uppercase">GSTIN: 29ADDPV8163DIZ7</p>
            </div>
          </div>

          <div>
            <h4 className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-8">Navigation</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Company</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Project Portfolio</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-8">Stay Connected</h4>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                <p className="text-sm font-bold mb-4">Subscribe to our newsletter</p>
                <div className="flex">
                    <input type="email" className="bg-black/50 border-none rounded-l-xl px-4 py-3 text-sm flex-grow focus:ring-1 focus:ring-primary" placeholder="Email addr..." />
                    <button className="bg-primary px-4 py-3 rounded-r-xl font-black text-xs">→</button>
                </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs font-bold tracking-wider">
          <p>© 2024 V V ELECTRICALS. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
             <a href="#" className="hover:text-white">PRIVACY POLICY</a>
             <a href="#" className="hover:text-white">TERMS OF SERVICE</a>
             <a href="#" className="hover:text-white">DESIGN BY ANTI-GRAVITY</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
