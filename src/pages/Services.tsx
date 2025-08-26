import React from 'react';
import ServiceCard from '../components/ServiceCard';

interface Service {
  icon: string;
  title: string;
  description: string;
  price: string;
}

interface Package {
  name: string;
  price: string;
  features: string[];
  popular: boolean;
}

interface ProcessStep {
  step: number;
  title: string;
  desc: string;
}

interface ServicesProps {
  onContactClick: () => void;
}

const Services: React.FC<ServicesProps> = ({ onContactClick }) => {
  const allServices: Service[] = [
    {
      icon: '💻',
      title: 'Web Development',
      description: 'React, Node.js, Django, Laravel - Full stack solutions',
      price: '₹15,000+'
    },
    {
      icon: '📱',
      title: 'Mobile Apps',
      description: 'React Native, Flutter - Cross-platform mobile solutions',
      price: '₹25,000+'
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Figma, Adobe XD - User-centered design solutions',
      price: '₹8,000+'
    },
    {
      icon: '🛒',
      title: 'E-commerce',
      description: 'Shopify, WooCommerce, Custom stores',
      price: '₹20,000+'
    },
    {
      icon: '📊',
      title: 'Digital Marketing',
      description: 'SEO, Social Media, Google Ads, Content Marketing',
      price: '₹12,000+'
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'AWS, Azure, Google Cloud deployment & management',
      price: '₹18,000+'
    }
  ];

  const packages: Package[] = [
    {
      name: 'Startup Package',
      price: '₹25,000',
      features: ['Website + Mobile App', 'Basic SEO', '3 Months Support', 'Social Media Setup'],
      popular: false
    },
    {
      name: 'Business Package',
      price: '₹45,000',
      features: ['Advanced Website', 'Mobile App', 'E-commerce', 'Digital Marketing', '6 Months Support'],
      popular: true
    },
    {
      name: 'Enterprise Package',
      price: '₹75,000',
      features: ['Custom Solutions', 'Advanced Features', 'Cloud Integration', 'Priority Support', '12 Months Support'],
      popular: false
    }
  ];

  const processSteps: ProcessStep[] = [
    { step: 1, title: 'Discussion', desc: 'Understanding your requirements' },
    { step: 2, title: 'Planning', desc: 'Creating detailed project roadmap' },
    { step: 3, title: 'Development', desc: 'Building with latest technologies' },
    { step: 4, title: 'Testing', desc: 'Quality assurance & bug fixes' },
    { step: 5, title: 'Deployment', desc: 'Launch & ongoing support' }
  ];

  const handleServiceQuote = (serviceName: string): void => {
    console.log(`Quote requested for service: ${serviceName}`);
    onContactClick();
  };

  const handlePackageSelect = (packageName: string): void => {
    console.log(`Package selected: ${packageName}`);
    onContactClick();
  };

  return (
    <div className="animate-fadeIn">
      {/* Header Section */}
      <section className="text-center mb-6 animate-slideInUp">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Our Services 🛠️</h2>
        <p className="text-gray-600">Complete IT solutions for your business growth</p>
      </section>

      {/* Services Grid */}
      <section className="mb-8">
        <div className="grid grid-cols-1 gap-4">
          {allServices.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
              delay={index * 100}
              onQuoteClick={handleServiceQuote}
            />
          ))}
        </div>
      </section>

      {/* Packages Section */}
      <section className="mb-6 animate-slideInUp" style={{animationDelay: '400ms'}}>
        <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Popular Packages 📦</h3>
        <div className="space-y-4">
          {packages.map((pkg, index) => (
            <div 
              key={pkg.name}
              className={`bg-white rounded-xl p-6 shadow-lg ${pkg.popular ? 'ring-2 ring-blue-500 relative' : ''} animate-slideInUp`}
              style={{ animationDelay: `${(index + 1) * 150}ms` }}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular 🔥
                  </span>
                </div>
              )}
              
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-gray-800">{pkg.name}</h4>
                <span className="text-2xl font-bold text-blue-600">{pkg.price}</span>
              </div>
              
              <ul className="space-y-2 mb-4">
                {pkg.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={() => handlePackageSelect(pkg.name)}
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                  pkg.popular 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg'
                    : 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
                }`}
                type="button"
              >
                Choose Package
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-white rounded-xl p-6 shadow-lg animate-slideInUp" style={{animationDelay: '600ms'}}>
        <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Our Process 🔄</h3>
        <div className="space-y-4">
          {processSteps.map((process) => (
            <div key={process.step} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                {process.step}
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">{process.title}</h4>
                <p className="text-sm text-gray-600">{process.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-6 text-center animate-slideInUp" style={{animationDelay: '800ms'}}>
        <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-2">Need Custom Solution?</h3>
          <p className="text-green-100 mb-4">Let's discuss your unique requirements</p>
          <button 
            onClick={onContactClick}
            className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
            type="button"
          >
            Contact Our Experts 👨‍💻
          </button>
        </div>
      </section>
    </div>
  );
};

export default Services;