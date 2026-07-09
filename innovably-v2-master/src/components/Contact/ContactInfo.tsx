import { Mail, Phone } from 'lucide-react';
import ContactInfoCard from './ContactInfoCard';
import SocialLinks from './SocialLinks';

const contactInfo = [
  {
    icon: <Mail className="h-8 w-8 text-blue-600" />,
    title: "Email",
    content: "team@innovably.digital",
    link: "mailto:team@innovably.digital",
    description: "We aim to respond within 24 hours"
  },
  {
    icon: <Phone className="h-8 w-8 text-blue-600" />,
    title: "Phone",
    content: (
      <div className="space-y-1">
        <div>
          <span className="font-medium">Canada: </span>
          <a href="tel:+16138508278" className="text-blue-700 hover:underline">+1 (613) 850-8278</a>
        </div>
        <div>
          <span className="font-medium">Rwanda: </span>
          <a href="tel:+250786653794" className="text-blue-700 hover:underline">+250 786 653 794</a>
        </div>
      </div>
    ),
    description: "Available Mon-Fri, 9AM-6PM EST"
  },
  {
    icon: <Mail className="h-8 w-8 text-blue-600" />,
    title: "Quick Chat",
    content: (
      <a
        href="https://cal.com/innovably/quick-chat"
        className="text-blue-700 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        Book a quick chat
      </a>
    ),
    link: "https://cal.com/innovably/quick-chat",
    description: "Schedule a 15-min call instantly"
  }
];

const ContactInfo = () => {
  return (
    <div className="space-y-12">
      <div className="relative">
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-blue-50 rounded-full blur-2xl opacity-60"></div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-50 rounded-full blur-2xl opacity-60"></div>
        
        <div className="relative space-y-6">
          {contactInfo.map((info, index) => (
            <ContactInfoCard
              key={index}
              icon={info.icon}
              title={info.title}
              customContent={info.content}
              link={info.link}
              description={info.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>

      <div className="pt-8 border-t border-gray-100">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Connect With Us</h3>
        <SocialLinks />
      </div>

      <div className="bg-blue-50 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Office Hours</h3>
        <div className="space-y-2 text-gray-600">
          <p className="flex justify-between">
            <span>Monday - Friday</span>
            <span>9:00 AM - 6:00 PM EST</span>
          </p>
          <p className="flex justify-between">
            <span>Saturday</span>
            <span>10:00 AM - 2:00 PM EST</span>
          </p>
          <p className="flex justify-between">
            <span>Sunday</span>
            <span>Closed</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;