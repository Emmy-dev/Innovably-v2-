import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const roadmapSteps = [
  {
    icon: "🔍",
    title: "Discover",
    description: "Assess your business needs and map the right EA Tech platform combination.",
  },
  {
    icon: "⚙️",
    title: "Configure",
    description: "Implement workflows, automation, and integrations with expert support.",
  },
  {
    icon: "🚀",
    title: "Scale",
    description: "Grow faster with real-time insights, optimized operations, and measurable ROI.",
  },
];

const features = [
  { icon: "☁️", title: "Cloud-Based Platform", description: "Secure access from any browser — no installation required." },
  { icon: "🧠", title: "AI-Powered Insights", description: "Smart analytics and automation to help teams make better decisions." },
  { icon: "📈", title: "Real-Time Analytics", description: "Live dashboards and reports across your entire business." },
  { icon: "✅", title: "Custom Workflows", description: "Multi-level approvals and automated routing tailored to your business." },
  { icon: "🔒", title: "Enterprise Security", description: "End-to-end encryption, secure OTP, and strong data protection." },
  { icon: "🏢", title: "Centralized Management", description: "Connect HR, sales, accounting, and operations in one ecosystem." },
  { icon: "🤝", title: "Seamless Integration", description: "Modules built to work together and remove data silos." },
  { icon: "📱", title: "Mobile Friendly", description: "Manage your business from phones and tablets anywhere." },
];

const industries = [
  { icon: "🏭", label: "Manufacturing" },
  { icon: "💻", label: "IT Companies" },
  { icon: "🎓", label: "Education" },
  { icon: "🛠️", label: "Service Providers" },
  { icon: "🛒", label: "Retail Businesses" },
  { icon: "📦", label: "Distributors" },
  { icon: "🏢", label: "Enterprise Businesses" },
];

const benefits = [
  { title: "Faster Operations", description: "Reduce processing times from hours to minutes across departments." },
  { title: "Improved Tracking", description: "Know exactly where your operations and finances stand at all times." },
  { title: "Better Customer Management", description: "A single source of truth for client and business data." },
  { title: "Reduced Manual Work", description: "Let intelligent automation handle repetitive tasks." },
  { title: "Increased Productivity", description: "Streamlined workflows help teams focus on growth." },
  { title: "Centralized Operations", description: "Replace fragmented tools with one integrated solution." },
  { title: "Real-Time Visibility", description: "Instant insight into performance with live dashboards." },
];

const whyInnovably = [
  { icon: "🛡️", title: "Authorized Reseller", subtitle: <span>Official partner of <a href="https://eatechpvtltd.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">EA Tech Pvt Ltd</a> — genuine licensing guaranteed</span> },
  { icon: "🚀", title: "Digital Transformation", subtitle: "Complete end-to-end digital transformation solutions" },
  { icon: "⚙️", title: "Enterprise Implementation", subtitle: "Expert setup, configuration, and software implementation" },
  { icon: "🧠", title: "AI-Powered Automation", subtitle: "Modernize with AI and machine learning business automation" },
  { icon: "☁️", title: "Cloud & Security Expertise", subtitle: "Secure, scalable cloud infrastructure and cyber security" },
  { icon: "🎯", title: "Dedicated Support", subtitle: "Ongoing technical assistance and dedicated customer support" },
];

