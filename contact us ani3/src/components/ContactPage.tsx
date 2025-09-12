import React, { useState } from 'react';
import Header from './Header';
import ContactHero from './ContactHero';
import ContactInfo from './ContactInfo';
import ContactForm from './ContactForm';
import MapSection from './MapSection';
import Footer from './Footer';

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <ContactHero />
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <ContactInfo />
            <MapSection />
          </div>
          <ContactForm />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;