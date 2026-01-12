
import React from 'react';
import { WIKI_ITEMS } from '../constants';

const Wiki: React.FC = () => {
  return (
    <section id="wiki" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="glass p-12 md:p-16 rounded-[3rem] border border-white/10 relative overflow-hidden">
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyber-pink/5 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="text-center mb-12 relative z-10">
            <h2 className="font-orbitron font-black text-3xl mb-4">WIKI TÉCNICA</h2>
            <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">Glossário de Autoridade & Excelência</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {WIKI_ITEMS.map((item, idx) => (
              <div 
                key={idx} 
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-cyber-cyan/30 transition-all group"
              >
                <span className="font-mono text-[10px] font-bold text-cyber-cyan mb-2 block tracking-tighter uppercase opacity-60 group-hover:opacity-100">
                  {item.term}
                </span>
                <p className="text-xs text-gray-400 leading-relaxed font-light">
                  {item.definition}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Wiki;
