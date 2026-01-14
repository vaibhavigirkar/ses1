import React from 'react';
import { motion } from 'framer-motion';
import FoundationImg from '../assets/Foundation_years.jpg';
import PrimaryImg from '../assets/Primary_years.jpg';
import MiddleImg from '../assets/Middle_school.jpg';
import SecondaryImg from '../assets/Secondary_school.jpg';

const cards = [
  {
    title: "Foundation Years",
    ages: "Ages 3-7",
    grade: "Jr. KG - 2nd",
    image: FoundationImg,
    desc: "Our foundation program focuses on holistic development through play-based learning, fostering creativity and social skills in a nurturing environment.",
    items: ["Play-based learning", "Phonics and early literacy", "Social and emotional development", "Creative arts and music"]
  },
  {
    title: "Primary Years",
    ages: "Ages 8-11",
    grade: "3rd - 5th",
    image: PrimaryImg,
    desc: "Building strong academic foundations with inquiry-based learning, developing critical thinking and subject-specific knowledge.",
    items: ["Inquiry-based curriculum", "Subject specialists", "STEM integration", "Language immersion"]
  },
  {
    title: "Middle School",
    ages: "Ages 12-14",
    grade: "6th - 8th",
    image: MiddleImg,
    desc: "Transitioning to advanced learning with specialized subjects, leadership development, and preparation for secondary education.",
    items: ["Advanced subject specialization", "Leadership programs", "Project-based learning", "Career exploration"]
  },
  {
    title: "Secondary School",
    ages: "Ages 15-17",
    grade: "9th - 10th",
    image: SecondaryImg,
    desc: "Comprehensive preparation for higher education with CBSE curriculum, focusing on academic excellence and personal growth.",
    items: ["CBSE curriculum", "Board exam preparation", "College counseling", "Extracurricular excellence"]
  }
];

const Academics = () => {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Excellence at Every Stage</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          From Junior Kindergarten to 10th grade, our comprehensive curriculum is designed to nurture intellectual growth,
          develop critical thinking skills, and prepare students for success in an ever-changing world.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {cards.map((card, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            key={idx}
            className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100"
          >
            <div className="relative h-64 overflow-hidden">
              <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 bg-black/70 text-white p-4">
                <p className="text-sm font-bold">{card.ages}</p>
                <h3 className="text-lg font-bold">{card.title}</h3>
                <p className="text-sm opacity-90">{card.grade}</p>
              </div>
            </div>
            <div className="p-6 bg-[#F9FAFB]">
              <p className="text-gray-600 mb-6">{card.desc}</p>
              <ul className="space-y-3 mb-6">
                {card.items.map((item, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-center gap-3">
                    <span className="text-[#C2410C] font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#" className="text-[#C2410C] font-bold text-sm hover:text-orange-800 transition">
                Learn More →
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Academics;