const faqItems = [
  {
    question: "1. What services does EA Tech Pvt Ltd with Innovaly Digital offers in Rwanda?",
    answer: "EA Tech Pvt Ltd and Innovaly Digital provides Artificial Intelligence (AI), Machine Learning, Custom Software Development, Website Development, Mobile App Development, Digital Marketing, Cloud Solutions, Cyber Security, Microsoft 365 Services, and business software solutions including CRM, HRMS, Accounting Software, and Inventory Management Systems.",
  },
  {
    question: "2. What is EazzQuote CRM + CPQ?",
    answer: "EazzQuote CRM + CPQ is a powerful CRM Software and Sales Management Solution that helps businesses manage leads, customers, quotations, sales pipelines, and approvals from one platform.",
  },
  {
    question: "3. How can CRM software help businesses in Rwanda?",
    answer: "A CRM System helps businesses improve customer relationships, manage sales opportunities, automate follow-ups, increase conversions, and enhance customer satisfaction.",
  },
  {
    question: "4. What is EazzHR and who can use it?",
    answer: "EazzHR is a complete HRMS Software designed for businesses, NGOs, educational institutions, and enterprises to manage employees, attendance, payroll, leave, and performance.",
  },
  {
    question: "5. Does EazzHR support payroll management?",
    answer: "Yes. EazzHR Payroll Software automates salary calculations, deductions, allowances, attendance integration, and payroll reporting.",
  },
  {
    question: "6. What is EazzBooks Accounting Software?",
    answer: "EazzBooks is a cloud-based Accounting and Financial Management Software that helps businesses manage invoices, expenses, financial reports, and tax records efficiently.",
  },
  {
    question: "7. Is EazzBooks suitable for small businesses in Rwanda?",
    answer: "Yes. EazzBooks Accounting Software is ideal for startups, SMEs, and growing enterprises looking for affordable and scalable accounting solutions.",
  },
  {
    question: "8. What is EazzTrack used for?",
    answer: "EazzTrack is a powerful Vehicle Tracking Software and Fleet Management System that enables businesses to monitor and manage their vehicles in real time. EazzTrack uses GPS Tracking Technology to provide real-time vehicle locations, route monitoring, trip history, and fleet performance analytics.",
  },
  {
    question: "9. What are the benefits of EazzDocs?",
    answer: "EazzDocs Document Management System allows organizations to securely store, manage, share, and retrieve digital documents while reducing paperwork.",
  },
  {
    question: "10. What is EazzMeeting?",
    answer: "EazzMeeting is an AI-powered Meeting Management Software that automatically generates Meeting Summaries, Minutes of Meeting (MoM), and tracks action items from business meetings.",
  },
  {
    question: "11. How can AI solutions benefit businesses in Rwanda?",
    answer: "Artificial Intelligence Solutions help automate business processes, improve customer experiences, analyze data, predict trends, and increase operational efficiency.",
  },
  {
    question: "12. Does EA Tech Pvt Ltd provide AI Chatbot Development?",
    answer: "Yes. We develop AI Chatbots, Virtual Assistants, and Customer Support Automation Solutions for websites, mobile apps, and businesses.",
  },
  {
    question: "13. Why is Digital Marketing important for businesses in Rwanda?",
    answer: "Digital Marketing Services help businesses improve online visibility, generate leads, increase website traffic, and attract more customers through SEO and social media marketing.",
  },
  {
    question: "14. What Digital Marketing services do you provide?",
    answer: "We offer SEO Services, Google Ads Management, Social Media Marketing, Content Marketing, Lead Generation, Local SEO, and Performance Marketing Solutions.",
  },
  {
    question: "15. Can EA Tech Pvt Ltd develop custom websites?",
    answer: "Yes. We provide Custom Website Development, Corporate Website Design, eCommerce Development, and Web Application Development tailored to business requirements.",
  },
  {
    question: "16. Do you offer Mobile App Development services?",
    answer: "Yes. Our team develops Android Apps, iOS Apps, Cross-Platform Applications, and Enterprise Mobile Solutions for businesses across industries.",
  },
  {
    question: "17. What Cloud Solutions do you provide?",
    answer: "We offer Cloud Migration, Microsoft Azure Services, AWS Cloud Solutions, Cloud Infrastructure Management, and Managed Cloud Services.",
  },
  {
    question: "18. Why is Cyber Security important for organizations?",
    answer: "Cyber Security Services protect businesses from data breaches, cyber threats, malware attacks, ransomware, and unauthorized access while ensuring compliance and data security.",
  },
  {
    question: "19. What Microsoft 365 services do you provide?",
    answer: "We offer Microsoft 365 Setup, Office 365 Migration, Microsoft Teams Deployment, SharePoint Solutions, Exchange Online, and OneDrive Integration.",
  },
  {
    question: "20. Why choose EA Tech Pvt Ltd and Innovably in Rwanda?",
    answer: "We provide end-to-end Digital Transformation Solutions, including AI, Business Automation Software, Web Dev, Digital Marketing, Cloud, and Cyber Security, backed by expert implementation and dedicated support.",
  }
];

