import { Link } from "react-router-dom";
import FooterLinks from "./FooterLinks";
import FooterNewsletter from "./FooterNewsletter";
import FooterSocial from "./FooterSocial";
import Logo from "../../assets/logo-dark.png";

const Footer = () => {
  return (
    <footer className="bg-gray-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent opacity-50"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 mb-12">
          <div className="space-y-8">
            <Link to="/" className="flex items-center space-x-2">
              <img src={Logo} alt="Innovably" className="h-8 w-8" />
              <span className="text-2xl font-bold text-white mb-2">Innovably</span>
            </Link>
            <p className="text-gray-300 max-w-md">
              Building a borderless AI future where talent from anywhere can solve problems everywhere.
            </p>
            <FooterSocial />
          </div>
          <FooterNewsletter />
        </div>

        <div className="border-t border-gray-800 pt-12">
          <FooterLinks />
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Innovably. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                to="/privacy"
                className="text-gray-400 hover:text-white text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-gray-400 hover:text-white text-sm"
              >
                Terms of Service
              </Link>
              <Link
                to="/cookies"
                className="text-gray-400 hover:text-white text-sm"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
