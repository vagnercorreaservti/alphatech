
import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Arsenal from '../components/Arsenal';
import Services from '../components/Services';
import Wiki from '../components/Wiki';
import Cases from '../components/Cases';
import Footer from '../components/Footer';
// Added missing Cpu icon to the imports from lucide-react
import { AlertTriangle, ArrowRight, Shield, Zap, Cpu } from 'lucide-react';

const LandingPage: React.FC = () => {
  useEffect(() => {
    // Reveal effects can be added here
  }, []);

  return (
    <main className="relative">
      <Navbar />
      
      <Hero />

      {/* Manifesto Section */}
      <section id="manifesto" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="glass p-12 md:p-24 rounded-[4rem] border border-cyber-mint/20 relative shadow-[0_0_80px_rgba(0,255,159,0.03)]">
            <div className="absolute top-0 right-0 p-12 pointer-events-none">
               <Shield className="w-24 h-24 text-cyber-mint opacity-5" />
            </div>

            <div className="max-w-5xl mx-auto text-center">
              <span className="font-orbitron font-bold text-cyber-mint text-xs tracking-[0.5em] uppercase mb-8 block">N3 CORE MANIFESTO</span>
              <h2 className="font-orbitron font-black text-3xl md:text-6xl mb-12 leading-tight uppercase tracking-tighter">
                MUITOS ENTREGAM SUPORTE.<br />
                NÓS PROJETAMOS <span className="text-cyber-mint italic underline decoration-cyber-mint/30">SERVIÇOS ESPECIALIZADOS</span>.
              </h2>
              
              <div className="space-y-8 text-gray-400 text-xl md:text-2xl font-light leading-relaxed mb-20 max-w-4xl mx-auto">
                <p>
                  A Alpha InfoTecnologias opera no vácuo onde o suporte convencional falha. Quando sua operação exige 100% de uptime, você não busca um técnico; você exige <span className="text-white font-bold italic">Assistência Técnica N3</span>.
                </p>
                <div className="relative inline-block py-6 px-10 glass border-cyber-mint/10 rounded-sm">
                   <div className="absolute -top-3 left-4 px-2 bg-cyber-black font-mono text-[10px] text-cyber-mint uppercase tracking-widest">Operator Statement</div>
                   <p className="italic text-cyber-mint font-normal text-glow-mint leading-relaxed">
                     "Eu não troco placas, eu reconstruo o silício. Eu não apenas instalo redes, eu projeto serviços especializados em infraestrutura de missão crítica resiliente."
                   </p>
                </div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-[0.4em] border-t border-white/5 pt-8 inline-block">
                  — VAGNER CORRÊA, ANALISTA N3 SÊNIOR
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
                 <div className="p-10 rounded-sm bg-cyber-mint/[0.02] border border-white/5 hover:border-cyber-mint/40 transition-all group relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-cyber-mint scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
                    <Zap className="w-8 h-8 text-cyber-mint mb-6 opacity-40 group-hover:opacity-100 transition-opacity" />
                    <h4 className="font-orbitron font-black text-cyber-mint mb-4 uppercase text-lg group-hover:text-white transition-colors">Visão Forense</h4>
                    <p className="text-sm text-gray-400 font-light leading-relaxed">Recuperação de dados e análise estrutural profunda com precisão laboratorial N3. Garantimos a integridade do seu DNA digital.</p>
                 </div>
                 <div className="p-10 rounded-sm bg-cyber-cyan/[0.02] border border-white/5 hover:border-cyber-cyan/40 transition-all group relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-cyber-cyan scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
                    <Cpu className="w-8 h-8 text-cyber-cyan mb-6 opacity-40 group-hover:opacity-100 transition-opacity" />
                    <h4 className="font-orbitron font-black text-cyber-cyan mb-4 uppercase text-lg group-hover:text-white transition-colors">Serviços Especializados</h4>
                    <p className="text-sm text-gray-400 font-light leading-relaxed">Projetos estruturados de escala N3 que eliminam pontos únicos de falha, blindando sua infraestrutura contra interrupções.</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Arsenal />

      {/* Security Alert Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-cyber-mint via-cyber-cyan to-cyber-purple rounded-sm blur opacity-10 group-hover:opacity-30 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass p-12 md:p-20 rounded-sm border border-cyber-mint/30 flex flex-col md:flex-row items-center gap-16 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-cyber-mint/20 animate-scanline"></div>
              <div className="w-28 h-28 rounded-full bg-cyber-mint/10 border border-cyber-mint/30 flex items-center justify-center flex-shrink-0 animate-glow-pulse shadow-[0_0_30px_rgba(0,255,159,0.2)]">
                <AlertTriangle className="w-14 h-14 text-cyber-mint" />
              </div>
              <div className="relative z-10">
                <h3 className="font-orbitron font-black text-3xl text-cyber-mint mb-6 uppercase tracking-tighter">ALERTA DE SEGURANÇA N3</h3>
                <p className="text-gray-300 font-light text-xl mb-10 leading-relaxed max-w-4xl">
                  80% das falhas catastróficas são resultado de negligência preventiva ou ausência de <span className="text-cyber-mint font-bold italic">serviços especializados</span> de redundância. Não permita que o amadorismo comprometa seu faturamento. 
                  <strong className="text-white block mt-4 text-glow-mint">A estabilidade é um investimento, não um custo.</strong>
                </p>
                <a href="https://wa.me/5551986529520" className="inline-flex items-center gap-4 font-orbitron font-black text-cyber-mint hover:text-white transition-all group bg-cyber-mint/10 px-8 py-4 rounded-sm border border-cyber-mint/20 hover:bg-cyber-mint/20">
                  DIAGNÓSTICO N3 IMEDIATO <ArrowRight className="w-5 h-5 group-hover:translate-x-3 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Feedback Marquee */}
      <div className="py-16 overflow-hidden bg-white/[0.03] border-y border-white/10 shadow-[inset_0_0_50px_rgba(0,0,0,0.5)]">
        <div className="flex animate-marquee gap-20 whitespace-nowrap">
           {[...Array(5)].map((_, i) => (
             <div key={i} className="flex gap-20 items-center">
               <span className="text-gray-500 font-mono text-[10px] uppercase tracking-[0.4em] italic">"Alpha resolveu falhas críticas em tempo recorde." - CEO LOGÍSTICA</span>
               <div className="w-1 h-1 rounded-full bg-cyber-mint"></div>
               <span className="text-cyber-mint font-mono text-[10px] uppercase tracking-[0.4em] italic">"Assistência N3 impecável: do silício ao rack." - CTO FINTECH</span>
               <div className="w-1 h-1 rounded-full bg-cyber-cyan"></div>
               <span className="text-gray-500 font-mono text-[10px] uppercase tracking-[0.4em] italic">"Serviços especializados que blindam a operação." - OP. VAREJO</span>
               <div className="w-1 h-1 rounded-full bg-cyber-mint"></div>
             </div>
           ))}
        </div>
      </div>

      <Services />

      <Wiki />

      <Cases />

      {/* CTA Section */}
      <section id="contact" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-cyber-mint opacity-100 z-0"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-cyber-mint to-cyber-cyan opacity-50 z-10"></div>
        <div className="container mx-auto px-6 relative z-20 text-center">
          <h2 className="font-orbitron font-black text-5xl md:text-8xl text-black mb-10 leading-tight tracking-tighter uppercase italic">
            CONTATO N3 <br />
            PARA MISSÃO CRÍTICA
          </h2>
          <p className="text-black/80 font-bold mb-16 max-w-2xl mx-auto uppercase tracking-[0.3em] text-sm leading-loose">
            Inicie agora a transição para uma infraestrutura inquebrável com nossos serviços especializados em Assistência Técnica N3.
          </p>
          <a 
            href="https://wa.me/5551986529520" 
            className="inline-block px-16 py-8 bg-black text-cyber-mint font-orbitron font-black rounded-sm hover:scale-110 transition-transform shadow-[0_0_60px_rgba(0,0,0,0.4)] uppercase tracking-[0.2em] text-lg"
          >
            ACTIVAR OPERAÇÃO N3
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default LandingPage;
