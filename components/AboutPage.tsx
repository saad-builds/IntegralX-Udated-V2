import React from 'react';
import { Target, Lightbulb, Users, ArrowRight, Award, History } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-brand-black">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto mb-24">
        <div className="max-w-4xl">
          <h2 className="text-sm font-bold text-brand-yellow tracking-widest uppercase mb-4">About IntegralX</h2>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">
            We are the architects of the <br /> <span className="text-brand-yellow">Digital Future.</span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Founded in Islamabad with a global vision, IntegralX has evolved from a small team of passionate coders into a premier full-stack development consultancy. We exist to bridge the gap between complex technology and business success.
          </p>
        </div>
      </div>

      {/* Stats / Mission Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
        <div className="p-8 bg-[#0F0F0F] border border-white/10 rounded-sm hover:border-brand-yellow/30 transition-colors">
          <div className="w-12 h-12 bg-brand-yellow/10 rounded-sm flex items-center justify-center text-brand-yellow mb-6">
            <Target size={24} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
          <p className="text-gray-400">To empower businesses with scalable, secure, and intelligent software solutions that drive measurable growth and efficiency.</p>
        </div>
        <div className="p-8 bg-[#0F0F0F] border border-white/10 rounded-sm hover:border-brand-yellow/30 transition-colors">
          <div className="w-12 h-12 bg-brand-yellow/10 rounded-sm flex items-center justify-center text-brand-yellow mb-6">
            <Lightbulb size={24} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
          <p className="text-gray-400">To be the global standard for technical excellence, known for solving the most complex digital challenges with elegance.</p>
        </div>
        <div className="p-8 bg-[#0F0F0F] border border-white/10 rounded-sm hover:border-brand-yellow/30 transition-colors">
          <div className="w-12 h-12 bg-brand-yellow/10 rounded-sm flex items-center justify-center text-brand-yellow mb-6">
            <Award size={24} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">Our Values</h3>
          <p className="text-gray-400">Integrity in code, transparency in communication, and an obsession with user experience and performance.</p>
        </div>
      </div>

      {/* Story / Timeline */}
      <div className="max-w-7xl mx-auto mb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl font-display font-bold text-white mb-8">Our Journey</h2>
            <div className="space-y-12 border-l border-white/10 pl-8 ml-4">
              <div className="relative">
                <span className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-brand-yellow border-4 border-brand-black"></span>
                <span className="text-brand-yellow font-bold text-sm mb-1 block">2020</span>
                <h4 className="text-xl font-bold text-white mb-2">Inception</h4>
                <p className="text-gray-400">IntegralX was founded by a duo of senior engineers in Islamabad, focused on high-end freelance development.</p>
              </div>
              <div className="relative">
                <span className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-brand-gray border-4 border-brand-black"></span>
                <span className="text-gray-500 font-bold text-sm mb-1 block">2022</span>
                <h4 className="text-xl font-bold text-white mb-2">Expansion & Agency Model</h4>
                <p className="text-gray-400">Grew to a team of 10 specialists. Launched core services in AI and Blockchain. Partnered with first enterprise clients in Europe.</p>
              </div>
              <div className="relative">
                <span className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-brand-gray border-4 border-brand-black"></span>
                <span className="text-gray-500 font-bold text-sm mb-1 block">2023</span>
                <h4 className="text-xl font-bold text-white mb-2">Product Innovation</h4>
                <p className="text-gray-400">Released internal tools including a proprietary boilerplate for rapid SaaS development, reducing launch times by 40%.</p>
              </div>
              <div className="relative">
                <span className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-brand-gray border-4 border-brand-black"></span>
                <span className="text-gray-500 font-bold text-sm mb-1 block">Present</span>
                <h4 className="text-xl font-bold text-white mb-2">Global Impact</h4>
                <p className="text-gray-400">Serving clients across 3 continents. Recognized as a top emerging tech partner for startups and SMEs.</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square bg-white/5 rounded-lg overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-yellow/20 to-transparent"></div>
              {/* Abstract Team Visual */}
              <div className="absolute inset-0 flex items-center justify-center">
                 <Users size={120} className="text-white/10" />
              </div>
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-brand-black/80 backdrop-blur-md border border-white/10 rounded-sm">
                <div className="text-4xl font-display font-bold text-white mb-1">100%</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">In-House Talent</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
           <h2 className="text-3xl font-display font-bold text-white mb-4">Leadership</h2>
           <p className="text-gray-400">The minds behind the code.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="group bg-[#0F0F0F] p-6 rounded-sm text-center border border-white/5 hover:border-brand-yellow/30 transition-all">
               <div className="w-24 h-24 mx-auto bg-white/5 rounded-full mb-6 flex items-center justify-center group-hover:bg-brand-yellow group-hover:text-brand-black transition-colors">
                  <span className="font-display font-bold text-2xl">IX</span>
               </div>
               <h4 className="text-white font-bold text-lg">Senior Engineer</h4>
               <p className="text-brand-yellow text-xs uppercase tracking-wider mt-1">Tech Lead</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};