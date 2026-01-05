import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Clock, Zap, BarChart3, Shield, Star, ArrowRight, Play, CheckCircle2, Menu, X } from 'lucide-react';

const Spotlight = ({ className = "" }) => {
  return (
    <div className={`absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] ${className}`}>
      <div className="absolute pointer-events-none w-full h-full bg-slate-950 [mask-image:radial-gradient(ellipse_at_center,transparent_10%,black)]" />
    </div>
  );
};

const AnimatedGradientText = ({ children, className }) => {
  return (
    <span className={`bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 animate-gradient-x ${className}`}>
      {children}
    </span>
  );
};

const TimeOSWebsite = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500/30 font-sans overflow-x-hidden">
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4' : 'py-6 bg-transparent'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            TimeOS
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
            <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium hover:text-white text-slate-300 transition-colors">Login</button>
            <button className="px-5 py-2.5 bg-white text-slate-950 text-sm font-semibold rounded-full hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all">Get Early Access</button>
          </div>
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <Spotlight />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 text-xs font-medium text-indigo-300 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            v2.0 Now Live: Intelligent Voice Planning
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Plan Your Entire Day in <br />
            <AnimatedGradientText>Just 2 Minutes</AnimatedGradientText>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Meet your intelligent time butler. Use natural voice commands to plan, review, and uncover hidden time insights. Stop managing tools, start managing time.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full font-bold text-white shadow-lg hover:shadow-indigo-500/25 hover:scale-105 transition-all flex items-center gap-2 group">Start Free Trial <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></button>
            <button className="px-8 py-4 bg-slate-900 border border-slate-800 rounded-full font-bold text-slate-300 hover:bg-slate-800 hover:text-white transition-all flex items-center gap-2"><Play className="w-4 h-4 fill-current" /> Watch Demo</button>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-20 relative mx-auto max-w-4xl">
            <div className="relative rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-2 shadow-2xl">
               <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50" />
               <div className="rounded-xl bg-slate-950 aspect-[16/9] flex items-center justify-center relative overflow-hidden">
                  <div className="text-center space-y-4 z-10">
                     <div className="w-16 h-16 rounded-full bg-indigo-500/20 flex items-center justify-center mx-auto border border-indigo-500/50 animate-pulse">
                        <Mic className="w-8 h-8 text-indigo-400" />
                     </div>
                     <p className="text-2xl font-medium text-slate-200">"Schedule a deep work session for 2 hours..."</p>
                     <div className="flex justify-center gap-1 h-8 items-center">
                        {[...Array(10)].map((_, i) => (
                           <motion.div key={i} animate={{ height: [10, 24, 10] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }} className="w-1 bg-indigo-500 rounded-full" />
                        ))}
                     </div>
                  </div>
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Beyond Simple Calendars</h2>
            <p className="text-slate-400 max-w-xl mx-auto">TimeOS isn't just a planner; it's a proactive intelligent system designed to reclaim your most valuable asset.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <motion.div whileHover={{ y: -5 }} className="md:col-span-2 p-8 rounded-3xl bg-slate-900 border border-slate-800 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:opacity-40 transition-opacity">
                 <Mic className="w-48 h-48 text-indigo-500 rotate-12" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-indigo-900/50 rounded-xl flex items-center justify-center mb-6 text-indigo-400"><Mic /></div>
                <h3 className="text-2xl font-bold mb-3">Voice-First Planning</h3>
                <p className="text-slate-400">Dump your brain in seconds. Just talk, and TimeOS parses your intent, estimates duration, and slots tasks into your day perfectly.</p>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="md:row-span-2 p-8 rounded-3xl bg-slate-900 border border-slate-800 relative overflow-hidden group">
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-indigo-900/20 to-transparent" />
              <div className="w-12 h-12 bg-purple-900/50 rounded-xl flex items-center justify-center mb-6 text-purple-400"><Zap /></div>
              <h3 className="text-2xl font-bold mb-3">The 2-Minute Review</h3>
              <p className="text-slate-400 mb-6">A guided, rapid-fire end-of-day ritual. Close your loops, log your wins, and plan tomorrow before you even leave your desk.</p>
              <div className="mt-8 space-y-3">
                 <div className="flex items-center gap-3 text-sm text-slate-300 p-3 bg-slate-950/50 rounded-lg border border-slate-800"><CheckCircle2 className="w-4 h-4 text-green-500" /> <span>Inbox Zero Achieved</span></div>
                 <div className="flex items-center gap-3 text-sm text-slate-300 p-3 bg-slate-950/50 rounded-lg border border-slate-800"><CheckCircle2 className="w-4 h-4 text-green-500" /> <span>Tomorrow Planned</span></div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 group">
              <div className="w-12 h-12 bg-cyan-900/50 rounded-xl flex items-center justify-center mb-6 text-cyan-400"><BarChart3 /></div>
              <h3 className="text-xl font-bold mb-3">Time Mining</h3>
              <p className="text-slate-400">The AI analyzes your history to show you where your time *actually* goes versus where you think it goes.</p>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 group">
              <div className="w-12 h-12 bg-pink-900/50 rounded-xl flex items-center justify-center mb-6 text-pink-400"><Shield /></div>
              <h3 className="text-xl font-bold mb-3">Intelligent Butler</h3>
              <p className="text-slate-400">"You have 10 minutes before your next meeting. Do you want to review your emails?" TimeOS is proactive.</p>
            </motion.div>

          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Your Workflow, Evolved</h2>
          <div className="flex flex-col md:flex-row gap-8 relative">
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-500/0 via-indigo-500/50 to-indigo-500/0" />
            {[{ title: "Brain Dump", desc: "Speak naturally. Tell TimeOS everything you need to do.", icon: Mic },{ title: "AI Processing", desc: "Our engine categorizes, prioritizes, and estimates duration.", icon: Zap },{ title: "Smart Execution", desc: "Follow the optimized schedule. Adapt instantly if things change.", icon: Play }].map((step, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }} className="flex-1 text-center relative z-10">
                <div className="w-24 h-24 mx-auto bg-slate-950 border-4 border-slate-900 rounded-full flex items-center justify-center mb-6 shadow-xl relative"><div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full" /><step.icon className="w-8 h-8 text-white relative z-10" /><div className="absolute -top-2 -right-2 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center font-bold border-4 border-slate-900">{index + 1}</div></div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-slate-400 px-4">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="py-24 overflow-hidden">
        <div className="container mx-auto px-6 mb-12">
           <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-md">
                 <h2 className="text-3xl font-bold mb-4">Loved by High Performers</h2>
                 <p className="text-slate-400">Join 50,000+ founders, engineers, and creatives who reclaimed their time.</p>
                 <div className="flex gap-1 mt-4">{[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />)}<span className="ml-2 font-bold">4.9/5 Average Rating</span></div>
              </div>
              <div className="flex gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"><div className="font-bold text-xl">ACME Corp</div><div className="font-bold text-xl">Stark Ind.</div><div className="font-bold text-xl">Wayne Ent.</div></div>
           </div>
        </div>
        <div className="flex gap-6 animate-scroll-left w-max pause">{[...Array(6)].map((_, i) => (<div key={i} className="w-[350px] p-6 bg-slate-900 border border-slate-800 rounded-2xl flex-shrink-0"><p className="text-slate-300 mb-4">"I used to spend 30 minutes just planning my day. TimeOS does it in 2 minutes while I'm making coffee. It's actual magic."</p><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-slate-700" /><div><div className="font-bold text-sm">Sarah Jenkins</div><div className="text-xs text-slate-500">Product Manager</div></div></div></div>))}</div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-900/20" />
        <div className="container mx-auto px-6 relative z-10 text-center">
           <motion.div initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} className="max-w-3xl mx-auto p-12 rounded-[3rem] bg-gradient-to-b from-slate-900 to-black border border-slate-800 shadow-2xl relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-500/20 blur-[100px] pointer-events-none" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Master Your Time?</h2>
              <p className="text-xl text-slate-400 mb-8">Stop drowning in to-do lists. Let your intelligent butler handle the chaos.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4"><button className="px-8 py-4 bg-white text-slate-950 rounded-full font-bold hover:scale-105 transition-transform">Get Started for Free</button><button className="px-8 py-4 bg-slate-800 text-white rounded-full font-bold hover:bg-slate-700 transition-colors">Download iOS App</button></div>
              <p className="mt-6 text-sm text-slate-500">No credit card required • 14-day free trial</p>
           </motion.div>
        </div>
      </section>

      <footer className="py-12 border-t border-slate-900 text-slate-500 text-sm">
         <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6"><div className="flex items-center gap-2 font-bold text-slate-300"><Clock className="w-4 h-4" /> TimeOS</div><div className="flex gap-8"><a href="#" className="hover:text-white">Privacy</a><a href="#" className="hover:text-white">Terms</a><a href="#" className="hover:text-white">Twitter</a></div><div>© 2024 TimeOS AI Inc.</div></div>
      </footer>
    </div>
  );
};

export default TimeOSWebsite;