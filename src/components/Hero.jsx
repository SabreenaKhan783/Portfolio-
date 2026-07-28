import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, ArrowDown, Cpu, Globe, Database, Smartphone } from 'lucide-react';

const mockCodeLines = [
  { num: 1, content: "const app = express();" },
  { num: 2, content: "" },
  { num: 3, content: "app.use(cors());" },
  { num: 4, content: "app.use(express.json());" },
  { num: 5, content: "" },
  { num: 6, content: "mongoose.connect(process.env.MONGO_URI)" },
  { num: 7, content: "  .then(() => console.log('DB connected'));" },
  { num: 8, content: "" },
  { num: 9, content: "app.listen(PORT, () => {" },
  { num: 10, content: "  console.log(`Server running on port ${PORT}`);" },
  { num: 11, content: "});" },
];
 
const Hero = () => {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };



  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden bg-slate-50 px-6 py-20 text-slate-900 transition-colors duration-300 dark:bg-[#070b13] dark:text-white md:px-12"
    >
      {/* SaaS Coordinate Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ mixBlendMode: 'overlay' }}>
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
              <circle cx="60" cy="60" r="1.5" fill="rgba(255, 255, 255, 0.2)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>

      {/* Background Neon Blur Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div
          animate={{
            x: [0, 60, -30, 0],
            y: [0, -40, 50, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[400px] md:w-[700px] h-[400px] md:h-[700px] rounded-full bg-primary/10 blur-[90px] md:blur-[130px] top-[-10%] left-[-15%]"
        />
        <motion.div
          animate={{
            x: [0, -50, 60, 0],
            y: [0, 50, -30, 0],
            scale: [1, 0.95, 1.05, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-secondary/10 blur-[90px] md:blur-[130px] bottom-[-10%] right-[-10%]"
        />
      </div>

      {/* Hero Layout Split Grid */}
      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center text-left">

        {/* Left Column: Heading and CTAs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-6 flex flex-col items-start"
        >
          {/* Accent top badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-light font-mono text-xs font-semibold tracking-wider"
          >
            <Sparkles size={12} className="animate-pulse" />
            <span>WELCOME TO MY PORTFOLIO</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-none text-slate-900 dark:text-white"
          >
            Hi, I'm <br className="hidden sm:inline" />
            <span className="gradient-text-animated">Sabreena Khan</span>
          </motion.h1>

          {/* Subheading */}
          <motion.h2
            variants={itemVariants}
            className="font-mono text-xl sm:text-2xl md:text-3xl font-semibold tracking-wide text-primary dark:text-secondary"
          >
            MERN Stack Developer
          </motion.h2>

          {/* Bio text */}
          <motion.p
            variants={itemVariants}
            className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base md:text-lg dark:text-slate-300"
          >
            I engineer high-fidelity <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-secondary-light font-semibold border-b border-primary/20 pb-0.5">web and mobile applications</span>, focusing on performance, elegant UI/UX design patterns, and clean scalable API architectures.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03, translateY: -2, boxShadow: "0 0 25px rgba(124,58,237,0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-lg transition-all text-center flex items-center justify-center gap-2 text-sm"
            >
              <span>View Projects</span>
              <Terminal size={14} />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, translateY: -2, backgroundColor: "rgba(124,58,237,0.12)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-slate-300 bg-white/80 text-slate-700 font-bold transition-all text-center text-sm dark:border-primary/30 dark:bg-slate-900/40 dark:text-primary-light"
            >
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Column: Floating Mock Terminal IDE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center w-full relative"
        >
          {/* Outer glow aura behind terminal */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-10 blur-3xl rounded-3xl pointer-events-none" />

          {/* Levitation Wrapper */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-full max-w-[450px] overflow-hidden rounded-[20px] border border-slate-200/70 bg-white/80 shadow-[0_20px_50px_rgba(15,23,42,0.1)] backdrop-blur-[16px] dark:border-white/10 dark:bg-slate-950/70 dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            {/* Header: IDE Tabs */}
            <div className="flex items-center justify-between border-b border-slate-200/70 bg-slate-100/80 px-5 py-3 dark:border-white/5 dark:bg-slate-950/40">
              {/* Terminal controls */}
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
              </div>
              {/* Tab filename */}
              <div className="flex items-center gap-1.5 rounded-md border border-slate-200/70 bg-white/80 px-3 py-1 dark:border-white/5 dark:bg-slate-900">
                <Terminal size={12} className="text-secondary" />
                <span className="font-mono text-[10px] font-semibold tracking-wide text-slate-700 dark:text-slate-300">Server.js</span>
              </div>
              <div className="w-12" /> {/* Spacer */}
            </div>

            {/* Code Content */}
            <div className="overflow-x-auto p-5 font-mono text-[11px] leading-relaxed text-slate-700 select-none dark:text-slate-300">
              <div className="space-y-1">
                {mockCodeLines.map((line) => (
                  <div key={line.num} className="flex group">
                    <span className="w-6 select-none pr-3.5 text-right text-slate-400 group-hover:text-slate-500 dark:text-slate-600 dark:group-hover:text-slate-400">
                      {line.num}
                    </span>
                    <span className="text-slate-300 font-medium">
                      {line.content}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mock Output Terminal */}
            <div className="border-t border-slate-200/70 bg-slate-100/90 p-4 font-mono text-[10px] leading-relaxed text-slate-600 dark:border-white/5 dark:bg-slate-950/90 dark:text-slate-400">
              <div className="mb-1.5 flex items-center gap-1.5 border-b border-slate-200/70 pb-1 font-bold text-slate-500 dark:border-white/5">
                <span>TERMINAL</span>
                <span className="text-[8px] bg-white/5 px-1 rounded">bash</span>
              </div>
              <div className="space-y-0.5 font-medium">
                <p className="text-slate-500">sabreenakhan@macbook ~ % npm run dev</p>
                <p className="text-emerald-500">[nodemon] 3.0.1 - server ready</p>
                <p className="text-slate-400">[nodemon] starting `node Server.js`</p>
                <p className="text-slate-300">Server running on port 5000...</p>
                <p className="text-cyan-400">MongoDB database connected successfully! ✓</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>

      {/* Down Bounce Arrow */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 mt-20 text-slate-500 dark:text-slate-500"
      >
        <ArrowDown size={22} className="opacity-75 animate-bounce" />
      </motion.div>
    </section>
  );
};

export default Hero;
