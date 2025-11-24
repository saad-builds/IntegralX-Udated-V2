import React from 'react';
import { Zap, Users, Code2, Trophy } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-brand-yellow/5 skew-y-3 transform origin-bottom-left -z-10"></div>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
           <div>
              <h2 className="text-sm font-bold text-brand-yellow tracking-widest uppercase mb-4">Why IntegralX</h2>
              <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
                We Don't Just Code. <br/> We Solve Problems.
              </h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Our Islamabad-based tech hub consists of elite engineers dedicated to pushing the boundaries of what's possible. We combine speed, scalability, and business acumen to deliver software that generates real ROI.
              </p>
              <button className="px-8 py-3 border border-white/20 hover:border-brand-yellow text-white hover:text-brand-yellow rounded-sm transition-all duration-300">
                Learn About Our Process
              </button>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-brand-black border border-white/10 rounded-sm hover:border-brand-yellow/50 transition-all duration-300 group">
                 <Zap className="text-brand-yellow mb-4 group-hover:scale-110 transition-transform" size={32} />
                 <h4 className="text-xl font-bold text-white mb-2">Fast Delivery</h4>
                 <p className="text-sm text-gray-500">Rapid iteration cycles to get your product to market faster without compromising quality.</p>
              </div>
              <div className="p-6 bg-brand-black border border-white/10 rounded-sm hover:border-brand-yellow/50 transition-all duration-300 group">
                 <Code2 className="text-brand-yellow mb-4 group-hover:scale-110 transition-transform" size={32} />
                 <h4 className="text-xl font-bold text-white mb-2">Modern Stack</h4>
                 <p className="text-sm text-gray-500">Expertise in the latest technologies including React, Node.js, Python, and Blockchain.</p>
              </div>
              <div className="p-6 bg-brand-black border border-white/10 rounded-sm hover:border-brand-yellow/50 transition-all duration-300 group">
                 <Users className="text-brand-yellow mb-4 group-hover:scale-110 transition-transform" size={32} />
                 <h4 className="text-xl font-bold text-white mb-2">Expert Team</h4>
                 <p className="text-sm text-gray-500">A dedicated squad of 2-10 specialists tailored exactly to your project needs.</p>
              </div>
              <div className="p-6 bg-brand-black border border-white/10 rounded-sm hover:border-brand-yellow/50 transition-all duration-300 group">
                 <Trophy className="text-brand-yellow mb-4 group-hover:scale-110 transition-transform" size={32} />
                 <h4 className="text-xl font-bold text-white mb-2">Business First</h4>
                 <p className="text-sm text-gray-500">We focus on KPIs and business goals, ensuring technology serves your bottom line.</p>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};