import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Briefcase, Code2, Laptop } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading Animation (each letter)
      gsap.from(".about-head span", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.05,
        scrollTrigger: { trigger: ".about-head", start: "top 90%" },
      });

      // Text Animation
      gsap.from(".about-text", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: { trigger: ".about-text", start: "top 85%" },
      });

      // Cards Animation
      gsap.from(".stat-card", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: { trigger: ".stat-grid", start: "top 85%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 px-6 sm:px-12 md:px-24 bg-[#0a0a0a] overflow-hidden scroll-smooth"
    >
      {/* Glow Background */}
      <div className="absolute top-1/3 left-1/4 w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 bg-indigo-500/10 blur-[100px] sm:blur-[120px] rounded-full"></div>
      <div className="absolute bottom-1/4 right-1/4 w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 bg-purple-500/10 blur-[100px] sm:blur-[120px] rounded-full"></div>

      {/* Header */}
      <div className="about-head text-center mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white about-head">
          {["A","b","o","u","t"," ","M","e"].map((letter,i)=>(
            <span key={i} className="inline-block">{letter}</span>
          ))}
        </h2>
        <div className="w-12 sm:w-16 h-1 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
        {/* Left Content */}
        <div className="space-y-4 sm:space-y-6">
          <p className="about-text text-indigo-400 text-xs uppercase tracking-widest">
            Who am I
          </p>
          <h3 className="about-text text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-snug">
            MERN Stack Developer crafting{" "}
            <span className="text-zinc-400 italic font-light">
              clean & scalable apps
            </span>
          </h3>
          <p className="about-text text-zinc-400 text-base sm:text-lg leading-relaxed">
            Completed{" "}
            <span className="text-white font-semibold">ADP IT Management</span> and 6-month internship for real-world experience.
          </p>
          <p className="about-text text-zinc-400 text-base sm:text-lg leading-relaxed">
            Specializing in <span className="text-white">React, Node.js & Tailwind</span> for modern apps.
          </p>
          <div className="about-text border-l-4 border-indigo-500 pl-4 sm:pl-5 py-2 bg-white/5 rounded-xl">
            <p className="text-white italic text-sm">Goal: Full-Stack Architect 🚀</p>
          </div>
        </div>

        {/* Right Cards */}
        <div className="stat-grid grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="stat-card p-4 sm:p-6 rounded-3xl bg-zinc-900/80 border border-white/20 shadow-lg hover:shadow-indigo-500/40 transform transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-105 text-center">
            <Briefcase className="text-indigo-500 mb-3 sm:mb-4 mx-auto" size={36} />
            <h4 className="text-lg sm:text-xl font-bold text-white">6 Months</h4>
            <p className="text-zinc-400 text-xs uppercase">Experience</p>
          </div>
          <div className="stat-card p-4 sm:p-6 rounded-3xl bg-zinc-900/80 border border-white/20 shadow-lg hover:shadow-purple-500/40 transform transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-105 text-center">
            <Code2 className="text-purple-500 mb-3 sm:mb-4 mx-auto" size={36} />
            <h4 className="text-lg sm:text-xl font-bold text-white">MERN</h4>
            <p className="text-zinc-400 text-xs uppercase">Stack</p>
          </div>
          <div className="stat-card p-4 sm:p-6 rounded-3xl bg-zinc-900/80 border border-white/20 shadow-lg hover:shadow-pink-500/40 transform transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-105 text-center">
            <GraduationCap className="text-pink-500 mb-3 sm:mb-4 mx-auto" size={36} />
            <h4 className="text-lg sm:text-xl font-bold text-white">ADP IT</h4>
            <p className="text-zinc-400 text-xs uppercase">Education</p>
          </div>
          <div className="stat-card p-4 sm:p-6 rounded-3xl bg-indigo-600 text-white shadow-xl shadow-indigo-500/30 hover:shadow-indigo-400/50 transform transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-105 text-center">
            <Laptop className="mb-3 sm:mb-4 mx-auto" size={36} />
            <h4 className="text-lg sm:text-xl font-bold">Self Driven</h4>
            <p className="text-indigo-100 text-xs uppercase">Projects</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;