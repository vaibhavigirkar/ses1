import React from 'react';

const News_and_events = () => {
  const news = [
    { date: "16 Dec 2024", title: "Annual Sports Day 2024", tag: "Sports" },
    { date: "28 Nov 2024", title: "Science Exhibition Winners", tag: "Academic" }
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">Latest Updates</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {news.map(item => (
          <div key={item.title} className="group cursor-pointer">
            <div className="h-48 bg-gray-200 rounded-2xl mb-4 overflow-hidden relative">
              <span className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-bold">{item.tag}</span>
            </div>
            <p className="text-gray-400 text-sm font-bold mb-2">{item.date}</p>
            <h3 className="text-xl font-bold group-hover:text-orange-700 transition">{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default News_and_events;