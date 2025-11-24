import React from 'react';
import { ArrowLeft, CheckCircle2, Server, Layout, Database, ExternalLink } from 'lucide-react';

interface ProjectData {
  title: string;
  category: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  icon: React.ReactNode;
}

interface ProjectDetailProps {
  project: ProjectData;
  onBack: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack }) => {
  return (
    <div className="pt-28 pb-24 px-6 min-h-screen bg-brand-black">
      {/* Navigation */}
      <div className="max-w-7xl mx-auto mb-12">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-brand-yellow transition-colors text-sm font-medium"
        >
          <ArrowLeft size={16} /> Back to Projects
        </button>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <div className="inline-block px-3 py-1 bg-brand-yellow/10 border border-brand-yellow/20 rounded-full text-brand-yellow text-xs font-bold uppercase tracking-wider mb-6">
              {project.category}
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">
              {project.title}
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              {project.longDescription}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, i) => (
                <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-sm text-sm text-gray-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          
          <div className="relative h-[400px] bg-[#111] rounded-lg border border-white/10 flex items-center justify-center overflow-hidden group">
            {/* Abstract visual representing the project */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-yellow/5 to-transparent"></div>
            <div className="relative z-10 text-white/10 transform scale-150 group-hover:scale-125 transition-transform duration-700">
               {React.cloneElement(project.icon as React.ReactElement, { size: 150 })}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-brand-black to-transparent"></div>
          </div>
        </div>

        {/* Deep Dive */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="bg-[#0F0F0F] border border-white/10 p-10 rounded-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-bl-full"></div>
             <h3 className="text-2xl font-bold text-white mb-6">The Challenge</h3>
             <p className="text-gray-400 leading-relaxed">{project.problem}</p>
          </div>
          
          <div className="bg-[#0F0F0F] border border-white/10 p-10 rounded-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 rounded-bl-full"></div>
             <h3 className="text-2xl font-bold text-white mb-6">The Solution</h3>
             <p className="text-gray-400 leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-24">
          <h3 className="text-3xl font-bold text-white mb-10">Key Features</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {project.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4 p-6 bg-white/5 border border-white/5 rounded-sm">
                <CheckCircle2 className="text-brand-yellow shrink-0" size={24} />
                <span className="text-gray-300">{feature}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Mockups / Gallery Placeholder */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
           <div className="aspect-video bg-[#151515] rounded border border-white/5 flex items-center justify-center">
             <Layout className="text-white/20" size={40} />
           </div>
           <div className="aspect-video bg-[#151515] rounded border border-white/5 flex items-center justify-center">
             <Server className="text-white/20" size={40} />
           </div>
           <div className="aspect-video bg-[#151515] rounded border border-white/5 flex items-center justify-center">
             <Database className="text-white/20" size={40} />
           </div>
        </div>

        {/* CTA */}
        <div className="mt-24 p-12 bg-brand-yellow rounded-sm text-brand-black text-center">
          <h3 className="text-3xl font-display font-bold mb-4">Inspired by this project?</h3>
          <p className="text-brand-black/80 mb-8 max-w-xl mx-auto">Let's build something similar for your business. Book a free consultation today.</p>
          <button className="px-8 py-3 bg-brand-black text-white font-bold rounded hover:bg-white hover:text-black transition-colors">
            Start Your Project
          </button>
        </div>
      </div>
    </div>
  );
};