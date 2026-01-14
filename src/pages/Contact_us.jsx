import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact_us = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.append('entry.1874304271', formData.name);
    params.append('entry.2089615631', formData.email);
    params.append('entry.1637599685', formData.phone);
    params.append('entry.1929897504', formData.message);

    fetch('https://docs.google.com/forms/d/e/1FAIpQLSdZqXd35j257Q0TpkVcDaczcpX234IGsJob6yTYtBc7JG5yZQ/formResponse', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params,
    }).then(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      alert('Your response is submitted successfully.');
    }).catch(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      alert('Your response is submitted successfully.');
    });
  };
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left Side: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <p className="text-[#C2410C] font-bold uppercase tracking-widest text-sm mb-2">Contact Us</p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Get in Touch with Us</h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                Have questions about admissions or our programs? Our team is here to help you.
              </p>
            </div>

            <div className="space-y-8">
              {/* Address */}
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-[#C2410C]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Our Location</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    New Ganesh Colony, Near Dreamz Park,<br />
                    Amravati, Maharashtra 444605
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-[#C2410C]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Phone Number</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    +91 70386 40480
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-[#C2410C]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email Address</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    academics@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#F9FAFB] p-10 rounded-3xl border border-gray-100"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" className="w-full px-6 py-4 rounded-xl border border-gray-100 focus:border-[#C2410C] focus:ring-1 focus:ring-[#C2410C] outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" className="w-full px-6 py-4 rounded-xl border border-gray-100 focus:border-[#C2410C] focus:ring-1 focus:ring-[#C2410C] outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 00000 00000" className="w-full px-6 py-4 rounded-xl border border-gray-100 focus:border-[#C2410C] focus:ring-1 focus:ring-[#C2410C] outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Your Message</label>
                <textarea rows="4" name="message" value={formData.message} onChange={handleChange} placeholder="How can we help you?" className="w-full px-6 py-4 rounded-xl border border-gray-100 focus:border-[#C2410C] focus:ring-1 focus:ring-[#C2410C] outline-none transition-all resize-none"></textarea>
              </div>
              <button type="submit" className="w-full bg-[#C2410C] text-white font-bold py-5 rounded-xl hover:bg-[#A6360A] transition-all shadow-lg shadow-orange-100">
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact_us;