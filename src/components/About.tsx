'use client';

import { motion } from 'framer-motion';
import { Target, Cpu, BookOpen } from 'lucide-react';
import { SplineScene } from '@/components/ui/splite';
import Timeline from './Timeline';

const bentoItems = [
  {
    title: 'AI Strategy',
    content: 'Custom automation and strategic implementation.',
    icon: <Target className="text-neon-purple" />,
    className: 'md:col-span-1',
  },
  {
    title: 'Modern Stack',
    content: 'Python, Next.js, and multi-agent frameworks.',
    icon: <Cpu className="text-neon-blue" />,
    className: 'md:col-span-1',
  },
  {
    title: 'Mentorship',
    content: 'Structured AI curriculum for future engineers.',
    icon: <BookOpen className="text-white" />,
    className: 'md:col-span-1',
  },
];

export default function About() {
  return (
    <section id="about" className="py-40 relative overflow-hidden bg-[#020617]">
      <div className="absolute inset-0 grid-pattern opacity-[0.05]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-24 items-center mb-32">
          
          {/* Left: Content & Vision */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-neon-blue"></div>
                <span className="text-neon-blue text-xs font-black uppercase tracking-[0.4em]">The Architect</span>
              </div>
              
              <h2 className="text-6xl md:text-8xl font-black text-white mb-10 leading-[0.9] tracking-tighter">
                Engineering <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-white to-neon-blue">Intelligent</span> Flow.
              </h2>
              
              <p className="text-2xl text-slate-400 font-extralight leading-relaxed mb-12">
                I am Arman K., an AI Engineer and Digital Architect. My mission is to translate 
                the complexity of neural systems into elegant, high-impact business outcomes.
              </p>
              
              <div className="flex flex-wrap gap-6 mb-16 relative">
                <button className="px-10 py-5 rounded-2xl bg-white text-navy-black font-black uppercase tracking-widest text-sm shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:scale-105 transition-all duration-500">
                  Mission Statement
                </button>
                <button className="px-10 py-5 rounded-2xl border border-white/10 glass-card text-white font-black uppercase tracking-widest text-sm hover:bg-white/5 transition-all">
                  Full Dossier
                </button>

                {/* Robot contained in a better-framed stylized preview box */}
                <div className="mt-12 relative w-full max-w-[380px] aspect-square rounded-[3rem] overflow-hidden border border-white/10 glass-card bg-black/20 hidden lg:block group/robo">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 via-transparent to-neon-blue/20 opacity-0 group-hover/robo:opacity-100 transition-opacity duration-1000" />
                  
                  <SplineScene 
                    scene="https://prod.spline.design/8XnouLjpykrspFhT/scene.splinecode"
                    className="w-full h-full"
                  />

                  {/* Corner Label */}
                  <div className="absolute top-6 left-6 px-3 py-1 rounded-full border border-white/10 bg-black/40 backdrop-blur-md z-30">
                    <span className="text-[8px] font-black text-white/40 uppercase tracking-[0.2em]">Neural Unit 01</span>
                  </div>

                  {/* Decorative border glow */}
                  <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-20 group-hover/robo:opacity-100 transition-opacity" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Massive Profile Card */}
          <div className="lg:w-1/2 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, type: "spring", bounce: 0.4 }}
              className="relative z-10"
            >
              <div className="glass-card p-6 rounded-[4rem] shadow-2xl relative group overflow-hidden border border-white/10">
                <div className="aspect-[4/5] rounded-[3.5rem] bg-slate-900 relative overflow-hidden">
                  <img 
                    src="/profilepic.jpg" 
                    alt="Arman K." 
                    className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-black via-navy-black/20 to-transparent"></div>
                  
                  <div className="absolute bottom-12 left-12 right-12 z-20">
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div className="text-4xl font-black text-white mb-2 tracking-tighter">Arman K.</div>
                      <div className="text-neon-blue text-sm uppercase tracking-[0.3em] font-black">AI Architect & Lead Mentor</div>
                    </motion.div>
                  </div>
                </div>

                {/* Glass Reflection Layer */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              </div>
              
              {/* Floating Status Badges */}
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-12 -right-8 glass-card px-8 py-5 rounded-3xl shadow-neon-purple z-20 border-neon-purple/20 backdrop-blur-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                  <div className="text-xs font-black text-white tracking-widest uppercase">Open for Innovation</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-10 -left-12 glass-card px-8 py-5 rounded-3xl shadow-neon-blue z-20 border-neon-blue/20 backdrop-blur-2xl"
              >
                <div className="text-neon-blue text-xs font-black tracking-widest uppercase mb-1">Neural Node Status</div>
                <div className="text-white text-sm font-bold">OPTIMIZED (v4.2)</div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
          {bentoItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`glass-card p-12 rounded-[3.5rem] group hover:bg-white/[0.02] transition-all duration-700 border-white/5 hover:border-white/20 relative overflow-hidden ${item.className}`}
            >
              <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mb-10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 text-white group-hover:text-neon-purple shadow-inner">
                {item.icon}
              </div>
              <h3 className="text-3xl font-black text-white mb-6 tracking-tighter">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed text-xl font-extralight">{item.content}</p>
            </motion.div>
          ))}
        </div>

        <div className="pt-32 border-t border-white/5 text-center">
          <h3 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-16 leading-none opacity-40">CHRONOLOGY.</h3>
          <Timeline />
        </div>
      </div>
    </section>
  );
}
