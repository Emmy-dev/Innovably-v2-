import { Lock, Mail, UserPlus, Eye, EyeOff, Building2, Users } from "lucide-react";
import { useSignupForm } from "./useSignupForm";
import { useState } from "react";

const SignupForm = () => {
  const { 
    formType, 
    setFormType, 
    developerFormData, 
    organizationFormData, 
    isLoading, 
    handleSubmit, 
    handleChange 
  } = useSignupForm();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const organizationTypes = [
    "Pre-seed/Seed Startup",
    "Growth-Stage Scaleup", 
    "SME",
    "Enterprise",
    "Civil Society Organization",
    "Government Entity",
    "Other"
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Section - Sign Up Form */}
      <div className="flex-1 bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8 py-14 sm:py-8 lg:py-12">
        <div className="w-full max-w-md">
          {/* Form Type Toggle */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
              {formType === 'developer' ? 'Sign Up' : 'Request an Exploration Call'}
            </h1>
            
            <div className="bg-gray-100 rounded-lg p-1 flex">
              <button
                type="button"
                onClick={() => setFormType('developer')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
                  formType === 'developer'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Users className="h-4 w-4" />
                Developer
              </button>
              <button
                type="button"
                onClick={() => setFormType('organization')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
                  formType === 'organization'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Building2 className="h-4 w-4" />
                Organization
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {formType === 'developer' ? (
              // Developer Form
              <>
                <div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <UserPlus className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      id="username"
                      name="username"
                      value={developerFormData.username}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 sm:py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                      placeholder="Username"
                      required
                    />
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-gray-500">
                    Please only use letters, numbers, dashes or underscores. Please
                    do not use spaces.
                  </p>
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <UserPlus className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={developerFormData.fullName}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 sm:py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                    placeholder="Full Name"
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={developerFormData.email}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 sm:py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                    placeholder="Email Address"
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={developerFormData.password}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-12 py-3 sm:py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                    placeholder="Password"
                    required
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none touch-manipulation"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={developerFormData.confirmPassword}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-12 py-3 sm:py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                    placeholder="Confirm Password"
                    required
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setShowConfirmPassword((v) => !v)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none touch-manipulation"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  By submitting, you acknowledge that you have read and understood,
                  and agree to our{" "}
                  <a
                    href="#"
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Terms of Use
                  </a>
                </p>
              </>
            ) : (
              // Organization Form
              <>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <UserPlus className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={organizationFormData.name}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 sm:py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    id="companyEmail"
                    name="companyEmail"
                    value={organizationFormData.companyEmail}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 sm:py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                    placeholder="Company Email"
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Building2 className="h-5 w-5 text-gray-400" />
                  </div>
                  <select
                    id="organizationType"
                    name="organizationType"
                    value={organizationFormData.organizationType}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 sm:py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base appearance-none bg-white"
                    required
                  >
                    <option value="">Select Organization Type</option>
                    {organizationTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {organizationFormData.organizationType === 'Other' && (
                  <div className="relative">
                    <textarea
                      id="otherType"
                      name="otherType"
                      value={organizationFormData.otherType}
                      onChange={handleChange}
                      className="block w-full px-3 py-3 sm:py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base resize-none"
                      placeholder="Please specify your organization type..."
                      rows={3}
                      required
                    />
                  </div>
                )}

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  By submitting this request, you agree to be contacted by our team
                  to schedule an exploration call. We respect your privacy and will
                  only use your information for this purpose.
                </p>
              </>
            )}

            <div className="flex items-center justify-between">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed text-base touch-manipulation"
              >
                {isLoading 
                  ? (formType === 'developer' ? "Signing Up..." : "Submitting Request...") 
                  : (formType === 'developer' ? "Sign Up" : "Request Call")
                }
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Right Section - Promotional Content */}
      <div className="flex-1 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative overflow-hidden min-h-[40vh] lg:min-h-screen">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {/* Floating circles - hidden on mobile for better performance */}
          <div className="hidden sm:block absolute top-20 left-20 w-32 h-32 bg-blue-400 rounded-full opacity-20 animate-pulse"></div>
          <div className="hidden sm:block absolute top-40 right-32 w-24 h-24 bg-blue-300 rounded-full opacity-30 animate-bounce"></div>
          <div className="hidden sm:block absolute bottom-32 left-32 w-20 h-20 bg-blue-500 rounded-full opacity-25 animate-pulse"></div>
          <div className="hidden sm:block absolute bottom-20 right-20 w-28 h-28 bg-blue-400 rounded-full opacity-20 animate-bounce"></div>

          {/* Geometric Pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg
              className="w-full h-full"
              viewBox="0 0 400 600"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M50 100 L150 50 L250 100 L200 200 L100 200 Z"
                stroke="white"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M300 150 L350 100 L400 150 L350 200 L300 200 Z"
                stroke="white"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M50 300 L100 250 L150 300 L100 350 L50 350 Z"
                stroke="white"
                strokeWidth="2"
                fill="none"
              />
              <circle
                cx="200"
                cy="400"
                r="30"
                stroke="white"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M250 450 L300 400 L350 450 L300 500 L250 500 Z"
                stroke="white"
                strokeWidth="2"
                fill="none"
              />
              <line
                x1="50"
                y1="500"
                x2="350"
                y2="500"
                stroke="white"
                strokeWidth="2"
              />
              <line
                x1="200"
                y1="50"
                x2="200"
                y2="550"
                stroke="white"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 text-center text-white">
          <div className="mb-6 sm:mb-8 transform hover:scale-105 transition-transform duration-300">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              INNOVABLY!
            </h1>
          </div>

          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-6 sm:mb-8 lg:mb-10 leading-tight text-blue-50 px-2">
            {formType === 'developer' ? (
              <>
                Transform your business with digital solutions.
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>Gain expertise and experience.
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>Connect with a global network.
              </>
            ) : (
              <>
                Ready to transform your organization?
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>Let's explore how we can help.
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>Schedule your exploration call today.
              </>
            )}
          </h2>

          <div className="space-y-3 sm:space-y-4 lg:space-y-5 text-left max-w-xs sm:max-w-sm mx-auto">
            {formType === 'developer' ? (
              <>
                <div className="flex items-center p-2 sm:p-3 bg-white/10 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-400 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold text-base sm:text-lg">Workforce Upskilling</span>
                </div>
                <div className="flex items-center p-2 sm:p-3 bg-white/10 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-400 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold text-base sm:text-lg">Resources</span>
                </div>
                <div className="flex items-center p-2 sm:p-3 bg-white/10 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-400 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold text-base sm:text-lg">Partnerships</span>
                </div>
                <div className="flex items-center p-2 sm:p-3 bg-white/10 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-400 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold text-base sm:text-lg">Consulting</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center p-2 sm:p-3 bg-white/10 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-400 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold text-base sm:text-lg">Custom Solutions</span>
                </div>
                <div className="flex items-center p-2 sm:p-3 bg-white/10 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-400 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold text-base sm:text-lg">Expert Consultation</span>
                </div>
                <div className="flex items-center p-2 sm:p-3 bg-white/10 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-400 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold text-base sm:text-lg">Digital Transformation</span>
                </div>
                <div className="flex items-center p-2 sm:p-3 bg-white/10 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-400 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold text-base sm:text-lg">Strategic Partnership</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupForm;
