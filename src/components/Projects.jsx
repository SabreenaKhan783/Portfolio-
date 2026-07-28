import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Layers, ArrowUpRight } from 'lucide-react';
import TechArsenal from './TechArsenal';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { key: 'all', label: 'All' }
  ];

  const projects = [
    {
      id: 1,
      title: 'Safety Website',
      subtitle: 'Secure Safety Hub',
      description: 'A responsive safety-focused website designed to inform users about health guidance, emergency contacts, and safe practices across home and work environments.',
      tags: ['Nextjs', 'Tailwind', 'Typescript','MongoDB','Express Js'],
      category: ['react', 'frontend'],
      image: '/slide1.jpg',
      demoLink: 'https://safety-seven-gamma.vercel.app/',
      codeLink: 'https://github.com/SabreenaKhan783/Safety',
      featured: false
    },
  
    {
      id: 2,
      title: 'Food Website',
      subtitle: 'Food Website ',
      description: ' The Food Website is built using HTML, CSS, and JavaScript, focusing on clean design and a user-friendly interface  It showcases frontend development skills such as layout structuring, styling, and responsiveness.',
      tags: ['MongoDB', 'Express', 'React'],
      category: ['react', 'frontend'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDt4G0NqeEaYlxSu6tzW5wUTkOyyGC7ovVQgvJfKWpyj3BG4gKJg-MEmvkxVWRjKFXJgSNWEK3O9ZbpSXKuchoSSZxqGY1Qwlq1NfgYAug1GR8aKlAbCy39pT3F3eH2Frs9E1j-_pB8TbiUJmL_nPh--vNV5p5-BWC2E4Rv8624qOIAhQq_MEfigot5hBmW7xhvAX8wF6gA_DLw-QEeG1AqSv1trupv5Ji9prQqIXkcoi6ku_b43y6tRmgmbn0fffnmtPFDygVdjGW2',
      demoLink: 'https://sabreena-khan.github.io/Food-Website/',
      codeLink: 'https://sabreena-khan.github.io/Food-Website/',
      featured: true
    },
      {
      id: 3,
      title: 'Interactive Quiz App',
      subtitle: 'Quiz Master Pro',
      description: 'A high-performance assessment platform with real-time score tracking, category filtering, and dynamic difficulty scaling.',
      tags: ['React', 'Tailwind'],
      category: ['react', 'frontend'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIZWuZ9UIgO7E49NIxkg8rhLeC6S05fcsv-KYcWdL2l-jTp5iyHZHjtEj2kZsAIQ0872WF5ZbbWL6gX78x2Hrr0PSDF6fkE0i1d_bfiLU31TKrFe-6aVTfXSCXbcEp7CXc64bKrvkOKD94X36qZurEcDtdE34GtxrGXj4Iyxef5grufiMeGoTVgjxLf8uB13Wbdoolz_4CKS6cNr6NbuPnBTbQ6ctZlYBKPC27pqyOwjTOxwMViXT5dyxFADKZ3qmyopjSf6sfIlBv',
      demoLink: 'https://sabreenakhanquizapp.netlify.app/',
      codeLink: 'https://github.com/SabreenaKhan783/Quiz-App.git',
      featured: false
    },
  ];

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.category.includes(activeFilter);
  });

  return (
    <div id="projects">
      <TechArsenal />
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Scroll Reveal Container */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
        {/* Header Title */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 md:text-5xl">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Works</span>
            </h2>
            <p className="max-w-xl font-sans text-base text-slate-600 dark:text-slate-400">
              A selection of high-fidelity web applications engineered with MERN stack precision, focusing on performance, scalability, and gorgeous interfaces.
            </p>
          </div>

          <motion.a
            href="#"
            whileHover={{ x: 5 }}
            className="flex items-center gap-1 text-sm font-semibold text-primary dark:text-primary-light light:text-primary hover:underline font-mono"
          >
            <span>VIEW FULL ARCHIVE</span>
            <ArrowUpRight size={14} />
          </motion.a>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-start sm:justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveFilter(cat.key)}
              className={`px-6 py-2 rounded-full font-mono text-xs font-semibold tracking-wider transition-all duration-300 ${activeFilter === cat.key
                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md shadow-primary/20 scale-105'
                : 'bg-slate-900/30 dark:bg-slate-900/30 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-600 border border-white/5 dark:border-white/5 light:border-slate-200 hover:bg-slate-800/40 dark:hover:bg-slate-800/40 light:hover:bg-slate-200'
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>


        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={`glass-card glass-card-hover rounded-squircle overflow-hidden flex flex-col h-full shadow-lg`}
              >
                {/* Image & Badges */}
                <div className={`relative overflow-hidden h-52 `}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 dark:from-slate-950/80 light:from-slate-950/20 to-transparent pointer-events-none" />

                  {project.featured && (
                    <span className="absolute top-4 left-4 font-mono text-[10px] tracking-wider bg-secondary text-white px-3 py-1 rounded-full font-bold uppercase">
                      Featured Project
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 flex flex-col flex-grow justify-between">
                  <div className="space-y-4">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] font-semibold text-secondary-light dark:text-secondary-light light:text-secondary px-2.5 py-0.5 rounded bg-secondary/10 border border-secondary/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Titles */}
                    <div>
                      <span className="font-mono text-[11px] text-primary dark:text-primary-light light:text-primary font-bold uppercase tracking-wider block mb-1">
                        {project.subtitle}
                      </span>
                      <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 md:text-2xl">
                        {project.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="font-sans text-sm leading-relaxed text-slate-600 dark:text-slate-350">
                      {project.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 items-center mt-6 pt-4 border-t border-white/5 dark:border-white/5 light:border-slate-100">
                    <motion.a
                      href={project.demoLink}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-grow bg-primary text-white py-2.5 rounded-lg text-center font-mono text-xs font-semibold glow-btn transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={12} />
                    </motion.a>

                    <motion.a
                      href={project.codeLink}
                      whileHover={{ scale: 1.05 }}
                      className="p-2.5 border border-white/10 dark:border-white/10 light:border-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-600 hover:text-primary dark:hover:text-primary-light light:hover:text-primary rounded-lg transition-colors flex items-center justify-center"
                      title="View Source Code"
                    >
                      <Github size={16} />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
    </div>
  );
};

export default Projects;
