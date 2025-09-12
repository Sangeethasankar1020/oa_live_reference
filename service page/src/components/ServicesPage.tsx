import React from 'react';
import Header from './Header';
import Hero from './Hero';
import ServicesGrid from './ServicesGrid';
import ServiceShowcase from './ServiceShowcase';
import Footer from './Footer';

const ServicesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main>
        <Hero />
        <ServicesGrid />
        <ServiceShowcase />
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;