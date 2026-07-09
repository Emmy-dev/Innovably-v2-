import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Github, Instagram } from 'lucide-react';

const socialLinks = [
  {
    icon: Twitter,
    href: 'https://twitter.com/innovably',
    label: 'Follow us on Twitter',
    color: 'hover:bg-blue-400'
  },
  {
    icon: Linkedin,
    href: 'https://linkedin.com/company/innovably',
    label: 'Connect on LinkedIn',
    color: 'hover:bg-blue-600'
  },
  {
    icon: Github,
    href: 'https://github.com/innovably',
    label: 'Follow us on GitHub',
    color: 'hover:bg-gray-800'
  },
  {
    icon: Instagram,
    href: 'https://instagram.com/innovably',
    label: 'Follow us on Instagram',
    color: 'hover:bg-pink-600'
  }
];

const SocialLinks = () => {
  return (
    <div className="flex flex-wrap gap-4">
      {socialLinks.map((social, index) => {
        const Icon = social.icon;
        return (
          <motion.a
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`group relative p-3 rounded-lg bg-gray-50 ${social.color} hover:text-white transition-all duration-300`}
            title={social.label}
          >
            <Icon className="h-6 w-6" />
            <span className="sr-only">{social.label}</span>
            
            {/* Tooltip */}
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-gray-900 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
              {social.label}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full border-4 border-transparent border-t-gray-900"></div>
            </div>
          </motion.a>
        );
      })}
    </div>
  );
};

export default SocialLinks;