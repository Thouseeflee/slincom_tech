'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'E-commerce Platform for Startup X',
    description: 'A full-featured e-commerce site built with Next.js, resulting in a 200% increase in conversions.',
    image: '/placeholders/project1.png', // Placeholder
    tags: ['React', 'Next.js', 'Stripe'],
    link: '#',
  },
  {
    title: 'Data Analytics Dashboard',
    description: 'A custom dashboard for a fintech company to visualize complex financial data in real-time.',
    image: '/placeholders/project2.png', // Placeholder
    tags: ['Python', 'Django', 'D3.js'],
    link: '#',
  },
  {
    title: 'Mobile App for Social Networking',
    description: 'An iOS and Android app connecting users, featuring real-time chat and a custom matching algorithm.',
    image: '/placeholders/project3.png', // Placeholder
    tags: ['React Native', 'Firebase'],
    link: '#',
  },
];

const Portfolio = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Our Work</h2>
          <p className="text-lg text-gray-600 mt-2">We are proud of the work we do. Here are some of our recent projects.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="w-full h-56 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">Project Image</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                        <span key={i} className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-sm font-semibold">{tag}</span>
                    ))}
                </div>
                <Link href={project.link} className="font-semibold text-gray-800 hover:text-gray-600">
                  View Case Study &rarr;
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
