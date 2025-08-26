import React, { useState, type FormEvent, type ChangeEvent } from 'react';
import telegramUtils from '../utils/telegram';

interface FormData {
  name: string;
  email: string;
  service: string;
  message: string;
}

interface ContactFormProps {
  onClose: () => void;
  onSubmit?: (data: FormData) => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const serviceOptions = [
    { value: 'website', label: 'Website Development' },
    { value: 'app', label: 'Mobile App Development' },
    { value: 'design', label: 'UI/UX Design' },
    { value: 'marketing', label: 'Digital Marketing' },
    { value: 'ecommerce', label: 'E-commerce Solutions' },
    { value: 'consulting', label: 'IT Consulting' }
  ] as const;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);
    
    telegramUtils.hapticFeedback();
    
    try {
      // Custom submit handler if provided
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        // Default behavior - send data to Telegram bot
        const inquiryData = {
          type: 'inquiry',
          ...formData,
          timestamp: new Date().toISOString()
        };
        
        // Send data back to Telegram bot
        if (telegramUtils.isTelegramWebApp()) {
          telegramUtils.sendData(inquiryData);
        }
        
        alert('Thank you! We will contact you soon. 🚀');
      }
      
      onClose();
    } catch (error) {
      console.error('Form submission error:', error);
      alert('Sorry, there was an error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    field: keyof FormData, 
    value: string
  ): void => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;
    handleInputChange(name as keyof FormData, value);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-xl p-6 w-full max-w-md animate-slideInUp max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800">Get Free Quote</h3>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl focus:outline-none"
            type="button"
            aria-label="Close form"
          >
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              disabled={isSubmitting}
            />
          </div>
          
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              disabled={isSubmitting}
            />
          </div>
          
          <div>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              disabled={isSubmitting}
            >
              <option value="">Select Service</option>
              {serviceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <textarea
              name="message"
              placeholder="Project Description"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg h-24 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
              required
              disabled={isSubmitting}
            />
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
              isSubmitting
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg'
            }`}
          >
            {isSubmitting ? 'Sending...' : 'Send Inquiry 🚀'}
          </button>
        </form>
        
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            We'll get back to you within 2 hours!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
export type { FormData };