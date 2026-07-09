import React from 'react';
import { Send } from 'lucide-react';
import { useContactForm } from './useContactForm';
import FormInput from './FormInput';
import FormTextarea from './FormTextarea';

const ContactForm = () => {
  const { formData, isLoading, handleSubmit, handleChange } = useContactForm();

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 relative overflow-hidden group h-fit">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-2xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-100 rounded-full blur-2xl opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>
      
      <div className="space-y-6 relative">
        <FormInput
          label="Name"
          id="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
        />
        
        <FormInput
          label="Email"
          id="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        
        <FormTextarea
          label="Message"
          id="message"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full inline-flex items-center justify-center px-6 py-4 border border-transparent text-lg font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="inline-flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending...
            </span>
          ) : (
            <>
              Send Message
              <Send className="ml-2 h-5 w-5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;