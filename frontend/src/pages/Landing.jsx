import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Layers3,
  Play,
  Sparkles,
  Terminal,
  Trophy,
  Zap,
  Cpu,
} from 'lucide-react';

// --- DATA ---
const MODULES = [
  { 
    id: 1, 
    title: 'Introduction to JavaScript', 
    desc: 'Discover how JS was created in 10 days, why it beat Java and C++, and its role in modern web development.', 
    tags: ['History', 'Engines vs Runtimes', 'Execution'] 
  },
  { 
    id: 2, 
    title: 'JavaScript Fundamentals', 
    desc: 'Explore the V8 engine, the call stack vs heap, variable declarations, and the 8 core data types.', 
    tags: ['V8 Engine', 'var/let/const', 'Primitives'] 
  },
  { 
    id: 3, 
    title: 'Operators & Type Coercion', 
    desc: 'Master arithmetic, logical operations, strict equality (===), and how JavaScript automatically converts data types.', 
    tags: ['== vs ===', 'coercion', 'operators'] 
  },
  { 
    id: 4, 
    title: 'Logic, Loops & Data', 
    desc: 'Master decision making with if/else, iterate with loops, and deeply understand Numbers and Strings.', 
    tags: ['if/else', 'loops', 'strings'] 
  },
  {
  id: 5,
  title: 'Arrays, Objects, Functions',
  desc: 'Learn how to store data, organize information using objects, and create reusable logic with functions in JavaScript.',
  tags: ['arrays', 'objects', 'functions']
},
  { id: 6, title: 'Async JavaScript', desc: 'Callbacks, Promises, and async/await. Fetch data from APIs.', tags: ['async/await', 'fetch', 'promises'] },
];

const CHALLENGES = [
  {
    name: 'Hello World',
    code: `// Welcome to LevelUpDev Playground!\n\nconst greet = (name) => {\n  return \`Hello, \${name}!\`;\n};\n\nconsole.log(greet("World"));`
  },
  {
    name: 'Array Magic',
    code: `// Array magic\nconst scores = [85, 42, 91, 67];\nconst passing = scores.filter(s => s >= 60);\nconsole.log("Passing:", passing);`
  }
];

const QUESTIONS = [
  { q: "What's the output of: typeof null", opts: ['"null"', '"object"', '"undefined"', '"boolean"'], ans: 1, explain: "A known JS quirk - null returns 'object'." },
  { q: "Which method creates a new array without mutating the original?", opts: [".push()", ".splice()", ".map()", ".sort()"], ans: 2, explain: "map() returns a new array." },
  { q: "What does the '===' operator check?", opts: ["Value only", "Type only", "Value and type", "Reference equality"], ans: 2, explain: "=== is strict equality." }
];

const MODULE_THEMES = [
  'from-cyan-400 to-blue-500',
  'from-fuchsia-400 to-violet-500',
  'from-amber-300 to-orange-500',
  'from-emerald-300 to-teal-500',
  'from-rose-400 to-pink-500',
  'from-lime-300 to-green-500',
];

