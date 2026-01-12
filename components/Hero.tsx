
import React from 'react';
import { ChevronDown, Terminal, Cpu } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-mint/5 blur-[160px] rounded-full"></div>
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-cyber-cyan/5 blur-[130px] rounded-full"></div>
        <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-cyber-black to-transparent"></div>
        
        {/* Advanced Tech Grid */}
        <div className="absolute inset-0 opacity-[0.06]" 
             style={{ 
               backgroundImage: 'linear-gradient(rgba(0, 255, 159, 0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 159, 0.25) 1px, transparent 1px)', 
               backgroundSize: '40px 40px' 
             }}>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-sm glass border border-cyber-mint/40 text-cyber-mint font-orbitron text-[10px] font-black tracking-[0.3em] uppercase mb-10 animate-glow-pulse">
          <Terminal className="w-4 h-4" /> AUTHENTICATED: N3_OPERATOR_VAGNER
        </div>
        
        <h1 className="font-orbitron font-black text-4xl md:text-7xl lg:text-8xl leading-[1] mb-12 tracking-tighter uppercase">
          ESTABILIDADE <span className="text-cyber-mint text-glow-mint italic">SISTÊMICA</span><br />
          & <span className="text-cyber-cyan text-glow-cyan">SERVIÇOS ESPECIALIZADOS</span>
        </h1>
        
        <p className="max-w-4xl mx-auto text-gray-400 text-lg md:text-2xl mb-16 font-light leading-relaxed tracking-tight">
          A verdadeira <span className="text-cyber-mint font-bold">Assistência Técnica N3</span> atua onde os outros falham. Reconstruímos a confiança da sua infraestrutura através de engenharia forense e precisão laboratorial.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <button 
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-14 py-7 bg-cyber-mint text-black font-orbitron font-black rounded-sm hover:scale-105 transition-all shadow-[0_0_50px_rgba(0,255,159,0.4)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-25 transition-opacity"></div>
            <span className="relative flex items-center gap-2">
              <Cpu className="w-5 h-5" /> EXPLORAR HUB N3
            </span>
          </button>
          <a 
            href="https://wa.me/5551986529520" 
            className="px-14 py-7 glass border border-cyber-mint/50 text-cyber-mint font-orbitron font-bold rounded-sm hover:bg-cyber-mint/10 transition-all uppercase tracking-[0.2em] text-xs shadow-[0_0_20px_rgba(0,255,159,0.1)]"
          >
            FALAR COM VAGNER
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer opacity-40 hover:opacity-100 transition-opacity" onClick={() => document.getElementById('manifesto')?.scrollIntoView({ behavior: 'smooth' })}>
        <ChevronDown className="text-cyber-mint w-10 h-10" />
      </div>
    </section>
  );
};

export default Hero;
