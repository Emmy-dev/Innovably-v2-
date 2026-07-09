import React from 'react';
import { Twitter, Linkedin, Github, Instagram } from 'lucide-react';

const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/innovably' },
  { icon: Linkedin, href: 'https://linkedin.com/company/innovably' },
  { icon: Github, href: 'https://github.com/innovably' },
  { icon: Instagram, href: 'https://instagram.com/innovably' }
];

const FooterSocial = () => {
  return (
    <div className="flex space-x-4">
      {socialLinks.map((social, index) => {
        const Icon = social.icon;
        return (
          <a
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
          >
            <Icon className="h-6 w-6" />
          </a>
        );
      })}
    </div>
  );
};

export default FooterSocial;