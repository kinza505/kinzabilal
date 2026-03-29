import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Github } from "lucide-react";

import ecommerceImg from '../assets/img3.png';
import portfolioImg from '../assets/img4.png';

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    name: "E-commerce Website",
    description:
      "A fully functional e-commerce platform with shopping cart, product search, and payment integration.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    image: ecommerceImg,
    liveLink: "https://backend-e-commerence.vercel.app/",
    githubLink: "https://github.com/kinza505/frontend-e-commerence.git",
    githubLink: "https://github.com/kinza505/backend-e-commerence.git",
  },
  {
    name: "Portfolio Website",
    description:
      "A personal portfolio website showcasing projects, skills, and contact information.",
    techStack: ["React", "Tailwind CSS", "GSAP"],
    image: portfolioImg,
    liveLink: "https://backend-cricket-club.vercel.app/",
    githubLink: "https://github.com/kinza505/backend-cricket-club.git",
    githubLink: "https://github.com/kinza505/frontend-cricket-club.git",
  },
];

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(
        sectionRef.current.querySelectorAll(".project-card"),
        {
          opacity: 0,
          y: 50,
          scale: 0.95,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 sm:px-12 md:px-24 bg-[#0a0a0a] text-white"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-extrabold">
          My <span className="text-indigo-500">Projects</span>
        </h2>
        <div className="w-16 h-1 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {projectsData.map((project, idx) => (
          <div
            key={idx}
            className="project-card relative bg-zinc-900 rounded-3xl overflow-hidden shadow-lg
            before:absolute before:top-0 before:left-0 before:w-full before:h-full before:shadow-[0_0_40px_#4f46e5] before:opacity-20
            after:absolute after:top-0 after:right-0 after:w-full after:h-full after:shadow-[0_0_40px_#ec4899] after:opacity-20
            hover:shadow-indigo-500/50 transform transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-105"
          >
            {/* Full Bright Image */}
            <img
              src={project.image}
              alt={project.name}
              className="project-image w-full h-auto max-h-80 object-contain rounded-lg"
            />

            <div className="p-6 space-y-3 relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {project.name}
              </h3>
              <p className="text-zinc-400 text-sm">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-indigo-500/20 text-indigo-400 px-2 py-1 rounded-full text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 mt-3">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-400 hover:text-indigo-500 flex items-center gap-1"
                >
                  Live <ExternalLink size={16} />
                </a>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-400 hover:text-indigo-500 flex items-center gap-1"
                >
                  GitHub <Github size={16} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;