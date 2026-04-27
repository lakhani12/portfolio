import React from 'react';
import Hero from '../Components/Home/Hero';
import AboutMe from '../Components/Home/AboutMe';
import Skill from '../Components/Home/Skill';
import Projects from '../Components/Home/projects';
import Education from '../Components/Home/Education';
import Contact from '../Components/Home/Contect';

const Home = () => {
  return (
    <main className="transition-colors duration-500">
      <Hero />
      <AboutMe />
      <Skill />
      <Projects />
      <Education />
      <Contact />
    </main>
  );
};

export default Home;
