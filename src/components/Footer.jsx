import React from 'react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Footer = () => {
  const socials = [
    { name: 'GitHub', href: 'https://github.com/', icon: Github },
    { name: 'LinkedIn', href: '#', icon: Linkedin },
    { name: 'Gmail', href: '', icon: Mail },
  ];

  return (
    <footer className="w-full border-t border-white/5 dark:border-white/5 light:border-slate-200/50 bg-slate-950/20 dark:bg-slate-950/20 light:bg-slate-50 transition-colors py-12 px-6 md:px-12 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Left copyright info */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="bg-gradient-to-r from-primary to-secondary bg-clip-text font-mono text-base font-extrabold text-transparent">
            Sabreena Khan
          </div>
          <p className="font-sans text-xs text-slate-600 dark:text-slate-400">
            © 2026 Sabreena Khan. Crafted with MERN Stack Precision.
          </p>
        </div>

        {/* Right social handles */}
        <div className="flex items-center gap-5">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.href}
                className="rounded-lg bg-slate-200/50 p-2 text-slate-600 transition-all duration-300 hover:scale-105 hover:text-primary dark:bg-white/5 dark:text-slate-400 dark:hover:text-primary-light"
                aria-label={social.name}
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>

      </div>
    </footer>
  );
};

export default Footer;
