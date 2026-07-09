import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { toast } from 'react-toastify';
import emailjs from '@emailjs/browser';

const FooterNewsletter = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Initialize EmailJS with your public key
      emailjs.init("8LdkI4HsqWXnADchL");

      // Send the email using EmailJS
      const response = await emailjs.send(
        "service_i5mq2k8",
        "template_3quntq7",
        {
          from_email: email,
        }
      );

      if (response.status === 200) {
        toast.success('Successfully subscribed to newsletter! 🎉', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
        setEmail('');
      } else {
        throw new Error('Failed to subscribe');
      }
    } catch (error) {
      toast.error('Failed to subscribe. Please try again. 😔', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      console.error('Error subscribing to newsletter:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="lg:w-96">
      <h3 className="text-lg font-semibold text-white mb-4">Stay Updated</h3>
      <p className="text-gray-300 mb-4">
        Subscribe to our newsletter for the latest updates and insights.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <Send className="h-4 w-4 text-white" />
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FooterNewsletter;