import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

type Page = 'home' | 'projects' | 'consultation' | 'contact' | 'about';

interface AboutProps {
  onNavigate?: (page: Page) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <section id="about" className="py-24 px-6 bg-brand-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div>
          <h2 className="text-sm font-bold text-brand-yellow tracking-widest uppercase mb-4">Who We Are</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-8 leading-tight">
            Architecting the Digital Future for Visionary Businesses.
          </h3>
          <p className="text-gray-400 leading-relaxed mb-8 text-lg">
            IntegralX is more than just a development agency; we are your strategic technology partner. Based in Islamabad with a global footprint, our team of specialists delivers high-impact software solutions that drive efficiency, scalability, and growth.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {['Business-First Approach', 'Rapid Prototyping', 'Scalable Architecture', '24/7 Support'].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="text-brand-yellow" size={20} />
                <span className="text-gray-300 font-medium">{item}</span>
              </div>
            ))}
          </div>

          {onNavigate && (
            <button 
              onClick={() => onNavigate('about')}
              className="flex items-center gap-2 text-white font-bold border-b-2 border-brand-yellow pb-1 hover:text-brand-yellow transition-colors"
            >
              Read Full Story <ArrowRight size={18} />
            </button>
          )}
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-4 mt-8">
                <div className="p-6 bg-white/5 border border-white/10 rounded-sm backdrop-blur-sm">
                   <div className="text-4xl font-display font-bold text-white mb-2">10+</div>
                   <div className="text-sm text-gray-400">Specialized Engineers</div>
                </div>
                <div className="p-6 bg-brand-yellow text-brand-black rounded-sm">
                   <div className="text-4xl font-display font-bold mb-2">100%</div>
                   <div className="text-sm font-bold">Project Success Rate</div>
                </div>
             </div>
             <div className="space-y-4">
                <div className="p-6 bg-white/5 border border-white/10 rounded-sm backdrop-blur-sm h-full flex flex-col justify-center">
                   <div className="text-4xl font-display font-bold text-white mb-2">50+</div>
                   <div className="text-sm text-gray-400">Enterprise Solutions Delivered</div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};