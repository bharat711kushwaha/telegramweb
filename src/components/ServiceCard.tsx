import React from 'react';
import telegramUtils from '../utils/telegram';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  price: string;
  delay?: number;
  onQuoteClick?: (serviceName: string) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ 
  icon, 
  title, 
  description, 
  price, 
  delay = 0,
  onQuoteClick
}) => {
  const handleQuoteClick = (): void => {
    telegramUtils.hapticFeedback();
    
    if (onQuoteClick) {
      onQuoteClick(title);
    } else {
      // Default behavior
      alert(`Getting quote for ${title}! We'll contact you soon. 🚀`);
    }
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-slideInUp"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="p-6">
        <div className="text-4xl mb-4 animate-bounce" style={{ animationDelay: `${delay + 200}ms` }}>
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">{price}</span>
          <button 
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            onClick={handleQuoteClick}
            type="button"
            aria-label={`Get quote for ${title}`}
          >
            Get Quote
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;