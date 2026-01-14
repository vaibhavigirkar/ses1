import React from 'react';

const steps = ["Inquiry", "Campus Visit", "Application", "Assessment", "Enrollment"];

const Admissions = () => {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-orange-700 font-bold uppercase text-sm">Admissions</span>
        <h2 className="text-4xl font-bold mt-2">Join the Shantiniketan Family</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-20">
        {steps.map((step, i) => (
          <div key={step} className="text-center">
            <div className="w-12 h-12 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">{i+1}</div>
            <h4 className="font-bold text-sm mb-2">{step}</h4>
            <p className="text-xs text-gray-500">Step details go here...</p>
          </div>
        ))}
      </div>

      <div className="bg-orange-700 rounded-3xl p-10 text-white flex flex-col md:flex-row justify-between items-center">
        <div>
          <h3 className="text-3xl font-bold mb-4">Ready to Apply?</h3>
          <p className="opacity-90 max-w-md">Take the first step towards giving your child an excellent education.</p>
        </div>
        <div className="flex gap-4 mt-6 md:mt-0">
          <button className="bg-white text-orange-700 px-8 py-3 rounded-lg font-bold">Schedule Visit</button>
          <button className="border border-white px-8 py-3 rounded-lg font-bold">Submit Inquiry</button>
        </div>
      </div>
    </section>
  );
};

export default Admissions;