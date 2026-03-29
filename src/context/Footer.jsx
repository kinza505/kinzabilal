import React from "react";
import { Linkedin, Github, Twitter, Instagram, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] text-white py-16 px-6 md:px-24 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-80 h-80 bg-indigo-500/10 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-500/10 blur-[140px] rounded-full"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left Side: Name + Social */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-indigo-500">Kinza Bilal</h2>
          <p className="text-zinc-400 text-sm">
            Full-Stack Developer | MERN Stack Enthusiast
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <a
              href="https://www.linkedin.com/in/kinza-bilal-88b341383"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full hover:bg-indigo-500/20 transition-all"
            >
              <Linkedin className="text-indigo-500" size={24} />
            </a>
            <a
              href="https://github.com/kinza505"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full hover:bg-white/20 transition-all"
            >
              <Github className="text-white" size={24} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full hover:bg-blue-400/20 transition-all"
            >
              <Twitter className="text-blue-400" size={24} />
            </a>
            <a
              href="https://instagram.com/kinza_2t"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full hover:bg-pink-500/20 transition-all"
            >
              <Instagram className="text-pink-500" size={24} />
            </a>
          </div>
        </div>

        {/* Right Side: Full Map */}
        <div className="w-full h-80 md:h-full rounded-lg overflow-hidden border border-white/20">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d34233.21586535499!2d74.1833444!3d32.178199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f2a27e8b8f60f%3A0x47f62ab3295b10a0!2sFathomand%20Muhalla%2C%20Quaid-e-Azam%2C%20Gujranwala!5e0!3m2!1sen!2s!4v1695338000000!5m2!1sen!2s"
            className="w-full h-full"
            allowFullScreen=""
            loading="lazy"
            title="Fathomand Muhalla, Quaid-e-Azam, Gujranwala Map"
          ></iframe>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="text-center text-zinc-500 text-sm mt-12">
        &copy; {new Date().getFullYear()} Kinza Bilal. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;