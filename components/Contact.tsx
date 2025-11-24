import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-brand-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Get in <span className="text-brand-yellow">Touch</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
             Whether you have a question about features, pricing, or need a demo, our team is ready to answer all your questions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="bg-[#0F0F0F] border border-white/10 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-brand-yellow/10 rounded flex items-center justify-center text-brand-yellow group-hover:bg-brand-yellow group-hover:text-black transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Email Us</p>
                    <a href="mailto:contact@integralx.tech" className="text-white font-medium hover:text-brand-yellow transition-colors">contact@integralx.tech</a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-brand-yellow/10 rounded flex items-center justify-center text-brand-yellow group-hover:bg-brand-yellow group-hover:text-black transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Phone</p>
                    <p className="text-white font-medium">+92 300 123 4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-brand-yellow/10 rounded flex items-center justify-center text-brand-yellow group-hover:bg-brand-yellow group-hover:text-black transition-colors">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">HQ Location</p>
                    <p className="text-white font-medium">Islamabad, Pakistan</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/5">
                <p className="text-sm text-gray-500 mb-4">Follow us on social media</p>
                <div className="flex gap-4">
                  <a href="https://www.linkedin.com/company/integralx/" className="w-10 h-10 border border-white/10 rounded flex items-center justify-center text-gray-400 hover:border-brand-yellow hover:text-brand-yellow transition-colors"><Linkedin size={18} /></a>
                  <a href="https://www.instagram.com/integralx.tech/" className="w-10 h-10 border border-white/10 rounded flex items-center justify-center text-gray-400 hover:border-brand-yellow hover:text-brand-yellow transition-colors"><Instagram size={18} /></a>
                  <a href="https://www.facebook.com/people/IntegralXtech/61566634859509/" className="w-10 h-10 border border-white/10 rounded flex items-center justify-center text-gray-400 hover:border-brand-yellow hover:text-brand-yellow transition-colors"><Facebook size={18} /></a>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 bg-[#1a1a1a] border border-white/10 rounded-lg relative overflow-hidden flex items-center justify-center group">
               <div className="absolute inset-0 bg-brand-black/50"></div>
               <div className="z-10 text-center">
                 <MapPin className="text-brand-yellow mx-auto mb-2 animate-bounce" size={32} />
                 <span className="text-white font-bold tracking-widest">ISLAMABAD</span>
               </div>
               {/* Grid Pattern overlay for map feel */}
               <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#0F0F0F] border border-white/10 p-8 rounded-lg">
             <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
             <form className="space-y-6">
               <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-2">
                   <label className="text-sm font-medium text-gray-400">First Name</label>
                   <input type="text" className="w-full bg-brand-black border border-white/10 rounded p-3 text-white focus:border-brand-yellow focus:outline-none transition-colors" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-sm font-medium text-gray-400">Last Name</label>
                   <input type="text" className="w-full bg-brand-black border border-white/10 rounded p-3 text-white focus:border-brand-yellow focus:outline-none transition-colors" />
                 </div>
               </div>
               <div className="space-y-2">
                 <label className="text-sm font-medium text-gray-400">Email</label>
                 <input type="email" className="w-full bg-brand-black border border-white/10 rounded p-3 text-white focus:border-brand-yellow focus:outline-none transition-colors" />
               </div>
               <div className="space-y-2">
                 <label className="text-sm font-medium text-gray-400">Message</label>
                 <textarea rows={6} className="w-full bg-brand-black border border-white/10 rounded p-3 text-white focus:border-brand-yellow focus:outline-none transition-colors"></textarea>
               </div>
               <button type="button" className="w-full bg-brand-yellow text-brand-black font-bold py-4 rounded hover:bg-white transition-colors flex items-center justify-center gap-2">
                 Send Message <Send size={18} />
               </button>
             </form>
          </div>

        </div>
      </div>
    </div>
  );
};