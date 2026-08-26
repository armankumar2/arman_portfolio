'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Typed from 'typed.js';
import { ChevronDown, ArrowRight, Play } from 'lucide-react';

import FloatingShapes from '@/components/FloatingShapes';
import Counter from './Counter';
import FloatingTools from './FloatingTools';

export default function Hero() {
  const el = useRef(null);
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.8]);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: [
        'Neural Architectures.',
        'Autonomous Agents.',
        'Cognitive Workflows.',
        'The Future of Work.',
      ],
      typeSpeed: 40,
      backSpeed: 20,
      loop: true,
      backDelay: 2000,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <section id="home" className="relative min-h-[110vh] flex items-center justify-center overflow-hidden bg-[#020617] pt-20">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <FloatingShapes />
        <FloatingTools />
      </motion.div>
      
      {/* High-End Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          style={{ scale, opacity }}
          className="flex flex-col items-center text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-3xl mb-12 shadow-[0_0_30px_rgba(255,255,255,0.05)]"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-white/60 text-[10px] font-black uppercase tracking-[0.5em]">The AI Frontier is Here</span>
            </motion.div>
            
            <h1 className="text-[11vw] md:text-[13vw] font-black tracking-tight text-white mb-8 leading-[0.8] tracking-tighter">
              <span className="inline-block hover:scale-[1.02] transition-transform duration-500">I ENGINEER</span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-white to-neon-blue drop-shadow-[0_0_50px_rgba(139,92,246,0.3)]">INTELLIGENCE.</span>
            </h1>

            <div className="max-w-4xl mx-auto">
              <p className="text-2xl md:text-5xl text-slate-400 font-extralight leading-[1.1] mb-16 tracking-tight">
                Architecting <span className="text-white font-medium">Digital Consciousness</span> <br className="hidden md:block" />
                through <span ref={el} className="text-white font-bold italic underline decoration-neon-purple decoration-4 underline-offset-8"></span>
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-12">
              <button className="group relative px-16 py-6 rounded-2xl bg-white text-navy-black text-xl font-black shadow-[0_0_60px_rgba(255,255,255,0.2)] hover:scale-105 transition-all duration-700 overflow-hidden uppercase tracking-widest">
                <span className="relative z-10 flex items-center">
                  Start Mastery <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform" size={28} />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/30 to-neon-blue/30 transform translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
              </button>
              
              <button className="flex items-center space-x-6 px-12 py-6 rounded-2xl border border-white/10 glass-card hover:bg-white/[0.03] transition-all duration-700 group backdrop-blur-2xl">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-all duration-700 border border-white/5 group-hover:border-white/20">
                  <Play className="text-white fill-white" size={24} />
                </div>
                <span className="text-white font-black text-2xl tracking-tighter uppercase">Showreel 2026</span>
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 2 }}
          style={{ y: y2 }}
          className="mt-32 w-full max-w-6xl mx-auto flex flex-wrap justify-between items-center px-12 py-10 rounded-[3rem] border border-white/5 bg-white/[0.01] backdrop-blur-sm relative z-20"
        >
          {[
            { label: 'Neural Models', value: 50, suffix: '+' },
            { label: 'Students Global', value: 5000, suffix: '+' },
            { label: 'Workshops Led', value: 25, suffix: '+' },
            { label: 'Years in AI', value: 8, suffix: '+' },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-start px-8 border-l border-white/5 first:border-0">
              <div className="text-4xl md:text-5xl font-black text-white mb-2 tabular-nums tracking-tighter">
                <Counter value={stat.value} />{stat.suffix}
              </div>
              <div className="text-[10px] text-slate-500 font-black uppercase tracking-[0.4em]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Floating Corner Decor */}
      <div className="absolute bottom-12 left-12 hidden lg:block opacity-20 hover:opacity-50 transition-opacity">
        <div className="text-[8px] font-mono text-white leading-relaxed">
          [ SYSTEM INITIALIZED ] <br />
          MODEL: ARMAN_CORE_V2 <br />
          LATENCY: 14MS <br />
          STATUS: OPTIMIZED
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 cursor-pointer"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
