import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  CreditCard,
  FileSearch,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Users2,
  Video
} from "lucide-react";

import eazzBooksImg from "../assets/image/eazzbooks.png";
import eazzDocsImg from "../assets/image/eazzdocs.png";
import eazzMeetingsImg from "../assets/image/eazzmeetings.png";
import eazzQuoteImg from "../assets/image/eazzquote.png";
import eazzTrackImg from "../assets/image/eazztrack.png";
import eazzEduImg from "../assets/image/eazzedu.png";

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

type ProductCardType = {
  title: string;
  tag: string;
  description: React.ReactNode;
  features: string[];
  benefits?: string[];
  industries?: string[];
  url: string;
  icon: any;
  featured?: boolean;
};

const productCards: ProductCardType[] = [
  {
    title: "EazzQuote CRM + CPQ",
    tag: "Quotation System",
    description: <><a href="https://eazzquote.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">EazzQuote</a> is an advanced <a href="https://eazzquote.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">CRM Software</a> and <a href="https://eazzquote.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">CPQ (Configure Price Quote) Solution</a> that helps businesses manage leads, sales opportunities, quotations, approvals, and customer relationships efficiently.</>,
    features: ["Lead Management", "Sales Pipeline Management", "Customer Management", "Quotation Automation", "Approval Workflow", "Sales Analytics"],
    url: "https://eazzquote.com/",
    icon: ClipboardList,
  },
  {
    title: "EazzBooks",
    tag: "Accounting Software",
    description: <><a href="https://eazzbooks.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">EazzBooks</a> is a smart <a href="https://eazzbooks.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Accounting Software</a> designed for managing finances, invoicing, expenses, taxation, and business reporting.</>,
    features: ["Invoice Management", "Expense Tracking", "Accounts Payable & Receivable", "Financial Reporting", "GST Management"],
    url: "https://eazzbooks.com/",
    icon: BookOpen,
  },
  {
    title: "EazzHR",
    tag: "HRMS Software",
    description: <><a href="https://eazzhr.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">EazzHR</a> is a comprehensive <a href="https://eazzhr.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">HRMS Software</a> that simplifies employee management, payroll processing, attendance tracking, and leave management.</>,
    features: ["Employee Management", "Attendance Tracking", "Payroll Management", "Leave Management", "Employee Self-Service"],
    url: "https://eazzhr.com/",
    icon: Users2,
  },
  {
    title: "EazzTrack",
    tag: "GPS Tracking & Fleet",
    description: <><a href="https://eazztrack.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">EazzTrack</a> is an advanced <a href="https://eazztrack.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Vehicle Tracking Software</a> and <a href="https://eazztrack.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Fleet Management System</a> designed to help businesses monitor, manage, and optimize their vehicles in real time. Whether you operate a logistics company, transport service, delivery fleet, construction vehicles, or corporate transportation, <a href="https://eazztrack.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">EazzTrack</a> provides complete visibility and control over your fleet.</>,
    features: ["Real-Time Vehicle Tracking", "GPS Fleet Monitoring", "Live Location Tracking", "Route Optimization", "Trip History & Reports", "Driver Management", "Fuel Monitoring", "Geofencing Alerts", "Vehicle Maintenance Scheduling", "Speed Monitoring & Alerts", "Fleet Performance Analytics", "Mobile & Web Dashboard"],
    benefits: ["Reduce Fuel Costs", "Improve Fleet Efficiency", "Enhance Driver Safety", "Optimize Routes & Delivery Times", "Increase Vehicle Utilization", "Monitor Fleet Operations in Real Time", "Improve Customer Service with Accurate Tracking"],
    industries: ["Logistics & Transportation", "Delivery & Courier Services", "Construction Companies", "Manufacturing Businesses", "Corporate Fleets", "School & College Transportation", "Government & Public Sector Organizations"],
    url: "https://eazztrack.com/",
    icon: MapPin,
  },
  {
    title: "EazzDocs",
    tag: "Document Management",
    description: <><a href="https://test.docs.eazzquote.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">EazzDocs</a> is a secure <a href="https://test.docs.eazzquote.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Document Management System (DMS)</a> for organizing, storing, sharing, and managing digital documents.</>,
    features: ["Secure Document Storage", "Version Control", "File Sharing", "Workflow Management", "Cloud Access"],
    url: "https://test.docs.eazzquote.com/",
    icon: FileSearch,
  },
  {
    title: "EazzMeeting",
    tag: "Smart Virtual Meetings",
    description: <><a href="https://test.meetings.eazzquote.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">EazzMeeting</a> is an AI-powered <a href="https://test.meetings.eazzquote.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Meeting Management Software</a> designed to automate Meeting Minutes (MoM), generate Meeting Summaries, record discussions, track action items, and improve team collaboration.</>,
    features: ["AI Meeting Summaries", "Minutes of Meeting (MoM) Generation", "Action Item Tracking", "Meeting Recording & Transcription", "Task Assignment", "Meeting History Management", "Team Collaboration", "Discussion Tracking", "Follow-Up Management", "Automated Meeting Documentation"],
    benefits: ["Save time on manual note-taking", "Capture every important discussion accurately", "Automatically generate meeting summaries", "Improve accountability with action item tracking", "Keep teams aligned and informed"],
    url: "https://test.meetings.eazzquote.com/login",
    icon: Video,
    featured: true,
  },
  {
    title: "EazzGrievance",
    tag: "Grievance Management",
    description: <><a href="https://eazzgrievance.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">EazzGrievance</a> helps organizations streamline complaint handling, <a href="https://eazzgrievance.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">grievance tracking</a>, and issue resolution through a centralized platform.</>,
    features: ["Complaint Registration", "Ticket Tracking", "Escalation Management", "Resolution Monitoring", "Reporting Dashboard"],
    url: "https://eazzgrievance.com/",
    icon: ShieldCheck,
  },
  {
    title: "DigiCard",
    tag: "Digital Business Card",
    description: <><a href="https://digicard.eatechpvtltd.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">DigiCard</a> is a modern <a href="https://digicard.eatechpvtltd.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Digital Business Card Solution</a> that enables instant contact sharing and professional networking.</>,
    features: ["Digital Contact Profiles", "QR Code Sharing", "Contactless Networking", "Custom Branding"],
    url: "https://digicard.eatechpvtltd.com/",
    icon: CreditCard,
  },
  {
    title: "EazzEdu ",
    tag: "Education Management",
    description: <>Transform Your Institution with <a href="https://eazzedu.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">EazzEdu</a> <a href="https://eazzedu.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Education Management System</a>{"\n\n"}<a href="https://eazzedu.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">EazzEdu</a> is a comprehensive <a href="https://eazzedu.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Education Management System</a> designed to simplify and automate academic, administrative, and communication processes for schools, colleges, universities, coaching centers, and training institutes. With a centralized platform, institutions can efficiently manage students, faculty, courses, attendance, examinations, fees, and reports.{"\n\n"}Whether you're looking for a modern School Management Software, Student Information System, or complete Campus Management Solution, <a href="https://eazzedu.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">EazzEdu</a> helps institutions improve productivity, transparency, and educational outcomes.</>,
    features: ["Student Information System", "Attendance & Leave Management", "Fee & Finance Management", "Examination & Grading System", "Course & Syllabus Management", "Parent-Teacher Communication Portal"],
    url: "https://eazzedu.com/",
    icon: GraduationCap,
  },
];

