import React from 'react';
import { motion } from 'framer-motion';

interface ContactInfoCardProps {
  icon: React.ReactNode;
  title: string;
  content?: string;
  link?: string;
  description: string;
  delay: number;
  customContent?: React.ReactNode; // Optional custom content
}

const ContactInfoCard = ({
  icon,
  title,
  content,
  link,
  description,
  delay,
  customContent
}: ContactInfoCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
    >
      <div className="flex items-start space-x-4">
        <div className="bg-blue-50 p-4 rounded-xl group-hover:bg-blue-100 transition-colors">
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
          {customContent ? (
            customContent
          ) : link ? (
            <a
              href={link}
              className="text-lg text-gray-600 hover:text-blue-600 transition-colors inline-flex items-center group"
            >
              {content}
              <motion.span
                initial={{ x: -5, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: delay + 0.2 }}
                className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                →
              </motion.span>
            </a>
          ) : (
            <p className="text-lg text-gray-600 whitespace-pre-line">{content}</p>
          )}
          <p className="text-sm text-gray-500 mt-2">{description}</p>
        </div>
      </div>

      {/* Hover effect and also receives custom content */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50/0 via-blue-50/30 to-blue-50/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
    </motion.div>
  );
};

export default ContactInfoCard;