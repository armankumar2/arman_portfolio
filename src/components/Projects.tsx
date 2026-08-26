'use client';

import { motion } from 'framer-motion';
import { ExternalLink, PlayCircle } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import Image from 'next/image';
import { useState } from 'react';

const projects = [
  {
    title: 'CogniStream AI',
    description: 'A real-time AI video analytics platform that identifies consumer behavior using YOLOv8 and LangChain.',
    thumbnail: '/project1.jpg',
    tags: ['Next.js', 'Python', 'OpenCV', 'TensorFlow'],
    live: '#',
    github: '#',
    category: 'Computer Vision',
    className: 'md:col-span-2 md:row-span-2',
  },
  {
    title: 'PromptEngine Pro',
    description: 'Advanced prompt optimization tool for LLMs with version control and A/B testing capabilities.',
    thumbnail: '/project2.jpg',
    tags: ['React', 'Node.js', 'GPT-4', 'Pinecone'],
    live: '#',
    github: '#',
    category: 'NLP',
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    title: 'Nexus Automation',
    description: 'Automated multi-agent workflow system for enterprise data processing and report generation.',
    thumbnail: '/project3.jpg',
    tags: ['Python', 'FastAPI', 'Redis', 'Docker'],
    live: '#',
    github: '#',
    category: 'Automation',
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    title: 'Aura UI Kit',
    description: 'A glassmorphism-focused UI library for building futuristic AI dashboards and applications.',
    thumbnail: '/project4.jpg',
    tags: ['TypeScript', 'Tailwind', 'Framer'],
    live: '#',
    github: '#',
    category: 'Design Systems',
    className: 'md:col-span-2 md:row-span-1',
  },
];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Computer Vision', 'NLP', 'Automation', 'Design Systems'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-40 relative bg-[#020617]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6">
              Selected <span className="font-light italic text-slate-500 text-4xl md:text-6xl">Works.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  filter === cat 
                    ? 'bg-white text-navy-black' 
                    : 'text-slate-500 hover:text-white border border-white/5 hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={i}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative h-[400px] rounded-[2.5rem] overflow-hidden bg-[#0a0a0a] border border-white/5 hover:border-white/10 transition-all duration-700"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-neon-blue/5 opacity-50 group-hover:scale-110 transition-transform duration-700"></div>
              
              <div className="absolute inset-0 flex items-center justify-center text-white/[0.02] text-9xl font-black group-hover:text-white/[0.04] transition-colors duration-700">
                {project.title.charAt(0)}
              </div>

              <div className="absolute inset-0 p-12 flex flex-col justify-end">
                <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-4">{project.category}</span>
                <h3 className="text-3xl font-black text-white mb-4 tracking-tight">{project.title}</h3>
                <p className="text-slate-500 text-base font-light mb-8 max-w-md line-clamp-2">{project.description}</p>
                
                <div className="flex items-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <a href={project.github} className="text-white hover:text-neon-purple transition-all"><FaGithub size={20} /></a>
                  <a href={project.live} className="text-white hover:text-neon-blue transition-all"><ExternalLink size={20} /></a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
