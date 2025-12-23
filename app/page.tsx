"use client";

import React, { useState } from 'react';
import { 
  Code, Calculator, BookOpen, Trophy, 
  ArrowRight, CheckCircle2, Menu, X, Star, 
  ChevronDown, Phone, Mail, Instagram, Linkedin, Facebook, ShieldCheck, Zap, Users, LogIn
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Navbar Component ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* NEW LOGO STYLE */}
          <div className="flex items-center cursor-pointer select-none gap-1 hover:scale-105 transition-transform duration-200">
            {/* 'Skill': White text on Black Background */}
            <span className="bg-slate-900 text-white px-3 py-1 font-extrabold text-2xl">
                Skill
            </span>
            {/* 'Snap': Black text, no background */}
            <span className="text-slate-900 font-extrabold text-2xl">
                Snap
            </span>
            </div>

          {/* UPDATED DESKTOP MENU */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-slate-600 hover:text-indigo-600 font-medium text-sm">Home</a>
            <a href="#courses" className="text-slate-600 hover:text-indigo-600 font-medium text-sm">Courses</a>
            <a href="#about" className="text-slate-600 hover:text-indigo-600 font-medium text-sm">About Us</a>
            <a href="#contact" className="text-slate-600 hover:text-indigo-600 font-medium text-sm">Contact</a>
            
            <a href="#login" className="flex items-center gap-1 text-slate-900 font-bold text-sm hover:text-indigo-600">
                <LogIn size={16} /> Login
            </a>

            <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all">
              Book Free Trial
            </button>
          </div>

          {/* Mobile Menu Button (Kept same) */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900 p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#" className="block px-3 py-3 text-base font-medium text-slate-700">Home</a>
              <a href="#courses" className="block px-3 py-3 text-base font-medium text-slate-700">Courses</a>
              <a href="#about" className="block px-3 py-3 text-base font-medium text-slate-700">About Us</a>
              <a href="#login" className="block px-3 py-3 text-base font-bold text-slate-900">Login</a>
              <button className="w-full mt-4 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold">
                Book Free Trial
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Hero Section with Lead Form ---
const HeroSection = () => {
  return (
    <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-slate-50">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-[800px] h-[800px] bg-indigo-200/30 rounded-full blur-3xl opacity-50 translate-x-1/3 -translate-y-1/4"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-amber-100/40 rounded-full blur-3xl opacity-50 -translate-x-1/3 translate-y-1/4"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content (Text) - Spans 7 columns */}
          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-indigo-100 shadow-sm text-indigo-700 font-semibold text-sm mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
              </span>
              Admissions Open for Class 6-10
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.15] mb-6">
              Excel in School. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                Master the Future.
              </span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              We don't just teach the syllabus; we build smart thinkers. 
              Comprehensive live classes for <strong>Maths, English, Hindi</strong> combined with 
              <strong> Coding & Logic</strong> to keep your child ahead of the curve.
            </p>

            <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
               <div className="flex -space-x-3">
                 {[1,2,3,4].map((i) => (
                   <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-indigo-100 flex items-center justify-center overflow-hidden">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+10}`} alt="student" />
                   </div>
                 ))}
               </div>
               <div>
                 <div className="flex text-amber-400">
                   {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                 </div>
                 <p>Loved by 2,000+ Students</p>
               </div>
            </div>
          </motion.div>

          {/* Right Content (Lead Form) - Spans 5 columns */}
          <motion.div 
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white rounded-3xl shadow-2xl shadow-indigo-100 p-8 border border-slate-100 relative overflow-hidden">
              {/* Decorative gradient top bar */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-purple-500"></div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-slate-900">Book a Free Counselling Session</h3>
                <p className="text-slate-500 text-sm mt-1">Get a custom roadmap for your child.</p>
              </div>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Student Name</label>
                  <input type="text" placeholder="Enter child's name" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Class</label>
                        <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-500 outline-none">
                            <option>Class 6</option>
                            <option>Class 7</option>
                            <option>Class 8</option>
                            <option>Class 9</option>
                            <option>Class 10</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Board</label>
                        <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-500 outline-none">
                            <option>CBSE</option>
                            <option>ICSE</option>
                            <option>State</option>
                        </select>
                    </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                  <input type="tel" placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
                </div>

                <button type="button" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 mt-2">
                  Reserve Your Spot <ArrowRight size={20} />
                </button>

                <p className="text-xs text-center text-slate-400 mt-4">
                  *Limited slots available for this week.
                </p>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

// --- Features / Why Us Section ---
const WhyChooseUs = () => {
    const reasons = [
        {
            icon: <ShieldCheck size={32} />,
            color: "text-emerald-600",
            bg: "bg-emerald-100",
            title: "Safe & Focused Environment",
            desc: "Distraction-free live classes with verified expert tutors."
        },
        {
            icon: <Zap size={32} />,
            color: "text-amber-600",
            bg: "bg-amber-100",
            title: "School + Future Skills",
            desc: "We cover your school syllabus AND teach coding logic simultaneously."
        },
        {
            icon: <Users size={32} />,
            color: "text-indigo-600",
            bg: "bg-indigo-100",
            title: "Small Batch Sizes",
            desc: "Personal attention ensures no doubt goes unsolved."
        }
    ];

    return (
        <section id="why-us" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-indigo-600 font-semibold tracking-wider uppercase text-sm">The SkillSnap Advantage</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Why Parents Trust Us</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reasons.map((item, index) => (
                        <div key={index} className="p-8 rounded-3xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center mb-6`}>
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                            <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// --- Bento Grid (Curriculum) ---
const BentoGrid = () => {
  return (
    <section id="curriculum" className="bg-slate-50 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
            Curriculum That <span className="text-indigo-600">Matters.</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Designed for Grades 6-10 to maximize exam scores and logical ability.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
          
          {/* Card 1: Coding */}
          <div className="group relative md:col-span-2 md:row-span-2 bg-slate-900 rounded-3xl p-8 overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-1 cursor-pointer flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500 rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
            
            <div>
                <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center mb-6 text-indigo-400">
                  <Code size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Coding & Logic</h3>
                <p className="text-slate-400">Python, HTML/CSS, and Logic building. Prepare them for the tech driven future.</p>
            </div>
            
            <div className="bg-slate-800/50 rounded-xl p-4 mt-8 border border-slate-700 font-mono text-xs text-emerald-400">
               <p># Future Ready</p>
               <p>student.learn("Logic")</p>
               <p>student.score += 100</p>
            </div>
          </div>

          {/* Card 2: Maths */}
          <div className="group relative md:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-slate-100 transition-all hover:shadow-xl hover:-translate-y-1 cursor-pointer overflow-hidden">
            <div className="absolute -right-10 -top-10 text-slate-50 opacity-50 group-hover:scale-110 transition-transform duration-500">
               <Calculator size={200} />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center mb-4 text-amber-600">
                <Calculator size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Mathematics</h3>
              <p className="text-slate-500 mt-1">Visual geometry & algebra. We simplify the toughest concepts.</p>
            </div>
          </div>

          {/* Card 3: Languages */}
          <div className="group relative bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-8 transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer border border-pink-100">
            <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center mb-4 text-pink-600">
              <BookOpen size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">English & Hindi</h3>
            <p className="text-slate-500 mt-2 text-sm">Grammar excellence & creative storytelling.</p>
          </div>

          {/* Card 4: Stats */}
          <div className="group relative bg-indigo-600 rounded-3xl p-8 transition-all hover:shadow-lg hover:shadow-indigo-200 hover:-translate-y-1 cursor-pointer text-white flex flex-col justify-center items-center text-center">
             <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mb-3 backdrop-blur-sm">
                <Trophy size={28} />
             </div>
             <h3 className="text-3xl font-bold">100%</h3>
             <p className="text-indigo-100 text-sm">Student Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Testimonials ---
const Testimonials = () => {
    return (
        <section className="py-20 bg-white overflow-hidden">
             <div className="max-w-7xl mx-auto px-4 mb-12 text-center">
                <h2 className="text-3xl font-bold text-slate-900">Stories of Success</h2>
             </div>
             
             {/* Horizontal Scroll Container */}
             <div className="flex gap-6 overflow-x-auto pb-8 px-4 sm:px-8 snap-x">
                 {[1,2,3].map((i) => (
                     <div key={i} className="snap-center shrink-0 w-[300px] md:w-[400px] bg-slate-50 p-8 rounded-3xl border border-slate-100">
                         <div className="flex gap-1 text-amber-400 mb-4">
                             {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                         </div>
                         <p className="text-slate-700 mb-6 italic">
                            "My son used to fear Maths, but after 2 months with SkillSnap, he's actually enjoying it. The coding classes are a great bonus!"
                         </p>
                         <div className="flex items-center gap-3">
                             <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-indigo-600">
                                {String.fromCharCode(64 + i)}
                             </div>
                             <div>
                                 <p className="font-bold text-slate-900">Mrs. Sharma</p>
                                 <p className="text-xs text-slate-500">Mother of Class 8 Student</p>
                             </div>
                         </div>
                     </div>
                 ))}
             </div>
        </section>
    )
}

// --- FAQ Section ---
const FAQ = () => {
    const faqs = [
        { q: "Is this for CBSE or ICSE students?", a: "We cover syllabus for CBSE, ICSE, and major State Boards. Our tutors adapt to your child's specific textbook." },
        { q: "Do I need a laptop for coding classes?", a: "A laptop is recommended for the best experience, but our coding platform works on tablets as well!" },
        { q: "How many students are in one class?", a: "We maintain a strict 1:5 ratio to ensure every student gets personal attention." },
        { q: "Can I get a refund if I don't like it?", a: "Yes, we offer a 'no questions asked' refund policy within the first 2 weeks of enrollment." },
    ];

    return (
        <section className="py-20 bg-slate-50">
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <details key={index} className="group bg-white rounded-2xl p-6 cursor-pointer border border-slate-100 shadow-sm open:shadow-md transition-all">
                            <summary className="flex justify-between items-center font-semibold text-slate-900 list-none">
                                {faq.q}
                                <span className="group-open:rotate-180 transition-transform"><ChevronDown size={20}/></span>
                            </summary>
                            <p className="text-slate-600 mt-4 leading-relaxed">{faq.a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

// --- Footer ---
const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
                
                {/* Brand */}
                <div className="col-span-1 md:col-span-1">
                    {/* REPLACEMENT CODE FOR FOOTER LOGO */}
                    <div className="flex items-center gap-1 mb-6 select-none">
                        {/* 'Skill': Black text on White Background (Inverted for dark footer) */}
                        <span className="bg-white text-slate-900 px-3 py-1 font-extrabold text-2xl">
                            Skill
                        </span>
                        {/* 'Snap': White text */}
                        <span className="text-white font-extrabold text-2xl">
                            Snap
                        </span>
                    </div>
                    <p className="text-slate-400 text-sm mb-6">
                        Making learning fun, effective, and future-ready for students of Class 6-10.
                    </p>
                    <div className="flex gap-4">
                        <Facebook size={20} className="hover:text-white cursor-pointer" />
                        <Instagram size={20} className="hover:text-white cursor-pointer" />
                        <Linkedin size={20} className="hover:text-white cursor-pointer" />
                    </div>
                </div>

                {/* Links */}
                <div>
                    <h4 className="text-white font-bold mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white">About Us</a></li>
                        <li><a href="#" className="hover:text-white">Curriculum</a></li>
                        <li><a href="#" className="hover:text-white">Pricing</a></li>
                        <li><a href="#" className="hover:text-white">Teachers</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="text-white font-bold mb-4">Contact</h4>
                    <ul className="space-y-3 text-sm">
                        <li className="flex gap-2 items-center"><Phone size={16}/> +91 98765 43210</li>
                        <li className="flex gap-2 items-center"><Mail size={16}/> hello@skillsnap.com</li>
                        <li className="text-slate-500">New Delhi, India</li>
                    </ul>
                </div>

                {/* Legal */}
                <div>
                    <h4 className="text-white font-bold mb-4">Legal</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500">
                © {new Date().getFullYear()} SkillSnap Learning. All rights reserved.
            </div>
        </footer>
    )
}

// --- Main Page ---
export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans selection:bg-indigo-100">
      <Navbar />
      <HeroSection />
      <WhyChooseUs />
      <BentoGrid />
      <Testimonials />
      <FAQ />
      
      {/* Final Lead Capture CTA */}
      <section className="bg-indigo-600 py-20 px-4 text-center">
          <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-6">Unlock Your Child's True Potential</h2>
              <p className="text-indigo-100 mb-8 text-lg">Don't let them struggle with basics. Give them the SkillSnap advantage today.</p>
              
              <div className="bg-white p-2 rounded-full flex flex-col sm:flex-row gap-2 max-w-lg mx-auto shadow-2xl">
                  <input type="email" placeholder="Enter parent's email address" className="flex-1 px-6 py-3 rounded-full outline-none text-slate-900" />
                  <button className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold hover:bg-slate-800 transition-colors">
                      Get Started
                  </button>
              </div>
          </div>
      </section>

      <Footer />
    </main>
  );
}