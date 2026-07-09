import React from "react";
import { Link } from "react-router-dom";

interface FooterSection {
  title: string;
  links: Array<{
    label: string;
    href: string;
  }>;
}

const sections: FooterSection[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/#contact" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "Workforce Upskilling", href: "/services/job-simulation" },
      { label: "Resources", href: "/services/mental-health" },
      { label: "Consulting", href: "/services/consulting" },
      // { label: 'Training', href: '/services/training' }
    ],
  },
  {
    title: "Resources",
    links: [
      // { label: "Documentation", href: "/docs" },
      { label: "Support", href: "/support" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

const FooterLinks = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
      {sections.map((section) => (
        <div key={section.title}>
          <h3 className="text-lg font-semibold text-white mb-4">
            {section.title}
          </h3>
          <ul className="space-y-2">
            {section.links.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default FooterLinks;
