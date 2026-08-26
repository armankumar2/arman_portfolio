'use client';

import { motion } from 'framer-motion';
import { Briefcase, MessageSquare, Award, Eye } from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    { label: 'Total Projects', value: '12', icon: <Briefcase size={24} />, color: 'bg-neon-purple/10 text-neon-purple' },
    { label: 'Total Skills', value: '24', icon: <Award size={24} />, color: 'bg-neon-blue/10 text-neon-blue' },
    { label: 'Unread Messages', value: '5', icon: <MessageSquare size={24} />, color: 'bg-emerald-400/10 text-emerald-400' },
    { label: 'Portfolio Views', value: '1,284', icon: <Eye size={24} />, color: 'bg-orange-400/10 text-orange-400' },
  ];

  return (
    <div className="space-y-10">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 rounded-3xl"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.color}`}>
                {stat.icon}
              </div>
              <div>
                <div className="text-slate-500 text-sm font-medium">{stat.label}</div>
                <div className="text-2xl font-black text-white">{stat.value}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity / Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-8 rounded-[2.5rem]">
          <h2 className="text-xl font-bold text-white mb-6">Recent Projects</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-800"></div>
                  <div>
                    <div className="text-white font-bold">CogniStream AI</div>
                    <div className="text-slate-500 text-xs">Updated 2 days ago</div>
                  </div>
                </div>
                <button className="text-neon-blue text-sm font-bold">Edit</button>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-8 rounded-[2.5rem]">
          <h2 className="text-xl font-bold text-white mb-6">Latest Messages</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <div className="text-white font-bold text-sm">John Doe</div>
                  <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">10:45 AM</div>
                </div>
                <p className="text-slate-400 text-xs line-clamp-1">
                  Hi Arman, I'm interested in the AI automation workflow for my business...
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
