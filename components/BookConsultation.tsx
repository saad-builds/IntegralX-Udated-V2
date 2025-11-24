import React from 'react';
import { Calendar, Clock, CheckCircle, ArrowRight, Gift, TrendingUp, ShieldCheck } from 'lucide-react';

export const BookConsultation: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-brand-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Left Column: Context */}
          <div>
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 bg-brand-yellow/10 rounded-full text-brand-yellow text-xs font-bold uppercase tracking-wider border border-brand-yellow/20">
               <Gift size={14} /> Limited Time Offer
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Claim Your <span className="text-brand-yellow">Free Strategy Session</span>
            </h1>
            <p className="text-xl text-gray-400 mb-12">
              For a limited time, we are waiving our consultation fee for new clients. Speak directly with a senior engineer to discuss your project feasibility, budget, and tech stack—at zero cost.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4 p-4 bg-white/5 border border-white/5 rounded-sm hover:border-brand-yellow/30 transition-colors">
                <div className="p-3 bg-brand-yellow/10 rounded-sm text-brand-yellow shrink-0">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Growth Roadmap</h4>
                  <p className="text-gray-500 text-sm">We'll provide a high-level technical plan tailored to your business goals during the call.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-white/5 border border-white/5 rounded-sm hover:border-brand-yellow/30 transition-colors">
                <div className="p-3 bg-brand-yellow/10 rounded-sm text-brand-yellow shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">30-Minute Expert Review</h4>
                  <p className="text-gray-500 text-sm">No sales reps. You'll talk to someone who understands code and architecture.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white/5 border border-white/5 rounded-sm hover:border-brand-yellow/30 transition-colors">
                <div className="p-3 bg-brand-yellow/10 rounded-sm text-brand-yellow shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">No Obligation</h4>
                  <p className="text-gray-500 text-sm">Get the value you need. If we aren't the right fit, we'll steer you in the right direction.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="bg-[#0F0F0F] border border-white/10 p-8 md:p-10 rounded-lg shadow-2xl relative">
            <div className="absolute top-0 right-0 p-4 bg-brand-yellow text-brand-black font-bold text-xs uppercase tracking-widest rounded-bl-lg">
              Value: $250 (Now Free)
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2">Secure Your Slot</h3>
            <p className="text-gray-500 text-sm mb-8">Fill out the details below so we can prepare for our meeting.</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Full Name</label>
                  <input type="text" className="w-full bg-brand-black border border-white/10 rounded p-3 text-white focus:border-brand-yellow focus:outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Email Address</label>
                  <input type="email" className="w-full bg-brand-black border border-white/10 rounded p-3 text-white focus:border-brand-yellow focus:outline-none transition-colors" placeholder="john@company.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Business Type</label>
                  <select className="w-full bg-brand-black border border-white/10 rounded p-3 text-white focus:border-brand-yellow focus:outline-none transition-colors appearance-none">
                    <option>Startup</option>
                    <option>Small Business</option>
                    <option>Enterprise</option>
                    <option>Non-Profit</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Estimated Budget</label>
                  <select className="w-full bg-brand-black border border-white/10 rounded p-3 text-white focus:border-brand-yellow focus:outline-none transition-colors appearance-none">
                    <option>$5k - $10k</option>
                    <option>$10k - $25k</option>
                    <option>$25k - $50k</option>
                    <option>$50k+</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">What are you looking to build?</label>
                <textarea rows={4} className="w-full bg-brand-black border border-white/10 rounded p-3 text-white focus:border-brand-yellow focus:outline-none transition-colors" placeholder="Briefly describe your project or challenge..."></textarea>
              </div>

              <button type="button" className="btn-water w-full bg-brand-yellow text-brand-black font-bold py-4 rounded flex items-center justify-center gap-2 group">
                <span className="relative z-10 flex items-center gap-2">
                  Confirm Free Consultation <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              
              <p className="text-xs text-center text-gray-600 mt-4">
                100% Confidential. No commitment required.
              </p>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};