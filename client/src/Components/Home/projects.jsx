import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "Burger Mania",
      description: "A dynamic food delivery platform featuring a full customer ordering flow and an integrated admin dashboard for menu and user management.",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2072&auto=format&fit=crop",
      tech: ["React", "Node.js", "Firebase", "CSS"],
      github: "https://github.com/lakhani12/burgur-maniea",
      live: "#"
    },
    {
      title: "Car Rental System",
      description: "A streamlined vehicle management system with a comprehensive dashboard for tracking car listings, availability, and rental transactions.",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop",
      tech: ["HTML", "JavaScript", "CSS"],
      github: "https://github.com/lakhani12/car-rentel-system",
      live: "#"
    },
    {
      title: "Modern Shopping App",
      description: "A sleek, responsive e-commerce experience built with Vite and React, focusing on high-speed performance and user-friendly navigation.",
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=2070&auto=format&fit=crop",
      tech: ["React", "Vite", "Tailwind"],
      github: "https://github.com/lakhani12/Shopping",
      live: "#"
    },
    {
      title: "MERN Stack Collection",
      description: "A series of robust backend-heavy applications demonstrating complex authentication, database modeling, and RESTful API design.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
      tech: ["MongoDB", "Express", "React", "Node.js"],
      github: "https://github.com/lakhani12/Node",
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
