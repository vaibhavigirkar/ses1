import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Local Image Imports
import LabImg from '../assets/Secondary_school.jpg';
import LibraryImg from '../assets/Middle_school.jpg';
import TechImg from '../assets/Primary_years.jpg';
import SportComplexImg from '../assets/Sport.jpg';
import ArtStudioImg from '../assets/Art.jpg';

const facilityData = [
  { id: 1, title: "Science Laboratories", cat: "Laboratories", img: LabImg, desc: "Fully equipped Physics, Chemistry, and Biology labs with modern equipment." },
  { id: 2, title: "Digital Library", cat: "Library", img: LibraryImg, desc: "Extensive collection of books, journals, and digital resources." },
  { id: 3, title: "Smart Classrooms", cat: "Technology", img: TechImg, desc: "Interactive smart boards and digital learning tools in every classroom." },
  { id: 4, title: "Sports Complex", cat: "Sports", img: SportComplexImg, desc: "Multi-purpose sports ground, basketball court, and indoor games." },
  { id: 5, title: "Art & Music Studio", cat: "Arts & Music", img: ArtStudioImg, desc: "Dedicated spaces for visual arts, music, and dance with professional instructors." },
  { id: 6, title: "Computer Lab", cat: "Technology", img: TechImg, desc: "Modern computer lab with latest systems and high-speed internet." }
];

const Our_campus = () => {
  const [filter, setFilter] = useState('All Facilities');
  const categories = ['All Facilities', 'Laboratories', 'Library', 'Technology', 'Sports', 'Arts & Music'];

  const filteredItems = filter === 'All Facilities' 
    ? facilityData 
    : facilityData.filter(item => item.cat === filter);

  return (
    <section id="campus" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-2">Our Campus</p>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">World-Class Facilities</h2>
        <p className="max-w-2xl mx-auto text-gray-500 mb-12">Our campus is designed to provide an inspiring environment for learning, creativity, and physical development.</p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                filter === cat ? 'bg-[#C2410C] text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredItems.map(item => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-[#F9FAFB] rounded-3xl overflow-hidden border border-gray-100 text-left flex flex-col"
              >
                <div className="h-56 overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Our_campus;
