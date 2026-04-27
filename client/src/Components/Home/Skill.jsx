import React from 'react';

const Skill = () => {
  const categories = [
    {
      name: "Frontend Development",
      skills: [
        { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
        { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
        {name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg"},
        {name: "bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"}
      ]
    },
    {
      name: "Backend & Database",
      skills: [
        { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
        { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
        { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
        { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg"},
        {name: "php", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg"},
        {name: "Mysql", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"},

      ]
    },
    {
      name: "Other Tools",
      skills: [
        { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
        { name: "Canva", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg"},
        { name: "figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"},
        { name: "Antigravity", icon: "data:image/jpeg;base64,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"},
        { name: "chatgpt", icon: "public/image.png"},
        { name: "Vscode", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"},
        { name: "postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg"},
        { name: "xampp", icon: "public/xampp.png"},
        { name:"claude", icon: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/claude-ai-icon.png"}

      ]
    }
  ];

  return (
    <section id="skills" className="py-24 transition-colors duration-500">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-zinc-900 dark:text-white">
          My <span className="text-neon-green">Skills</span>
        </h2>

        <div className="space-y-16 max-w-6xl mx-auto">
          {categories.map((category) => (
            <div key={category.name}>
              <h3 className="text-2xl font-bold mb-8 text-zinc-800 dark:text-zinc-200 border-l-4 border-neon-green pl-4">
                {category.name}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {category.skills.map((skill) => (
                  <div 
                    key={skill.name} 
                    className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800 hover:border-neon-green/50 hover:bg-neon-green/5 transition-all group text-center shadow-sm dark:shadow-none"
                  >
                    <div className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <img 
                        src={skill.icon} 
                        alt={skill.name} 
                        className="w-full h-full object-contain filter grayscale dark:grayscale-0 brightness-90 group-hover:brightness-100 group-hover:grayscale-0 transition-all" 
                      />
                    </div>
                    <span className="text-zinc-600 dark:text-zinc-400 font-medium group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skill;
