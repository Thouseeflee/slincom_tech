import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="container mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-primary">
          <Link href="/">Slincom</Link>
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center space-x-6">
          <li><Link href="/" className="hover:text-primary">Home</Link></li>
          <li><Link href="/features" className="hover:text-primary">Features</Link></li>
          <li><Link href="/pricing" className="hover:text-primary">Pricing</Link></li>
          <li><Link href="/about" className="hover:text-primary">About</Link></li>
          <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
        </ul>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link href="/get-started" className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-colors">
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button className="text-gray-700 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
