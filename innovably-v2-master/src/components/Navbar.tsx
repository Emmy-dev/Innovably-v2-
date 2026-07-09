import { Menu, X, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../assets/logo.jpg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Track the current route
  const location = useLocation();
  const currentRoute = location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || isOpen ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src={Logo} alt="Innovably" className="h-8 w-8" />
            <span className="text-xl font-bold text-gray-800 mb-1 ml-2">Innovably</span>
          </Link>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link
                to="/"
                className={`transition-colors ${currentRoute === '/signup'
                    ? 'text-white hover:text-black'
                    : 'text-gray-700 hover:text-blue-600'
                  }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`transition-colors ${currentRoute === '/signup'
                    ? 'text-white hover:text-black'
                    : 'text-gray-700 hover:text-blue-600'
                  }`}
              >
                About
              </Link>
              <div
                className="relative py-2 -my-2"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <Link
                  to="/solution"
                  className={`flex items-center gap-1 transition-colors ${currentRoute === '/signup'
                      ? 'text-white hover:text-black'
                      : 'text-gray-700 hover:text-blue-600'
                    }`}
                >
                  Solution
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </Link>

                {isDropdownOpen && (
                  <div className="absolute left-0 top-full w-48 z-50 animate-fade-in pt-2">
                    <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2">
                      <Link
                        to="/services"
                        onClick={() => setIsDropdownOpen(false)}
                        className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors text-sm font-semibold"
                      >
                        Services
                      </Link>
                    </div>
                  </div>
                )}
              </div>
              <Link
                to="/partners"
                className={`transition-colors ${currentRoute === '/signup'
                    ? 'text-white hover:text-black'
                    : 'text-gray-700 hover:text-blue-600'
                  }`}
              >
                Partners
              </Link>
              <Link
                to="/signup"
                className={`transition-colors ${currentRoute === '/signup'
                    ? 'text-white hover:text-black'
                    : 'text-gray-700 hover:text-blue-600'
                  }`}
              >
                Sign Up
              </Link>
              <Link
                to="/contact"
                className={`px-4 py-2 transition-colors rounded-full ${currentRoute === '/signup'
                    ? 'bg-white text-blue-600 hover:bg-gray-200'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                className="text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                to="/solution"
                className="text-gray-700 hover:text-blue-600 transition-colors font-semibold"
                onClick={() => setIsOpen(false)}
              >
                Solution
              </Link>
              <Link
                to="/services"
                className="pl-6 text-gray-500 hover:text-blue-600 transition-colors text-sm border-l-2 border-blue-100 ml-2"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link
                to="/partners"
                className="text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Partners
              </Link>
              <Link
                to="/signup"
                className="text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-center"
                onClick={() => setIsOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;