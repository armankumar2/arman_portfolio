'use client'

import { motion } from "framer-motion";
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
 
export function SplineSceneBasic() {
  return (
    <Card className="w-full h-[800px] bg-black/[0.96] relative overflow-hidden border-white/10 rounded-[4rem] group">
      <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 via-transparent to-neon-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      
      <div className="flex flex-col md:flex-row h-full">
        {/* Left content */}
        <div className="flex-1 p-16 relative z-10 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 tracking-tighter leading-none mb-8">
              Neural <br /> Assistant
            </h1>
            <p className="text-slate-400 max-w-lg text-xl font-extralight leading-relaxed">
              Meet the next generation of AI interaction. Our autonomous robot 
              assistant utilizes advanced neural architectures to provide 
              real-time cognitive support and automation.
            </p>
          </motion.div>
        </div>

        {/* Right content */}
        <div className="flex-1 relative h-full">
          <SplineScene 
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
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

