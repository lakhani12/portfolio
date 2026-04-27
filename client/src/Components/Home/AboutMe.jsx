import React from 'react';

const AboutMe = () => {
  return (
    <section id="about" className="py-20 md:py-24 relative overflow-hidden transition-colors duration-500">
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 md:text-center text-zinc-900 dark:text-white">
          About <span className="text-neon-green">Me</span>
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 max-w-5xl mx-auto">
          <div className="w-full sm:w-2/3 md:w-1/3">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-neon-green to-electric-blue rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative aspect-square rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Hit" 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="w-full md:w-2/3">
            <div className="p-6 md:p-10 rounded-3xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 backdrop-blur-md transition-all">
              <p className="text-zinc-700 dark:text-zinc-300 text-base md:text-lg leading-relaxed mb-6">
                I am a passionate <span className="text-neon-green font-bold">MERN Stack Developer</span> with a strong foundation in building scalable and user-friendly web applications.
              </p>
              <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
                I love solving complex problems and turning ideas into reality through code. When I'm not coding, you can find me exploring new technologies or perfecting my UI design skills.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10 pt-8 border-t border-zinc-200 dark:border-zinc-800/50">
                <div className="flex flex-col gap-1">
                  <span className="text-zinc-500 text-xs uppercase tracking-wider">Based in</span>
                  <span className="text-zinc-900 dark:text-zinc-100 font-semibold md:text-lg">Gujarat, India</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-zinc-500 text-xs uppercase tracking-wider">Education</span>
                  <span className="text-zinc-900 dark:text-zinc-100 font-semibold md:text-lg">BCA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
