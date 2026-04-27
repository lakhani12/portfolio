import React from 'react';

const Education = () => {
  const education = [
    {
      title: "Bachelor of Computer Applications (BCA)",
      institution: "VEER NARMAD SOUTH GUJARAT UNIVERSITY",
      year: "2023 - 2026",
      description: "Focused on Data Structures and Web Technologies."
    },
    {
      title: "Higher Secondary Education ",
      institution: "Tapovan Vidhyalaya,Varachha" ,
      year: "2021 - 2023",
      description: "Commerce."
    }
  ];

  return (
    <section id="education" className="py-20 md:py-24 bg-white dark:bg-zinc-950 transition-colors duration-500">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 md:text-center text-zinc-900 dark:text-white">
          My <span className="text-electric-blue">Education</span>
        </h2>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-2 md:left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-electric-blue via-neon-green to-zinc-200 dark:to-zinc-900 md:transform md:-translate-x-1/2"></div>

          <div className="space-y-10 md:space-y-16">
            {education.map((item, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row gap-6 md:gap-0 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Dot */}
                <div className="absolute left-[3px] md:left-1/2 md:-ml-2.5 top-0 w-5 h-5 rounded-full bg-white dark:bg-zinc-950 border-2 border-electric-blue z-10 shadow-[0_0_10px_rgba(0,229,255,0.3)]"></div>
                
                <div className="w-full md:w-[45%] pl-10 md:pl-0">
                  <div className={`p-6 md:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 hover:border-electric-blue/30 transition-all backdrop-blur-sm ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <span className="inline-block px-3 py-1 bg-electric-blue/10 text-electric-blue font-mono text-xs rounded-full mb-4">{item.year}</span>
                    <h3 className="text-xl font-bold mb-2 text-zinc-900 dark:text-zinc-100">{item.title}</h3>
                    <p className="text-neon-green font-medium mb-4 text-sm">{item.institution}</p>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
                
                <div className="hidden md:block w-[10%]"></div>
                <div className="hidden md:block w-[45%]"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
