'use client';

import { motion } from 'framer-motion';

const timelineData = [
  { 
    year: '2022', 
    title: 'Foundations', 
    desc: 'ML & Automation Architect', 
    color: '#3b82f6' // Blue
  },
  { 
    year: '2023', 
    title: 'Specialization', 
    desc: 'Enterprise LLM Systems', 
    color: '#8b5cf6' // Purple
  },
  { 
    year: '2024', 
    title: 'Mentorship', 
    desc: 'Global AI Education', 
    color: '#f59e0b' // Amber
  },
  { 
    year: '2025', 
    title: 'Neural Lab', 
    desc: 'Autonomous Agent Hub', 
    color: '#10b981' // Emerald
  }
];

export default function Timeline() {
  return (
    <div className="max-w-6xl mx-auto py-24 px-6 overflow-visible">
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-16 md:gap-0">
        
        {/* The Smooth Continuous Rail */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent hidden md:block -translate-y-1/2" />
        
        {timelineData.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="relative flex-1 group w-full md:w-auto"
          >
            {/* Center Glowing Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:block">
              <div className="relative">
                <motion.div 
                  whileHover={{ scale: 1.8 }}
                  className="w-4 h-4 rounded-full bg-navy-black border-2 border-white/20 transition-all duration-700 group-hover:border-[currentColor] group-hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                  style={{ color: item.color }}
                />
                <div 
                  className="absolute inset-0 rounded-full blur-md opacity-0 group-hover:opacity-40 transition-opacity duration-700" 
                  style={{ backgroundColor: item.color }} 
                />
              </div>
            </div>

            {/* Floating Content Card */}
            <motion.div 
              whileHover={{ y: i % 2 === 0 ? -10 : 10 }}
              className={`relative z-10 p-10 glass-card rounded-[3rem] border-white/5 bg-white/[0.01] hover:bg-white/[0.03] backdrop-blur-3xl transition-all duration-1000 text-center
                ${i % 2 === 0 ? 'md:-translate-y-28' : 'md:translate-y-28'}`}
            >
              {/* Year Label */}
              <div className="mb-6">
                <span 
                  className="text-[10px] font-black tracking-[0.5em] uppercase opacity-40 group-hover:opacity-100 transition-all duration-700" 
                  style={{ color: item.color }}
                >
                  {item.year}
                </span>
              </div>
              
              <h4 className="text-white font-black text-2xl mb-4 tracking-tighter group-hover:tracking-normal transition-all duration-700">
                {item.title}
              </h4>
              
              <p className="text-slate-500 text-sm font-extralight leading-relaxed max-w-[200px] mx-auto">
                {item.desc}
              </p>

              {/* Accent Dot */}
              <div className="mt-8 flex justify-center">
                <div 
                  className="w-1.5 h-1.5 rounded-full opacity-10 group-hover:opacity-100 group-hover:scale-150 transition-all duration-700" 
                  style={{ backgroundColor: item.color }} 
                />
              </div>
            </motion.div>

            {/* Elegant Connector Vertical Line */}
            <div 
              className={`absolute left-1/2 -translate-x-1/2 w-px h-32 hidden md:block transition-all duration-1000
                ${i % 2 === 0 ? 'top-1/2 bg-gradient-to-b from-white/10 to-transparent' : 'bottom-1/2 bg-gradient-to-t from-white/10 to-transparent'}`} 
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
