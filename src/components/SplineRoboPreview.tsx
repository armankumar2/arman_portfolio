'use client'

import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import { motion } from "framer-motion";
import Image from "next/image";

export function SplineRobotShowcase() {
  return (
    <Card className="w-full h-[800px] bg-black/[0.96] relative overflow-hidden border-white/10 rounded-[4rem] group">
      {/* Background Gradient from the original project */}
      <div className="absolute top-0 right-0 w-full h-full opacity-30 pointer-events-none z-0">
        <Image 
          src="/images/gradient.png" 
          alt="Gradient Background" 
          fill
          className="object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 via-transparent to-neon-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      
      <div className="flex flex-col md:flex-row h-full relative z-10">
        {/* Left content */}
        <div className="flex-1 p-16 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-3xl mb-8">
              <span className="text-white/60 text-[10px] font-black uppercase tracking-[0.5em]">Introducing 🔮</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 tracking-tighter leading-none mb-8">
              Email for <br /> Developers
            </h1>
            
            <p className="text-slate-400 max-w-lg text-xl font-extralight leading-relaxed mb-12">
              The best way to reach users beyond spam folders and deliver
              transactional and marketing emails at scale.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 rounded-xl bg-white text-navy-black font-black uppercase tracking-widest text-[10px] shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:scale-105 transition-all duration-500">
                Documentation &gt;
              </button>
              <button className="px-8 py-4 rounded-xl border border-white/10 glass-card text-white font-black uppercase tracking-widest text-[10px] hover:bg-white/5 transition-all">
                Get started &gt;
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right content */}
        <div className="flex-1 relative h-full">
          <SplineScene 
            scene="https://prod.spline.design/8XnouLjpykrspFhT/scene.splinecode"
            className="w-full h-full"
          />
          {/* Advanced Blending Overlays */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black via-transparent to-transparent z-20" />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black via-transparent to-transparent z-20" />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/50 via-transparent to-transparent z-20" />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/20 via-transparent to-transparent z-20" />
        </div>
      </div>
      
      {/* Decorative border glow */}
      <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-50" />
    </Card>
  )
}
