// import React from 'react';
// import { motion } from 'framer-motion';
// import { LucideIcon } from 'lucide-react';

// interface ServiceCardProps {
//   icon: LucideIcon;
//   title: string;
//   description: string;
//   features: string[];
//   index: number;
//   buttonText?: string;
// }

// const ServiceCard = ({ icon: Icon, title, description, features, index, buttonText }: ServiceCardProps) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5, delay: index * 0.1 }}
//       className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
//     >
//       <div className="mb-6">
//         <div className="bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center">
//           <Icon className="h-8 w-8 text-blue-600" />
//         </div>
//       </div>
//       <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
//       <p className="text-gray-600 mb-6">{description}</p>
//       <ul className="space-y-3 mb-8 flex-grow">
//         {features.map((feature, i) => (
//           <li key={i} className="flex items-start">
//             <svg className="h-6 w-6 text-blue-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//             </svg>
//             <span className="text-gray-600">{feature}</span>
//           </li>
//         ))}
//       </ul>
//       {buttonText && (
//         <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 mt-auto">
//           {buttonText}
//         </button>
//       )}
//     </motion.div>
//   );
// };

// export default ServiceCard;