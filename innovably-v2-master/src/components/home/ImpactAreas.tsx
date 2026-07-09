import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Target, Clock, Zap } from 'lucide-react';

const ImpactAreas = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const impactAreas = [
    {
      icon: <Clock className="h-8 w-8 text-blue-600" />,
      title: "Save Time",
      description: "Work gets done in minutes instead of hours. No more waiting around for manual paperwork."
    },
    {
      icon: <Target className="h-8 w-8 text-blue-600" />,
      title: "Save Money",
      description: "Reduce printing costs, eliminate paper waste, and prevent expensive business mistakes."
    },
    {
      icon: <Zap className="h-8 w-8 text-blue-600" />,
      title: "Know Everything",
      description: "Clear, real-time dashboards show your sales, expenses, and vehicle tracking status instantly."
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Why Our Solutions Work For You
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {impactAreas.map((area, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform">
                <div className="bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center">
                  {area.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{area.title}</h3>
              <p className="text-gray-600 leading-relaxed">{area.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          variants={itemVariants}
          className="text-center"
        >
          <div className="w-24 h-px bg-gray-300 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 font-medium">
            Innovably gives your business the tools to work faster, save money, and grow with confidence.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ImpactAreas;
