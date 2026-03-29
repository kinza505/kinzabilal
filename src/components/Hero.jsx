import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Mail, Code2 } from "lucide-react";
import profileImg from "../assets/img5.jpeg";

const Hero = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Text Animation
      tl.fromTo(
        ".reveal",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.2 }
      );

      // Floating Image
      gsap.to(imageRef.current, {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Background Glow Animation
      gsap.to(".glow", {
        opacity: 0.6,
        scale: 1.2,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col md:flex-row items-center justify-between px-8 md:px-24 py-20 overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background Glows */}
      <div className="glow absolute top-[10%] left-[5%] w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full"></div>
      <div className="glow absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full"></div>

      {/* LEFT CONTENT */}
      <div className="md:w-3/5 z-10 space-y-8">
        {/* Badge */}
        <div className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
          <span className="text-zinc-400 text-xs font-bold uppercase tracking-[0.2em]">
            MERN Stack Web Developer
          </span>
        </div>

        {/* Heading */}
        <h1 className="reveal text-6xl md:text-8xl font-extrabold text-white leading-tight tracking-tight">
          I'm{" "}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-[length:200%_200%] animate-gradient bg-clip-text text-transparent">
            Kinza Bilal
          </span>
        </h1>

        {/* Description */}
        <p className="reveal text-zinc-400 text-lg md:text-xl max-w-2xl leading-relaxed font-light">
          I craft high-end web experiences using{" "}
          <span className="text-white font-medium">
            MongoDB, Express, React, and Node.js
          </span>
          . Specializing in scalable backend architectures and fluid,
          high-performance user interfaces. Turning complex code into{" "}
          <span className="italic text-indigo-300">
            seamless digital reality
          </span>
          .
        </p>

        {/* EMAIL CARD (UPDATED 💎) */}
        <div className="reveal pt-4">
          <div className="flex items-center gap-4 group w-fit px-5 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-indigo-500/40 transition-all duration-500 hover:shadow-[0_0_25px_rgba(99,102,241,0.3)]">

            {/* Icon */}
            <div className="p-2 rounded-lg bg-indigo-500/10 group-hover:bg-indigo-500/20 transition">
              <Mail size={18} className="text-indigo-400" />
            </div>

            {/* Text */}
            <div className="flex flex-col">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest">
                Email Me
              </span>

              <a
                href="mailto:kinzabilal@example.com"
                className="text-sm text-white font-medium tracking-wide group-hover:text-indigo-300 transition"
              >
                kinza.2t@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="md:w-2/5 flex justify-center items-center mt-20 md:mt-0">
        <div ref={imageRef} className="relative group">
          {/* Outer Ring */}
          <div className="absolute -inset-4 border border-white/5 rounded-full scale-110 group-hover:border-indigo-500/20 transition-all duration-700"></div>

          {/* Image */}
          <div className="relative w-72 h-72 md:w-[400px] md:h-[400px] rounded-full p-2 bg-gradient-to-tr from-white/10 to-transparent backdrop-blur-3xl shadow-2xl">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-zinc-900 bg-zinc-800">
              <img
                src={profileImg}
                alt="Kinza Bilal"
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/400";
                }}
              />
            </div>

            {/* Badge */}
            <div className="absolute bottom-5 -right-5 p-5 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl">
              <Code2 className="text-indigo-400 mb-1" size={20} />
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                Specialization
              </p>
              <p className="text-white font-bold tracking-tight">
                MERN Stack
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;