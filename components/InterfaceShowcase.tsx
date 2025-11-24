import React from 'react';
import { Activity, BarChart3, Shield, Zap } from 'lucide-react';

export const InterfaceShowcase: React.FC = () => {
  return (
    <section className="relative px-4 pb-32 -mt-10 md:-mt-20 z-20">
      <div className="max-w-6xl mx-auto">
        {/* Main Interface Container with Tilt/Perspective Effect */}
        <div className="relative group">
          
          {/* Glow Effect behind the card */}
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-yellow/20 to-purple-500/20 rounded-2xl blur opacity-50 group-hover:opacity-75 transition duration-1000"></div>
          
          {/* Glass Card */}
          <div className="relative bg-brand-dark/90 border border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl">
            
            {/* Fake Browser Toolbar */}
            <div className="h-12 border-b border-white/5 flex items-center px-4 gap-2 bg-white/5">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
              </div>
              <div className="ml-4 px-3 py-1 rounded-md bg-black/40 text-xs text-gray-500 font-mono w-64">
                aura.system/dashboard
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Sidebar */}
              <div className="hidden md:flex flex-col gap-4 col-span-1 border-r border-white/5 pr-6">
                <div className="h-10 w-full bg-brand-yellow/10 rounded-lg flex items-center px-4 text-brand-yellow text-sm font-medium border border-brand-yellow/20">
                  <Activity size={16} className="mr-2" /> Overview
                </div>
                <div className="h-10 w-full hover:bg-white/5 rounded-lg flex items-center px-4 text-gray-400 text-sm font-medium transition-colors cursor-pointer">
                  <BarChart3 size={16} className="mr-2" /> Analytics
                </div>
                <div className="h-10 w-full hover:bg-white/5 rounded-lg flex items-center px-4 text-gray-400 text-sm font-medium transition-colors cursor-pointer">
                  <Shield size={16} className="mr-2" /> Security
                </div>
                
                <div className="mt-auto p-4 rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/5">
                  <div className="text-xs text-gray-400 mb-2">System Status</div>
                  <div className="flex items-center gap-2 text-sm text-green-400">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    Operational
                  </div>
                </div>
              </div>

              {/* Main Chart Area */}
              <div className="col-span-1 md:col-span-2 flex flex-col gap-6">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-sm text-gray-500 uppercase tracking-wider mb-1">Total Revenue</div>
                    <div className="text-3xl font-display font-bold text-white">$124,500.00</div>
                  </div>
                  <div className="text-sm text-brand-yellow bg-brand-yellow/10 px-2 py-1 rounded border border-brand-yellow/20">
                    +24.5%
                  </div>
                </div>

                {/* Mock Chart Visual */}
                <div className="h-48 w-full bg-white/5 rounded-xl border border-white/5 relative overflow-hidden group-hover:border-white/10 transition-colors">
                  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-yellow/10 to-transparent opacity-50"></div>
                  {/* Simple SVG waveform */}
                  <svg className="absolute bottom-0 left-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <path d="M0 100 L0 80 Q 20 60 40 80 T 80 60 L 100 40 L 100 100 Z" fill="none" stroke="#F7C948" strokeWidth="2" className="drop-shadow-[0_0_10px_rgba(247,201,72,0.5)]" />
                  </svg>
                  
                  {/* Data Points */}
                  <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-brand-black border-2 border-brand-yellow rounded-full z-10 hover:scale-150 transition-transform cursor-crosshair"></div>
                  <div className="absolute top-1/4 right-1/3 w-3 h-3 bg-brand-black border-2 border-white rounded-full z-10"></div>
                </div>

                {/* Bottom Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-brand-yellow/30 transition-colors">
                    <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                      <Zap size={14} /> Active Users
                    </div>
                    <div className="text-xl font-bold">8,240</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-brand-yellow/30 transition-colors">
                    <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                      <Activity size={14} /> Server Load
                    </div>
                    <div className="text-xl font-bold">32%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};