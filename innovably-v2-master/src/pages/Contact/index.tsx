import React from 'react';
import { motion } from 'framer-motion';
import ContactForm from '../../components/Contact/ContactForm';
import ContactInfo from '../../components/Contact/ContactInfo';

const ContactPage = () => {
  return (
    <section className="pt-32 pb-24 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30 transform -translate-x-1/2 translate-y-1/2"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 relative inline-block">
            Let's Partner for Change
            <div className="absolute -bottom-2 left-0 right-0 h-2 bg-blue-200 opacity-30 transform -rotate-1"></div>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Are you an organization committed to education, innovation, or global development? 
            Let’s explore how we can work together to unlock the full potential of AI talent in emerging markets.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <ContactInfo />
          <ContactForm />
        </div>
      </motion.div>
    </section>
  );
};

export default ContactPage;