import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Code, Monitor, Server, Database, GitBranch, Terminal } from "lucide-react";
gsap.registerPlugin(ScrollTrigger);

const skillsData = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML", icon: <Code className="text-orange-500" size={24} />, level: 100 },
      { name: "CSS", icon: <Monitor className="text-blue-500" size={24} />, level: 95 },
      { name: "JavaScript", icon: <Terminal className="text-yellow-400" size={24} />, level: 80 },
      { name: "React", icon: <Code className="text-cyan-400" size={24} />, level: 85 },
      { name: "Tailwind CSS", icon: <Code className="text-teal-400" size={24} />, level: 99 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: <Server className="text-green-500" size={24} />, level: 89 },
      { name: "Express.js", icon: <Server className="text-gray-400" size={24} />, level: 80 },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", icon: <Database className="text-green-600" size={24} />, level: 96 },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", icon: <GitBranch className="text-orange-600" size={24} />, level: 85 },
      { name: "GitHub", icon: <GitBranch className="text-gray-400" size={24} />, level: 85 },
      { name: "VS Code", icon: <Monitor className="text-blue-600" size={24} />, level: 98 },
    ],
  },
];

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Typewriter-style heading animation
      gsap.from(".skills-head span", {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: { trigger: ".skills-head", start: "top 100%" },
      });

      // Fade-in animation for categories
      gsap.from(".skill-category", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ".skill-category", start: "top 95%" },
      });

      // Animate progress bars
      gsap.utils.toArray(".skill-bar").forEach((bar) => {
        gsap.fromTo(
          bar,
          { width: 0 },
          {
            width: bar.dataset.level + "%",
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: { trigger: bar, start: "top 80%" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-8 md:px-16 lg:px-24 bg-[#0a0a0a] text-white">
      {/* Header */}
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold skills-head inline-block">
          {["M","y"," ","S","k","i","l","l","s"].map((letter, i) => (
            <span key={i} className="inline-block">{letter}</span>
          ))}
        </h2>
        <div className="w-12 sm:w-16 h-1 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        {skillsData.map((category, idx) => (
          <div key={idx} className="space-y-4 sm:space-y-6 skill-category">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-indigo-400">{category.category}</h3>

            {category.skills.map((skill, i) => (
              <div key={i} className="space-y-1 sm:space-y-2">
                <div className="flex items-center gap-2">
                  {skill.icon}
                  <span className="text-sm sm:text-base md:text-base">{skill.name}</span>
                  <span className="ml-auto text-xs sm:text-sm text-zinc-400">{skill.level}%</span>
                </div>
                <div className="w-full h-2 sm:h-2.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-2 sm:h-2.5 bg-indigo-500 rounded-full skill-bar"
                    data-level={skill.level}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;