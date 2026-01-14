import React from 'react';
import { motion } from 'framer-motion';
import PrincipalImg from '../assets/Principal.jpg';

const AboutUs = () => {
  const visionCards = [
    {
      title: 'Our Vision',
      description: 'To be a leading educational institution that inspires excellence, fosters innovation, and builds character in every student.',
      iconBg: 'bg-orange-50',
      icon: '👁️'
    },
    {
      title: 'Our Mission',
      description: 'To provide comprehensive education that develops intellectual abilities, physical wellness, and moral values in a nurturing environment.',
      iconBg: 'bg-teal-50',
      icon: '🎯'
    },
    {
      title: 'Our Values',
      description: 'Guided by principles that shape our community.',
      iconBg: 'bg-gray-50',
      icon: '⭐',
      tags: ['Excellence', 'Integrity', 'Respect', 'Innovation', 'Community']
    }
  ];

  const stats = [
    { value: 'CBSE Affiliated', label: 'Recognized Board' },
    { value: '29+', label: 'Years of Excellence' },
    { value: '10,000+', label: 'Proud Alumni' },
    { value: '100+', label: 'Dedicated Teachers' }
  ];

  return (
    <section className="py-16 px-6 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto">
        {/* Top Grid Section */}
        <div className="grid md:grid-cols-12 gap-8 mb-16">
          {/* Left Column - 7/12 */}
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <span className="text-[#C2410C] font-bold uppercase tracking-wider text-sm">About Us</span>
              <h2 className="text-4xl font-bold mt-2 mb-6">Our Story & Philosophy</h2>
              <p className="text-gray-600">For nearly three decades, we have been shaping young minds with a commitment to excellence in education and character building.</p>
            </motion.div>

            <div className="space-y-6">
              {visionCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${card.iconBg} rounded-lg flex items-center justify-center text-2xl`}>
                      {card.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-gray-800 mb-3">{card.title}</h3>
                      <p className="text-gray-600 mb-4">{card.description}</p>
                      {card.tags && (
                        <div className="flex flex-wrap gap-2">
                          {card.tags.map((tag) => (
                            <span key={tag} className="bg-[#C2410C] text-white px-3 py-1 rounded-full text-sm font-medium">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column - 5/12 */}
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-xl"
            >
              <div className="text-center mb-6">
                <img
                  src={PrincipalImg}
                  alt="Dr. Meera Krishnan"
                  className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-[#C2410C]"
                />
                <h3 className="text-2xl font-bold text-gray-800">Dr. Meera Krishnan</h3>
                <p className="text-[#C2410C] font-medium">Principal</p>
              </div>

              <div className="space-y-4 text-gray-700 text-left">
                <p>
                  Welcome to Shantiniketan English School, where we believe every child is unique and deserves an education that nurtures their individual talents and potential.
                </p>
                <p>
                  Our dedicated faculty and innovative curriculum work together to create an environment where students not only learn but also grow into confident, compassionate individuals.
                </p>
                <p>
                  We are committed to maintaining the highest standards of education while fostering a love for learning that will serve our students throughout their lives.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Statistics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className={`text-center ${index < 3 ? 'md:border-r md:border-gray-200' : ''}`}>
                <p className="text-3xl font-bold text-[#C2410C] mb-1">{stat.value}</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;