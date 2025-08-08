'use client';

import React, { useState } from 'react';

const faqData = [
  {
    question: 'What is Slincom?',
    answer: 'Slincom is a leading SaaS platform designed to help businesses streamline workflows, enhance collaboration, and boost productivity through powerful automation and analytics tools.'
  },
  {
    question: 'Can I try Slincom before I buy?',
    answer: 'Absolutely! We offer a 14-day free trial for our Pro plan, no credit card required. You can sign up and get started in just a few minutes.'
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'We offer 24/7 email support for all our plans. Our Pro and Enterprise plans include priority support and a dedicated account manager, respectively.'
  },
  {
    question: 'Can I change my plan later?',
    answer: 'Yes, you can upgrade or downgrade your plan at any time from your account settings. Changes will be prorated.'
  },
  {
    question: 'Is my data secure?',
    answer: 'Data security is our top priority. We use industry-standard encryption and security protocols to ensure your data is safe and protected at all times.'
  },
];

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-6">
      <button
        className="w-full flex justify-between items-center text-left text-lg font-semibold text-gray-800"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
          <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-gray-600">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQ = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600 mt-2">Have questions? We have answers.</p>
        </div>
        <div className="max-w-3xl mx-auto">
          {faqData.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
