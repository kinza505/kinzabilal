import React, { useState } from 'react';
import { Menu, X } from 'lucide-react'; // npm install lucide-react

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
  ];

  return (
    <div className="w-full pt-8 px-4 md:px-10">
      <nav className="max-w-[1400px] mx-auto flex justify-between items-center relative">
        
        {/* LOGO: Left Side */}
        <div className="text-2xl font-black text-white tracking-tighter cursor-pointer z-50">
          KINZA<span className="text-indigo-500">.</span>
        </div>

        {/* DESKTOP MENU: Horizontal Segmented Look */}
        <div className="hidden md:flex items-center bg-zinc-950/50 border-y border-indigo-500/40 backdrop-blur-md">
          {navLinks.map((link, index) => (
            <React.Fragment key={link.name}>
              <a
                href={link.href}
                className="px-6 py-4 text-[11px] font-bold tracking-[0.3em] text-zinc-400 hover:text-indigo-400 hover:bg-white/5 transition-all duration-300 uppercase"
              >
                {link.name}
              </a>
              {/* Vertical line: Sirf darmiyan mein (Home ke shuru aur Exp ke baad nahi) */}
              {index !== navLinks.length - 1 && (
                <div className="w-[2px] h-12 bg-indigo-500/40"></div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* MOBILE MENU ICON: Right Side par toggle button */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(true)}
            className="text-white p-2 border-y border-indigo-500/40 bg-zinc-950/50"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* MOBILE SIDEBAR (LEFT SIDE SE SLIDE HOTA HAI) */}
        <div className={`fixed inset-0 z-[200] transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
          
          {/* Backdrop (Background dimming) */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>

          {/* Sidebar Content */}
          <div className={`absolute top-0 left-0 h-full w-[280px] bg-zinc-950 border-r border-indigo-500/30 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            
            <div className="flex flex-col h-full p-8">
              {/* Sidebar Header with Close Button */}
              <div className="flex justify-between items-center mb-12">
                <div className="text-xl font-black text-white tracking-tighter">
                  KINZA<span className="text-indigo-500">.</span>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              {/* Sidebar Links */}
              <div className="flex flex-col gap-8">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-[12px] font-bold tracking-[0.4em] text-zinc-400 hover:text-indigo-500 uppercase transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              {/* Footer inside sidebar (Optional) */}
              <div className="mt-auto pt-10 border-t border-indigo-500/20">
                <p className="text-[10px] text-zinc-600 tracking-widest uppercase font-bold">© 2024 PORTFOLIO</p>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;