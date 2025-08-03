import React from 'react';
import Boton from './Boton';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 w-full z-[1000] bg-[#212529] text-white shadow-md">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8 py-4 h-auto">
        <div className="flex flex-wrap items-center justify-between gap-y-4">
          {/* Logo */}
          <div className="text-[#e7d90a] text-[1.25rem] font-bold tracking-[1px] w-full md:w-auto text-center md:text-left">
            Start Bootstrap
          </div>

          {/* Menu */}
          <div className="flex flex-wrap justify-center md:justify-end gap-4 w-full md:w-auto">
            <Boton destino="#services" texto="SERVICES" />
            <Boton destino="#portfolio" texto="PORTFOLIO" />
            <Boton destino="#about" texto="ABOUT" />
            <Boton destino="#team" texto="TEAM" />
            <Boton destino="#contact" texto="CONTACT" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
