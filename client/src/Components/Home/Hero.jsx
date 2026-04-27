import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = ["MERN Stack Developer", "Full-Stack Engineer", "UI Designer"];

  useEffect(() => {
    let timer = setTimeout(() => {
      handleType();
    }, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, typingSpeed]);

  const handleType = () => {
    const i = loopNum % roles.length;
    const fullText = roles[i];
    setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));
    setTypingSpeed(isDeleting ? 80 : 150);
    if (!isDeleting && text === fullText) {
      setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
    }
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z', color: 'text-[#0A66C2]', url: 'https://www.linkedin.com/in/hitlakhani/' },
    { name: 'GitHub', icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z', color: 'text-zinc-900 dark:text-white', url: 'https://github.com/lakhani12' },
    { name: 'Instagram', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441c.795 0 1.439-.645 1.439-1.441s-.644-1.44-1.439-1.44z', color: 'text-[#E4405F]', url: '#' }
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-12 bg-grid relative overflow-hidden transition-colors duration-500">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between relative z-10 gap-12 md:gap-0">
        
        <div className="w-full md:w-3/5 text-center md:text-left order-2 md:order-1">
          <h2 className="text-lg md:text-2xl font-medium text-zinc-500 dark:text-zinc-400 mb-2">Hi! I'm</h2>
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-bold mb-4 tracking-tight text-zinc-900 dark:text-white">
            Hit <span className="text-electric-blue">Lakhani</span>
          </h1>
          
          <div className="h-10 md:h-16 flex items-center justify-center md:justify-start">
            <p className="text-xl sm:text-2xl md:text-4xl font-bold text-zinc-700 dark:text-zinc-300">
              I'm <span className="text-electric-blue">{text}</span>
              <span className="cursor-blink">|</span>
            </p>
          </div>

          <div className="flex justify-center md:justify-start gap-5 md:gap-6 mt-8">
            {socialLinks.map((social) => (
              <a 
                key={social.name} 
                href={social.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`${social.color} hover:scale-110 transition-transform active:scale-95`}
              >
                <svg className="w-7 h-7 md:w-8 md:h-8 fill-current" viewBox="0 0 24 24">
                  <path d={social.icon} />
                </svg>
              </a>
            ))}
          </div>

          <div className="mt-10 md:mt-12 flex justify-center md:justify-start">
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-electric-blue/10 to-electric-blue/5 border border-electric-blue text-electric-blue font-bold rounded-xl hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-all active:scale-95"
            >
              Contact Me
            </button>
          </div>
        </div>

        <div className="w-full md:w-2/5 flex justify-center order-1 md:order-2 relative">
          <div className="text-9xl sm:text-[12rem] md:text-[20rem] font-bold text-zinc-300 dark:text-zinc-800/20 select-none animate-float relative z-0 transition-colors duration-500">
            {'</>'}
          </div>
        </div>
      </div>
      
      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-[600px] md:h-[600px] bg-electric-blue/5 dark:bg-electric-blue/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none transition-all duration-500"></div>
    </section>
  );
};

export default Hero;
