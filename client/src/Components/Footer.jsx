import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-500">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-zinc-500 text-sm font-mono text-center md:text-left">
          © {new Date().getFullYear()} HIT LAKHANI. ALL RIGHTS RESERVED.
        </div>
        
        <div className="flex items-center gap-6 md:gap-8 flex-wrap justify-center">
           <a 
            href="https://github.com/lakhani12" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-electric-blue transition-colors text-sm font-mono uppercase tracking-widest"
          >
            GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/hitlakhani/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-electric-blue transition-colors text-sm font-mono uppercase tracking-widest"
          >
            LinkedIn
          </a>
          <div className="flex items-center gap-2">
            <span className="text-zinc-600 text-xs font-mono uppercase tracking-widest">Built with</span>
            <span className="text-zinc-900 dark:text-zinc-100 font-bold text-sm">React + Tailwind 4</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
