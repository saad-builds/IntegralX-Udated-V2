import React from 'react';
import { ArrowRight, Clock, ShieldCheck, TrendingUp } from 'lucide-react';

type Page = 'home' | 'projects' | 'consultation' | 'contact' | 'about';

interface FreeConsultationSectionProps {
  onNavigate: (page: Page) => void;
}

export const FreeConsultationSection: React.FC<FreeConsultationSectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-20 bg-brand-yellow text-brand-black relative overflow-hidden">
      {/* Decorative patterned background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <div className="max-w-2xl">
            <div className="inline-block px-3 py-1 bg-black/10 rounded-full text-xs font-bold uppercase tracking-widest mb-4 border border-black/10">
              Limited Time Offer
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
              Unlock Your Business Potential with a Free Strategy Session.
            </h2>
            <p className="text-lg text-brand-black/80 font-medium mb-8 leading-relaxed max-w-xl">
              Stop guessing. Get a clear technical roadmap from our senior engineers. We'll analyze your current stack, identify bottlenecks, and propose scalable solutions—completely free of charge.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-black/5 rounded-full"><Clock size={20} /></div>
                <span className="font-bold text-sm">30-Min Session</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-black/5 rounded-full"><TrendingUp size={20} /></div>
                <span className="font-bold text-sm">Growth Roadmap</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-black/5 rounded-full"><ShieldCheck size={20} /></div>
                <span className="font-bold text-sm">No Obligation</span>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-auto">
            <div className="bg-brand-black p-8 rounded-sm shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-300 max-w-md mx-auto">
              <h3 className="text-white text-xl font-bold mb-2">Claim Your Spot</h3>
              <p className="text-gray-400 text-sm mb-6">Slots are limited for this month. Reserve yours now.</p>
              
              <button 
                onClick={() => onNavigate('consultation')}
                className="btn-water w-full py-4 bg-white text-black font-bold text-lg rounded hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Book Now <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <p className="text-center text-gray-500 text-xs mt-4">
                Valid for new clients only.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};