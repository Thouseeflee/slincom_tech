'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="bg-white">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center px-4 py-24">
        {/* Text Content */}
        <div className="text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-gray-900"
          >
            Custom Web & Mobile Applications, Built for Your Success.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 mb-8"
          >
            From concept to launch, our full-stack team is your trusted partner in building powerful, scalable, and beautiful applications.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex justify-center md:justify-start space-x-4"
          >
            <Link href="/work" className="bg-gray-800 text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-700 transition-colors">
              See Our Work
            </Link>
            <Link href="/contact" className="bg-gray-200 text-gray-800 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-300 transition-colors">
              Get in Touch
            </Link>
          </motion.div>
        </div>

        {/* Visual Element Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="hidden md:block"
        >
          <div className="bg-gray-100 w-full h-96 rounded-lg flex items-center justify-center border">
            <span className="text-gray-400 text-lg">Abstract Visual / Animation</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
