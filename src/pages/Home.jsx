import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Sport from '../assets/Sport.jpg';
import Campuse from '../assets/campuse.jpg';
import AboutUs from './AboutUs';
import Academics from './Academics';
import Beyond_academics from './Beyond_academics';
import Our_campus from './Our_campus';
import Our_faculty from './Our_faculty';
import SportImg from '../assets/Sport.jpg';
import LabImg from '../assets/Secondary_school.jpg';
import News_and_events from './News_and_events';
import Admissions from './Admissions';
import Contact_us from './Contact_us';
import Navbar from './Navbar';

const slides = [
  {
    image: Sport,
    title: "Inspiring Curiosity, Building Futures",
    sub: "Empowering students from Jr. KG to 10th with world-class education"
  },
  {
    image: Campuse,
    title: "Beyond the Classroom",
    sub: "Developing well-rounded individuals through sports, arts, and character building"
  }
];

const Home = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current);

  return (
    <div className="relative w-full">
      <Navbar />
      
      {/* --- HERO SLIDER SECTION --- */}
      <section id="home" className="relative h-screen min-h-[600px] w-screen overflow-hidden bg-black -ml-4 md:-ml-8 -mr-4 md:-mr-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            {/* Image Overlay */}
            <div className="absolute inset-0 bg-black/40 z-10" /> 
            <img 
              src={slides[current].image} 
              alt="School Background" 
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Hero Content */}
        <div className="relative z-20 flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mb-4 text-sm font-bold uppercase tracking-[0.3em]"
          >
            CBSE Affiliated | Established 1995
          </motion.p>
          
          <motion.h1 
            key={`title-${current}`}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mb-6 max-w-5xl text-5xl font-bold leading-tight md:text-7xl"
          >
            {slides[current].title}
          </motion.h1>

          <motion.p 
            key={`sub-${current}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mb-10 max-w-2xl text-lg md:text-xl opacity-90"
          >
            {slides[current].sub}
          </motion.p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <button className="rounded-md bg-[#C2410C] px-8 py-3 font-bold transition hover:bg-orange-800">
              Schedule a Visit
            </button>
            <button className="rounded-md border-2 border-white px-8 py-3 font-bold transition hover:bg-white hover:text-black">
              Explore Academics
            </button>
          </div>
        </div>

        {/* Floating Stats Bar (Glassmorphism) */}
        <div className="absolute bottom-12 left-1/2 z-30 w-full max-w-5xl -translate-x-1/2 px-6 hidden md:block">
          <div className="grid grid-cols-4 gap-4 rounded-xl bg-white/10 p-6 backdrop-blur-md border border-white/20">
            <div className="text-left border-r border-white/20">
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">Established</p>
              <p className="text-2xl font-bold">1995</p>
            </div>
            <div className="text-left border-r border-white/20 pl-4">
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">Student-Teacher Ratio</p>
              <p className="text-2xl font-bold">20:1</p>
            </div>
            <div className="text-left border-r border-white/20 pl-4">
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">CBSE Affiliated</p>
              <p className="text-2xl font-bold">Yes</p>
            </div>
            <div className="text-left pl-4">
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">Students</p>
              <p className="text-2xl font-bold">1500+</p>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-10 right-10 z-30 flex gap-4 items-center text-white">
           <button onClick={prevSlide} className="p-2 hover:bg-white/20 rounded-full transition"><ChevronLeft /></button>
           <div className="flex gap-2">
             {slides.map((_, i) => (
               <div key={i} className={`h-1.5 w-8 rounded-full ${current === i ? 'bg-white' : 'bg-white/30'}`} />
             ))}
           </div>
           <button onClick={nextSlide} className="p-2 hover:bg-white/20 rounded-full transition"><ChevronRight /></button>
        </div>
      </section>

      {/* --- ALL OTHER SECTIONS --- */}
      <section id="about"><AboutUs /></section>
      <section id="academics"><Academics /></section>
      <Beyond_academics />
      <section id="campus"><Our_campus /></section>
      <section id="faculty"><Our_faculty /></section>

      {/* Photo Gallery Section */}
      <section className="py-16 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-gray-600">Celebrating excellence in academics and extracurricular activities.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <img src={SportImg} alt="Science Exhibition Winner" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-900">Science Exhibition Winner</h3>
                <p className="text-gray-500 text-sm mt-2">Our students showcasing innovative projects at the annual science exhibition.</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <img src={LabImg} alt="Lab Facilities" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-900">Advanced Lab Facilities</h3>
                <p className="text-gray-500 text-sm mt-2">State-of-the-art laboratories equipped for hands-on learning experiences.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="news"><News_and_events /></section>
      <Admissions />
      <section id="contact"><Contact_us /></section>

      <footer className="bg-[#111] py-12 text-center text-white/50 text-sm">
        <p>© 2025 Shantiniketan English School. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;