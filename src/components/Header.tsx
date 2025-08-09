import React from 'react';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto flex items-center justify-between p-4">
        <div className="text-2xl font-bold text-gray-800">
          <Link href="/">Slincom</Link>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/services" className="text-gray-600 hover:text-gray-900">Services</Link>
          <Link href="/work" className="text-gray-600 hover:text-gray-900">Our Work</Link>
          <Link href="/about" className="text-gray-600 hover:text-gray-900">About</Link>
        </nav>
        <div>
          <Link href="/contact" className="bg-gray-800 text-white px-6 py-2 rounded-full font-semibold hover:bg-gray-700 transition-colors">
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
