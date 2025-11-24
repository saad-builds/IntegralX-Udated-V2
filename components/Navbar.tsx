import React, { useState } from 'react';
import { Menu, X, ArrowRight, Linkedin, Instagram, Facebook } from 'lucide-react';

type Page = 'home' | 'projects' | 'consultation' | 'contact' | 'about';

interface NavbarProps {
  isScrolled: boolean;
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isScrolled, currentPage, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled || currentPage !== 'home'
          ? 'bg-brand-black/90 backdrop-blur-lg border-white/10 py-4' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNav('home')}>
          <div className="w-8 h-8 bg-brand-yellow rounded-sm flex items-center justify-center">
            <div className="w-3 h-3 bg-brand-black rotate-45"></div>
          </div>
          <span className="text-xl font-display font-bold tracking-tight text-white uppercase">
            IntegralX
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => handleNav('home')} 
            className={`text-sm font-medium transition-colors duration-200 ${currentPage === 'home' ? 'text-brand-yellow' : 'text-gray-400 hover:text-brand-yellow'}`}
          >
            Home
          </button>
          <button 
            onClick={() => handleNav('about')} 
            className={`text-sm font-medium transition-colors duration-200 ${currentPage === 'about' ? 'text-brand-yellow' : 'text-gray-400 hover:text-brand-yellow'}`}
          >
            About
          </button>
          <button 
            onClick={() => handleNav('projects')} 
            className={`text-sm font-medium transition-colors duration-200 ${currentPage === 'projects' ? 'text-brand-yellow' : 'text-gray-400 hover:text-brand-yellow'}`}
          >
            Projects
          </button>
           <button 
            onClick={() => handleNav('contact')} 
            className={`text-sm font-medium transition-colors duration-200 ${currentPage === 'contact' ? 'text-brand-yellow' : 'text-gray-400 hover:text-brand-yellow'}`}
          >
            Contact
          </button>
        </div>

        {/* Socials & CTA */}
        <div className="hidden md:flex items-center gap-6">
          {/* <div className="flex items-center gap-4 border-r border-white/10 pr-6">
            <a href="https://www.linkedin.com/company/integralx/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-yellow transition-colors">
              <Linkedin size={18} />
            </a>
            <a href="https://www.instagram.com/integralx.tech/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-yellow transition-colors">
              <Instagram size={18} />
            </a>
            <a href="https://www.facebook.com/people/IntegralXtech/61566634859509/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-yellow transition-colors">
              <Facebook size={18} />
            </a>
          </div> */}

          <button 
            onClick={() => handleNav('consultation')}
            className="btn-water group relative overflow-hidden px-6 py-2 bg-brand-yellow text-brand-black rounded-full text-sm font-bold transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Book Consultation <ArrowRight size={14} />
            </span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-brand-black border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl animate-fade-in-up">
          <button onClick={() => handleNav('home')} className="text-left text-lg font-medium text-gray-300 hover:text-brand-yellow">Home</button>
          <button onClick={() => handleNav('about')} className="text-left text-lg font-medium text-gray-300 hover:text-brand-yellow">About</button>
          <button onClick={() => handleNav('projects')} className="text-left text-lg font-medium text-gray-300 hover:text-brand-yellow">Projects</button>
          <button onClick={() => handleNav('contact')} className="text-left text-lg font-medium text-gray-300 hover:text-brand-yellow">Contact Us</button>
          
          <div className="flex gap-6 py-4 border-t border-white/10 mt-2">
            <a href="https://www.linkedin.com/company/integralx/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-yellow transition-colors"><Linkedin size={20} /></a>
            <a href="https://www.instagram.com/integralx.tech/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-yellow transition-colors"><Instagram size={20} /></a>
            <a href="https://www.facebook.com/people/IntegralXtech/61566634859509/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-yellow transition-colors"><Facebook size={20} /></a>
          </div>

          <button 
            onClick={() => handleNav('consultation')}
            className="w-full py-3 bg-brand-yellow text-brand-black font-bold rounded-lg mt-2"
          >
            Book Consultation
          </button>
        </div>
      )}
    </nav>
  );
};