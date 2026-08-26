'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X, ArrowUpRight, Zap } from 'lucide-react';
import ScrollProgress from './ScrollProgress';
import Magnetic from './Magnetic';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Lab', href: '#lab' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <ScrollProgress />
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${scrolled ? 'py-4' : 'py-8'}`}>
        <div className="container mx-auto px-6">
          <div className={`mx-auto max-w-7xl px-8 py-3 flex items-center justify-between transition-all duration-700 rounded-full border border-white/0 ${scrolled ? 'glass-navbar border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] scale-[0.98]' : ''}`}>
            {/* Logo / Brand */}
            <Link href="/" className="flex items-center space-x-4 group">
              <div className="relative w-12 h-12 rounded-full border border-white/20 overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-110">
                <img src="/profilepic.jpg" alt="Arman K." className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-neon-purple/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tighter text-white group-hover:neon-text-purple transition-all">
                  ARMAN<span className="text-neon-blue">.K</span>
                </span>
                <span className="text-[8px] text-white/40 font-black uppercase tracking-[0.4em]">Neural Architect</span>
              </div>
            </Link>

            {/* Center Links (Hidden on mobile) */}
            <div className="hidden lg:flex items-center gap-1 bg-white/[0.03] p-1 rounded-full border border-white/5 backdrop-blur-xl">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className="relative text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-white px-6 py-2.5 rounded-full transition-all group/link overflow-hidden"
                >
                  <span className="relative z-10">{link.name}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-neon-purple origin-left scale-x-0 group-hover/link:scale-x-100 transition-transform" 
                  />
                </Link>
              ))}
            </div>

            {/* Action Button */}
            <div className="hidden lg:flex items-center gap-6">
              <Magnetic>
                <button className="group relative bg-white text-navy-black px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.15)]">
                  <span className="relative z-10 flex items-center">
                    Start Uplink <Zap className="ml-2 fill-current" size={12} />
                  </span>
                </button>
              </Magnetic>
            </div>

            {/* Mobile Toggle */}
            <div className="lg:hidden">
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-white border-white/10"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="lg:hidden absolute top-24 left-6 right-6 p-8 glass-navbar border border-white/10 rounded-[2.5rem] shadow-2xl z-50 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/10 to-transparent opacity-30 pointer-events-none"></div>
              <div className="flex flex-col space-y-4 relative z-10">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-black text-white/60 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-8 border-t border-white/5">
                  <button className="w-full bg-white text-navy-black py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl">
                    Connect Now
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
