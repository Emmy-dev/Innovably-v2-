import { motion } from 'framer-motion';
import { CheckCircle, Settings, TrendingUp } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const Overview = () => {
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

  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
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
            Making Business Software Simple
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Running a business is hard work. We provide easy-to-use software tools that handle the boring, manual tasks so you can focus on what matters most—growing your business.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <CheckCircle className="h-8 w-8 text-blue-600" />,
              title: "Choose Your Tools",
              description: "Select the software you need for HR, Billing, Sales, Tracking, or School management. We have everything you need in one place."
            },
            {
              icon: <Settings className="h-8 w-8 text-blue-600" />,
              title: "We Do the Hard Work",
              description: "Our friendly team sets up, installs, and configures everything for your business. You don't need any special tech skills."
            },
            {
              icon: <TrendingUp className="h-8 w-8 text-blue-600" />,
              title: "Watch Your Business Grow",
              description: "With manual tasks automated, your team works faster, errors disappear, and you can see exactly how your business is doing."
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform">
                <div className="bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center">
                  {item.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Overview;