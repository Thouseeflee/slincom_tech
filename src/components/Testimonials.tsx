import React from 'react';

const testimonials = [
  {
    quote: "Slincom has revolutionized our workflow. The automation features have saved us countless hours, allowing us to focus on what truly matters.",
    name: 'Jane Doe',
    title: 'CEO, TechCorp',
  },
  {
    quote: "The real-time collaboration is a game-changer for our remote team. It's intuitive, fast, and has boosted our productivity by over 40%.",
    name: 'John Smith',
    title: 'Project Manager, Innovate LLC',
  },
  {
    quote: "From advanced analytics to the incredible support, Slincom delivers on all fronts. We couldn't be happier with the results.",
    name: 'Emily White',
    title: 'Marketing Director, Growth Co.',
  },
];

const clientLogos = [
    { name: 'TechCorp' },
    { name: 'Innovate LLC' },
    { name: 'Growth Co.' },
    { name: 'Solutions Inc.' },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800">What Our Customers Say</h2>
          <p className="text-lg text-gray-600 mt-2">Real stories from businesses who have transformed their work with Slincom.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md">
              <p className="text-gray-600 mb-6">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gray-300 mr-4 flex-shrink-0">
                  {/* Placeholder for avatar image */}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
            <h3 className="text-2xl font-semibold text-gray-700 mb-6">Trusted by leading companies</h3>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
                {clientLogos.map((client, index) => (
                    <div key={index} className="text-gray-500 font-semibold text-lg">
                        {client.name}
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
