import React from 'react';

const Boton = ({ destino, texto }) => {
  const handleClick = (e) => {
    e.preventDefault();
    const target = document.querySelector(destino);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <a
      href={destino}
      onClick={handleClick}
      className="text-[#f8f9fa] no-underline font-medium text-[0.95rem] tracking-[1px] transition-colors duration-300 ease-in-out flex-shrink-0 hover:text-[#ffc107] whitespace-nowrap"
    >
      {texto}
    </a>
  );
};

export default Boton;
