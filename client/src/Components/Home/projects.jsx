import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "Neon Nexus Dashboard",
      description: "A real-time monitoring tool for cloud infrastructure with immersive data visualizations.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop",
      tech: ["React", "Node", "PostgreSQL"],
      github: "#",
      live: "#"
    },
    {
      title: "Zenith Commerce",
      description: "A high-performance e-commerce engine optimized for speed and conversion.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2026&auto=format&fit=crop",
      tech: ["Next.js", "Tailwind", "Stripe"],
      github: "#",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 md:py-24 transition-colors duration-500">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 md:text-center text-zinc-900 dark:text-white">
          Featured <span className="text-electric-blue">Projects</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 max-w-6xl mx-auto">
          {projects.map((project) => (
            <div key={project.title} className="group relative rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:border-electric-blue/50 transition-all duration-500 flex flex-col h-full shadow-sm dark:shadow-none">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 dark:opacity-70 group-hover:opacity-100"
                />
              </div>
              
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <h3 className="text-xl md:text-2xl font-bold mb-3 text-zinc-900 dark:text-zinc-100">{project.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base mb-6 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800/80 text-electric-blue text-[10px] md:text-xs font-mono rounded-full border border-electric-blue/10">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <a href={project.github} className="py-3 text-center border border-zinc-300 dark:border-zinc-700 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors font-medium text-sm text-zinc-700 dark:text-zinc-300">
                    GitHub
                  </a>
                  <a href={project.live} className="py-3 text-center bg-electric-blue text-zinc-950 rounded-xl hover:shadow-[0_0_15px_rgba(0,229,255,0.4)] transition-all font-bold text-sm">
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