// --- ANIMATION VARIANTS ---
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function Landing() {
  const [activeModule, setActiveModule] = useState(1);
  const [activeChallenge, setActiveChallenge] = useState(0);
  const [codeStr, setCodeStr] = useState(CHALLENGES[0].code);
  const [output, setOutput] = useState([{ type: 'info', text: '// Output appears here when you click Run' }]);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });

  // Quiz State
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);

  const runCode = () => {
    setOutput([]);
    const logs = [];
    const origLog = console.log;

    console.log = (...args) => {
      logs.push({
        type: 'log',
        text: '> ' + args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')
      });
    };

    try {
      // eslint-disable-next-line no-eval
      eval(codeStr);
      if (logs.length === 0) {
        logs.push({ type: 'info', text: '// No output. Add console.log() to see results.' });
      }
      setOutput(logs);
    } catch (e) {
      setOutput([{ type: 'error', text: 'x ' + e.message }]);
    } finally {
      console.log = origLog;
    }
  };

  const handleAnswer = (idx) => {
    if (answered) return;
    setAnswered(true);
    setSelectedOpt(idx);
    if (idx === QUESTIONS[qIdx].ans) setScore(prev => prev + 1);
  };

  const nextQuestion = () => {
    setQIdx(prev => prev + 1);
    setAnswered(false);
    setSelectedOpt(null);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#070816] text-slate-100 font-['DM_Sans'] selection:bg-cyan-300/25">
      {/* Top Scroll Progress Bar */}
      <motion.div style={{ scaleX }} className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300" />

      {/* --- NAVIGATION --- */}
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-[#070816]/60 backdrop-blur-2xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#" className="font-['Syne'] text-xl font-extrabold tracking-tight text-white flex items-center gap-1">
            Level<span className="text-cyan-400">Up</span><span className="text-fuchsia-400">Code</span>
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {['Curriculum', 'Playground', 'Quiz'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="rounded-full px-4 py-2 text-sm font-semibold text-slate-400 transition hover:bg-white/10 hover:text-white">
                {link}
              </a>
            ))}
          </div>
          <a href="#curriculum" className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-extrabold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]">
            Start Learning <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
          </a>
        </div>
      </nav>

      {/* --- HERO SECTION (Cyan/Fuchsia Vibe) --- */}
      <section className="relative flex min-h-screen items-center justify-center pt-20">
        {/* Ambient Glow */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vw] bg-fuchsia-600/15 rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
        <div className="absolute left-1/4 top-1/3 w-[40vw] h-[30vw] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

        <motion.div 
          variants={staggerContainer} initial="hidden" animate="show"
          className="relative z-10 mx-auto max-w-5xl px-6 text-center"
        >
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cyan-300">
            <Sparkles size={14} /> The Modern Standard
          </motion.div>
          <motion.h1 variants={fadeUp} className="font-['Syne'] text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] mb-8">
            Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500">JavaScript</span><br />
            like a senior dev.
          </motion.h1>
          <motion.p variants={fadeUp} className="mx-auto mb-10 max-w-2xl text-lg md:text-xl font-light text-slate-400 leading-relaxed">
            An interactive, structured path from zero to confident engineer. Real code, instant feedback, and zero fluff.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4">
            <a href="#curriculum" className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 text-sm font-extrabold text-slate-950 shadow-[0_0_40px_rgba(34,211,238,0.4)] transition hover:-translate-y-1 hover:shadow-[0_0_60px_rgba(34,211,238,0.6)]">
              <Play size={18} fill="currentColor" /> Explore Curriculum
            </a>
            <a href="#playground" className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/10">
              <Terminal size={18} /> Open Editor
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* --- STATS SECTION (Amber/Orange Vibe) --- */}
      {/* --- ABOUT SECTION (Detailed Breakdown) --- */}
      <motion.section 
        initial="hidden" 
        whileInView="show" 
        viewport={{ once: true, margin: "-100px" }} 
        variants={staggerContainer}
        className="relative border-y border-white/5 bg-[#0a0c20]/80 py-24 backdrop-blur-xl overflow-hidden"
      >
        {/* Subtle Ambient Glow */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[30vw] h-[30vw] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column: Detailed Text */}
            <motion.div variants={fadeUp} className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-orange-300">
                <BookOpen size={14} /> About LevelUpCode
              </div>
              <h2 className="font-['Syne'] text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-white">
                Move beyond <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-500">passive learning.</span>
              </h2>
              <div className="space-y-6 text-slate-400 text-lg font-light leading-relaxed">
                <p>
                  JavaScript may have been prototyped in just 10 days back in 1995, but today it is the undisputed powerhouse of the modern web. However, reading documentation isn't enough to master it; you need to write, break, and fix code.
                </p>
                <p>
                  LevelUpCode is engineered to bridge the gap between absolute beginner and confident software engineer. We bypass outdated practices (like <code className="text-amber-300/80 bg-amber-400/10 px-1.5 py-0.5 rounded">var</code> and loose equality) and focus purely on modern ES6+ standards, memory management, and functional programming patterns.
                </p>
                <p>
                  By combining deep, "under-the-hood" theoretical knowledge with a zero-setup, instant-feedback execution environment, we ensure you don't just learn the syntax—you learn how JavaScript actually <em>thinks</em>.
                </p>
              </div>
            </motion.div>

            {/* Right Column: Core Pillars Grid */}
            <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-4">
              
              <div className="bg-[#0f122e]/60 border border-white/5 p-6 rounded-2xl hover:border-amber-500/30 transition-colors duration-300">
                <Cpu className="text-amber-400 mb-4" size={28} />
                <h3 className="font-['Syne'] text-xl font-bold text-white mb-2">V8 Engine Deep Dive</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Understand how your code is parsed, JIT compiled, and executed directly by the CPU.
                </p>
              </div>

              <div className="bg-[#0f122e]/60 border border-white/5 p-6 rounded-2xl hover:border-orange-500/30 transition-colors duration-300">
                <Terminal className="text-orange-400 mb-4" size={28} />
                <h3 className="font-['Syne'] text-xl font-bold text-white mb-2">Live Execution</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Test your logic instantly. Our built-in playground means zero local environment setup is required.
                </p>
              </div>

              <div className="bg-[#0f122e]/60 border border-white/5 p-6 rounded-2xl hover:border-amber-500/30 transition-colors duration-300">
                <Layers3 className="text-amber-400 mb-4" size={28} />
                <h3 className="font-['Syne'] text-xl font-bold text-white mb-2">Memory Architecture</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Master the Call Stack, the Heap, and understand exactly how references and primitives differ.
                </p>
              </div>

              <div className="bg-[#0f122e]/60 border border-white/5 p-6 rounded-2xl hover:border-orange-500/30 transition-colors duration-300">
                <Zap className="text-orange-400 mb-4" size={28} />
                <h3 className="font-['Syne'] text-xl font-bold text-white mb-2">Modern Standards</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Write clean, defensive code using strict equality, arrow functions, and functional array methods.
                </p>
              </div>

            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* --- CURRICULUM SECTION (Dynamic Theming) --- */}
      <section id="curriculum" className="py-32 px-6">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="mx-auto max-w-7xl">
          <motion.div variants={fadeUp} className="mb-16 text-center">
            <h2 className="font-['Syne'] text-4xl md:text-6xl font-extrabold mb-6">The Learning Path</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">A structured journey covering every essential concept, with real-world projects at every major milestone.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map((mod, index) => {
              const isAvailable = mod.id <= 4;
              const themeGradient = MODULE_THEMES[index % MODULE_THEMES.length];

              const CardContent = (
                <motion.div 
                  variants={fadeUp}
                  onMouseEnter={() => isAvailable && setActiveModule(mod.id)}
                  className={`group relative h-full flex flex-col p-8 rounded-2xl border transition-all duration-500 overflow-hidden ${
                    isAvailable 
                      ? (activeModule === mod.id ? 'bg-[#0f122e] border-white/20' : 'bg-[#0a0c20] border-white/5 hover:border-white/10 cursor-pointer') 
                      : 'bg-[#070816]/50 border-white/5 cursor-not-allowed opacity-60'
                  }`}
                >
                  {/* Dynamic Hover Glow Background */}
                  {isAvailable && activeModule === mod.id && (
                    <div className={`absolute inset-0 bg-gradient-to-br ${themeGradient} opacity-[0.03] pointer-events-none`} />
                  )}

                  {/* Header */}
                  <div className="flex justify-between items-center mb-6 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-lg font-['Syne'] font-bold text-slate-900 transition-all duration-500 ${isAvailable && activeModule === mod.id ? `bg-gradient-to-br ${themeGradient} shadow-[0_0_20px_rgba(255,255,255,0.2)]` : 'bg-slate-800 text-slate-400'}`}>
                        {mod.id}
                      </div>
                      <span className="font-['JetBrains_Mono'] text-[10px] text-slate-500 tracking-widest font-bold uppercase">
                        Module {mod.id.toString().padStart(2, '0')}
                      </span>
                    </div>
                    {!isAvailable && (
                      <span className="font-['JetBrains_Mono'] text-[9px] px-2.5 py-1 rounded-full bg-slate-900 text-slate-500 border border-slate-800 uppercase tracking-widest">
                        Coming Soon
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <h3 className={`font-['Syne'] text-2xl font-bold mb-3 relative z-10 transition-colors duration-300 ${isAvailable && activeModule === mod.id ? 'text-white' : 'text-slate-300'}`}>
                    {mod.title}
                  </h3>
                  <p className="text-sm text-slate-500 font-light leading-relaxed mb-8 flex-grow relative z-10">
                    {mod.desc}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                    {mod.tags.map(tag => (
                      <span key={tag} className={`font-['JetBrains_Mono'] text-[10px] px-3 py-1.5 rounded-full border transition-colors ${
                        isAvailable && activeModule === mod.id
                          ? 'bg-white/10 text-slate-200 border-white/20' 
                          : 'bg-slate-900 text-slate-500 border-slate-800'
                      }`}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Indicator Line at bottom */}
                  {isAvailable && activeModule === mod.id && (
                    <motion.div layoutId="curriculum-indicator" className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${themeGradient}`} />
                  )}
                </motion.div>
              );

              return isAvailable ? (
                <Link to={`/module/${mod.id}`} key={mod.id} className="block h-full">
                  {CardContent}
                </Link>
              ) : (
                <div key={mod.id} className="block h-full">
                  {CardContent}
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* --- PLAYGROUND SECTION (Emerald/Teal Vibe) --- */}
      <section id="playground" className="relative py-32 px-6 bg-[#040e14]">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-10 gap-6">
            <motion.div variants={fadeUp} className="max-w-2xl">
              <h2 className="font-['Syne'] text-4xl md:text-5xl font-extrabold mb-4 text-emerald-50">Write. Run. Learn.</h2>
              <p className="text-emerald-900/60 text-lg">No setup needed. Jump into the live editor and start executing real JavaScript immediately.</p>
            </motion.div>
            <motion.div variants={fadeUp} className="flex gap-2 bg-emerald-950/30 p-1.5 rounded-xl border border-emerald-900/50">
              {CHALLENGES.map((chal, i) => (
                <button 
                  key={i}
                  onClick={() => { setActiveChallenge(i); setCodeStr(chal.code); setOutput([]); }}
                  className={`font-['JetBrains_Mono'] text-xs px-5 py-2.5 rounded-lg transition-all ${activeChallenge === i ? 'bg-emerald-500 text-[#040e14] font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'text-emerald-600 hover:text-emerald-400 hover:bg-emerald-900/30'}`}
                >
                  {chal.name}
                </button>
              ))}
            </motion.div>
          </div>

          <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-2 gap-4 rounded-3xl p-4 bg-[#0a141b] border border-emerald-900/30 shadow-2xl">
            {/* Editor */}
            <div className="bg-[#020609] rounded-2xl flex flex-col h-[500px] border border-white/5 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 bg-[#040a0e]">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                </div>
                <div className="font-['JetBrains_Mono'] text-xs text-emerald-700 flex items-center gap-2"><Code2 size={14}/> script.js</div>
                <div className="w-12"></div>
              </div>
              <textarea 
                spellCheck="false" value={codeStr} onChange={(e) => setCodeStr(e.target.value)}
                className="flex-1 bg-transparent p-6 font-['JetBrains_Mono'] text-sm text-emerald-100/90 resize-none focus:outline-none leading-relaxed"
              />
              <div className="px-5 py-4 border-t border-white/5 bg-[#040a0e] flex gap-3">
                <button onClick={runCode} className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-[#020609] font-['Syne'] font-bold text-sm px-6 py-2.5 rounded-lg shadow-lg transition-colors">
                  <Play size={14} fill="currentColor"/> Run Code
                </button>
                <button onClick={() => setOutput([])} className="text-emerald-700 font-['Syne'] font-bold text-sm px-6 py-2.5 border border-emerald-900/50 rounded-lg hover:text-emerald-400 hover:bg-emerald-900/20 transition-colors">
                  Clear
                </button>
              </div>
            </div>

            {/* Console */}
            <div className="bg-[#020609] rounded-2xl flex flex-col h-[500px] border border-white/5 overflow-hidden relative">
              <div className="absolute inset-0 bg-emerald-900/5 pointer-events-none" />
              <div className="flex items-center justify-center px-5 py-4 border-b border-white/5 bg-[#040a0e]">
                <div className="font-['JetBrains_Mono'] text-xs text-emerald-700">console output</div>
              </div>
              <div className="flex-1 p-6 font-['JetBrains_Mono'] text-sm overflow-y-auto space-y-2 relative z-10">
                {output.map((log, i) => (
                  <div key={i} className={`whitespace-pre-wrap break-words ${log.type === 'error' ? 'text-rose-400' : log.type === 'info' ? 'text-emerald-800' : 'text-teal-300'}`}>
                    {log.text}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* --- QUIZ SECTION (Rose/Violet Vibe) --- */}
      <section id="quiz" className="relative py-32 px-6">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-rose-600/10 rounded-full blur-[150px] pointer-events-none" />
        
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="mx-auto max-w-3xl relative z-10">
          <motion.div variants={fadeUp} className="text-center mb-12">
            <h2 className="font-['Syne'] text-4xl md:text-5xl font-extrabold mb-4">Knowledge Check</h2>
            <p className="text-rose-200/50 text-lg">A quick set of questions to verify your understanding.</p>
          </motion.div>
          
          <motion.div variants={fadeUp} className="bg-[#0a0610] border border-rose-900/30 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
            {qIdx < QUESTIONS.length ? (
              <AnimatePresence mode="wait">
                <motion.div key={qIdx} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="w-full">
                  <div className="flex justify-between items-center mb-8">
                    <span className="font-['JetBrains_Mono'] text-xs font-bold text-rose-500 bg-rose-500/10 px-3 py-1 rounded-full tracking-widest">QUESTION {qIdx + 1}</span>
                    <span className="font-['JetBrains_Mono'] text-xs text-rose-500/50">{qIdx + 1} of {QUESTIONS.length}</span>
                  </div>

                  <h3 className="font-['Syne'] text-2xl md:text-3xl font-bold mb-8 leading-tight text-white">{QUESTIONS[qIdx].q}</h3>
                  
                  <div className="flex flex-col gap-3">
                    {QUESTIONS[qIdx].opts.map((opt, i) => {
                      let btnStyle = "bg-[#100a1a] border-white/5 text-slate-300 hover:border-rose-500/50 hover:bg-rose-500/5";
                      if (answered) {
                        if (i === QUESTIONS[qIdx].ans) btnStyle = "bg-rose-500/20 border-rose-500 text-rose-300";
                        else if (i === selectedOpt) btnStyle = "bg-red-950/40 border-red-500/50 text-red-400";
                        else btnStyle = "bg-[#100a1a] border-white/5 text-slate-600 opacity-50";
                      }

                      return (
                        <button key={i} onClick={() => handleAnswer(i)} disabled={answered} className={`font-['JetBrains_Mono'] text-sm md:text-base text-left px-6 py-5 rounded-xl border transition-all duration-300 flex items-center justify-between ${btnStyle}`}>
                          {opt}
                          {answered && i === QUESTIONS[qIdx].ans && <CheckCircle2 size={20} className="text-rose-400" />}
                        </button>
                      )
                    })}
                  </div>

                  {answered && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 flex flex-col md:flex-row md:items-center justify-between border-t border-rose-900/30 pt-8 gap-4">
                      <span className="text-sm text-rose-200/70 bg-rose-900/20 px-4 py-2 rounded-lg">{QUESTIONS[qIdx].explain}</span>
                      <button onClick={nextQuestion} className="bg-rose-500 hover:bg-rose-400 text-[#0a0610] font-['Syne'] font-bold text-sm px-8 py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
                        Next Question <ArrowRight size={16}/>
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                <Trophy size={64} className="mx-auto text-rose-400 mb-6" />
                <h3 className="font-['Syne'] text-4xl font-bold mb-4 text-white">Quiz Complete!</h3>
                <p className="text-rose-200/60 text-lg mb-8">You scored {score} out of {QUESTIONS.length}</p>
                <button onClick={() => { setQIdx(0); setScore(0); setAnswered(false); }} className="bg-[#100a1a] text-white border border-rose-900/50 font-['Syne'] font-bold px-8 py-3.5 rounded-xl hover:bg-rose-950/30 transition-colors">
                  Retake Quiz
                </button>
              </motion.div>
            )}

            {/* Quiz Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#100a1a]">
              <motion.div className="h-full bg-gradient-to-r from-rose-500 to-fuchsia-500" initial={{ width: 0 }} animate={{ width: `${(qIdx / QUESTIONS.length) * 100}%` }} transition={{ duration: 0.5 }} />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="border-t border-white/5 bg-[#04050b] py-12 text-center text-sm text-slate-600 font-light mt-12 relative z-10">
        <p className="mb-2"><strong className="text-slate-300 font-['Syne'] font-bold tracking-wider">LevelUpCode</strong></p>
        <p>A modern platform for engineers and Developers</p>
      </footer>
    </div>
  );
}