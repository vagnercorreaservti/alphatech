
import React from 'react';
import { BRAND_CASES } from '../constants';

const Cases: React.FC = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-black text-3xl uppercase mb-4 tracking-tight">Expertise em <span className="text-cyber-cyan">Grandes Marcas</span></h2>
          <p className="text-gray-500 text-sm">Operações críticas, suporte volante e infraestrutura para players globais.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {BRAND_CASES.map((brand, idx) => (
            <div 
              key={idx}
              className="glass p-6 rounded-2xl border border-white/5 hover:border-cyber-cyan/20 transition-all group text-center"
            >
              <h4 className="font-orbitron font-black text-white text-sm mb-1 group-hover:text-cyber-cyan transition-colors">{brand.name}</h4>
              <p className="text-[10px] text-gray-500 uppercase tracking-tighter">{brand.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-20 glass rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl relative">
          <img 
            src="https://picsum.photos/1400/500?grayscale" 
            alt="Infraestrutura Alpha" 
            className="w-full h-[400px] object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-cyber-black/20 to-transparent flex items-end p-12">
            <div className="max-w-2xl">
              <h3 className="font-orbitron font-black text-2xl mb-2">INFRAESTRUTURA DE ELITE</h3>
              <p className="text-gray-400 font-light">Equipamentos certificados e precisão industrial em cada projeto de TI.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cases;
