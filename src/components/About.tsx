import React from 'react';
import img1 from '../images/about/1.jpg';
import img2 from '../images/about/2.jpg';
import img3 from '../images/about/3.jpg';
import img4 from '../images/about/4.jpg';

const timeline = [
  {
    date: '2009–2011',
    title: 'Our Humble Beginnings',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
    image: img1,
  },
  {
    date: 'March 2011',
    title: 'An Agency is Born',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
    image: img2,
  },
  {
    date: 'December 2015',
    title: 'Transition to Full Service',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
    image: img3,
  },
  {
    date: 'July 2020',
    title: 'Phase Two Expansion',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
    image: img4,
  },
];

const About = () => {
  return (
    <section id="about" className="bg-white py-24 px-6 text-center min-h-screen">
      <div className="mb-16">
        <h2 className="text-4xl font-bold text-gray-900">ABOUT</h2>
        <p className="text-lg text-gray-600 mt-2">
          Lorem ipsum dolor sit amet consectetur.
        </p>
      </div>

      {/* Timeline container */}
      <div className="relative max-w-[1000px] mx-auto">
        <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-gray-200 -translate-x-1/2 z-0" />

        {timeline.map((item, index) => (
          <div
            key={index}
            className={`relative mb-20 flex items-center justify-between min-h-[200px] ${
              index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
            }`}
          >
            {/* Content Box */}
            <div className="w-[45%] bg-gray-100 p-8 rounded-lg z-10 relative -mx-[60px]">
              <h4 className="text-sm text-gray-500">{item.date}</h4>
              <h3 className="text-xl font-bold text-gray-900 mt-2 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </div>

            {/* Image Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[120px] h-[120px] rounded-full border-4 border-gray-200 bg-white overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}

        {/* Final Yellow Circle */}
        <div className="relative flex justify-center mt-24">
          <div className="w-[120px] h-[120px] rounded-full border-4 border-gray-200 bg-yellow-400 flex flex-col items-center justify-center text-gray-900 font-bold text-sm p-2 text-center">
            Be Part<br />Of Our<br />Story!
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
