import React from 'react';
import headerbg from '../images/header-bg.jpg';

const Hero = () => {
  return (
    <div
      className="w-screen h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center text-center"
      style={{ backgroundImage: `url(${headerbg})` }}
    >
      <div className="text-white max-w-[800px]">
        <h2 className="text-[2.5rem] font-normal mb-2.5">Welcome To Our Studio!</h2>
        <h1 className="text-[4rem] font-bold mb-7 tracking-[2px]">IT'S NICE TO MEET YOU</h1>
        <a
          href="#services"
          className="inline-block bg-[#ffc107] text-[#212529] px-9 py-4 text-[1.1rem] font-bold rounded-md shadow-md transition duration-300 ease-in-out hover:bg-[#e0a800] hover:-translate-y-0.5"
        >
          TELL ME MORE
        </a>
      </div>
    </div>
  );
};

export default Hero;

