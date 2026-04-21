/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Download, 
  ExternalLink, 
  BookOpen, 
  Briefcase, 
  Trophy, 
  Code, 
  ChevronRight,
  Menu,
  X,
  Award,
  Zap
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [view, setView] = useState<'home' | 'domains' | 'cv'>('home');

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Achievements', href: '#achievements', id: 'achievements' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const domains = [
    "Marketing Educator",
    "Digital Marketing Educator",
    "Website Development",
    "AI Workflow and Automation",
    "SEO",
    "SEM",
    "Marketing",
    "Brand Strategies",
    "Email Marketing"
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        if (!section) return;
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const experiences = [
    {
      title: "Assistant Professor",
      organization: "Inspiria Knowledge Campus",
      period: "Aug 2022 - Present",
      description: "Leading the Digital Marketing Department. Curating instruction in Advertising, Brand Management, and AI in Content Creation. Mentoring future business leaders with real-world insights.",
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      title: "Assistant Professor",
      organization: "Bengal Institute of Science and Technology",
      period: "Sep 2019 - Aug 2022",
      description: "Specializing in Marketing Management and Strategic Management. Delivered engaging lectures and fostered a culture of interactive learning for future executives.",
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      title: "Area Business Manager",
      organization: "Abbott Healthcare",
      period: "Apr 2017 - Sep 2019",
      description: "Led a team of 9 members across the North Eastern Region. Orchestrated regional operations, strategic sales initiatives, and distribution network optimization.",
      icon: <Briefcase className="w-5 h-5" />
    },
    {
      title: "Management Trainee",
      organization: "Abbott Healthcare",
      period: "May 2015 - Apr 2017",
      description: "Focused on budget fulfillment, customer engagement, and efficient stock maintenance in New Delhi area.",
      icon: <Zap className="w-5 h-5" />
    },
    {
      title: "Project Manager",
      organization: "SAVOIR (Explore Technology)",
      period: "Aug 2011 - June 2012",
      description: "Overseeing significant IT projects including 'Kashyap Memorial Eye Hospital', ensuring precision and client satisfaction.",
      icon: <Briefcase className="w-5 h-5" />
    }
  ];

  const skills = [
    { name: "University Lecturing", category: "Core" },
    { name: "Digital Marketing Automation", category: "Marketing" },
    { name: "Email Marketing", category: "Marketing" },
    { name: "Website Development", category: "Tech" },
    { name: "Brand Strategist", category: "Strategy" },
    { name: "AI in Content Creation", category: "Tech" },
    { name: "Sales Management", category: "Business" },
    { name: "Strategic Planning", category: "Business" }
  ];

  const achievements = [
    { title: "CAT 84 Percentile", description: "Demonstrated strong cognitive and analytical skills." },
    { title: "2nd Place @ IIM Kolkata MANDI", description: "Silver medalist in the prestigious 'MANDI' competition." },
    { title: "Certified in ChatGPT & AI Tools", description: "Empowering educators with cutting-edge AI methodologies." },
    { title: "Leadership Excellence @ Abbott", description: "Awarded for exceptional team management and sales growth." }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-neon-green selection:text-deep-black md:p-6 bg-deep-black text-white">
      <div className="elegant-border min-h-[calc(100vh-3rem)] relative flex flex-col">
        <div className="scanline"></div>
      
      <nav className="sticky w-full top-0 z-50 border-b border-neon-green/30 px-6 py-4 bg-deep-black/90 backdrop-blur-xl flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-3 cursor-pointer"
          onClick={() => setView('home')}
        >
          <div className="w-10 h-10 border-2 border-neon-green flex items-center justify-center font-black text-neon-green shadow-[0_0_10px_rgba(57,255,20,0.5)]">
            BM
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] tracking-[0.2em] font-black uppercase text-neon-green neon-text-glow">
              Marketing Enthusiast
            </span>
            {view !== 'home' && (
              <span className="text-[8px] tracking-[0.4em] font-bold uppercase text-white/40">
                // Back to Terminal
              </span>
            )}
          </div>
        </motion.div>
        
        <div className="hidden md:flex gap-8 text-[10px] tracking-widest font-bold uppercase">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setView('home')}
              className={`transition-all duration-300 ${
                activeSection === link.id && view === 'home'
                ? 'text-neon-green neon-text-glow' 
                : 'text-white/50 hover:text-neon-green'
              }`}
            >
              // {link.name}
            </a>
          ))}
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-400 hover:text-neon-green transition-colors"
            id="menu-toggle"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 w-full bg-deep-black/95 backdrop-blur-2xl border-b border-neon-green/20 md:hidden overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4 text-[10px] tracking-widest font-bold uppercase">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      setIsMenuOpen(false);
                      setView('home');
                    }}
                    className="text-white/70 hover:text-neon-green py-2 transition-colors"
                  >
                    // {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-20">
        <AnimatePresence mode="wait">
          {view === 'domains' ? (
            <motion.section
              key="domains"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="min-h-screen py-24 px-4 max-w-7xl mx-auto"
            >
              <div className="text-center mb-16">
                <h2 className="text-sm font-mono text-neon-green mb-4 uppercase tracking-[0.4em]">Expertise // Domains</h2>
                <h3 className="text-6xl font-black uppercase tracking-tighter">CORE DOMAINS</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {domains.map((domain, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="glass-card p-10 border border-white/10 hover:border-neon-green/50 transition-all flex flex-col justify-center items-center text-center group"
                  >
                    <div className="w-12 h-12 border border-neon-green/30 flex items-center justify-center text-neon-green mb-6 group-hover:scale-110 transition-transform">
                      {index + 1}
                    </div>
                    <h4 className="text-xl font-bold text-white uppercase tracking-tight">{domain}</h4>
                  </motion.div>
                ))}
              </div>
              <div className="mt-16 text-center">
                <button 
                  onClick={() => setView('home')}
                  className="px-10 py-4 border border-white/20 text-white/50 hover:text-neon-green hover:border-neon-green transition-all font-mono text-[10px] uppercase tracking-widest"
                >
                  // Return to Dashboard
                </button>
              </div>
            </motion.section>
          ) : view === 'cv' ? (
            <motion.section
              key="cv"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="min-h-screen py-12 px-4 max-w-5xl mx-auto"
            >
              <div className="bg-white text-black p-8 md:p-16 rounded-sm shadow-2xl font-sans relative overflow-hidden print:p-0 print:shadow-none">
                <button 
                  onClick={() => setView('home')}
                  className="absolute top-6 right-6 p-2 bg-black text-white hover:bg-neon-green hover:text-black transition-colors print:hidden"
                >
                  <X size={20} />
                </button>
                
                <div className="border-b-4 border-black pb-8 mb-8 flex flex-col md:flex-row justify-between items-start">
                  <div>
                    <h1 className="text-5xl font-black uppercase tracking-tighter mb-2">Bibek Mandal</h1>
                    <p className="text-lg font-bold text-gray-700 uppercase tracking-widest">Marketing Educator & Brand Strategist</p>
                  </div>
                  <div className="mt-6 md:mt-0 text-right font-mono text-sm">
                    <p>vivek.0051@gmail.com</p>
                    <p>linkedin.com/in/bibek-mandal</p>
                    <p>Kolkata, WB, India</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  <div className="md:col-span-2 space-y-8">
                    <section>
                      <h2 className="text-xl font-black uppercase border-b-2 border-black mb-4 pb-1">Professional Summary</h2>
                      <p className="text-gray-800 leading-relaxed">
                        Experienced and dynamic faculty member, committed to shaping the next generation of business leaders. 
                        With a background spanning diverse roles in academia, sales, marketing, and project management, 
                        I bring a unique blend of industry insights and academic expertise to the classroom.
                      </p>
                    </section>

                    <section>
                      <h2 className="text-xl font-black uppercase border-b-2 border-black mb-4 pb-1">Experience</h2>
                      <div className="space-y-6">
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-bold text-lg">Assistant Professor</h3>
                            <span className="text-sm font-bold">2022 – Present</span>
                          </div>
                          <p className="font-bold text-gray-600 uppercase text-xs mb-2">Inspiria Knowledge Campus, Siliguri</p>
                          <ul className="list-disc list-inside text-sm text-gray-800 space-y-1">
                            <li>Leading Digital Marketing Department with a focus on AI in Content Creation.</li>
                            <li>Curating industry-relevant curriculum spanning Advertising & Brand Management.</li>
                            <li>Mentoring students through real-world case studies and innovative research projects.</li>
                          </ul>
                        </div>
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-bold text-lg">Assistant Professor</h3>
                            <span className="text-sm font-bold">2019 – 2022</span>
                          </div>
                          <p className="font-bold text-gray-600 uppercase text-xs mb-2">Bengal Institute of Science & Technology</p>
                          <ul className="list-disc list-inside text-sm text-gray-800 space-y-1">
                            <li>Delivered engaging instruction in Marketing Management and Strategic Management.</li>
                            <li>Specialized in Marketing Communication and theoretical foundations of business.</li>
                          </ul>
                        </div>
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-bold text-lg">Area Business Manager</h3>
                            <span className="text-sm font-bold">2017 – 2019</span>
                          </div>
                          <p className="font-bold text-gray-600 uppercase text-xs mb-2">Abbott Healthcare Private Ltd.</p>
                          <ul className="list-disc list-inside text-sm text-gray-800 space-y-1">
                            <li>Led a team of 9 members across the North Eastern Region.</li>
                            <li>Orchestrated successful regional operations and strategic sales initiatives.</li>
                            <li>Managed distribution networks and institutional growth strategies.</li>
                          </ul>
                        </div>
                      </div>
                    </section>
                  </div>

                  <div className="space-y-8">
                    <section>
                      <h2 className="text-xl font-black uppercase border-b-2 border-black mb-4 pb-1">Education</h2>
                      <div>
                        <h3 className="font-bold">MBA in Marketing</h3>
                        <p className="text-sm">Army Institute of Management, Kolkata</p>
                        <p className="text-xs font-bold text-gray-500">2013 – 2015</p>
                      </div>
                    </section>

                    <section>
                      <h2 className="text-xl font-black uppercase border-b-2 border-black mb-4 pb-1">Top Skills</h2>
                      <div className="flex flex-wrap gap-2">
                        {["University Lecturing", "Digital Marketing", "Brand Strategy", "Sales Management", "AI Workflows", "Project Management"].map(s => (
                          <span key={s} className="px-2 py-1 bg-gray-100 text-[10px] font-bold uppercase">{s}</span>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h2 className="text-xl font-black uppercase border-b-2 border-black mb-4 pb-1">Achievements</h2>
                      <ul className="space-y-2 text-sm text-gray-800">
                        <li><span className="font-bold">CAT /</span> 84 Percentile</li>
                        <li><span className="font-bold">IIM Kolkata /</span> 2nd Place 'MANDI'</li>
                        <li><span className="font-bold">Savoir /</span> Project Manager Success</li>
                      </ul>
                    </section>
                  </div>
                </div>
                
                <div className="mt-12 text-center print:hidden">
                  <button 
                    onClick={() => window.print()}
                    className="px-8 py-3 bg-black text-white hover:bg-gray-800 transition-all font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-2 mx-auto"
                  >
                    <Download size={16} /> Print / Save as PDF
                  </button>
                </div>
              </div>
            </motion.section>
          ) : (
            <>
        {/* Existing Content */}
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] bg-[linear-gradient(to_right,#39FF14_1px,transparent_1px),linear-gradient(to_bottom,#39FF14_1px,transparent_1px)] bg-[size:100px_100px] opacity-[0.03]"></div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
            
            <motion.div 
              animate={{ 
                y: [0, 1000],
                opacity: [0, 0.4, 0]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-[2px] bg-neon-green blur-sm"
            />
            <motion.div 
              animate={{ 
                x: [0, 2000],
                opacity: [0, 0.2, 0]
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 h-full w-[1px] bg-neon-green blur-sm"
            />
          </div>

          <div className="max-w-7xl mx-auto text-center z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="w-full overflow-hidden border-y border-neon-green/10 py-6 mb-12 relative group">
                <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-deep-black to-transparent z-10"></div>
                <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-deep-black to-transparent z-10"></div>
                <motion.div 
                  animate={{ x: [0, -2000] }}
                  transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                  className="whitespace-nowrap inline-block"
                >
                  <span className="text-neon-green/60 text-[10px] sm:text-[12px] font-mono tracking-[0.5em] uppercase px-4 inline-block">
                    Marketing Educator • Digital Marketing Educator • Brand Strategist • Marketing Automation • Email Marketing • Website Developer • Dropshopping • SEO • SEM • Branding
                  </span>
                  <span className="text-neon-green/60 text-[10px] sm:text-[12px] font-mono tracking-[0.5em] uppercase px-4 inline-block">
                    Marketing Educator • Digital Marketing Educator • Brand Strategist • Marketing Automation • Email Marketing • Website Developer • Dropshopping • SEO • SEM • Branding
                  </span>
                </motion.div>
              </div>

              <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-6 tracking-tighter leading-tight font-sans uppercase">
                BIBEK <br />
                <span className="text-neon-green neon-text-glow drop-shadow-[0_0_20px_rgba(57,255,20,0.6)]">MANDAL</span>
              </h1>

              <div className="flex flex-col items-center gap-2 mb-10 py-4 animate-bounce">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.5em] font-mono font-black text-neon-green/60">SCROLL</span>
                <div className="w-[2px] h-10 bg-gradient-to-b from-neon-green/60 to-transparent"></div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setView('domains')}
                  className="w-full sm:w-56 px-8 py-4 bg-neon-green text-black font-black uppercase text-xs tracking-widest transition-all shadow-[0_0_20px_rgba(57,255,20,0.4)] whitespace-nowrap"
                >
                  DOMAINS
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setView('cv')}
                  className="w-full sm:w-56 px-8 py-4 border border-neon-green text-neon-green font-black uppercase text-xs tracking-widest transition-all hover:bg-neon-green hover:text-black whitespace-nowrap"
                >
                  Download CV
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-4 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-square relative flex items-center justify-center">
                  <div className="absolute inset-0 border border-neon-green/30 rotate-3"></div>
                  <div className="absolute inset-0 border border-white/10 -rotate-3"></div>
                  <img 
                    src="bibek_mandal_image.jpg" 
                    alt="Bibek Mandal" 
                    className="w-full h-full object-cover contrast-125 brightness-100 hover:grayscale transition-all duration-700 p-4"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-6 -right-6 p-8 glass-card border-l-4 border-l-neon-green">
                    <p className="font-mono text-neon-green font-bold text-4xl">8+</p>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400">Exp. Years</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-sm relative"
              >
                <div className="absolute top-0 right-0 p-4 text-[8px] font-mono text-white/20 uppercase tracking-widest">Operational Summary</div>
                <h2 className="text-[10px] font-mono text-neon-green mb-6 uppercase tracking-[0.4em] border-l-2 border-neon-green pl-3">// THE MAVERICK APPROACH</h2>
                <h3 className="text-4xl md:text-5xl font-black mb-8 leading-tight uppercase tracking-tighter">DISRUPTING THE <span className="text-neon-green">MARKET</span> PARADIGM</h3>
                <div className="space-y-6 text-gray-400 text-sm leading-relaxed font-mono">
                  <p>
                    Bridging academia with industry insights. A disruptive force in sales and marketing with a focus on AI-driven content creation and brand scalability.
                  </p>
                  <p>
                    From leading pharmaceutical teams at Abbott to molding the next generation of marketing leaders at Inspiria, I consistently scale the walls of conventional strategy.
                  </p>
                </div>
                
                <div className="mt-10 grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-4 border border-white/10">
                    <h4 className="text-white text-xs font-black uppercase mb-1">Academia</h4>
                    <p className="text-[9px] text-gray-500 font-mono uppercase tracking-widest">Lecturing / Research</p>
                  </div>
                  <div className="bg-white/5 p-4 border border-white/10">
                    <h4 className="text-white text-xs font-black uppercase mb-1">Industry</h4>
                    <p className="text-[9px] text-gray-500 font-mono uppercase tracking-widest">Strategy / Growth</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24 px-4 overflow-hidden">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-sm font-mono text-neon-green mb-4 uppercase tracking-[0.4em]">Timeline</h2>
              <h3 className="text-5xl font-bold font-sans">EXPERIENCE</h3>
            </div>

            <div className="relative border-l border-white/10 ml-6 pl-10 space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className={`absolute -left-[45px] top-0 w-2.5 h-2.5 rounded-full shadow-[0_0_10px_#39FF14] ${index === 0 ? 'bg-neon-green' : 'bg-white/20'}`}></div>
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 neon-glow rounded-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                      <span className="text-[9px] font-mono text-neon-green uppercase tracking-widest">[{exp.period}]</span>
                      <h4 className="text-sm font-black uppercase text-white">{exp.organization}</h4>
                    </div>
                    <h5 className="text-[11px] text-gray-400 font-bold uppercase mb-3 px-2 py-1 bg-white/5 inline-block">{exp.title}</h5>
                    <p className="text-[11px] text-gray-500 font-mono leading-relaxed italic">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-4 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-sm font-mono text-neon-green mb-4 uppercase tracking-[0.4em]">Arsenal</h2>
              <h3 className="text-5xl font-bold">CORE COMPETENCIES</h3>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white/5 border border-white/10 p-4 transition-all hover:border-neon-green/50 group rounded-sm"
                >
                  <span className="text-[8px] font-mono text-gray-600 uppercase tracking-widest block mb-2">[{skill.category}]</span>
                  <h4 className="text-[11px] font-black text-white uppercase leading-tight group-hover:text-neon-green transition-colors">{skill.name}</h4>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="py-24 px-4 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-neon-green rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/20 rounded-full"></div>
          </div>

          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-sm font-mono text-neon-green mb-4 uppercase tracking-[0.4em]">Recognitions</h2>
              <h3 className="text-5xl font-bold">ACHIEVEMENTS</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 border border-white/10 p-6 flex items-start gap-4 group rounded-sm"
                >
                  <div className="text-neon-green mt-1">▶</div>
                  <div>
                    <h4 className="text-xs font-black text-white uppercase leading-tight mb-2 tracking-wide">{item.title}</h4>
                    <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-4 relative">
          <div className="max-w-7xl mx-auto">
            <div className="glass-card p-12 md:p-20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-neon-green/5 blur-3xl rounded-full"></div>
              
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-[10px] font-mono text-neon-green mb-6 uppercase tracking-[0.4em] border-l-2 border-neon-green pl-3">// SECURE CONNECTION</h2>
                  <h3 className="text-5xl md:text-6xl font-black mb-8 leading-tight tracking-tighter uppercase whitespace-nowrap">START THE <br /><span className="text-neon-green">SYNC</span></h3>
                  <p className="text-gray-400 text-sm mb-12 font-mono max-w-md uppercase tracking-wider leading-relaxed">
                    Personal Node Access: Authorized for collaborative growth, digital automation, and academic consulting.
                  </p>
                  
                  <div className="bg-neon-green p-6 text-black rounded-sm shadow-[inset_0_0_30px_rgba(0,0,0,0.1)] mb-8">
                    <h2 className="text-[10px] font-black uppercase tracking-tighter mb-2">Mail Server</h2>
                    <p className="text-sm font-mono font-bold break-all">VIVEK.0051@GMAIL.COM</p>
                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-black/20">
                      <span className="text-[10px] font-black uppercase">LinkedIn.lnk</span>
                      <a href="https://linkedin.com/in/bibek-mandal" target="_blank" rel="noreferrer" className="w-8 h-8 border-2 border-black flex items-center justify-center font-bold hover:bg-black hover:text-neon-green transition-colors">↗</a>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 p-8 border border-white/10 rounded-sm">
                  <form 
                    action="https://formspree.io/f/xzdyaywr" 
                    method="POST"
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest ml-1">Name</label>
                        <input name="name" type="text" required className="w-full bg-deep-black border border-white/10 p-4 font-mono text-neon-green focus:border-neon-green outline-none transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest ml-1">Email</label>
                        <input name="email" type="email" required className="w-full bg-deep-black border border-white/10 p-4 font-mono text-neon-green focus:border-neon-green outline-none transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest ml-1">Subject</label>
                      <input name="subject" type="text" className="w-full bg-deep-black border border-white/10 p-4 font-mono text-neon-green focus:border-neon-green outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest ml-1">Message</label>
                      <textarea name="message" required rows={4} className="w-full bg-deep-black border border-white/10 p-4 font-mono text-neon-green focus:border-neon-green outline-none transition-all resize-none"></textarea>
                    </div>
                    <button type="submit" className="w-full py-4 bg-neon-green text-black font-black uppercase text-xs tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(57,255,20,0.4)]">
                      SEND PROTOCOL
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    )}
  </AnimatePresence>
</main>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-white/40 uppercase tracking-[0.5em] gap-6">
        <span>Personal Node: 22.84.11.0</span>
        <span>Authorized Access Only</span>
        <span>©2024 BIBEK_MANDAL</span>
      </footer>
    </div>
  </div>
  );
}
