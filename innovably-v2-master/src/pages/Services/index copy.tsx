// import { motion } from 'framer-motion';
// import { Brain, Cloud, Target } from 'lucide-react';
// import ServiceCard from './ServiceCard';

// const stats = [
//   { number: "5+", label: "AI Models Deployed" },
//   { number: "99.9%", label: "Cloud Uptime Guarantee" },
//   { number: "30+", label: "Enterprise Clients" },
//   { number: "24/7", label: "Global Support" }
// ];

// const services = [
//   {
//     icon: Brain,
//     title: "AI & Data Services",
//     description: "Transform your business with intelligent AI solutions and advanced data analytics that drive measurable results and competitive advantage.",
//     features: [
//       "Custom AI Model Development & Training",
//       "Machine Learning & Deep Learning Solutions",
//       "Advanced Data Analytics & Visualization",
//       "Predictive Analytics & Forecasting",
//       "Natural Language Processing & Computer Vision",
//       "AI Talent Development & Training Programs"
//     ],
//     buttonText: "Unlock AI Potential"
//   },
//   {
//     icon: Cloud,
//     title: "Cloud Solutions",
//     description: "Accelerate your digital transformation with scalable, secure, and cost-effective cloud infrastructure and migration services.",
//     features: [
//       "Cloud Migration & Modernization",
//       "Multi-Cloud & Hybrid Cloud Architecture",
//       "Cloud-Native Application Development",
//       "DevOps & Infrastructure Automation",
//       "Cloud Security & Compliance",
//       "Performance Monitoring & Optimization"
//     ],
//     buttonText: "Scale with Cloud"
//   },
//   {
//     icon: Target,
//     title: "Strategic Consulting",
//     description: "Navigate your digital transformation journey with expert guidance, strategic planning, and proven methodologies for sustainable growth.",
//     features: [
//       "Digital Transformation Strategy",
//       "Technology Assessment & Roadmapping",
//       "Change Management & Team Training",
//       "AI/Cloud Readiness Assessment",
//       "ROI Analysis & Performance Metrics",
//       "Ongoing Support & Optimization"
//     ],
//     buttonText: "Start Your Journey"
//   }
// ];

// const ServicesPage = () => {
//   return (
//     <section className="pt-32 pb-24 bg-white relative overflow-hidden">
//       {/* Background decorations */}
//       <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-transparent opacity-50"></div>
//       <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20"></div>
//       <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20"></div>

//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6 }}
//         className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
//       >
//         <div className="text-center mb-20">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 relative inline-block">
//             Our Solutions
//             <div className="absolute -bottom-2 left-0 right-0 h-2 bg-blue-200 opacity-30 transform -rotate-1"></div>
//           </h1>
//           <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//             Empowering businesses through digital solutions, AI, Data, and Cloud excellence
//           </p>
//         </div>

//         {/* Stats Section */}
//         <div className="mb-20">
//           <div className="text-center mb-12">
//             <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
//               Three core pillars driving digital transformation and business growth
//             </h2>
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//             {stats.map((stat, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 className="text-center"
//               >
//                 <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
//                   {stat.number}
//                 </div>
//                 <div className="text-gray-600 font-medium">
//                   {stat.label}
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
//           {services.map((service, index) => (
//             <ServiceCard
//               key={index}
//               index={index}
//               icon={service.icon}
//               title={service.title}
//               description={service.description}
//               features={service.features}
//               buttonText={service.buttonText}
//             />
//           ))}
//         </div>

//         {/* Innovably Advantage Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.3 }}
//           className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 md:p-12"
//         >
//           <div className="text-center">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
//               The Innovably Advantage
//             </h2>
//             <p className="text-lg md:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
//               Our integrated approach combines cutting-edge AI & Data capabilities with robust Cloud infrastructure, backed by strategic consulting expertise. We don't just deliver solutions but we empower talent and create Future by transforming your business for the digital-first future.
//             </p>
//           </div>
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// };

// export default ServicesPage;