'use client';

import React, { useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'CTO @ Innovate India',
    content: "Arman's AI strategies helped us automate 60% of our backend operations. Truly a visionary architect who understands Indian market dynamics.",
    avatar: 'RS',
    glow: 'rgba(139, 92, 246, 0.3)'
  },
  {
    name: 'Anjali Gupta',
    role: 'AI Researcher',
    content: "One of the best mentors in the AI space. His Python for AI curriculum is comprehensive, industry-focused, and perfectly simplified for any student.",
    avatar: 'AG',
    glow: 'rgba(59, 130, 246, 0.3)'
  },
  {
    name: 'Vikram Malhotra',
    role: 'Founder @ DataScale',
    content: "The level of technical depth Arman brings to multi-agent systems is exceptional. A reliable technical partner for any high-growth startup.",
    avatar: 'VM',
    glow: 'rgba(16, 185, 129, 0.3)'
  },
  {
    name: 'Priya Verma',
    role: 'Product Manager',
    content: "Seamless integration of AI tools. Arman helped us build a future-ready product with great efficiency and a stunning attention to UI detail.",
    avatar: 'PV',
    glow: 'rgba(245, 158, 11, 0.3)'
  }
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' }, [Autoplay({ delay: 5000 })]);

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="testimonials" className="py-40 relative overflow-hidden bg-[#020617]">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.03)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-6"
            >
              <Sparkles className="text-neon-blue" size={16} />
              <span className="text-white text-[10px] font-black uppercase tracking-[0.5em]">Success Stories</span>
            </motion.div>
            <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none">
              Trusted <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">Voices.</span>
            </h2>
          </div>

          <div className="flex gap-6">
            <button onClick={scrollPrev} className="w-16 h-16 rounded-2xl border border-white/5 flex items-center justify-center text-white hover:bg-white/5 hover:border-white/20 transition-all duration-500 group">
              <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button onClick={scrollNext} className="w-16 h-16 rounded-2xl border border-white/5 flex items-center justify-center text-white hover:bg-white/5 hover:border-white/20 transition-all duration-500 group">
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden cursor-grab active:cursor-grabbing px-4" ref={emblaRef}>
          <div className="flex -ml-8">
            {testimonials.map((item, i) => (
              <div key={i} className="flex-[0_0_100%] md:flex-[0_0_45%] lg:flex-[0_0_33.333%] min-w-0 pl-8 pb-20">
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="relative h-full glass-card p-12 rounded-[3.5rem] border-white/5 transition-all duration-700 bg-white/[0.01] hover:bg-white/[0.03] group backdrop-blur-3xl flex flex-col shadow-2xl"
                >
                  <div className="absolute top-10 right-12 text-white/[0.03] group-hover:text-white/[0.08] transition-colors duration-700 transform group-hover:scale-110">
                    <Quote size={100} />
                  </div>

                  <div className="flex gap-1 mb-10">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={16} className="text-yellow-500 fill-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
                    ))}
                  </div>

                  <p className="text-slate-300 text-xl font-light leading-relaxed mb-12 flex-1 relative z-10">
                    "{item.content}"
                  </p>

                  <div className="flex items-center gap-6 pt-10 border-t border-white/5 relative z-10">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center font-black text-white text-xl border border-white/10 shadow-xl group-hover:rotate-6 transition-transform duration-500">
                        {item.avatar}
                      </div>
                      <div 
                        className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                        style={{ backgroundColor: item.glow }}
                      ></div>
                    </div>
                    <div>
                      <div className="text-white font-black text-lg tracking-tight">{item.name}</div>
                      <div className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">{item.role}</div>
                    </div>
                  </div>
                  
                  {/* Decorative Glow */}
                  <div 
                    className="absolute bottom-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ background: `linear-gradient(90deg, transparent, ${item.glow}, transparent)` }}
                  ></div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
