import React from 'react';
import Link from 'next/link';

const CTASection = () => {
  return (
    <section className="bg-gradient-to-r from-primary to-blue-600 text-white">
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Transform Your Workflow?
        </h2>
        <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
          Join thousands of teams who are already building their success on the Slincom platform. Get started today.
        </p>
        <Link
          href="/get-started"
          className="bg-white text-primary font-bold text-xl px-10 py-4 rounded-full hover:bg-gray-100 transition-colors"
        >
          Get Started Now
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
