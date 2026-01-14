import React from 'react';

const Our_faculty = () => {
  return (
    <section className="py-20 bg-gray-50 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="text-center mb-16">
          <span className="text-orange-700 font-bold uppercase text-sm">Our Faculty</span>
          <h2 className="text-4xl font-bold mt-2">Meet Our Educators</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center w-full mb-20">
          <div><p className="text-3xl font-bold text-orange-700">100+</p><p className="text-sm text-gray-500 font-bold">Qualified Teachers</p></div>
          <div><p className="text-3xl font-bold text-orange-700">15+</p><p className="text-sm text-gray-500 font-bold">Avg. Years Exp</p></div>
          <div><p className="text-3xl font-bold text-orange-700">20:1</p><p className="text-sm text-gray-500 font-bold">Teacher Ratio</p></div>
          <div><p className="text-3xl font-bold text-orange-700">50+</p><p className="text-sm text-gray-500 font-bold">Training Hrs/Yr</p></div>
        </div>
      </div>
    </section>
  );
};

export default Our_faculty;