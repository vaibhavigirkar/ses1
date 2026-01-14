import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    quote: "Shantiniketan has been instrumental in shaping my daughter's personality. The teachers go above and beyond to ensure every child reaches their potential.",
    author: "Priya Sharma",
    role: "Parent",
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: 2,
    quote: "The values and education I received at Shantiniketan prepared me for success at IIT. The foundation was strong and the memories are forever.",
    author: "Rahul Verma",
    role: "Alumni",
    color: "bg-red-100 text-red-600"
  },
  {
    id: 3,
    quote: "I love how our teachers make learning fun and interesting. The sports and arts programs help us discover our talents beyond textbooks.",
    author: "Ananya Patel",
    role: "Student",
    color: "bg-green-100 text-green-600"
  },
  {
    id: 4,
    quote: "Teaching at Shantiniketan is a privilege. The school's commitment to holistic education and professional development makes it special.",
    author: "Mr. Suresh Kumar",
    role: "Faculty",
    color: "bg-orange-100 text-orange-600"
  }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  return (
    <section id="testimonials" className="py-24 bg-[#FDFCF9]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-orange-600 font-bold uppercase tracking-widest text-xs mb-3">Testimonials</p>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Voices of Our Community</h2>
        <p className="text-gray-500 mb-12">Hear from parents, students, alumni, and faculty about their experiences at Shantiniketan.</p>

        <div className="relative bg-white rounded-3xl p-12 md:p-20 shadow-sm border border-gray-100">
          {/* Quote Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center">
              <span className="text-orange-600 text-3xl font-serif">"</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-xl md:text-2xl text-gray-700 italic leading-relaxed mb-10">
                "{testimonials[current].quote}"
              </p>
              
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                </div>
                <h4 className="font-bold text-gray-900 text-lg">{testimonials[current].author}</h4>
                <span className={`mt-2 px-4 py-1 rounded-full text-xs font-bold ${testimonials[current].color}`}>
                  {testimonials[current].role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 md:-left-6">
            <button onClick={prevSlide} className="p-3 bg-white border border-gray-100 rounded-full shadow-sm hover:bg-gray-50 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-4 md:-right-6">
            <button onClick={nextSlide} className="p-3 bg-white border border-gray-100 rounded-full shadow-sm hover:bg-gray-50 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
          
          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-12">
            {testimonials.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all ${current === i ? 'w-8 bg-orange-600' : 'w-2 bg-gray-200'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;