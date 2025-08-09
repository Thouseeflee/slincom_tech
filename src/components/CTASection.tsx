import React from 'react';
import Link from 'next/link';

const CTASection = () => {
  return (
    <section className="bg-gray-800">
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          Have a project in mind?
        </h2>
        <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
          Let's build something great together. Tell us about your idea, and we'll get back to you with a plan.
        </p>
        <Link
          href="/contact"
          className="bg-white text-gray-800 font-bold text-xl px-10 py-4 rounded-full hover:bg-gray-200 transition-colors"
        >
          Start a Project
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
