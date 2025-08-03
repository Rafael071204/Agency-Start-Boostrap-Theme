import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 flex justify-between items-center px-10 py-8 flex-wrap text-[0.95rem] md:flex-row md:text-left text-center gap-6">
      <div className="flex items-center gap-4">
        <p>Copyright © Your Website 2023</p>
      </div>
      <div className="flex items-center gap-4">
        <a href="#" className="text-gray-400 text-[1.2rem] hover:text-yellow-400 transition-colors duration-300">
          <i className="fab fa-twitter"></i>
        </a>
        <a href="#" className="text-gray-400 text-[1.2rem] hover:text-yellow-400 transition-colors duration-300">
          <i className="fab fa-facebook-f"></i>
        </a>
        <a href="#" className="text-gray-400 text-[1.2rem] hover:text-yellow-400 transition-colors duration-300">
          <i className="fab fa-linkedin-in"></i>
        </a>
      </div>
      <div className="flex items-center gap-4 md:ml-4 justify-center md:justify-start">
        <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">Privacy Policy</a>
        <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">Terms of Use</a>
      </div>
    </footer>
  );
};

export default Footer;
