import React from 'react';

const GetStartedPage = () => {
  return (
    <div className="container mx-auto px-4 py-12 text-center">
      <h1 className="text-4xl font-bold mb-6">Get Started with Slincom</h1>
      <p className="text-lg mb-8">This is where the signup form or process would begin.</p>
      <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-6">Create Your Account</h2>
        {/* Placeholder for a form */}
        <form>
          <div className="mb-4">
            <label htmlFor="email" className="block text-left font-semibold mb-2">Email Address</label>
            <input type="email" id="email" className="w-full px-4 py-2 border rounded-lg" placeholder="you@example.com" />
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block text-left font-semibold mb-2">Password</label>
            <input type="password" id="password" className="w-full px-4 py-2 border rounded-lg" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-opacity-90">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default GetStartedPage;
