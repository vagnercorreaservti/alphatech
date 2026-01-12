
import React from 'react';
import { Cpu, Github, Linkedin, Globe, Terminal, Info } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-24 border-t border-white/5 bg-cyber-black relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-cyber-mint/30 shadow-[0_0_30px_rgba(0,255,159,0.6)]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start mb-24">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded bg-cyber-mint/10 border border-cyber-mint/30 flex items-center justify-center">
                <Cpu className="w-7 h-7 text-cyber-mint" />
              </div>
              <span className="font-orbitron font-black text-2xl tracking-tighter text-white uppercase">
                ALPHA <span className="text-cyber-mint italic">INFO</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed font-light mb-10 max-w-md">
              <span className="text-cyber-mint font-bold">Assistência Técnica N3</span> de alta complexidade. Operamos onde o silício encontra a rede, entregando <span className="text-white italic">serviços especializados</span> com precisão industrial.
            </p>
            <div className="flex gap-6">
              <div className="group relative">
                <a href="https://linkedin.com/in/vagner-correa" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded glass border border-white/10 flex items-center justify-center hover:border-cyber-mint transition-all text-gray-400 hover:text-cyber-mint hover:scale-110 shadow-lg" title="LinkedIn Profile">
                  <Linkedin className="w-5 h-5" />
                </a>
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-cyber-mint text-black text-[9px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase tracking-widest whitespace-nowrap">LinkedIn Profile</span>
              </div>
              <div className="group relative">
                <a href="#" className="w-12 h-12 rounded glass border border-white/10 flex items-center justify-center hover:border-cyber-mint transition-all text-gray-400 hover:text-cyber-mint hover:scale-110 shadow-lg" title="Source Codes on GitHub">
                  <Github className="w-5 h-5" />
                </a>
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-cyber-mint text-black text-[9px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase tracking-widest whitespace-nowrap">Source Codes</span>
              </div>
              <div className="group relative">
                <a href="#" className="w-12 h-12 rounded glass border border-white/10 flex items-center justify-center hover:border-cyber-mint transition-all text-gray-400 hover:text-cyber-mint hover:scale-110 shadow-lg" title="Official Website">
                  <Globe className="w-5 h-5" />
                </a>
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-cyber-mint text-black text-[9px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase tracking-widest whitespace-nowrap">Corporate Web</span>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-3">
            <h4 className="font-mono font-bold text-[10px] text-cyber-mint uppercase tracking-[0.5em] mb-10 text-glow-mint flex items-center gap-2">
              <Info className="w-3 h-3" /> System Map
            </h4>
            <ul className="space-y-5 text-xs font-orbitron font-bold uppercase tracking-[0.2em] text-gray-500">
              <li className="relative group flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-cyber-mint opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100"></span>
                <a href="#home" className="hover:text-cyber-mint transition-all hover:translate-x-1 inline-block" title="Back to Top">Root_Access</a>
              </li>
              <li className="relative group flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-cyber-mint opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100"></span>
                <a href="#services" className="hover:text-cyber-mint transition-all hover:translate-x-1 inline-block" title="Browse Services">Assistência_Hub</a>
              </li>
              <li className="relative group flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-cyber-mint opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100"></span>
                <a href="#arsenal" className="hover:text-cyber-mint transition-all hover:translate-x-1 inline-block" title="Technical Arsenal">Hardware_Lab</a>
              </li>
              <li className="relative group flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-cyber-mint opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100"></span>
                <a href="/bio" className="hover:text-cyber-mint transition-all hover:translate-x-1 inline-block text-white" title="Operator Biography">Operator_Bio</a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 p-8 glass border-cyber-mint/20 rounded-sm relative group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-cyber-mint/5 blur-xl group-hover:bg-cyber-mint/10 transition-colors"></div>
            <h4 className="font-mono font-bold text-[10px] text-cyber-mint uppercase tracking-[0.5em] mb-6 flex items-center gap-2">
              <Terminal className="w-4 h-4" /> Operational Stats
            </h4>
            <div className="space-y-3 font-mono text-[9px] text-gray-400 uppercase tracking-widest">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>N3 Node Status:</span>
                <span className="text-cyber-mint font-bold">Online</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>Average SLA:</span>
                <span className="text-cyber-mint font-bold">99.8%</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>Service Mode:</span>
                <span className="text-cyber-mint font-bold italic">Especializado</span>
              </div>
              <div className="mt-6 p-3 bg-cyber-mint/5 border border-cyber-mint/10 rounded-sm">
                <p className="leading-relaxed opacity-70 italic lowercase">
                   // n3_operations: ready for deployment at enterprise scale.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <p className="text-[9px] font-mono text-gray-600 uppercase tracking-[0.4em]">
            © 2026 ALPHA INFOTECNOLOGIAS // ENGINE: V4.1-STABLE
          </p>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-cyber-mint animate-pulse shadow-[0_0_15px_rgba(0,255,159,0.7)]"></span>
               <span className="text-[9px] font-mono text-cyber-mint/60 uppercase tracking-widest">Linked N3 Protocol</span>
             </div>
             <p className="text-[9px] font-mono text-gray-600 uppercase tracking-[0.4em]">
               Dev by <span className="text-cyber-mint font-bold group-hover:text-glow-mint transition-all">Vagner Corrêa Hub Especializado</span>
             </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
