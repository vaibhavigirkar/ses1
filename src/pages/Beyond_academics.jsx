import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Local Image Imports
import SportImg from '../assets/Sport.jpg';
import DanceImg from '../assets/Dance.jpg';
import CampusImg from '../assets/campuse.jpg';

const tabData = {
  sports: {
    label: "Sports & Athletics",
    title: "Our comprehensive sports program develops physical fitness, teamwork, and competitive spirit. Students participate in various inter-school tournaments.",
    image: SportImg,
    activities: ["Football", "Cricket", "Basketball", "Athletics", "Badminton", "Table Tennis", "Yoga"],
    features: ["Inter-school competitions", "Expert coaches & instructors"]
  },
  arts: {
    label: "Arts & Creativity",
    title: "We nurture artistic talents through dedicated programs in visual arts, music, and performing arts. Students showcase their creativity in annual exhibitions.",
    image: DanceImg,
    activities: ["Painting & Drawing", "Sculpture", "Digital Art", "Craft Work", "Photography"],
    features: ["Annual art exhibitions", "Professional art studios"]
  },
  performing: {
    label: "Performing Arts",
    title: "Our performing arts program includes classical and contemporary music, dance, and theatre. Students perform at cultural events throughout the year.",
    image: CampusImg,
    activities: ["Classical Music", "Western Music", "Classical Dance", "Drama & Theatre", "Public Speaking"],
    features: ["Dedicated performance stage", "Professional training"]
  },
  clubs: {
    label: "Clubs & Activities",
    title: "Student clubs provide opportunities for exploring interests beyond academics. Each club meets weekly and organizes special events.",
    image: SportImg,
    activities: ["Science Club", "Eco Club", "Literary Club", "Robotics Club", "Debate Society", "Quiz Club"],
    features: ["Student-led initiatives", "Field trips & workshops"]
  }
};

const Beyond_academics = () => {
  const [activeTab, setActiveTab] = useState('sports');

  return (
    <section id="beyond" className="py-16 bg-[#FDFCF9]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-2">Beyond Academics</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">Holistic Development</h2>
          <p className="max-w-2xl mx-auto text-gray-500 text-center">Education at Shantiniketan goes beyond textbooks. We offer diverse programs to develop well-rounded individuals.</p>
        </div>

        {/* Tab Selection Row */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {Object.keys(tabData).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-8 py-3 rounded-full font-bold text-sm transition-all border ${
                activeTab === key 
                ? 'bg-[#C2410C] text-white border-[#C2410C]' 
                : 'bg-white text-gray-500 border-gray-100 hover:bg-gray-50'
              }`}
            >
              {tabData[key].label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-3xl overflow-hidden border border-gray-100 grid md:grid-cols-2 shadow-sm"
          >
            {/* Image Side with Text Overlay */}
            <div className="relative h-[450px]">
              <img src={tabData[activeTab].image} alt={activeTab} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-3xl font-bold">{tabData[activeTab].label}</h3>
              </div>
            </div>

            {/* Description Side */}
            <div className="p-12 flex flex-col justify-center">
              <p className="text-gray-600 leading-relaxed mb-10">{tabData[activeTab].title}</p>
              
              <div className="mb-10">
                <p className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Activities & Programs</p>
                <div className="flex flex-wrap gap-3">
                  {tabData[activeTab].activities.map(act => (
                    <span key={act} className="px-4 py-2 bg-[#FEF6F0] text-[#C2410C] rounded-lg text-sm font-semibold">
                      {act}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-6 border-t border-gray-50">
                {tabData[activeTab].features.map((feature, i) => (
                   <div key={i} className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
                     <span className="text-[#C2410C] text-lg">🏆</span> {feature}
                   </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Beyond_academics;