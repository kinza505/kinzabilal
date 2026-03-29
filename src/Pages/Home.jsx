import React from 'react';
import { motion } from 'framer-motion';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Hero from '../components/Hero';  

// Reusable Section Wrapper
const SectionWrapper = ({ children, id }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="min-h-screen "
    >
      {children}
    </motion.section>
  );
};

const Home = () => {
  return (
    <div className="container mx-auto">

      {/* HERO SECTION */}
      <SectionWrapper id="home">
        <Hero />
      </SectionWrapper>

      {/* ABOUT */}
      <SectionWrapper id="about">
        <About />
      </SectionWrapper>

      {/* SKILLS */}
      <SectionWrapper id="skills">
        <Skills />
      </SectionWrapper>

      {/* PROJECTS */}
      <SectionWrapper id="projects">
        <Projects />
      </SectionWrapper>

      {/* EXPERIENCE */}
      <SectionWrapper id="experience">
        <Experience />
      </SectionWrapper>

    </div>
  );
};

export default Home;