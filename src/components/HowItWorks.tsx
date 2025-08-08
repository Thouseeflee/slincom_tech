import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Sign Up',
    description: 'Create your account in just a few minutes. It\'s free to get started.',
  },
  {
    number: '02',
    title: 'Set Preferences',
    description: 'Customize your dashboard and settings to match your team\'s workflow.',
  },
  {
    number: '03',
    title: 'Automate Your Workflow',
    description: 'Start building automated processes and watch your productivity soar.',
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800">How It Works</h2>
          <p className="text-lg text-gray-600 mt-2">Get up and running in just three simple steps.</p>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center text-center max-w-xs">
                <div className="relative mb-4">
                  <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block h-1 w-full bg-gray-300 mx-8"></div>
              )}
               {index < steps.length - 1 && (
                <div className="md:hidden w-1 h-16 bg-gray-300 my-8"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