const EATech = () => {
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroProducts.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  const currentHero = heroProducts[heroIndex];

  return (
    <div className="bg-white text-gray-800">
      <Helmet>
        <title>EA Tech Solutions - Business Software Suite | Innovably</title>
        <meta name="description" content="Explore EA Tech's enterprise software solutions, including CRM, Accounting, HRMS, Fleet Management, Document Intelligence, and Education Management Systems." />
      </Helmet>

      {/* Hero Section */}
      {/* <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white px-6 pt-32 pb-24 text-gray-900 md:px-12 lg:px-16">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
        <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="relative z-10">
            <span className="inline-flex items-center gap-3 rounded-full bg-blue-100 text-blue-800 px-5 py-2 text-sm font-semibold uppercase tracking-widest">
              Business Software Solutions 
            </span>
            <h1 className="mt-8 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {currentHero.name}
              <span className="text-blue-600">{currentHero.accent}</span>
              <br />
              {currentHero.subtitle}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
              Offered by Innovably. {currentHero.desc}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="/contact" className="group inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg transform hover:scale-105">
                Contact Sales
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#products" className="group inline-flex items-center justify-center rounded-full border-2 border-blue-200 bg-white px-8 py-4 text-sm font-semibold text-blue-600 transition-all hover:border-blue-600 hover:shadow-lg transform hover:scale-105">
                Explore Suite
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-4 text-sm text-gray-500">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-100/50 px-4 py-2">
                <span className="text-blue-700">✔</span> Authorized Reseller
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-100/50 px-4 py-2">
                <span className="text-blue-700">☁️</span> Cloud-Based
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-100/50 px-4 py-2">
                <span className="text-blue-700">📱</span> Mobile Responsive
              </span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative z-10 flex justify-center">
            <img
              src={currentHero.image}
              alt={currentHero.subtitle}
              className="w-full max-w-[560px] rounded-3xl border border-gray-200 shadow-2xl transition duration-500 ease-out hover:scale-[1.02]"
            />
          </motion.div>
        </div>
      </section> */}

      {/* Products Section */}
      <section id="products" className="bg-white px-6 py-24 md:px-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <div className="text-sm font-semibold uppercase tracking-widest text-blue-600">Software Suite</div>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 md:whitespace-nowrap">Intelligent <span className="text-blue-600">Solutions</span> for Every Need</h2>
            <p className="mt-4 max-w-2xl mx-auto text-base leading-8 text-gray-600">
              Explore our comprehensive range of EA Tech products tailored for modern businesses.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {productCards.map((product, index) => (
              <motion.article
                key={product.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                viewport={{ once: true }}
                className={`group flex flex-col h-full overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${product.featured ? "ring-2 ring-blue-500" : ""}`}
              >
                <div className="mb-6 flex items-center gap-4">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-blue-100 text-blue-600">
                    <product.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 line-clamp-2">{product.title}</h3>
                    <div className="mt-1 text-sm font-semibold uppercase tracking-widest text-gray-500">{product.tag}</div>
                  </div>
                </div>
                <p className="text-gray-600 whitespace-pre-wrap line-clamp-3">{product.description}</p>
                {product.features && product.features.length > 0 && (
                  <div className="mt-6 mb-8 flex-grow">
                    <h4 className="text-sm font-bold text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-3 text-sm text-gray-800">
                      {product.features.slice(0, 4).map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span className="mt-1 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {(!product.features || product.features.length === 0) && (
                  <div className="mb-8 flex-grow"></div>
                )}
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-full inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg"
                >
                  Explore {product.title} →
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default EATech;
