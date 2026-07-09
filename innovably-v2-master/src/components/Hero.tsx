import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import eazzBooksImg from '../assets/image/eazzbooks.png';
import eazzDocsImg from '../assets/image/eazzdocs.png';
import eazzMeetingsImg from '../assets/image/eazzmeetings.png';
import eazzQuoteImg from '../assets/image/eazzquote.png';
import eazzTrackImg from '../assets/image/eazztrack.png';
import eazzEduImg from '../assets/image/eazzedu.png';

const heroProducts = [
  {
    name: "EAZZ",
    accent: "QUOTE",
    subtitle: "CRM & CPQ Software",
    desc: "Manage leads, sales opportunities, quotations, approvals, and customer relationships efficiently from one powerful platform.",
    image: eazzQuoteImg,
  },
  {
    name: "EAZZ",
    accent: "BOOKS",
    subtitle: "Accounting & Finance",
    desc: "Smart financial management for invoicing, expenses, taxation, and business reporting tailored for modern businesses.",
    image: eazzBooksImg,
  },
  {
    name: "EAZZ",
    accent: "TRACK",
    subtitle: "Fleet & GPS Management",
    desc: "Monitor, manage, and optimize your vehicles in real time. Reduce fuel costs, improve efficiency, and enhance driver safety.",
    image: eazzTrackImg,
  },
  {
    name: "EAZZ",
    accent: "MEETINGS",
    subtitle: "Virtual Meeting Suite",
    desc: "Automate Meeting Minutes (MoM), generate AI summaries, track action items, and improve team collaboration seamlessly.",
    image: eazzMeetingsImg,
  },
  {
    name: "EAZZ",
    accent: "DOCS",
    subtitle: "AI Document Intelligence",
    desc: "Securely organize, store, share, and manage your digital documents with advanced version control and workflow management.",
    image: eazzDocsImg,
  },
  {
    name: "EAZZ",
    accent: "EDU",
    subtitle: "Education Management System",
    desc: "Simplify and automate academic, administrative, and communication processes for educational institutions from a centralized platform.",
    image: eazzEduImg,
  },
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroProducts.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [index]);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % heroProducts.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + heroProducts.length) % heroProducts.length);
  };

  const handleDotClick = (i: number) => {
    setIndex(i);
  };

  const currentHero = heroProducts[index];

  // Motion variants for fade and slight vertical translation
  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const textVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.4 } },
  };

  const imageVariants = {
    initial: { opacity: 0, scale: 0.95, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 } },
    exit: { opacity: 0, scale: 0.95, y: -10, transition: { duration: 0.4 } },
  };

  return (
    <section
      id="home"
      className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white px-6 pt-20 pb-16 text-gray-900 md:px-12 lg:px-16"
    >
      {/* Decorative blurred backgrounds */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>

      <div className="relative w-full max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            variants={containerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="grid gap-16 lg:grid-cols-[1.25fr_0.75fr] items-center"
          >
            {/* Left Content Column */}
            <motion.div variants={textVariants} className="relative z-10 flex flex-col items-start text-left">
              {/* <span className="inline-flex items-center gap-3 rounded-full bg-blue-100 text-blue-800 px-5 py-2 text-sm font-semibold uppercase tracking-widest font-semibold">
                BUSINESS SOFTWARE SOLUTIONS
              </span> */}

              <h1 className="mt-8 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-gray-900 tracking-tight">
                {currentHero.name}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent ml-1">
                  {currentHero.accent}
                </span>
                <br />
                <span className="text-gray-800 font-semibold text-3xl sm:text-4xl lg:text-5xl mt-2 block">
                  {currentHero.subtitle}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
                Offered by Innovably. {currentHero.desc}
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row w-full sm:w-auto">
                <a
                  href="/contact"
                  className="group inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg transform hover:scale-105"
                >
                  Contact Sales
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="/eatech"
                  className="group inline-flex items-center justify-center rounded-full border-2 border-blue-200 bg-white px-8 py-4 text-sm font-semibold text-blue-600 transition-all hover:border-blue-600 hover:shadow-lg transform hover:scale-105"
                >
                  Explore Suite
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-100/50 px-4 py-2 font-medium">
                  <span className="text-blue-700 font-bold">✔</span> Authorized Reseller
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-100/50 px-4 py-2 font-medium">
                  <span className="text-blue-700">☁️</span> Cloud-Based
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-100/50 px-4 py-2 font-medium">
                  <span className="text-blue-700">📱</span> Mobile Responsive
                </span>
              </div>
            </motion.div>

            {/* Right Image Column */}
            <motion.div
              variants={imageVariants}
              className="relative z-10 flex justify-center w-full"
            >
              <div className="relative group/img overflow-hidden rounded-3xl border border-gray-200 shadow-2xl transition duration-500 ease-out hover:scale-[1.02]">
                <img
                  src={currentHero.image}
                  alt={currentHero.subtitle}
                  className="w-full max-w-[560px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Dot Indicators */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-20">
        {heroProducts.map((_, i) => (
          <button
            key={i}
            onClick={() => handleDotClick(i)}
            className={`h-3 rounded-full transition-all duration-300 ${index === i ? "bg-blue-600 w-8" : "bg-gray-300 hover:bg-blue-300 w-3"
              }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;