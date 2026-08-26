'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <Link href="/" className="text-2xl font-black text-white mb-2 inline-block">
              ARMAN<span className="text-neon-blue">.K</span>
            </Link>
            <p className="text-slate-500 text-sm">
              © 2026 Arman K. Built with passion for the AI Era.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex gap-8 text-sm font-bold text-slate-400">
            <Link href="#home" className="hover:text-white transition-colors">Home</Link>
            <Link href="#projects" className="hover:text-white transition-colors">Projects</Link>
            <Link href="#skills" className="hover:text-white transition-colors">Skills</Link>
            <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
          </div>

          {/* Back to top */}
          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-white hover:shadow-neon-purple transition-all group"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Bottom Decorative Line */}
        <div className="mt-12 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-neon-blue/5 blur-[100px] -z-10"></div>
    </footer>
  );
}
