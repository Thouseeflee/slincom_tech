import React from 'react';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="bg-background text-gray-800 py-20">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center px-4">
        {/* Text Content */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Unlock Your Team's Potential with Slincom
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Our revolutionary SaaS platform helps you streamline workflows, boost productivity, and drive success. All in one place.
          </p>
          <div className="flex justify-center md:justify-start space-x-4">
            <Link href="/get-started" className="bg-primary text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-opacity-90 transition-colors">
              Get Started
            </Link>
            <Link href="/contact" className="bg-gray-200 text-gray-800 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-300 transition-colors">
              Request Demo
            </Link>
          </div>
        </div>

        {/* Image Placeholder */}
        <div className="hidden md:block">
          <div className="bg-gray-300 w-full h-80 rounded-lg flex items-center justify-center">
            <span className="text-gray-500">Hero Image/Illustration</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
