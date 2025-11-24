import React from 'react';
import { Linkedin, Instagram, Facebook, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';

type Page = 'home' | 'projects' | 'consultation' | 'contact' | 'about';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-white/10 bg-[#050505] pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-6 h-6 bg-brand-yellow rounded-sm flex items-center justify-center">
                <div className="w-2 h-2 bg-brand-black rotate-45"></div>
              </div>
              <span className="text-lg font-bold text-white tracking-tight uppercase">IntegralX</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Your premium partner for Web, Mobile, AI, and Blockchain solutions. Delivering excellence from Islamabad to the world.
            </p>
            
            {/* Inline Newsletter for Footer */}
            <div className="mt-8">
              <p className="text-xs font-bold text-white mb-2 uppercase">Subscribe to Updates</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-white/5 border border-white/10 text-white text-xs px-3 py-2 rounded-l-sm focus:outline-none focus:border-brand-yellow w-full"
                />
                <button className="bg-brand-yellow text-brand-black px-3 py-2 rounded-r-sm hover:bg-white transition-colors">
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><button onClick={() => onNavigate('home')} className="hover:text-brand-yellow transition-colors">Home</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-brand-yellow transition-colors">About Us</button></li>
              <li><button onClick={() => onNavigate('projects')} className="hover:text-brand-yellow transition-colors">Featured Projects</button></li>
              <li><button onClick={() => onNavigate('consultation')} className="hover:text-brand-yellow transition-colors">Book Consultation</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-brand-yellow transition-colors">Contact Us</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><span className="cursor-default hover:text-brand-yellow transition-colors">Web Development</span></li>
              <li><span className="cursor-default hover:text-brand-yellow transition-colors">Mobile Apps</span></li>
              <li><span className="cursor-default hover:text-brand-yellow transition-colors">AI & Machine Learning</span></li>
              <li><span className="cursor-default hover:text-brand-yellow transition-colors">Blockchain Solutions</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <div className="flex flex-col gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-brand-yellow" />
                <span>Islamabad, Pakistan</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-brand-yellow" />
                <a href="mailto:contact@integralx.tech" className="hover:text-white transition-colors">contact@integralx.tech</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-brand-yellow" />
                <span>+92 300 123 4567</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
          <div className="text-xs text-gray-600 mb-4 md:mb-0">
            © 2024 IntegralX. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="https://www.linkedin.com/company/integralx/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-white transition-colors"><Linkedin size={18} /></a>
            <a href="https://www.instagram.com/integralx.tech/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-white transition-colors"><Instagram size={18} /></a>
            <a href="https://www.facebook.com/people/IntegralXtech/61566634859509/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-white transition-colors"><Facebook size={18} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};