'use client';

import { motion } from 'framer-motion';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Code2, Cpu, Zap, Terminal as TerminalIcon } from 'lucide-react';

const codeString = `class AIEngineer:
    def __init__(self, name):
        self.name = name
        self.specialization = "Advanced Neural Architectures"
        self.tools = ["PyTorch", "LangChain", "Next.js"]

    def create_intelligence(self, project_vision):
        print(f"Synthesizing {project_vision}...")
        return "Innovation Delivered."

# Initializing the expert
arman = AIEngineer("Arman Kumar")
arman.create_intelligence("Next-Gen Portfolio")`;

export default function CodeShowcase() {
  return (
    <section className="py-40 relative overflow-hidden bg-[#020617]">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-neon-purple/5 blur-[150px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-24 items-center">
          {/* Left: Content */}
          <div className="lg:w-2/5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-10">
                <Code2 className="text-neon-blue" size={14} />
                <span className="text-white text-[10px] font-black uppercase tracking-[0.4em]">Core Implementation</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-black text-white mb-10 tracking-tighter leading-[0.85]">
                Digital <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-white to-neon-blue">Blueprint.</span>
              </h2>
              <p className="text-slate-400 text-2xl font-extralight leading-relaxed mb-16">
                I bridge the gap between abstract neural theory and production-ready Python architecture.
              </p>
              
              <div className="space-y-8">
                {[
                  { icon: <Cpu />, label: "Scalable Logic", desc: "Enterprise-grade performance" },
                  { icon: <Zap />, label: "Rapid Synthesis", desc: "Low-latency model integration" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-neon-blue border border-white/10 group-hover:border-neon-blue/30 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-white font-bold text-lg tracking-tight mb-1">{item.label}</div>
                      <div className="text-slate-500 text-sm font-light">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Code Block */}
          <div className="lg:w-3/5 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotateY: 10 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
              className="relative group perspective-1000"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-neon-purple to-neon-blue rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-1000"></div>
              
              <div className="relative glass-card p-2 rounded-[3rem] border border-white/10 overflow-hidden backdrop-blur-2xl">
                <div className="bg-[#0a0a0a] rounded-[2.5rem] overflow-hidden">
                  {/* Editor Header */}
                  <div className="px-8 py-6 flex items-center justify-between border-b border-white/5 bg-[#0d0d0d]">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                    </div>
                    <div className="flex items-center gap-3">
                      <TerminalIcon size={12} className="text-slate-600" />
                      <span className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">neural_arch.py</span>
                    </div>
                  </div>
                  
                  {/* Editor Body */}
                  <div className="p-8 md:p-12 text-sm md:text-xl font-mono leading-relaxed bg-[#0a0a0a]">
                    <SyntaxHighlighter
                      language="python"
                      style={vscDarkPlus}
                      customStyle={{ background: 'transparent', padding: 0 }}
                      showLineNumbers
                    >
                      {codeString}
                    </SyntaxHighlighter>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
