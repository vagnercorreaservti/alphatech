
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Terminal, Linkedin, Github, Cpu, Network, Database, Award } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const BioPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-cyber-black">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-24 relative overflow-hidden">
        {/* Advanced Background effects */}
        <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] bg-cyber-mint/5 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-1/4 -right-40 w-[600px] h-[600px] bg-cyber-cyan/5 blur-[150px] rounded-full"></div>

        <div className="container mx-auto px-6 relative z-10">
          <Link to="/" className="inline-flex items-center gap-3 text-cyber-mint font-mono text-[10px] font-bold mb-16 hover:translate-x-[-10px] transition-all uppercase tracking-[0.4em] bg-white/5 px-4 py-2 rounded-sm border border-white/5">
            <ArrowLeft className="w-4 h-4" /> root@alpha:~/return --to-main-hub
          </Link>

          <div className="max-w-6xl mx-auto">
             <div className="glass p-10 md:p-20 rounded-sm border border-cyber-mint/30 relative overflow-hidden shadow-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                  
                  {/* Profile Section */}
                  <div className="lg:col-span-5 text-center lg:sticky lg:top-32">
                    <div className="relative inline-block">
                      <div className="absolute -inset-6 bg-gradient-to-tr from-cyber-mint via-cyber-cyan to-cyber-purple rounded-sm blur-2xl opacity-15 animate-pulse"></div>
                      <div className="relative w-full max-w-[400px] aspect-square rounded-sm border-2 border-cyber-mint/40 p-3 overflow-hidden bg-cyber-dark shadow-[0_0_60px_rgba(0,255,159,0.15)] group">
                        <img 
                          src="https://i.ibb.co/chgHWgHB/Whats-App-Image-2026-01-12-at-16-30-02.jpg" 
                          alt="Vagner Corrêa - Alpha InfoTecnologias Hub de Serviços Especializados" 
                          className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-110 transition-all duration-1000 group-hover:scale-105"
                          onError={(e) => {
                             e.currentTarget.src = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop";
                          }}
                        />
                        <div className="absolute inset-0 bg-cyber-mint/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-cyber-mint/40 animate-scanline"></div>
                      </div>
                      <div className="absolute -bottom-6 -right-6 bg-cyber-mint text-black px-8 py-3 font-orbitron font-black text-sm rounded-sm border border-black uppercase shadow-2xl tracking-widest z-20">
                        N3 OPERATOR_ID: 1042
                      </div>
                    </div>

                    <div className="mt-16 space-y-4">
                      <h1 className="font-orbitron font-black text-4xl md:text-5xl mb-2 tracking-tighter uppercase leading-none">
                        Vagner <span className="text-cyber-mint italic">Corrêa</span>
                      </h1>
                      <p className="font-mono text-cyber-mint/80 text-[11px] tracking-[0.5em] uppercase mb-10 block">
                        Especialista N3 em Microeletrônica & Serviços Especializados
                      </p>
                      
                      <div className="flex justify-center gap-5 pt-6">
                        <a href="https://linkedin.com/in/vagner-correa" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-sm glass border border-cyber-mint/30 flex items-center justify-center hover:bg-cyber-mint/20 hover:border-cyber-mint transition-all text-cyber-mint shadow-lg group" title="LinkedIn">
                          <Linkedin className="w-6 h-6 group-hover:scale-110 transition-transform" />
                        </a>
                        <a href="#" className="w-14 h-14 rounded-sm glass border border-cyber-mint/30 flex items-center justify-center hover:bg-cyber-mint/20 hover:border-cyber-mint transition-all text-cyber-mint shadow-lg group" title="GitHub">
                          <Github className="w-6 h-6 group-hover:scale-110 transition-transform" />
                        </a>
                        <a href="https://wa.me/5551986529520" className="px-8 py-4 rounded-sm glass border border-cyber-mint/30 flex items-center gap-3 font-orbitron font-bold text-[10px] hover:bg-cyber-mint/20 hover:border-cyber-mint transition-all text-cyber-mint uppercase tracking-widest shadow-lg group">
                          <Terminal className="w-5 h-5 group-hover:rotate-12 transition-transform" /> SSH_INIT
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="lg:col-span-7 space-y-12">
                    <div className="space-y-8">
                      <div className="flex items-center gap-6">
                        <div className="h-[2px] flex-grow bg-gradient-to-r from-transparent to-cyber-mint/40"></div>
                        <h2 className="font-orbitron font-black text-2xl text-white uppercase tracking-[0.3em] italic">Bio_Manifesto</h2>
                        <div className="h-[2px] flex-grow bg-gradient-to-l from-transparent to-cyber-mint/40"></div>
                      </div>
                      
                      <div className="space-y-6 text-gray-400 font-light leading-loose text-xl">
                        <p>
                          Atuando há mais de uma década na vanguarda da <span className="text-white font-bold italic">Assistência Técnica N3</span>, transformei falhas críticas em ativos de alta performance através de <span className="text-cyber-mint font-bold italic">serviços especializados</span>.
                        </p>
                        <p className="border-l-4 border-cyber-mint pl-8 italic bg-white/5 py-6 pr-6 rounded-r-sm">
                          "Minha missão na <span className="text-cyber-mint font-bold italic">Alpha InfoTecnologias</span> é erradicar o amadorismo sistêmico. Entregamos assistência técnica N3 para infraestruturas que não podem parar."
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10">
                        <div className="p-6 rounded-sm bg-white/[0.04] border border-white/5 flex items-start gap-5 hover:border-cyber-mint/50 transition-all hover:translate-y-[-5px] group">
                          <div className="p-3 bg-cyber-mint/10 rounded-sm">
                            <Cpu className="w-7 h-7 text-cyber-mint group-hover:animate-pulse" />
                          </div>
                          <div>
                            <h4 className="font-orbitron font-bold text-sm text-white uppercase mb-1">Advanced BGA</h4>
                            <p className="text-[11px] text-gray-500 font-mono uppercase tracking-tighter">Microelectronics Forensics & Reballing.</p>
                          </div>
                        </div>
                        <div className="p-6 rounded-sm bg-white/[0.04] border border-white/5 flex items-start gap-5 hover:border-cyber-cyan/50 transition-all hover:translate-y-[-5px] group">
                          <div className="p-3 bg-cyber-cyan/10 rounded-sm">
                            <Network className="w-7 h-7 text-cyber-cyan group-hover:animate-pulse" />
                          </div>
                          <div>
                            <h4 className="font-orbitron font-bold text-sm text-white uppercase mb-1">Infrastructure N3</h4>
                            <p className="text-[11px] text-gray-500 font-mono uppercase tracking-tighter">Enterprise Networking Specialist.</p>
                          </div>
                        </div>
                        <div className="p-6 rounded-sm bg-white/[0.04] border border-white/5 flex items-start gap-5 hover:border-cyber-pink/50 transition-all hover:translate-y-[-5px] group">
                          <div className="p-3 bg-cyber-pink/10 rounded-sm">
                            <Database className="w-7 h-7 text-cyber-pink group-hover:animate-pulse" />
                          </div>
                          <div>
                            <h4 className="font-orbitron font-bold text-sm text-white uppercase mb-1">Data Reconstruction</h4>
                            <p className="text-[11px] text-gray-500 font-mono uppercase tracking-tighter">N3 Recovery Operations & Forensic Restoration.</p>
                          </div>
                        </div>
                        <div className="p-6 rounded-sm bg-white/[0.04] border border-white/5 flex items-start gap-5 hover:border-cyber-mint/50 transition-all hover:translate-y-[-5px] group">
                          <div className="p-3 bg-cyber-mint/10 rounded-sm">
                            <Shield className="w-7 h-7 text-cyber-mint group-hover:animate-pulse" />
                          </div>
                          <div>
                            <h4 className="font-orbitron font-bold text-sm text-white uppercase mb-1">System Hardening</h4>
                            <p className="text-[11px] text-gray-500 font-mono uppercase tracking-tighter">Advanced Perimeter Defense & Cyber Security.</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-10 rounded-sm bg-cyber-mint/10 border border-cyber-mint/30 relative group overflow-hidden mt-12 shadow-2xl">
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-cyber-mint/40 animate-scanline pointer-events-none"></div>
                        <div className="absolute top-4 right-4 text-cyber-mint opacity-10 group-hover:opacity-100 transition-opacity">
                           <Award className="w-12 h-12" />
                        </div>
                        <p className="text-base font-mono text-cyber-mint leading-relaxed relative z-10 uppercase tracking-widest font-bold">
                          # ALPHA_OPERATIONAL_LOG:<br />
                          > SERVIÇOS ESPECIALIZADOS N3: ONLINE<br />
                          > PERFORMANCE SISTÊMICA: ÓTIMA<br />
                          > DISPONIBILIDADE DO OPERADOR: FULL
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
             </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BioPage;
