import CompanyInfo from '../../components/About/CompanyInfo';
import ServicesSection from '../../components/About/ServicesSection';
import TeamSection from '../../components/About/TeamSection';

const AboutPage = () => {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-transparent opacity-50"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 relative inline-block">
            About Us
            <div className="absolute -bottom-2 left-0 right-0 h-2 bg-blue-200 opacity-30 transform -rotate-1"></div>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Empowering businesses through innovative technology solutions while fostering 
            a culture of creativity and well-being.
          </p>
        </div>

        <CompanyInfo />
        <ServicesSection />

        {/* Business Value Collaboration Section */}
        <div className="mt-20 mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Delivering Business Value through Collaboration
              </h3>
            </div>
            <div className="max-w-5xl mx-auto">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                At Innovably, we expand our AI, data, and cloud capabilities through a diverse network of global technology leaders and innovation partners. Our strategic collaborations and partnerships aim to deliver future-ready intelligent solutions to our clients that result in better business outcomes and create unparalleled value. We jointly deliver solutions that address clients' complex AI and data challenges, requirements, and digital transformation needs. Our unique partnership ecosystem offers business growth opportunities, next-generation AI and cloud solutions, and end-to-end digital transformation that lead to massive competitive advantage.
              </p>
            </div>
          </div>
        </div>

        <TeamSection />
      </div>
    </section>
  );
};

export default AboutPage;