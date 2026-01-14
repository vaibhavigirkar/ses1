import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-screen z-50 transition-all duration-300 -ml-4 md:-ml-8 -mr-4 md:-mr-8 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4 text-white'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-orange-700 p-2 rounded text-white font-bold text-xl">S</div>
          <div>
            <h1 className={`font-bold leading-none ${scrolled ? 'text-gray-900' : 'text-white'}`}>Shantiniketan</h1>
            <p className="text-xs opacity-80">English School</p>
          </div>
        </div>
        
        <div className={`hidden md:flex gap-8 font-medium ${scrolled ? 'text-gray-700' : 'text-white'}`}>
          {['About', 'Academics', 'Campus', 'Faculty', 'News', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-orange-600 transition">{item}</a>
          ))}
        </div>

        <button className="bg-orange-700 text-white px-6 py-2 rounded-md font-semibold hover:bg-orange-800 transition">
          Admissions
        </button>
      </div>
    </nav>
  );
};

export default Navbar;