import React from 'react';
import { Globe, Smartphone, BrainCircuit, Link, Repeat, Box, Cloud } from 'lucide-react';

const services = [
  {
    icon: <Globe />,
    title: "Web Development",
    description: "High-performance, SEO-optimized web applications built with React, Next.js, and modern frameworks."
  },
  {
    icon: <Smartphone />,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile experiences for iOS and Android that users love."
  },
  {
    icon: <BrainCircuit />,
    title: "AI Solutions",
    description: "Custom machine learning models, NLP chatbots, and automation workflows to smarten your business."
  },
  {
    icon: <Link />,
    title: "Blockchain Consulting",
    description: "Secure smart contracts, dApps, and decentralized infrastructure planning."
  },
  {
    icon: <Repeat />,
    title: "SaaS Development",
    description: "End-to-end SaaS product engineering from MVP to enterprise-scale deployment."
  },
  {
    icon: <Box />,
    title: "ERP & Custom Software",
    description: "Tailored operational software to streamline management, inventory, and HR processes."
  },
  {
    icon: <Cloud />,
    title: "Cloud & DevOps",
    description: "Scalable cloud architecture on AWS/Azure with automated CI/CD pipelines."
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 relative bg-brand-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-bold text-brand-yellow tracking-widest uppercase mb-4">Our Expertise</h2>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-white">
            Precision Engineered <br/> <span className="text-gray-500">Digital Services</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`group p-8 rounded-sm bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-brand-yellow/40 transition-all duration-300 hover:-translate-y-1 ${index === 6 ? 'lg:col-span-3 xl:col-span-2' : ''}`}
            >
              <div className="w-12 h-12 rounded-sm bg-brand-gray flex items-center justify-center mb-6 text-white group-hover:text-brand-black group-hover:bg-brand-yellow transition-all shadow-lg">
                {React.cloneElement(service.icon as React.ReactElement, { size: 24 })}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-brand-yellow transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};