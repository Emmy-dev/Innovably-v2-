import { Target, Rocket } from 'lucide-react';

const CompanyInfo = () => {
  return (
    <div className="relative">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="relative">
            <h3 className="text-3xl font-bold mb-4">Our Story</h3>
            <p className="text-gray-600 leading-relaxed">
              Innovably was founded to bridge the global talent gap in AI. We believe that talent is everywhere, but opportunity is not. 
              Our mission is to build an inclusive AI ecosystem that connects skilled individuals from emerging markets with real-world opportunities to solve global challenges.
            </p>
          </div>

          <div className="space-y-6">
            {[
              
              {
                icon: <Target className="h-6 w-6 text-blue-600" />,
                title: "Mission",
                content: "To build a professional network and challenge platform that connects AI talent with real-world opportunities, fostering learning-to-earning pathways and community empowerment."
              },
              {
                icon: <Rocket className="h-6 w-6 text-blue-600" />,
                title: "Vision",
                content: "A borderless AI future where talent from anywhere can solve problems everywhere, creating a more inclusive, ethical, and effective AI ecosystem."
              }
            ].map((item, index) => (
              <div key={index} className="flex items-start space-x-4 group">
                <div className="bg-blue-50 p-3 rounded-lg group-hover:bg-blue-100 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-gray-600">{item.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800"
              alt="Team collaboration"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyInfo;