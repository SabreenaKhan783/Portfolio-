import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Globe, Database } from 'lucide-react';

const About = () => {
  // Define professional strengths with custom branding colors and icons
  const strengths = [
    {
      title: 'MoTH Internship',
      desc: 'Completed an internship at ZETSOL Technologies, strengthening real-world development and teamwork skills.',
      icon: Cpu,
      iconBg: 'bg-purple-500/10 text-[#a78bfa]',
      iconColor: 'text-[#a78bfa]',
    },
    {
      title: 'Pixel-Perfect UI/UX',
      desc: 'Designing beautiful, responsive, and tactile interfaces.',
      icon: Globe,
      iconBg: 'bg-cyan-500/10 text-[#38bdf8]',
      iconColor: 'text-[#38bdf8]',
    },
    {
      title: 'Database Architecture',
      desc: 'Structuring queries and schemas using MongoDB.',
      icon: Database,
      iconBg: 'bg-emerald-500/10 text-emerald-400',
      iconColor: 'text-emerald-400',
    },
    {
      title: 'Clean Modular Code',
      desc: 'Writing highly documented, reusable components.',
      icon: Code2,
      iconBg: 'bg-blue-500/10 text-[#60a5fa]',
      iconColor: 'text-[#60a5fa]',
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto relative overflow-hidden">
      {/* Scroll Reveal Entrance Wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 md:text-5xl">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Sabreena Khan</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Portrait */}
          <div className="lg:col-span-5 flex justify-center relative order-2 lg:order-1">
            {/* Background circular glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-20 blur-3xl rounded-full animate-pulse" />
            
            {/* Rotating border glow ring */}
            <div className="absolute -inset-1 rounded-[2.2rem] bg-gradient-to-r from-primary via-secondary to-accent opacity-70 blur-[2px] animate-spin-slow pointer-events-none" style={{ animationDuration: '10s' }} />

            {/* Floating Portrait Container */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full max-w-sm aspect-square rounded-[2rem] overflow-hidden glass-card shadow-2xl p-1 border border-white/10 dark:border-white/10 light:border-slate-200/50"
            >
              <img
                src="/me Ai.jpg"
                alt="Sabreena Khan Profile"
                width={600}
                height={600}
                className="h-full w-full rounded-[1.8rem] object-cover grayscale transition-all duration-700 hover:grayscale-0"
              />
              <div className="absolute bottom-4 right-4 glass-card flex items-center gap-1.5 rounded-xl border border-white/10 p-3 shadow-lg dark:border-white/10 light:border-slate-200/50">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">Available for Hire</span>
              </div>
            </motion.div>
          </div>

          {/* Column 2: Biography & Strengths */}
          <div className="lg:col-span-7 space-y-8 order-1 lg:order-2">
            <div className="glass-card rounded-squircle p-8 border border-white/10 dark:border-white/10 light:border-slate-200/50 space-y-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 md:text-2xl">
                Transforming Ideas into Real-World Solutions
              </h3>
              
              <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                I am an Intermediate student, MERN Stack Developer, and UI/UX Designer passionate about building modern, responsive, and user-friendly web applications. I enjoy learning new technologies and creating solutions that deliver great user experiences.
              </p>

              <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                I completed a one-month internship at ZETSOL Technologies, where I gained hands-on experience in a professional development environment and improved my technical, problem-solving, and teamwork skills.
              </p>

              <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                I have experience with HTML, CSS, JavaScript, React.js, Tailwind CSS, Node.js, Express.js, and MongoDB, and I am continuously enhancing my skills to grow as a Full Stack MERN Developer.
              </p>
            </div>

            {/* Strengths Responsive 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {strengths.map((strength) => {
                const IconComponent = strength.icon;
                return (
                  <motion.div
                    key={strength.title}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="glass-card p-5 rounded-2xl border border-white/10 hover:border-primary/30 dark:border-white/10 light:border-slate-200/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 relative group overflow-hidden cursor-pointer"
                  >
                    {/* Inner Hover Glow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    
                    <div className="flex gap-4 items-start relative z-10">
                      <div className={`p-2.5 rounded-xl ${strength.iconBg} flex items-center justify-center`}>
                        <IconComponent size={20} className={strength.iconColor} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {strength.title}
                        </h4>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {strength.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default About;
