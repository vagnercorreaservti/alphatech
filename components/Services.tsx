
import React from 'react';
import { SERVICES } from '../constants';
import { ServiceCardProps } from '../types';

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, items, color }) => {
  const colorMap = {
    cyan: 'border-cyber-cyan/30 text-cyber-cyan group-hover:border-cyber-cyan shadow-[0_0_20px_rgba(0,243,255,0.05)] hover:shadow-[0_0_30px_rgba(0,243,255,0.15)]',
    pink: 'border-cyber-pink/30 text-cyber-pink group-hover:border-cyber-pink shadow-[0_0_20px_rgba(255,0,255,0.05)] hover:shadow-[0_0_30px_rgba(255,0,255,0.15)]',
    purple: 'border-cyber-purple/30 text-cyber-purple group-hover:border-cyber-purple shadow-[0_0_20px_rgba(157,0,255,0.05)] hover:shadow-[0_0_30px_rgba(157,0,255,0.15)]',
    blue: 'border-cyber-blue/30 text-cyber-blue group-hover:border-cyber-blue shadow-[0_0_20px_rgba(0,102,255,0.05)] hover:shadow-[0_0_30px_rgba(0,102,255,0.15)]',
    mint: 'border-cyber-mint/30 text-cyber-mint group-hover:border-cyber-mint shadow-[0_0_20px_rgba(0,255,159,0.05)] hover:shadow-[0_0_30px_rgba(0,255,159,0.15)]'
  };

  const activeColor = title.includes('Microeletrônica') || title.includes('Redes') || title.includes('Sistemas') ? 'mint' : color;

  return (
    <div className={`glass p-10 rounded-sm transition-all duration-700 group border flex flex-col h-full ${colorMap[activeColor as keyof typeof colorMap]}`}>
      <div className={`mb-8 p-5 inline-flex rounded-sm bg-white/[0.03] border border-white/5 group-hover:scale-110 group-hover:bg-white/[0.08] transition-all`}>
        {icon}
      </div>
      <h3 className="font-orbitron font-black text-xl mb-8 uppercase tracking-[0.1em]">{title}</h3>
      <ul className="space-y-4 flex-grow">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-gray-400 group-hover:text-gray-200 transition-colors font-light">
            <span className={`mt-1.5 w-2 h-[1px] flex-shrink-0 bg-current opacity-80`} />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-10 pt-6 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity text-center">
        <span className="text-[9px] font-mono tracking-[0.5em] uppercase text-gray-500">Service: Priority_N3_Verified</span>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyber-mint/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-12 bg-cyber-mint"></div>
              <span className="font-mono font-bold text-cyber-mint text-[10px] tracking-[0.5em] uppercase">Portfólio de Assistência Técnica N3</span>
            </div>
            <h2 className="font-orbitron font-black text-4xl md:text-6xl uppercase tracking-tighter leading-none">
              HUB DE <span className="text-cyber-mint italic">SERVIÇOS ESPECIALIZADOS</span> <br />
              TÉCNICOS N3
            </h2>
          </div>
          <p className="text-gray-500 font-mono text-xs max-w-sm uppercase leading-relaxed tracking-widest border-l border-white/10 pl-8">
            Do silício ao cabeamento estruturado. Operamos na fronteira da assistência técnica moderna de TI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={idx} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
