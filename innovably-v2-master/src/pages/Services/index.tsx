import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  Cloud,
  BrainCircuit,
  PenTool,
  Globe,
  Smartphone,
  TrendingUp,
  ShieldAlert,
  MonitorCheck
} from 'lucide-react';

const professionalServices = [
  {
    title: "AI & ML Solutions",
    description: <>Transform operations with intelligent <a href="https://www.eatechpvtltd.com/services/ai-ml" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Artificial Intelligence and Machine Learning Solutions</a> that automate tasks, analyze data, and improve business performance.</>,
    icon: BrainCircuit,
    features: ["AI Chatbot Development", "Generative AI Solutions", "Machine Learning Models",]
  },
  {
    title: "UI/UX Design Services",
    description: "Create engaging digital experiences with modern and intuitive user interfaces.",
    icon: PenTool,
    features: [<a href="https://eatechpvtltd.com/services/ui-ux" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Website UI Design</a>, "Mobile App UI Design", "Wireframing & Prototyping"]
  },
  {
    title: "Website Development",
    description: <>Build responsive, scalable, and <a href="https://www.eatechpvtltd.com/services/web-development" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">SEO-friendly websites</a> with our <a href="https://www.eatechpvtltd.com/services/web-development" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Web Development</a> services tailored to your business needs.</>,
    icon: Globe,
    features: ["Corporate Websites", "eCommerce Development", "Web Application Development"]
  },
  {
    title: "Mobile App Development",
    description: <>Develop feature-rich <a href="https://eatechpvtltd.com/services/mobile-app-development" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">mobile applications</a> that deliver seamless user experiences.</>,
    icon: Smartphone,
    features: [<a href="https://eatechpvtltd.com/services/mobile-app-development" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Android App Development</a>, "iOS App Development", "Flutter Development"]
  },
  {
    title: "Digital Marketing",
    description: <>Grow your online presence and generate quality leads with strategic <a href="https://eatechpvtltd.com/services/digital-marketing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">digital marketing</a> campaigns.</>,
    icon: TrendingUp,
    features: ["SEO Optimization", <a href="https://eatechpvtltd.com/services/digital-marketing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Social Media Marketing</a>, <a href="https://eatechpvtltd.com/services/digital-marketing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Google Ads Management</a>]
  },
  {
    title: "Cloud Solutions",
    description: <>Modern <a href="https://eatechpvtltd.com/services/cloud-cyber" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">cloud technologies</a> that enhance scalability, security, and business continuity.</>,
    icon: Cloud,
    features: [<a href="https://eatechpvtltd.com/services/cloud-cyber" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Cloud Infrastructure Management</a>, "Cloud Migration", "Azure Solutions", "AWS Services"]
  },
  {
    title: "Cyber Security Services",
    description: <>Protect your organization with advanced <a href="https://eatechpvtltd.com/services/cloud-cyber" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">security solutions</a> and proactive risk management.</>,
    icon: ShieldAlert,
    features: ["Security Audits", "Vulnerability Assessment", "Penetration Testing"]
  },
  {
    title: "Microsoft 365 Solutions",
    description: "Enhance productivity and collaboration with Microsoft’s powerful cloud ecosystem.",
    icon: MonitorCheck,
    features: [<a href="https://eatechpvtltd.com/services/microsoft-365" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Microsoft 365 Setup</a>, "Microsoft Teams Deployment", "SharePoint Solutions"]
  }
];

const ServicesPage = () => {
  return (
    <div className="bg-white">
      <Helmet>
        <title>Our Solutions & Professional Services | Innovably</title>
        <meta name="description" content="Discover Innovably's solutions including AI, Cloud, Strategic Consulting and digital transformation services like custom web/mobile development, UI/UX, and cyber security." />
      </Helmet>

      <section className="pt-32 pb-16 bg-white relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-transparent opacity-50"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20"></div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          {/* Core Solutions Header */}
          {/* <div className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 relative inline-block">
              Our Services
              <div className="absolute -bottom-2 left-0 right-0 h-2 bg-blue-200 opacity-30 transform -rotate-1"></div>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Empowering organizations with comprehensive digital transformation strategies and technology services
            </p>
          </div> */}

          {/* Professional Services Section */}
          <div className="mb-16">
            <div className="mb-12 text-center max-w-3xl mx-auto">
              <div className="text-sm font-semibold uppercase tracking-widest text-blue-600">Professional Services</div>
              <h2 className="mt-4 text-4xl font-bold sm:text-5xl text-gray-900">Digital <span className="text-blue-600">Transformation</span> Services</h2>
              <p className="mt-4 text-base leading-8 text-gray-600">
                Transform operations, enhance your digital presence, and secure your business with our specialized technology services.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {professionalServices.map((service, index) => (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
                  viewport={{ once: true }}
                  className="group flex flex-col h-full overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="mb-6 flex items-center gap-4">
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-blue-100 text-blue-600">
                      <service.icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-8 text-sm flex-grow line-clamp-3">{service.description}</p>
                  <ul className="mt-auto space-y-3 text-sm text-gray-800">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-[10px]">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Innovably Advantage Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 md:p-12"
          >
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                The Innovably Advantage
              </h2>
              <p className="text-lg md:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
                Our integrated approach combines cutting-edge software solutions with expert digital transformation services, backed by dedicated implementation and support. We don't just deliver software but we empower your organization and drive sustainable growth for a digital-first future.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default ServicesPage;