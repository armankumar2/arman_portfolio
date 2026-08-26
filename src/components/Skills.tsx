'use client';

import { motion } from 'framer-motion';

const skills = [
  { name: 'ChatGPT', image: '/assets/tools/chatgpt.png', color: 'rgba(16, 163, 127, 0.5)', slug: 'openai' },
  { name: 'Gemini', image: '/assets/tools/gemini.png', color: 'rgba(59, 130, 246, 0.5)', slug: 'googlegemini' },
  { name: 'Claude', image: '/assets/tools/claude.png', color: 'rgba(217, 119, 87, 0.5)', slug: 'anthropic' },
  { name: 'Perplexity', image: '/assets/tools/perplexity.png', color: 'rgba(34, 211, 238, 0.5)', slug: 'perplexity' },
  { name: 'Midjourney', image: '/assets/tools/midjourney.png', color: 'rgba(139, 92, 246, 0.5)', slug: 'midjourney' },
  { name: 'HuggingFace', image: '/assets/tools/huggingface.png', color: 'rgba(255, 214, 0, 0.5)', slug: 'huggingface' },
  { name: 'LangChain', image: '/assets/tools/langchain.png', color: 'rgba(52, 211, 153, 0.5)', slug: 'langchain' },
  { name: 'Python', image: '/assets/tools/python.png', color: 'rgba(55, 118, 171, 0.5)', slug: 'python' },
  { name: 'PyTorch', image: '/assets/tools/pytorch.png', color: 'rgba(238, 83, 59, 0.5)', slug: 'pytorch' },
  { name: 'TensorFlow', image: '/assets/tools/tensorflow.png', color: 'rgba(255, 111, 0, 0.5)', slug: 'tensorflow' },
  { name: 'Next.js', image: '/assets/tools/nextjs.png', color: 'rgba(255, 255, 255, 0.5)', slug: 'nextdotjs' },
  { name: 'React', image: '/assets/tools/react.png', color: 'rgba(97, 218, 251, 0.5)', slug: 'react' },
  { name: 'TypeScript', image: '/assets/tools/typescript.png', color: 'rgba(49, 120, 198, 0.5)', slug: 'typescript' },
  { name: 'MongoDB', image: '/assets/tools/mongodb.png', color: 'rgba(71, 162, 72, 0.5)', slug: 'mongodb' },
  { name: 'Supabase', image: '/assets/tools/supabase.png', color: 'rgba(62, 207, 142, 0.5)', slug: 'supabase' },
  { name: 'NVIDIA', image: '/assets/tools/nvidia.png', color: 'rgba(118, 185, 0, 0.5)', slug: 'nvidia' },
  { name: 'Vercel', image: '/assets/tools/vercel.png', color: 'rgba(255, 255, 255, 0.5)', slug: 'vercel' },
  { name: 'Figma', image: '/assets/tools/figma.png', color: 'rgba(242, 78, 30, 0.5)', slug: 'figma' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-[#020617] overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 mb-24 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-8"
          >
            <span className="text-neon-purple text-xs font-black uppercase tracking-[0.5em]">The AI Arsenal</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-9xl font-black text-white mb-10 tracking-tighter leading-[0.85]"
          >
            Mastering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">Intelligence.</span>
          </motion.h2>
          
          <p className="text-slate-400 text-2xl font-extralight leading-relaxed max-w-2xl">
            Driving the next wave of automation with the world's most powerful 
            generative tools and neural architectures.
          </p>
        </div>
      </div>

      {/* Elegant Infinite Marquee */}
      <div className="relative py-12 flex flex-col gap-8">
        <Marquee items={skills.slice(0, 9)} direction="left" />
        <Marquee items={skills.slice(9)} direction="right" />
      </div>

      {/* High-End Bento Grid Reveal */}
      <div className="container mx-auto px-6 mt-40 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative glass-card p-8 rounded-[2.5rem] flex flex-col items-center justify-center border-white/5 hover:border-white/20 transition-all duration-700 overflow-hidden cursor-crosshair"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative w-14 h-14 mb-6 transform group-hover:scale-110 transition-transform duration-500">
                <img 
                  src={skill.image} 
                  alt={skill.name} 
                  className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-700"
                  onError={(e) => {
                    (e.target as any).src = `https://cdn.simpleicons.org/${skill.slug}`;
                  }}
                />
              </div>
              
              <h4 className="text-slate-500 group-hover:text-white font-black text-xs uppercase tracking-widest transition-colors text-center">{skill.name}</h4>
              
              {/* Brand Glow Effect */}
              <div 
                className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-20 h-20 blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700"
                style={{ backgroundColor: skill.color }}
              ></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee({ items, direction }: { items: any[], direction: 'left' | 'right' }) {
  return (
    <div className="flex overflow-hidden">
      <motion.div
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex gap-8 px-4"
      >
        {[...items, ...items, ...items].map((item, i) => (
          <div
            key={i}
            className="flex items-center space-x-8 glass-card px-16 py-8 rounded-full border border-white/5 hover:border-white/20 transition-all duration-700 hover:bg-white/[0.03] group backdrop-blur-3xl"
          >
            <div className="w-10 h-10 relative group-hover:rotate-12 transition-transform duration-500">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-contain filter grayscale group-hover:grayscale-0"
                onError={(e) => {
                  (e.target as any).src = `https://cdn.simpleicons.org/${item.slug}`;
                }}
              />
            </div>
            <span className="text-3xl font-black text-white tracking-tighter opacity-50 group-hover:opacity-100 transition-opacity">{item.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
