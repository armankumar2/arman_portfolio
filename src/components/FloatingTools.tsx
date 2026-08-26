'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const tools = [
  { name: 'ChatGPT', image: '/assets/tools/chatgpt.png' },
  { name: 'Python', image: '/assets/tools/python.png' },
  { name: 'React', image: '/assets/tools/react.png' },
  { name: 'Next.js', image: '/assets/tools/nextjs.png' },
  { name: 'Gemini', image: '/assets/tools/gemini.png' },
  { name: 'Figma', image: '/assets/tools/figma.png' },
  { name: 'PyTorch', image: '/assets/tools/pytorch.png' },
  { name: 'TensorFlow', image: '/assets/tools/tensorflow.png' },
];

export default function FloatingTools() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {tools.map((tool, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            opacity: 0
          }}
          animate={{
            y: ["-10%", "10%", "-10%"],
            rotate: [0, 15, -15, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{
            duration: 8 + Math.random() * 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5
          }}
          className="absolute w-16 h-16 md:w-24 md:h-24 flex items-center justify-center filter blur-[2px] hover:blur-0 transition-all duration-1000"
          style={{ 
            left: `${(i * 15) % 90 + 5}%`, 
            top: `${(i * 20) % 80 + 10}%` 
          }}
        >
          <img 
            src={tool.image} 
            alt={tool.name} 
            className="w-full h-full object-contain grayscale opacity-50" 
          />
        </motion.div>
      ))}
    </div>
  );
}
