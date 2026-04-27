import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-24 bg-grid transition-colors duration-500">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 md:text-center text-zinc-900 dark:text-white">
          Contact <span className="text-neon-green">Me</span>
        </h2>

        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-10 lg:gap-12 bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 md:p-12 backdrop-blur-md transition-all">
          <div className="w-full lg:w-2/5">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-zinc-900 dark:text-zinc-100">Let's connect</h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-10 text-base md:text-lg">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-neon-green/10 flex items-center justify-center text-neon-green border border-neon-green/20 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wider">Email</p>
                  <p className="text-zinc-800 dark:text-zinc-200 font-medium text-sm md:text-base">lakhanihit1226@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-electric-blue/10 flex items-center justify-center text-electric-blue border border-electric-blue/20 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wider">Location</p>
                  <p className="text-zinc-800 dark:text-zinc-200 font-medium text-sm md:text-base">Gujarat, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-3/5">
            <form className="space-y-5 md:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                <div>
                  <label className="block text-zinc-500 text-xs uppercase tracking-wider mb-2">Name</label>
                  <input type="text" className="w-full bg-white dark:bg-zinc-800/30 border border-zinc-300 dark:border-zinc-700/50 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-green transition-colors text-sm text-zinc-900 dark:text-zinc-100 shadow-sm dark:shadow-none" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-zinc-500 text-xs uppercase tracking-wider mb-2">Email</label>
                  <input type="email" className="w-full bg-white dark:bg-zinc-800/30 border border-zinc-300 dark:border-zinc-700/50 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-green transition-colors text-sm text-zinc-900 dark:text-zinc-100 shadow-sm dark:shadow-none" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-zinc-500 text-xs uppercase tracking-wider mb-2">Subject</label>
                <input type="text" className="w-full bg-white dark:bg-zinc-800/30 border border-zinc-300 dark:border-zinc-700/50 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-green transition-colors text-sm text-zinc-900 dark:text-zinc-100 shadow-sm dark:shadow-none" placeholder="Project Inquiry" />
              </div>
              <div>
                <label className="block text-zinc-500 text-xs uppercase tracking-wider mb-2">Message</label>
                <textarea className="w-full bg-white dark:bg-zinc-800/30 border border-zinc-300 dark:border-zinc-700/50 rounded-xl px-4 py-3 h-32 md:h-40 focus:outline-none focus:border-neon-green transition-colors text-sm resize-none text-zinc-900 dark:text-zinc-100 shadow-sm dark:shadow-none" placeholder="Tell me more about your project..."></textarea>
              </div>
              <button className="w-full py-4 bg-neon-green text-zinc-950 font-bold rounded-xl hover:shadow-[0_0_20px_rgba(57,255,20,0.4)] transition-all active:scale-95">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
