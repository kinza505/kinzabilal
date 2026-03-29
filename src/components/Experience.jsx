import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    company: "Techno Sphere",
    role: "Software Developer Intern",
    duration: "September 2025 - February 2026",
    description:
      "Worked as a Software Developer Intern, building responsive UI components using React and Tailwind CSS. Collaborated on backend integration using Node.js and Express. Used Git and GitHub for version control and project management.",
  },
];

const Experience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(
        sectionRef.current.querySelectorAll(".exp-card"),
        {
          y: 50,
          opacity: 0,
          scale: 0.95,
          duration: 1,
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
          My <span className="text-indigo-500">Experience</span>
        </h2>
        <div className="w-16 h-1 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Card */}
      <div className="flex justify-center">
        <div
          className="exp-card relative bg-zinc-900/80 rounded-3xl p-6 shadow-lg
          before:absolute before:top-0 before:left-0 before:w-full before:h-full before:shadow-[0_0_40px_#4f46e5] before:opacity-20
          after:absolute after:top-0 after:right-0 after:w-full after:h-full after:shadow-[0_0_40px_#ec4899] after:opacity-20
          hover:shadow-indigo-500/50 transform transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-105 max-w-lg w-full"
        >
          <div className="flex items-center gap-3 mb-3">
            <Briefcase className="text-indigo-500" size={28} />
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {experienceData[0].role}
            </h3>
          </div>
          <p className="text-indigo-400 text-sm mb-2">
            {experienceData[0].company}
          </p>
          <p className="text-zinc-400 text-xs mb-4">
            {experienceData[0].duration}
          </p>
          <p className="text-zinc-300 text-sm">
            {experienceData[0].description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;