'use client';

import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  { number: '01', title: 'Discovery & Planning', description: 'We start by understanding your vision, goals, and target audience to create a detailed project roadmap.' },
  { number: '02', title: 'Design & Prototyping', description: 'Our team designs a beautiful, user-friendly interface and creates interactive prototypes for your feedback.' },
  { number: '03', title: 'Development & Testing', description: 'We build your application using best practices and conduct rigorous testing to ensure quality and performance.' },
  { number: '04', title: 'Deployment & Support', description: 'We handle the deployment process and provide ongoing support to ensure your application runs smoothly.' },
];

const Process = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Our Process</h2>
          <p className="text-lg text-gray-600 mt-2">A streamlined path from idea to launch.</p>
        </div>
        <div className="relative">
          {/* The connecting line for desktop */}
          <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-gray-200"></div>

          <div className="grid md:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="text-center z-10"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-800 text-white flex items-center justify-center text-2xl font-bold border-4 border-white shadow-lg">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
