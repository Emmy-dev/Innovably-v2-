import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Zap, Link2, ArrowRight, Cloud, Users, TrendingUp, Database, Settings, BarChart3 } from 'lucide-react';

const DigitalTransformation = () => {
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

  const sections = [
    {
      title: "Integrated Digital Transformation Solutions",
      subtitle: "Innovably Provides Integrated Digital Transformation Solutions",
      icon: <Zap className="h-8 w-8 text-blue-600" />,
      items: [
        {
          icon: <Users className="h-6 w-6 text-blue-500" />,
          title: "Empowering Organizations",
          description: "Innovably helps organizations leverage digital solutions to empower and streamline their operations."
        },
        {
          icon: <Cloud className="h-6 w-6 text-blue-500" />,
          title: "Leveraging Cloud Infrastructure",
          description: "Utilizing scalable cloud solutions, Innovably enhances agility and reduces operational costs."
        },
        {
          icon: <TrendingUp className="h-6 w-6 text-blue-500" />,
          title: "Enhancing Customer Engagement",
          description: "Through innovative digital tools, customer engagement and satisfaction can be significantly elevated."
        },
        {
          icon: <BarChart3 className="h-6 w-6 text-blue-500" />,
          title: "Driving Sustainable Growth",
          description: "Innovably's approach is designed to foster sustainable growth and digital transformation."
        }
      ]
    },
    {
      title: "Bridging the Digital Gap",
      subtitle: "Bridging the Digital Gap to Accelerate Growth",
      icon: <Link2 className="h-8 w-8 text-blue-600" />,
      items: [
        {
          icon: <Database className="h-6 w-6 text-blue-500" />,
          title: "Addressing Legacy System Challenges",
          description: "Legacy systems create bottlenecks; Innovably helps overcome these inefficiencies."
        },
        {
          icon: <Settings className="h-6 w-6 text-blue-500" />,
          title: "Integration for Efficiency",
          description: "Integrated data-driven tools empower leadership decision-making across the organization."
        },
        {
          icon: <Zap className="h-6 w-6 text-blue-500" />,
          title: "Automating Workflows",
          description: "Automation reduces manual tasks, leading to increased efficiency and cost savings."
        }
      ]
    },
    {
      title: "End-to-End Digital Transformation",
      subtitle: "Innovably's End-to-End Digital Transformation",
      icon: <ArrowRight className="h-8 w-8 text-blue-600" />,
      items: [
        {
          icon: <Users className="h-6 w-6 text-blue-500" />,
          title: "Strategic Partnerships",
          description: "Collaborating with AWS and Ainwater ensures best-in-class technology solutions."
        },
        {
          icon: <TrendingUp className="h-6 w-6 text-blue-500" />,
          title: "Comprehensive Service Delivery",
          description: "From consultation to implementation, Innovably offers seamless digital transitions."
        },
        {
          icon: <BarChart3 className="h-6 w-6 text-blue-500" />,
          title: "Data Analytics for Insights",
          description: "Harnessing analytics provides actionable insights for informed decision-making."
        }
      ]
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
            Digital Transformation Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering organizations with comprehensive digital transformation strategies for sustainable growth and operational excellence.
          </p>
        </motion.div>

        <div className="space-y-16">
          {sections.map((section, sectionIndex) => (
            <motion.div
              key={sectionIndex}
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center mb-8">
                <div className="bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center mr-6">
                  {section.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{section.title}</h3>
                  <p className="text-lg text-blue-600 font-medium">{section.subtitle}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.items.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    variants={itemVariants}
                    className="bg-gray-50 rounded-xl p-6 hover:bg-blue-50 transition-colors duration-300 group"
                  >
                    <div className="flex items-center mb-4">
                      <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center mr-4 shadow-sm">
                        {item.icon}
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900">{item.title}</h4>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default DigitalTransformation; 