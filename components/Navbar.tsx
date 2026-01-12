
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cpu, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Assistência N3', href: '#services' },
    { name: 'Arsenal', href: '#arsenal' },
    { name: 'Manifesto', href: '#manifesto' },
    { name: 'Wiki', href: '#wiki' },
  ];

  const scrollTo = (id: string) => {
    if (location.pathname !== '/') {
      window.location.href = `/${id}`;
      return;
    }
    const el = document.querySelector(id);
    if (el) {
      const offset = 80;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - offset, behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass py-2 shadow-[0_0_40px_rgba(0,0,0,0.6)] border-b border-cyber-mint/30' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => scrollTo('#home')}
        >
          <div className="w-12 h-12 rounded bg-cyber-mint/5 border border-cyber-mint/30 flex items-center justify-center group-hover:bg-cyber-mint/20 transition-all group-hover:shadow-[0_0_20px_rgba(0,255,159,0.4)]">
            <Cpu className="w-7 h-7 text-cyber-mint" />
          </div>
          <div className="flex flex-col">
            <span className="font-orbitron font-black text-xl tracking-tighter text-white leading-none">
              ALPHA <span className="text-cyber-mint">INFO</span>
            </span>
            <span className="text-[8px] font-mono tracking-[0.4em] text-cyber-mint opacity-70 uppercase">Serviços Especializados N3</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.href)}
              className="text-[10px] font-mono font-bold text-gray-400 hover:text-cyber-mint tracking-[0.2em] transition-all uppercase relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyber-mint transition-all group-hover:w-full shadow-[0_0_10px_rgba(0,255,159,0.8)]"></span>
            </button>
          ))}
          <div className="h-6 w-px bg-white/10"></div>
          <Link 
            to="/bio" 
            className="flex items-center gap-2 text-cyber-mint font-orbitron font-bold text-[10px] hover:text-white transition-all uppercase tracking-widest border border-cyber-mint/40 px-5 py-2 rounded-sm bg-cyber-mint/5 hover:bg-cyber-mint/20"
          >
            BIO PAGE
          </Link>
          <a 
            href="https://wa.me/5551986529520" 
            className="px-6 py-2.5 bg-cyber-mint text-black font-orbitron font-black text-[10px] hover:scale-105 transition-transform shadow-[0_0_25px_rgba(0,255,159,0.35)] rounded-sm uppercase tracking-widest"
          >
            CONTATO DIRETO N3
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-cyber-mint p-2 rounded-lg bg-white/5" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden glass absolute top-full left-0 w-full p-8 flex flex-col gap-8 animate-in slide-in-from-top duration-300 border-b border-cyber-mint/30 shadow-2xl">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.href)}
              className="text-left font-orbitron font-bold text-lg text-gray-300 hover:text-cyber-mint transition-colors border-l-2 border-transparent hover:border-cyber-mint pl-4"
            >
              {link.name}
            </button>
          ))}
          <Link to="/bio" onClick={() => setIsMenuOpen(false)} className="font-orbitron font-bold text-cyber-mint pl-4 border-l-2 border-cyber-mint">BIO PROFISSIONAL</Link>
          <a 
            href="https://wa.me/5551986529520" 
            className="block text-center px-6 py-5 bg-cyber-mint text-black font-orbitron font-black text-sm rounded-sm"
          >
            FALAR COM ESPECIALISTA
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
