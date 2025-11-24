import React from 'react';

type Page = 'home' | 'projects' | 'consultation' | 'contact' | 'about';

interface CTAProps {
  onNavigate: (page: Page) => void;
}

export const CTA: React.FC<CTAProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 px-6 bg-brand-black border-t border-white/5">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
          Ready to <span className="text-brand-yellow">Scale?</span>
        </h2>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Transform your ideas into powerful digital realities. Schedule a free consultation with our technical strategists today.
        </p>
        <button 
          onClick={() => onNavigate('consultation')}
          className="btn-water px-10 py-5 bg-brand-yellow text-brand-black font-bold text-xl rounded-sm shadow-[0_0_20px_rgba(247,201,72,0.2)] hover:shadow-[0_0_30px_rgba(247,201,72,0.4)]"
        >
          <span className="relative z-10">Book a Consultation</span>
        </button>
      </div>
    </section>
  );
};