const PartnersPage = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <div className="bg-white text-gray-800">
      <Helmet>
        <title>Partnership & Implementation | Innovably</title>
        <meta name="description" content="Innovably is the official authorized reseller and implementation partner of EA Tech Pvt Ltd. Explore our value path, FAQ, benefits, and client solutions." />
      </Helmet>

      {/* 1. Roadmap Section */}
      <section id="roadmap" className="px-6 pt-32 pb-16 md:px-12 lg:px-16 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <div className="text-sm font-semibold uppercase tracking-widest text-blue-600">Value Path</div>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl text-gray-900">Your Premium <span className="text-blue-600">EA Tech Journey</span></h2>
            <p className="mt-4 max-w-3xl mx-auto text-base leading-8 text-gray-600">
              A clear roadmap from discovery to deployment, designed for speed, confidence, and long-term growth.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-gray-50 p-8 shadow-xl">
            <div className="pointer-events-none absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-gray-300/50" />
            <div className="grid gap-6 lg:grid-cols-3">
              {roadmapSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative flex flex-col h-full rounded-3xl border border-gray-200 bg-white p-8 text-left transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="mb-6 inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
                    {step.icon}
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm uppercase tracking-widest text-blue-600">Step {index + 1}</p>
                    <h3 className="text-2xl font-semibold text-gray-900">{step.title}</h3>
                    <p className="text-sm leading-7 text-gray-600">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. About / Why Choose Section */}
      <section id="about" className="px-6 py-16 md:px-12 lg:px-16 bg-white">
        <div className="mx-auto max-w-7xl grid gap-16 lg:grid-cols-[1.2fr_0.8fr] items-start">
          <div>
            <div className="text-sm font-semibold uppercase tracking-widest text-blue-600">About the Platform</div>
            <h2 className="mt-4 text-4xl font-bold text-gray-900 sm:text-5xl">Why Choose <span className="text-blue-600">EA Tech</span> Solutions?</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-gray-600">
              A comprehensive suite of intelligent software platforms designed to simplify operations, manage finances, and accelerate growth for modern businesses.
            </p>
            <div className="mt-10 space-y-6">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-x-1 hover:shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">⚡</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Automate Core Workflows</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">Eliminate manual work with smart automation across sales, HR, accounting, and more.</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-x-1 hover:shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">📊</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Centralized Operations</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">One unified ecosystem for your business needs — no more scattered tools.</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-x-1 hover:shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">🚀</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Accelerate Business Growth</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">Streamlined processes and real-time visibility help your team achieve more.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl">⏱️</div>
                <div>
                  <div className="text-4xl font-bold text-blue-600">60%</div>
                  <p className="text-sm text-gray-600">Reduction in operational turnaround time</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl">🔄</div>
                <div>
                  <div className="text-4xl font-bold text-gray-900">3×</div>
                  <p className="text-sm text-gray-600">Faster workflows vs manual processes</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl">☁️</div>
                <div>
                  <div className="text-4xl font-bold text-blue-600">100%</div>
                  <p className="text-sm text-gray-600">Cloud-based — access from any device</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Features Section */}
      <section id="features" className="bg-blue-50 px-6 py-16 md:px-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-widest text-blue-600">Suite Capabilities</div>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl text-gray-900">Key Platform <span className="text-blue-600">Features</span></h2>
            <p className="mt-4 text-base leading-8 text-gray-600">
              Everything your business needs — from intelligent analytics to seamless integrations — in one powerful ecosystem.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col h-full rounded-3xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-5 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Industries / Suitable For Section */}
      <section id="industries" className="px-6 py-16 md:px-12 lg:px-16 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-widest text-blue-600">Who It Serves</div>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl text-gray-900">Suitable For</h2>
            <p className="mt-4 text-base leading-8 text-gray-600">EA Tech Solutions fit diverse industries and business types across all sectors.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col h-full rounded-3xl border border-gray-200 bg-gray-50 p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-4 text-4xl">{industry.icon}</div>
                <p className="text-lg font-semibold text-gray-900">{industry.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Benefits Section */}
      <section id="benefits" className="bg-blue-50 px-6 py-16 md:px-12 lg:px-16">
        <div className="mx-auto max-w-7xl grid gap-16 lg:grid-cols-[1.2fr_0.8fr] items-start">
          <div>
            <div className="text-sm font-semibold uppercase tracking-widest text-blue-600">Business Impact</div>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl text-gray-900">Business <span className="text-blue-600">Benefits</span></h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-gray-600">Measurable outcomes that EA Tech delivers from day one of implementation.</p>
            <div className="mt-10 space-y-4">
              {benefits.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-x-1 hover:shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">✓</div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-6 rounded-3xl p-10 text-white shadow-2xl bg-gradient-to-br from-blue-500 to-blue-700">
            <h3 className="text-xl font-semibold">Performance Gains with EA Tech</h3>
            {[
              { label: "Operational Speed", value: "85%" },
              { label: "Team Productivity", value: "78%" },
              { label: "Manual Work Reduction", value: "70%" },
              { label: "Business Visibility", value: "92%" },
              { label: "Data Accuracy", value: "88%" },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex justify-between text-sm text-blue-100/80">
                  <span>{item.label}</span>
                  <span className="font-semibold text-white">{item.value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full rounded-full bg-white" style={{ width: item.value }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Demo Section */}
      <section id="demo" className="bg-white px-6 py-16 md:px-12 lg:px-16">
        <div className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100 p-12 text-center shadow-xl">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-4xl shadow-md">🚀</div>
          <h2 className="text-4xl font-bold text-gray-900">Book a Comprehensive Demo</h2>
          <p className="mt-4 text-base leading-8 text-gray-600">Explore the full interfaces, features, and capabilities of our EA Tech solutions. Let our experts show you what's possible.</p>
          <a href="#contact" className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg transform hover:scale-105">
            Schedule Your Demo
            <span aria-hidden="true">→</span>
          </a>
          <p className="mt-4 text-sm text-gray-500">Personalized walk-through · Free consultation</p>
        </div>
      </section>

      {/* 7. Why Buy Through Us Section */}
      <section id="partner" className="px-6 py-16 md:px-12 lg:px-16 bg-blue-50">
        <div className="mx-auto max-w-7xl grid gap-16 lg:grid-cols-[1.2fr_0.8fr] items-start">
          <div>
            <div className="text-sm font-semibold uppercase tracking-widest text-blue-600">Why Buy Through Us</div>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl text-gray-900">Why <span className="text-blue-600">Innovably</span>?</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-gray-600">We're more than a reseller — your dedicated implementation and support partner throughout your entire enterprise software journey.</p>
            <div className="mt-10 space-y-4">
              {whyInnovably.map((item) => (
                <div key={item.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-x-1 hover:shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-2xl">{item.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-gray-600">{item.subtitle}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl p-10 text-center text-white shadow-2xl bg-gradient-to-br from-blue-500 to-blue-700">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl font-bold text-blue-600">ID</div>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white">
              ⭐ Digital Transformation Partner
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-white">Innovably</h3>
            <p className="mt-4 text-sm leading-7 text-blue-100/80">Empowering businesses with smart technology solutions. Authorized reseller and implementation partner for <a href="https://eatechpvtltd.com/" target="_blank" rel="noopener noreferrer" className="text-white hover:underline font-medium">EA Tech Pvt Ltd</a> enterprise software.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { value: "24/7", label: "Dedicated Support" },
                { value: "100%", label: "Authorized Partner" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/20 bg-white/10 p-6">
                  <div className="text-3xl font-bold text-white">{item.value}</div>
                  <p className="mt-2 text-sm text-blue-100/80">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section id="faq" className="bg-white px-6 py-16 md:px-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-widest text-blue-600">Common Questions</div>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl text-gray-900">Frequently Asked <span className="text-blue-600">Questions</span></h2>
            <p className="mt-4 text-base leading-8 text-gray-600">Everything you need to know about EA Tech Solutions and buying through Innovably.</p>
          </div>

          <div className="space-y-4">
            {faqItems.map((faq, index) => {
              const open = openFaqIndex === index;
              return (
                <div key={faq.question} className={`overflow-hidden rounded-2xl border ${open ? "border-blue-500" : "border-gray-200"} bg-white shadow-sm transition-all`}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(open ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-semibold text-gray-900"
                  >
                    <span>{faq.question}</span>
                    <span className={`text-2xl transition-transform ${open ? "rotate-45 text-blue-600" : "text-gray-500"}`}>+</span>
                  </button>
                  <div className={`px-6 pb-6 text-sm leading-7 text-gray-600 transition-all duration-300 ${open ? "block" : "hidden"}`}>
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Contact Section */}
      <section id="contact" className="bg-blue-50 px-6 py-16 md:px-12 lg:px-16">
        <div className="mx-auto max-w-4xl rounded-3xl border border-gray-200 bg-white p-12 shadow-2xl text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-100 text-4xl">📞</div>
          <h2 className="text-4xl font-bold text-gray-900">Ready to Transform Your Business?</h2>
          <p className="mt-4 text-base leading-8 text-gray-600">Contact Innovably today to explore our suite of intelligent solutions, get pricing, and start your implementation.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-gray-500">
            {["Product Demo", "Pricing Details", "Business Consultation", "Implementation Support"].map((tag) => (
              <span key={tag} className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2">{tag}</span>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a href="/contact" className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg">
              Contact Now
            </a>
            <a href="https://wa.me/254765240350" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full bg-emerald-500 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-emerald-600 hover:shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.405-.883-.733-1.48-1.638-1.653-1.935-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              WhatsApp Inquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PartnersPage;
