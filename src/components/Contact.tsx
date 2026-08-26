'use client';

import { motion } from 'framer-motion';
import { Send, Mail, Phone, Globe, Loader2, CheckCircle2 } from 'lucide-react';
import { FaLinkedin, FaTwitter, FaGithub, FaInstagram } from 'react-icons/fa6';
import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    emailjs.sendForm(
      'service_mlm9kbj', // Replace with EmailJS Service ID
      'template_i8cv3gm', // Replace with EmailJS Template ID
      form.current!,
      'E4uCfaZJSDtIY1rJC' // Replace with EmailJS Public Key
    )
    .then(() => {
      setIsSent(true);
      setIsSending(false);
      form.current?.reset();
      setTimeout(() => setIsSent(false), 5000);
    }, (error) => {
      console.log('EmailJS Error:', error.text);
      setIsSending(false);
      alert("Transmission system ready. (Configure EmailJS IDs in Contact.tsx to enable actual delivery)");
    });
  };

  return (
    <section id="contact" className="py-32 relative bg-[#020617] overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-6"
            >
              Let's <span className="text-neon-purple italic font-light">Talk.</span>
            </motion.h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto font-light">
              Available for strategic AI consultations and high-end technical partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
            {/* Info Sidebar */}
            <div className="space-y-10">
              {[
                { icon: <Mail className="text-neon-blue" />, label: "Email", value: "armank3001@gmail.com" },
                { icon: <Phone className="text-neon-purple" />, label: "Phone", value: "+91 74394 28902" },
                { icon: <Globe className="text-white" />, label: "Location", value: "Kolkata, India" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-white/[0.03] border border-white/5 group-hover:border-white/20 transition-all shadow-xl">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">{item.label}</div>
                    <div className="text-white font-medium text-lg">{item.value}</div>
                  </div>
                </div>
              ))}
              
              <div className="flex gap-4 pt-6 border-t border-white/5">
                {[FaLinkedin, FaTwitter, FaGithub, FaInstagram].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-all">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Clean Professional Form */}
            <div className="lg:col-span-2">
              <div className="glass-card p-10 md:p-16 rounded-[3rem] border-white/5 bg-white/[0.01] backdrop-blur-3xl shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
                <form ref={form} onSubmit={handleSubmit} className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                      <input 
                        type="text" 
                        name="from_name"
                        placeholder="John Doe"
                        className="w-full bg-white/[0.03] border-b-2 border-white/5 px-4 py-4 text-white text-lg focus:outline-none focus:border-neon-purple transition-all placeholder:text-slate-800"
                        required
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                      <input 
                        type="email" 
                        name="from_email"
                        placeholder="john@example.com"
                        className="w-full bg-white/[0.03] border-b-2 border-white/5 px-4 py-4 text-white text-lg focus:outline-none focus:border-neon-blue transition-all placeholder:text-slate-800"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Subject</label>
                    <input 
                      type="text" 
                      name="subject"
                      placeholder="NATURE OF INQUIRY"
                      className="w-full bg-white/[0.03] border-b-2 border-white/5 px-4 py-4 text-white text-lg focus:outline-none focus:border-neon-purple transition-all placeholder:text-slate-800"
                      required
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Message</label>
                    <textarea 
                      rows={4}
                      name="message"
                      placeholder="TELL ME ABOUT YOUR PROJECT..."
                      className="w-full bg-white/[0.03] border-b-2 border-white/5 px-4 py-4 text-white text-lg focus:outline-none focus:border-neon-blue transition-all placeholder:text-slate-800 resize-none"
                      required
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit"
                    disabled={isSending}
                    className="group w-full relative h-20 rounded-2xl bg-white overflow-hidden transition-all duration-500 hover:scale-[1.01] active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.1)] disabled:opacity-50"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                    <span className="relative z-10 flex items-center justify-center gap-4 text-navy-black text-xl font-black uppercase tracking-[0.2em]">
                      {isSending ? <Loader2 className="animate-spin" /> : isSent ? <CheckCircle2 className="text-emerald-600" /> : 'Send Message'}
                      {!isSending && !isSent && <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
