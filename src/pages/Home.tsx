import React from 'react';
import ServiceCard from '../components/ServiceCard';

interface Service {
  icon: string;
  title: string;
  description: string;
  price: string;
}

interface Stat {
  number: string;
  label: string;
  icon: string;
}

interface Feature {
  icon: string;
  text: string;
}

interface HomeProps {
  onContactClick: () => void;
}

const Home: React.FC<HomeProps> = ({ onContactClick }) => {
  const services: Service[] = [
    {
      icon: '💻',
      title: 'Web Development',
      description: 'Modern, responsive websites with latest technologies',
      price: '₹15,000+'
    },
    {
      icon: '📱',
      title: 'Mobile Apps',
      description: 'iOS & Android apps with native performance',
      price: '₹25,000+'
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful, user-friendly interface designs',
      price: '₹8,000+'
    }
  ];

  const stats: Stat[] = [
    { number: '500+', label: 'Projects', icon: '🎯' },
    { number: '100+', label: 'Clients', icon: '👥' },
    { number: '5⭐', label: 'Rating', icon: '⭐' }
  ];

  const features: Feature[] = [
    { icon: '⚡', text: 'Lightning Fast Delivery' },
    { icon: '💎', text: 'Premium Quality Code' },
    { icon: '🛡️', text: '24/7 Technical Support' },
    { icon: '💰', text: 'Affordable Pricing' }
  ];

  const handleServiceQuote = (serviceName: string): void => {
    console.log(`Quote requested for: ${serviceName}`);
    onContactClick();
  };

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl mb-6 animate-slideInUp">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 animate-bounceIn">
            Premium IT Solutions 🚀
          </h2>
          <p className="text-gray-600 mb-6 animate-fadeIn" style={{animationDelay: '200ms'}}>
            Transform your business with cutting-edge technology solutions
          </p>
          <div className="flex flex-wrap gap-4 justify-center animate-slideInUp" style={{animationDelay: '400ms'}}>
            <button 
              onClick={onContactClick}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              type="button"
            >
              Start Project 🎯
            </button>
            <button 
              className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              type="button"
            >
              View Portfolio 📱
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-3 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div 
            key={stat.label}
            className="bg-white rounded-lg p-4 text-center shadow-md animate-slideInUp"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="text-2xl mb-2" role="img" aria-label={stat.label}>{stat.icon}</div>
            <div className="text-xl font-bold text-gray-800">{stat.number}</div>
            <div className="text-xs text-gray-600">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Featured Services */}
      <section className="mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 animate-slideInUp">
          Featured Services 🔥
        </h3>
        <div className="space-y-4">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
              delay={index * 100}
              onQuoteClick={handleServiceQuote}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white rounded-xl p-6 shadow-lg animate-slideInUp" style={{animationDelay: '600ms'}}>
        <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Why Choose Us? 🏆</h3>
        <div className="space-y-3">
          {features.map((feature) => (
            <div 
              key={feature.text}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <span className="text-2xl" role="img" aria-label="">{feature.icon}</span>
              <span className="font-medium text-gray-800">{feature.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-6 text-center animate-slideInUp" style={{animationDelay: '800ms'}}>
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-2">Ready to Start Your Project?</h3>
          <p className="text-blue-100 mb-4">Get a free consultation with our experts</p>
          <button 
            onClick={onContactClick}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            type="button"
          >
            Get Free Quote 💬
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;