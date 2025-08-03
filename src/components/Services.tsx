import React from 'react';

const Services = () => {
  return (
    <section
      id="services"
      className="bg-white py-24 px-6 lg:px-20 flex items-center justify-center text-center" 
    >
      <div className="flex flex-col items-center text-center justify-center">
        {/* Title */}
        <h2 className="text-4xl font-bold text-gray-900 mb-5">
          SERVICES
        </h2>

        {/* Description */}
        <p className="text-lg text-gray-600 mb-12 max-w-[600px]">
          Lorem ipsum dolor sit amet consectetur.
        </p>

        {/* Tarjets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full">
          {/* E-Commerce */}
          <div className="bg-white p-8 rounded-md shadow-md hover:shadow-lg transition-all">
            <div className="flex flex-col items-center">
              <div className="text-5xl text-yellow-400 mb-4">🛒</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                E-Commerce
              </h3>
              <p className="text-sm text-gray-600 text-center">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Minima maxime quam architecto quo inventore harum ex magni, dicta impedit.
              </p>
            </div>
          </div>

          {/* Responsive Design */}
          <div className="bg-white p-8 rounded-md shadow-md hover:shadow-lg transition-all">
            <div className="flex flex-col items-center">
              <div className="text-5xl text-yellow-400 mb-4">📱</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Responsive Design
              </h3>
              <p className="text-sm text-gray-600 text-center">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Minima maxime quam architecto quo inventore harum ex magni, dicta impedit.
              </p>
            </div>
          </div>

          {/* Web Security */}
          <div className="bg-white p-8 rounded-md shadow-md hover:shadow-lg transition-all">
            <div className="flex flex-col items-center">
              <div className="text-5xl text-yellow-400 mb-4">🔒</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Web Security
              </h3>
              <p className="text-sm text-gray-600 text-center">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Minima maxime quam architecto quo inventore harum ex magni, dicta impedit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;




