import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import EcoHero from './components/EcoHero';
import EcoStructure from './components/EcoStructure';
import EcoSupport from './components/EcoSupport';
import EcoValue from './components/EcoValue';
import EcoCTA from './components/EcoCTA';
import './Ecosystem.css';

const Ecosystem = () => {
  return (
    <div className="eco-page">
      <Header activeLink="ecosystem" />
      
      <main className="eco-content">
        <EcoHero />
        <EcoStructure />
        <EcoSupport />
        <EcoValue />
        <EcoCTA />
      </main>
      
      <Footer />
    </div>
  );
};

export default Ecosystem;
