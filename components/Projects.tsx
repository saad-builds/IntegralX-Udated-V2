import React from 'react';
import { ArrowUpRight, Layers, ShoppingCart, FileText, Receipt, Briefcase, GraduationCap, Activity } from 'lucide-react';

export interface ProjectData {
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

const projects: ProjectData[] = [
  {
    title: "Ecobook",
    category: "AI Automation Dashboard",
    description: "Intelligent dashboard for eco-friendly resource tracking and automation.",
    longDescription: "Ecobook is a pioneering dashboard designed for sustainable businesses to track, analyze, and automate their resource usage. Using advanced AI, it predicts consumption patterns and suggests optimizations.",
    problem: "Companies lacked a unified, real-time view of their resource consumption (energy, water, paper) and struggled to identify areas for waste reduction manually.",
    solution: "We built a centralized dashboard integrating IoT sensor data with an AI engine that provides actionable insights and automated alerts for anomaly detection.",
    technologies: ["React", "Python", "TensorFlow", "AWS IoT"],
    features: ["Real-time Consumption Tracking", "AI Anomaly Detection", "Automated Reporting", "Multi-location Support"],
    icon: <Layers size={40} />
  },
  {
    title: "EasyDropShip",
    category: "SaaS Platform",
    description: "Comprehensive dropshipping management solution for suppliers and retailers.",
    longDescription: "EasyDropShip connects suppliers with retailers in a seamless ecosystem. It handles inventory synchronization, order routing, and automated payouts.",
    problem: "Dropshippers faced constant inventory sync issues and delayed order processing when working with multiple suppliers, leading to high cancellation rates.",
    solution: "A robust SaaS platform with real-time inventory webhooks and automated order routing logic that reduced processing time by 80%.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe Connect"],
    features: ["Supplier Dashboard", "One-click Product Import", "Automated Order Routing", "Profit Margin Analytics"],
    icon: <ShoppingCart size={40} />
  },
  {
    title: "AnyPaper Pro",
    category: "Productivity",
    description: "Document automation and processing engine for enterprise workflows.",
    longDescription: "AnyPaper Pro transforms static PDFs and physical documents into editable, searchable, and structured data using OCR and Natural Language Processing.",
    problem: "Enterprises were spending thousands of hours manually transcribing invoices and contracts, leading to human error and bottlenecks.",
    solution: "An enterprise-grade document processing pipeline that digitizes documents and integrates directly with ERP systems.",
    technologies: ["React", "FastAPI", "Tesseract OCR", "Azure Blob Storage"],
    features: ["Smart OCR", "Workflow Automation", "E-Signature Integration", "Role-based Access Control"],
    icon: <FileText size={40} />
  },
  {
    title: "Facture Sigma",
    category: "FinTech System",
    description: "Enterprise invoicing and billing system with automated reconciliation.",
    longDescription: "A secure, compliant invoicing platform for large-scale operations, handling multi-currency billing and tax compliance automatically.",
    problem: "Legacy billing systems were unable to handle dynamic tax rules across different jurisdictions, causing compliance risks.",
    solution: "A cloud-native billing engine with a dynamic rulesset for tax compliance and automated bank reconciliation.",
    technologies: ["Vue.js", "Go", "Docker", "Kubernetes"],
    features: ["Multi-currency Support", "Automated Reconciliation", "Tax Compliance Engine", "Client Portal"],
    icon: <Receipt size={40} />
  },
  {
    title: "Trendy Story",
    category: "Business Tool",
    description: "Interactive storytelling platform designed for modern brand marketing.",
    longDescription: "Trendy Story allows brands to create immersive, web-based stories and presentations that captivate audiences better than traditional slides.",
    problem: "Marketing teams struggled to create engaging web content without relying on developers for every campaign.",
    solution: "A no-code story builder that exports high-performance, SEO-friendly web stories instantly.",
    technologies: ["React", "Three.js", "GraphQL", "Vercel"],
    features: ["Drag-and-Drop Builder", "Interactive Animations", "SEO Optimization", "Analytics Dashboard"],
    icon: <Briefcase size={40} />
  },
  {
    title: "SkillForge",
    category: "EdTech Platform",
    description: "Next-gen eLearning platform for technical skills development and tracking.",
    longDescription: "SkillForge is an adaptive learning platform that creates personalized curriculum paths for software engineers and technical staff.",
    problem: "Generic courses didn't address specific skill gaps within engineering teams, leading to inefficient training.",
    solution: "An adaptive learning engine that assesses current skills and generates a custom roadmap using curated content.",
    technologies: ["Next.js", "Django", "PostgreSQL", "Redis"],
    features: ["Skill Assessment", "Adaptive Learning Paths", "Code Sandbox", "Progress Tracking"],
    icon: <GraduationCap size={40} />
  },
  {
    title: "Clinic Management System",
    category: "HealthTech",
    description: "Complete operational OS for clinics including patient records and scheduling.",
    longDescription: "A HIPAA-compliant management system for modern clinics, integrating appointment booking, EMR, and billing.",
    problem: "Small clinics were using fragmented tools for booking and records, resulting in data loss and poor patient experience.",
    solution: "An all-in-one platform that unifies patient data and automates appointment reminders.",
    technologies: ["React Native", "Node.js", "MongoDB", "Socket.io"],
    features: ["Appointment Scheduling", "Electronic Medical Records", "Telemedicine Support", "Billing & Insurance"],
    icon: <Activity size={40} />
  }
];

