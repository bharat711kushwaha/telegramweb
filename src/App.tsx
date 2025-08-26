import React, { useState, useEffect, type JSX } from 'react';
import Header from './components/Header';
import ContactForm, { type FormData } from './components/ContactForm';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import telegramUtils, { type TelegramUser } from './utils/telegram';

type PageType = 'home' | 'services' | 'about';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [showContactForm, setShowContactForm] = useState<boolean>(false);
  const [user, setUser] = useState<TelegramUser | null>(null);

  useEffect(() => {
    // Initialize Telegram Web App
    const tg = telegramUtils.init();
    
    if (tg) {
      // Get user info
      const userData = telegramUtils.getUser();
      setUser(userData);
      
      // Set theme colors (optional)
      const root = document.documentElement;
      root.style.setProperty('--tg-theme-bg-color', tg.backgroundColor || '#ffffff');
      root.style.setProperty('--tg-theme-text-color', tg.textColor || '#000000');
      
      // Apply theme classes based on Telegram theme
      if (tg.colorScheme === 'dark') {
        document.body.classList.add('dark-theme');
      } else {
        document.body.classList.remove('dark-theme');
      }
    }
  }, []);

  const handleNavigation = (page: string): void => {
    const validPage = page as PageType;
    setCurrentPage(validPage);
    telegramUtils.hapticFeedback();
  };

  const handleContactClick = (): void => {
    setShowContactForm(true);
    telegramUtils.hapticFeedback();
  };

  const handleCloseContact = (): void => {
    setShowContactForm(false);
  };

  const handleContactSubmit = async (data: FormData): Promise<void> => {
    try {
      // Process form data
      const inquiryData = {
        type: 'inquiry',
        ...data,
        timestamp: new Date().toISOString(),
        userId: user?.id || null
      };
      
      // Send data to Telegram bot if available
      if (telegramUtils.isTelegramWebApp()) {
        telegramUtils.sendData(inquiryData);
      }
      
      // You can also send to your backend API here
      // await fetch('/api/inquiries', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(inquiryData)
      // });
      
      console.log('Form submitted:', inquiryData);
      alert('Thank you! We will contact you soon. 🚀');
    } catch (error) {
      console.error('Error submitting form:', error);
      throw new Error('Failed to submit inquiry');
    }
  };

  const renderCurrentPage = (): JSX.Element => {
    switch (currentPage) {
      case 'home':
        return <Home onContactClick={handleContactClick} />;
      case 'services':
        return <Services onContactClick={handleContactClick} />;
      case 'about':
        return <About onContactClick={handleContactClick} />;
      default:
        return <Home onContactClick={handleContactClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInDown {
          from { 
            opacity: 0; 
            transform: translate3d(0, -100%, 0); 
          }
          to { 
            opacity: 1; 
            transform: none; 
          }
        }
        
        @keyframes slideInUp {
          from { 
            opacity: 0; 
            transform: translate3d(0, 100%, 0); 
          }
          to { 
            opacity: 1; 
            transform: none; 
          }
        }
        
        @keyframes bounceIn {
          0%, 20%, 40%, 60%, 80%, 100% {
            animation-timing-function: cubic-bezier(0.215, 0.610, 0.355, 1.000);
          }
          0% {
            opacity: 0;
            transform: scale3d(.3, .3, .3);
          }
          20% {
            transform: scale3d(1.1, 1.1, 1.1);
          }
          40% {
            transform: scale3d(.9, .9, .9);
          }
          60% {
            opacity: 1;
            transform: scale3d(1.03, 1.03, 1.03);
          }
          80% {
            transform: scale3d(.97, .97, .97);
          }
          100% {
            opacity: 1;
            transform: scale3d(1, 1, 1);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        
        .animate-fadeInDown {
          animation: fadeInDown 0.6s ease-out;
        }
        
        .animate-slideInUp {
          animation: slideInUp 0.6s ease-out;
        }
        
        .animate-bounceIn {
          animation: bounceIn 1s ease-out;
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        .animate-bounce {
          animation: bounce 1s infinite;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: .5;
          }
        }
        
        @keyframes bounce {
          0%, 100% {
            transform: translateY(-25%);
            animation-timing-function: cubic-bezier(0.8,0,1,1);
          }
          50% {
            transform: none;
            animation-timing-function: cubic-bezier(0,0,0.2,1);
          }
        }

        /* Dark theme support */
        .dark-theme {
          background-color: var(--tg-theme-bg-color, #1a1a1a);
          color: var(--tg-theme-text-color, #ffffff);
        }
      `}</style>

      <Header currentPage={currentPage} onNavigate={handleNavigation} />
      
      <main className="p-4 pb-20">
        {/* User Greeting (if available) */}
        {user && (
          <div className="bg-blue-100 text-blue-800 p-3 rounded-lg mb-4 animate-slideInUp">
            <p className="text-sm">
              👋 Hello {user.first_name || 'there'}! Welcome to TechSolutions
            </p>
          </div>
        )}
        
        {renderCurrentPage()}
      </main>

      {/* Contact Form Modal */}
      {showContactForm && (
        <ContactForm 
          onClose={handleCloseContact}
          onSubmit={handleContactSubmit}
        />
      )}

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-4">
            <span>📞 8986098572</span>
            <span>📧 info@techsolutions.com</span>
          </div>
          <button 
            onClick={handleContactClick}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            type="button"
          >
            Contact
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;