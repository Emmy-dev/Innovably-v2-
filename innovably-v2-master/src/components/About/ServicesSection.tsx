import { Accessibility, Network, School } from 'lucide-react';
import ServiceCard from './ServiceCard';

const services = [
  {
    icon: School,
    name: "Educate",
    description: "AI Capacity Building: Go beyond traditional training by immersing your team in a hans-on, project-based AI learning experience through courses and workshops. Identify use cases much faster and start developing PoCs."
  },
  {
    icon: Accessibility,
    name: "Innovate",
    description: "AI Innovation Labs: Rapidly develop AI models with globa AI talent and domain experts to tackle your biggest challenges."
  },
  {
    icon: Network,
    name: "Scale",
    description: "AI Product Developement: Turn AI prototypes into scalable solutions that drive measurable business impact."
  }
];

const ServicesSection = () => {
  return (
    <div className="mt-20">
      <div className="text-center mb-16">
        <h3 className="text-3xl font-bold mb-4">Our Solutions</h3>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We offer comprehensive solutions designed to transform businesses and empower individuals.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            icon={service.icon}
            name={service.name}
            description={service.description}
          />
        ))}
      </div>
    </div>
  );
};

export default ServicesSection;