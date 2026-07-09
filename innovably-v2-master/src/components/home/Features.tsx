import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Cloud, Sparkles } from 'lucide-react';

const Features = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  const features = [
    {
      icon: <Cloud className="h-12 w-12 text-blue-600" />,
      title: "Cloud-Based: Access from Anywhere",
      description: "Our software runs in the cloud, which means you can access all your business details from your phone, tablet, or laptop—whether you are at home, in the office, or traveling.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2940",
      buttonText: "Learn About Us",
      buttonLink: "/about"
    },
    {
      icon: <Sparkles className="h-12 w-12 text-blue-600" />,
      title: "AI-Powered: Let the Computer Do the Work",
      description: "Our tools use smart artificial intelligence to write meeting summaries, organize files, and give you suggestions. It's like having a helpful assistant working for you 24/7.",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=2940",
      buttonText: "Explore Product Suite",
      buttonLink: "/eatech"
    }
  ];

  return (
    <motion.section
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="py-16 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className={`flex flex-col ${
              index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            } items-center gap-12 mb-16 last:mb-0`}
          >
            <div className="flex-1">
              <div className="mb-6">{feature.icon}</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{feature.title}</h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">{feature.description}</p>
              <a
                href={feature.buttonLink}
                className="inline-flex items-center px-6 py-3 rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-colors font-semibold"
              >
                {feature.buttonText}
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div className="flex-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Features;