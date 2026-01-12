
import React from 'react';
import { LAB_TOOLS } from '../constants';

const Arsenal: React.FC = () => {
  return (
    <section id="arsenal" className="py-32 relative bg-cyber-dark/40 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24">
          <span className="font-mono font-bold text-cyber-mint text-[10px] tracking-[0.4em] uppercase mb-4">Laboratory Hardware Arsenal</span>
          <h2 className="font-orbitron font-black text-4xl md:text-5xl mb-6 uppercase tracking-tight">
            LABORATÓRIO <span className="text-cyber-mint italic text-glow-mint">ADVANCED</span>
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-transparent via-cyber-mint to-transparent opacity-50"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {LAB_TOOLS.map((tool, idx) => (
            <div 
              key={idx} 
              className="glass p-8 rounded-sm border border-white/5 hover:border-cyber-mint/50 transition-all group flex flex-col items-center text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-cyber-mint/0 group-hover:bg-cyber-mint/[0.02] transition-colors"></div>
              <div className="w-20 h-20 rounded bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-cyber-mint/30 transition-all relative z-10 shadow-[inset_0_0_10px_rgba(255,255,255,0.02)]">
                {/* Clone the icon and set color to mint if user requested more mint */}
                {React.cloneElement(tool.icon as React.ReactElement, { className: 'w-10 h-10 text-cyber-mint transition-all' })}
              </div>
              <h4 className="font-orbitron font-black text-xs text-white mb-2 uppercase tracking-widest relative z-10">{tool.name}</h4>
              <p className="text-[9px] font-mono text-gray-500 leading-tight uppercase tracking-tighter relative z-10 opacity-60 group-hover:opacity-100">{tool.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Arsenal;
