import React, { useState } from 'react';
import img1 from '../images/portfolio/1.jpg';
import img2 from '../images/portfolio/2.jpg';
import img3 from '../images/portfolio/3.jpg';
import img4 from '../images/portfolio/4.jpg';
import img5 from '../images/portfolio/5.jpg';
import img6 from '../images/portfolio/6.jpg';

const projects = [
  {
    image: img1,
    title: 'Threads',
    category: 'Illustration',
    description: 'A detailed visual exploration of pattern and form.',
  },
  {
    image: img2,
    title: 'Explore',
    category: 'Graphic Design',
    description: 'Dynamic compositions crafted for high-impact storytelling.',
  },
  {
    image: img3,
    title: 'Finish',
    category: 'Identity',
    description: 'A branding exercise focused on clean, modular aesthetics.',
  },
  {
    image: img4,
    title: 'Lines',
    category: 'Branding',
    description: 'Bold and recognizable visual identity for urban campaigns.',
  },
  {
    image: img5,
    title: 'Southwest',
    category: 'Website Design',
    description: 'Responsive layouts for a travel startup with regional flair.',
  },
  {
    image: img6,
    title: 'Window',
    category: 'Photography',
    description: 'Minimalist photography project focused on light and contrast.',
  },
];

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="portfolio"
      className="bg-gray-100 py-24 px-6 lg:px-20 text-center"
    >
      <h2 className="text-4xl font-bold text-gray-900 mb-2">PORTFOLIO</h2>
      <p className="text-lg text-gray-600 mb-12">
        Lorem ipsum dolor sit amet consectetur.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
        {projects.map((project, index) => (
          <button
            key={index}
            onClick={() => setSelectedProject(project)}
            className="relative group w-full max-w-xs overflow-hidden rounded-lg shadow-lg focus:outline-none"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 transform group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-60 text-white flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
              <h3 className="text-lg font-bold mb-1">{project.title}</h3>
              <p className="text-sm">{project.category}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-lg max-w-xl w-full p-6 relative shadow-xl">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold"
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {selectedProject.title}
            </h2>
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="rounded-lg mb-4"
            />
            <p className="text-gray-700">{selectedProject.description}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;

