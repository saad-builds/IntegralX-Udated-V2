import React from 'react';
import { Mail, ArrowRight } from 'lucide-react';

export const Newsletter: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-brand-black border-t border-white/5">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-yellow/10 text-brand-yellow mb-6">
          <Mail size={24} />
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
          Stay Ahead with <br/><span className="text-brand-yellow">Tech Insights</span>
        </h2>
        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
          Join our exclusive list to get resources, industry updates, and value-packed insights from the IntegralX engineering team.
        </p>
        
        <form className="max-w-md mx-auto relative group">
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="w-full h-14 bg-[#111] border border-white/10 rounded-full pl-6 pr-32 text-white placeholder-gray-500 focus:border-brand-yellow focus:outline-none transition-colors"
          />
          <button 
            type="button" 
            className="absolute right-1 top-1 bottom-1 px-6 bg-brand-yellow text-brand-black font-bold rounded-full hover:bg-white transition-colors flex items-center gap-2"
          >
            Subscribe
          </button>
        </form>
        <p className="text-xs text-gray-600 mt-6">
          No spam, ever. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
};