import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  name: string;
  description: string;
}

const ServiceCard = ({ icon: Icon, name, description }: ServiceCardProps) => {
  return (
    <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
      <div className="mb-6 transform group-hover:scale-110 transition-transform">
        <div className="bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
          <Icon className="h-8 w-8 text-blue-600" />
        </div>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">{name}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

export default ServiceCard;