interface ProjectsProps {
  onProjectSelect?: (project: ProjectData) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onProjectSelect }) => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-brand-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
           <h2 className="text-sm font-bold text-brand-yellow tracking-widest uppercase mb-4">Our Portfolio</h2>
           <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
             Featured <span className="text-brand-yellow">Projects</span>
           </h1>
           <p className="text-xl text-gray-400 max-w-2xl mx-auto">
             A showcase of our technical excellence. From AI dashboards to complete SaaS platforms, we build software that drives business growth.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <div 
              key={index} 
              onClick={() => onProjectSelect && onProjectSelect(project)}
              className="group relative bg-[#0F0F0F] border border-white/5 rounded-lg overflow-hidden hover:border-brand-yellow/50 transition-all duration-500 shadow-2xl cursor-pointer"
            >
              {/* Mockup Area */}
              <div className="h-64 bg-gradient-to-br from-[#1a1a1a] to-[#050505] flex items-center justify-center relative overflow-hidden group-hover:bg-[#151515] transition-colors">
                 {/* Abstract visual for mockup */}
                 <div className="absolute inset-4 border border-white/5 rounded bg-black/20 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-white/20 group-hover:text-brand-yellow transition-colors duration-500 transform group-hover:scale-110 group-hover:-rotate-3">
                        {project.icon}
                    </div>
                 </div>
                 
                 {/* Glow */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-brand-yellow/5 rounded-full blur-[50px] group-hover:bg-brand-yellow/10 transition-colors"></div>
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-yellow px-3 py-1 bg-brand-yellow/10 rounded-sm border border-brand-yellow/20">
                    {project.category}
                  </span>
                  <ArrowUpRight className="text-gray-600 group-hover:text-white transition-colors" size={24} />
                </div>
                <h3 className="text-2xl font-bold font-display text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-4">{project.description}</p>
                <div className="text-sm font-bold text-brand-yellow opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  View Case Study &rarr;
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-24 py-12 px-8 bg-brand-yellow/5 border border-brand-yellow/20 rounded-lg text-center">
           <h3 className="text-2xl font-bold text-white mb-4">Have a project in mind?</h3>
           <p className="text-gray-400 mb-8">We can help you bring your vision to life with our expert development team.</p>
           <span className="inline-block text-brand-yellow font-bold border-b border-brand-yellow pb-1">Let's Discuss Your Project</span>
        </div>
      </div>
    </div>
  );
};