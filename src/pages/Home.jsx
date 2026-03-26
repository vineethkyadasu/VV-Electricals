import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Financials from '../components/Financials';
import Projects from '../components/Projects';
import Clients from '../components/Clients';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <div className="section-padding bg-white">
        <div className="container-custom text-center">
          <h2 className="heading-primary">Energizing the Future</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            V V Electricals is a leading Super Grade Electrical Contractor, delivering excellence in HT and LT electrical works for over 25 years. We specialize in providing end-to-end solutions for industrial, commercial, and residential projects.
          </p>
        </div>
      </div>
      <About />
      <Services />
      <Financials />
      <Projects />
      <Clients />
      <Contact />
    </>
  );
};

export default Home;
