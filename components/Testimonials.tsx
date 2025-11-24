import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Walter",
    role: "Founder, ecobook.se",
    content: "Hiring remotely seemed risky at first, due to language and time zone barriers. But IntegralX made it completely seamless. Their communication was clear, their suggestions were helpful, and delivery always on time. We've built a solid, ongoing partnership that we greatly value."
  },
  {
    name: "Muhammad Hammad",
    role: "Founder, easydropship.net",
    content: "We needed a custom website with dashboards for both suppliers and dropshippers. IntegralX handled it professionally. They understood our needs, stayed on schedule, and exceeded our expectations. The final product was exactly what we wanted, smooth and hassle-free."
  },
  {
    name: "Yousef",
    role: "CEO, ANYPAPER PRO",
    content: "Our experience with IntegralX was excellent. They delivered the AnyPaper Pro platform on time and implemented every change we requested without any issues. The support was consistent and reliable, helping us avoid downtime. Truly professional and dependable in every way."
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-[#080808] border-y border-white/5 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-yellow tracking-widest uppercase mb-4">Testimonials</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-white">
            Trusted by <span className="text-gray-500">Global Leaders</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="bg-brand-black border border-white/10 p-8 rounded-sm relative group hover:border-brand-yellow/30 transition-colors duration-300">
              <div className="absolute top-6 right-6 text-brand-yellow/20 group-hover:text-brand-yellow/40 transition-colors">
                <Quote size={40} />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <div key={star} className="w-4 h-4 bg-brand-yellow skew-x-12"></div>
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed mb-8 relative z-10">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <div className="w-10 h-10 bg-brand-gray rounded-full flex items-center justify-center text-white font-bold border border-white/10">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">{t.name}</h4>
                  <p className="text-brand-yellow text-xs uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};