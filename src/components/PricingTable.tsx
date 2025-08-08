'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const pricingPlans = {
  monthly: [
    {
      name: 'Basic',
      price: '$29',
      features: ['5 Projects', 'Basic Analytics', '24/7 Support'],
      cta: 'Choose Plan',
      href: '/signup?plan=basic-monthly',
    },
    {
      name: 'Pro',
      price: '$79',
      features: ['Unlimited Projects', 'Advanced Analytics', 'Priority Support', 'Team Collaboration'],
      cta: 'Choose Plan',
      href: '/signup?plan=pro-monthly',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      features: ['Unlimited Everything', 'Dedicated Account Manager', 'Custom Integrations'],
      cta: 'Contact Sales',
      href: '/contact',
    },
  ],
  yearly: [
    {
      name: 'Basic',
      price: '$290',
      features: ['5 Projects', 'Basic Analytics', '24/7 Support'],
      cta: 'Choose Plan',
      href: '/signup?plan=basic-yearly',
    },
    {
      name: 'Pro',
      price: '$790',
      features: ['Unlimited Projects', 'Advanced Analytics', 'Priority Support', 'Team Collaboration'],
      cta: 'Choose Plan',
      href: '/signup?plan=pro-yearly',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      features: ['Unlimited Everything', 'Dedicated Account Manager', 'Custom Integrations'],
      cta: 'Contact Sales',
      href: '/contact',
    },
  ],
};

const PricingTable = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = pricingPlans[billingCycle];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">Simple, Transparent Pricing</h2>
          <p className="text-lg text-gray-600 mt-2">Choose the plan that's right for you.</p>
        </div>

        {/* Toggle Switch */}
        <div className="flex justify-center items-center space-x-4 mb-12">
          <span className={`font-semibold ${billingCycle === 'monthly' ? 'text-primary' : 'text-gray-500'}`}>
            Monthly
          </span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={billingCycle === 'yearly'}
              onChange={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            />
            <div className="w-14 h-8 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
          </label>
          <span className={`font-semibold ${billingCycle === 'yearly' ? 'text-primary' : 'text-gray-500'}`}>
            Yearly (Save 15%)
          </span>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`border rounded-lg p-8 flex flex-col ${plan.popular ? 'border-primary border-2 relative' : 'border-gray-200'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 -translate-y-1/2 bg-primary text-white text-sm font-semibold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">{plan.name}</h3>
              <p className="text-4xl font-bold text-gray-900 mb-6">
                {plan.price}
                {plan.price !== 'Custom' && <span className="text-lg font-normal text-gray-500">/ {billingCycle === 'monthly' ? 'mo' : 'yr'}</span>}
              </p>
              <ul className="space-y-4 text-gray-600 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.href}
                className={`w-full text-center font-semibold py-3 rounded-lg transition-colors ${plan.popular ? 'bg-primary text-white hover:bg-opacity-90' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingTable;
