import React from 'react';
import parveen from '../images/team/1.jpg';
import diana from '../images/team/2.jpg';
import larry from '../images/team/3.jpg';

const team = [
  {
    name: 'Parveen Anand',
    role: 'Lead Designer',
    image: parveen,
  },
  {
    name: 'Diana Petersen',
    role: 'Lead Marketer',
    image: diana,
  },
  {
    name: 'Larry Parker',
    role: 'Lead Developer',
    image: larry,
  },
];

const Team = () => {
  return (
    <section id="team" className="bg-gray-100 py-24 px-6 text-center">
      {/* Header */}
      <div className="mb-16">
        <h2 className="text-4xl font-bold text-gray-900">OUR AMAZING TEAM</h2>
        <p className="text-lg text-gray-600 mt-2">
          Lorem ipsum dolor sit amet consectetur.
        </p>
      </div>

      {/* Team grid */}
      <div className="flex flex-wrap justify-center gap-10 mt-12">
        {team.map((member, index) => (
          <div key={index} className="max-w-[250px]">
            <img
              src={member.image}
              alt={member.name}
              className="w-[200px] h-[200px] rounded-full border-[8px] border-gray-200 object-cover mb-5 mx-auto"
            />
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {member.name}
            </h3>
            <p className="text-sm text-gray-600 mb-4">{member.role}</p>
            <div className="flex justify-center space-x-3 text-gray-800 text-[1.1rem]">
              <a href="#" className="hover:text-blue-500 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="hover:text-blue-500 transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="hover:text-blue-500 transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="max-w-[700px] mx-auto mt-16 text-gray-600 text-sm">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aut eaque,
          laboriosam veritatis, quos non quis ad perspiciatis.
        </p>
      </div>
    </section>
  );
};

export default Team;
