'use client';

import React from 'react';
import { motion } from 'framer-motion';

const technologies = [
  'React', 'Next.js', 'Python', 'Django', 'Node.js', 'TypeScript', 'JavaScript', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Figma'
];

const TechStack = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Our Technology Stack</h2>
          <p className="text-lg text-gray-600 mt-2">We use modern, reliable technologies to build for the future.</p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-4">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              className="bg-white px-6 py-3 rounded-full shadow-sm border"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ delay: index * 0.05 }}
            >
              <p className="text-lg font-semibold text-gray-700">{tech}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
