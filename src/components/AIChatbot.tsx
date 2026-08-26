'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Sparkles, Loader2, BrainCircuit } from 'lucide-react';
import Magnetic from './Magnetic';

const KNOWLEDGE_BASE = {
  identity: "I am Arman Kumar, a futuristic developer and AI enthusiast based in West Bengal, India. I combine high-end tech with modern design.",
  skills: "I specialize in Python, AI Automation, Prompt Engineering, React, and Next.js. I architect intelligent digital environments.",
  teaching: "I'm also an educator! I teach Computer Science, Python, and Web Development to students from Class 5 to College. I love simplifying complex tech.",
  contact: "You can reach me directly at armank3001@gmail.com or +91 74394 28902. I'm always open for innovation!",
  projects: "My work focuses on AI chatbots, automation workflows, and visually polished frontend systems. Check my 'Selected Works' section for more!",
  style: "My design philosophy is clean, futuristic, and cinematic—inspired by Apple and NVIDIA aesthetics.",
  personality: "I'm vision-driven, helpful, and innovative. I believe tech should be smart but simple."
};

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hey! I'm Arman's digital twin. Ask me anything about my tech journey, teaching, or projects!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsRunning] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsRunning(true);

    setTimeout(() => {
      let response = "";
      const q = input.toLowerCase();

      if (q.includes("who") || q.includes("you") || q.includes("arman")) response = KNOWLEDGE_BASE.identity;
      else if (q.includes("skill") || q.includes("tech") || q.includes("know")) response = KNOWLEDGE_BASE.skills;
      else if (q.includes("teach") || q.includes("student") || q.includes("class")) response = KNOWLEDGE_BASE.teaching;
      else if (q.includes("contact") || q.includes("email") || q.includes("hire")) response = KNOWLEDGE_BASE.contact;
      else if (q.includes("project") || q.includes("build") || q.includes("work")) response = KNOWLEDGE_BASE.projects;
      else if (q.includes("design") || q.includes("look") || q.includes("style")) response = KNOWLEDGE_BASE.style;
      else response = "That's a smart question! As Arman's AI, I can tell you all about his automation workflows, Python expertise, or how he helps students master AI. What's on your mind?";

      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsRunning(false);
    }, 800);
  };

  return (
    <div className="fixed bottom-10 right-10 z-[200]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-24 right-0 w-[380px] h-[550px] glass-card rounded-[3rem] border-white/10 flex flex-col overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)] backdrop-blur-[100px]"
          >
            {/* Header */}
            <div className="p-8 border-b border-white/5 bg-white/[0.03] flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full border-2 border-neon-purple/50 overflow-hidden shadow-neon-purple">
                  <img src="/profilepic.jpg" alt="Arman AI" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-white font-black text-sm tracking-tight">Arman AI</div>
                  <div className="text-[9px] text-emerald-500 font-black uppercase tracking-widest flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Neural Sync Active
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-500 hover:text-white transition-all">
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'assistant' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[85%] p-5 rounded-[2rem] text-sm leading-relaxed ${
                    m.role === 'assistant' 
                    ? 'bg-white/5 text-slate-300 border border-white/5 rounded-tl-none' 
                    : 'bg-gradient-to-br from-neon-purple to-neon-blue text-white font-bold rounded-tr-none shadow-xl'
                  }`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-5 rounded-[2rem] rounded-tl-none border border-white/5">
                    <div className="flex gap-1">
                      <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 rounded-full bg-neon-purple" />
                      <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-neon-purple" />
                      <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-neon-purple" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white/[0.02] border-t border-white/5">
              <div className="relative flex items-center group">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Neural Link Query..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white text-sm focus:outline-none focus:border-neon-purple transition-all pr-16 placeholder:text-white/10"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2.5 w-12 h-12 rounded-xl bg-white text-navy-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl"
                >
                  <BrainCircuit size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Magnetic>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-20 h-20 rounded-[2rem] bg-white text-navy-black shadow-[0_30px_60px_rgba(0,0,0,0.5)] flex items-center justify-center hover:scale-110 transition-all group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/40 to-neon-blue/40 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
          {isOpen ? <X size={32} className="relative z-10" /> : <Bot size={32} className="relative z-10" />}
          
          {/* Unread Badge */}
          {!isOpen && <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-neon-purple animate-ping"></div>}
          {!isOpen && <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-neon-purple"></div>}
        </button>
      </Magnetic>
    </div>
  );
}
