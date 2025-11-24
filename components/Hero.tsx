import React, { useMemo } from "react";
import { ChevronRight, Gift } from "lucide-react";

type Page = "home" | "projects" | "consultation" | "contact" | "about";

interface HeroProps {
  onNavigate: (page: Page) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {

  const dotGrid = useMemo(() => {
    const dots = [];
    const gridSize = 40; 
    const dotSize = 1.4; 

    const rows = Math.ceil(1200 / gridSize);
    const cols = Math.ceil(2000 / gridSize);

    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        dots.push(
          <circle
            key={`${r}-${c}`}
            cx={c * gridSize}
            cy={r * gridSize}
            r={dotSize}
            fill="white"
            fillOpacity={0.28}
          />
        );
      }
    }
    return { dots, width: cols * gridSize, height: rows * gridSize };
  }, []);

  return (
    // ADDED pt-20 back to the section for visual space from the top
    <section className="relative pt-20 px-6 overflow-hidden min-h-screen flex items-center justify-center bg-brand-black">
      
      {/* Background Dotted Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <svg 
          className="absolute inset-0 w-full h-full opacity-95" 
          viewBox={`0 0 ${dotGrid.width} ${dotGrid.height}`}
          preserveAspectRatio="xMidYMid slice"
        >
          {dotGrid.dots}
        </svg>

        {/* Soft center fade only to protect text readability */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0.2)_45%,rgba(0,0,0,0)_80%)]"></div>
      </div>

      {/* Adjusted py-20 to py-16 on the inner content div */}
      <div className="max-w-4xl mx-auto relative z-10 text-center py-16"> 

        {/* Promotional Banner */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-brand-yellow/10 border border-brand-yellow/20 mb-10 animate-fade-in-up backdrop-blur-md hover:bg-brand-yellow/20 transition-colors cursor-default">
          <Gift size={16} className="text-brand-yellow" />
          <span className="text-sm font-medium text-white tracking-wide">
            <span className="font-bold text-brand-yellow mr-1">Limited Offer:</span> 
            Free Consultation for New Clients
          </span>
        </div>

        {/* Headline - FONT SIZE DECREASED */}
        <h1 className="text-4xl md:text-7xl font-display font-bold tracking-tight leading-[1.05] mb-8 animate-fade-in-up text-white drop-shadow-2xl">
          One Stop for All <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-yellow to-white bg-[200%_auto] animate-pulse-slow">
            Tech Solutions.
          </span>
        </h1>

        {/* Subheadline - FONT SIZE DECREASED */}
        <p
          className="text-lg md:text-xl text-gray-400 mb-12 font-light leading-relaxed max-w-2xl mx-auto animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          We engineer scalable systems, AI driven platforms, and blockchain infrastructure. 
          Partner with <span className="text-white font-medium">IntegralX</span> for absolute technical excellence.
        </p>

        {/* Fix for Issue 2: Opaque bar to hide dots below the button section */}
        <div className="absolute left-0 right-0 h-40 bottom-[-40px] z-20 bg-brand-black"></div>

        {/* Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up relative z-30 pt-4" 
          style={{ animationDelay: "0.3s" }}
        >
          <button
            onClick={() => onNavigate("consultation")}
            className="btn-water w-full sm:w-auto px-10 py-5 bg-brand-yellow text-brand-black font-bold text-lg rounded-sm transform hover:-translate-y-1 shadow-[0_0_20px_rgba(247,201,72,0.3)] hover:shadow-[0_0_40px_rgba(247,201,72,0.5)] flex items-center justify-center gap-2 group transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Book Free Consultation
              <ChevronRight
                className="group-hover:translate-x-1 transition-transform"
                size={20}
              />
            </span>
          </button>

          <button
            onClick={() => onNavigate("projects")}
            className="btn-water w-full sm:w-auto px-10 py-5 bg-transparent border border-white/20 text-white font-medium text-lg rounded-sm hover:border-white transition-all duration-300 flex items-center justify-center"
          >
            <span className="relative z-10">Explore Projects</span>
          </button>
        </div>
      </div>
    </section>
  );
};