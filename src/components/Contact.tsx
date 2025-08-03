import React, { useState } from 'react';
import microsoft from '../images/logos/microsoft.svg';
import google from '../images/logos/google.svg';
import facebook from '../images/logos/facebook.svg';
import ibm from '../images/logos/ibm.svg';
import mapimage from '../images/map-image.png';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const validateField = (field, value) => {
    let isValid = false;
    switch (field) {
      case 'name':
        isValid = /^[a-zA-Z\s]+$/.test(value.trim()); 
        break;
      case 'email':
        isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
        break;
      case 'phone':
        isValid = /^[0-9]{7,15}$/.test(value.trim());
        break;
      default:
        isValid = value.trim().length > 0;
    }

    const color = isValid ? '\x1b[32m' : '\x1b[31m';
    console.log(`${color}${field.toUpperCase()}: ${value} ${isValid ? '✔️ válido' : '❌ inválido'}\x1b[0m`);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    Object.entries(formData).forEach(([field, value]) => validateField(field, value));
  };

  return (
    <section
      id="contact"
      className="text-white text-center py-24 px-6"
      style={{
        backgroundImage: `url(${mapimage})`,
        backgroundRepeat: 'repeat',
        backgroundSize: 'contain',
        backgroundColor: '#212529',
      }}
    >
      <div className="mb-10">
        <h2 className="text-4xl font-bold mb-2">CONTACT US</h2>
        <p className="text-lg text-gray-400">
          Lorem ipsum dolor sit amet consectetur.
        </p>
      </div>

      <div className="flex justify-center gap-10 flex-wrap my-10">
        {[microsoft, google, facebook, ibm].map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt={`Logo ${index}`}
            className="h-10 filter brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
          />
        ))}
      </div>

      <form
        className="max-w-[600px] mx-auto flex flex-col gap-5"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name *"
          required
          onChange={handleChange}
          className="p-4 rounded-md text-white bg-gray-800 placeholder-gray-400"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email *"
          required
          onChange={handleChange}
          className="p-4 rounded-md text-white bg-gray-800 placeholder-gray-400"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Your Phone *"
          required
          onChange={handleChange}
          className="p-4 rounded-md text-white bg-gray-800 placeholder-gray-400"
        />
        <textarea
          name="message"
          placeholder="Your Message *"
          required
          onChange={handleChange}
          className="p-4 h-[150px] rounded-md text-white bg-gray-800 placeholder-gray-400 resize-none"
        />
        <button
          type="submit"
          className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 rounded-md transition-colors"
        >
          SEND MESSAGE
        </button>
      </form>
    </section>
  );
};

export default Contact;

