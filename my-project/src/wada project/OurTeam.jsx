// import React from 'react'
// import elon from '../assets/images/Elon Musk Twitter CEO.jpg'
// import vceo from '../assets/images/VCEO.jpg'
// import direct from '../assets/images/Managing Director.jpg'

// const OurTeam = () => {
//   return (
//     <div>

//             <div >
//   <div className='bg-gray-950 pt-10 h-screen'>
//     <h2 className='text-center text-gray-100 font-semibold text-4xl  pt-8 tracking-wider italic'>Our Team</h2>
//     <div className='border-gray-300 border-2 mt-8 mb-7 mx-[38rem]'></div>
//     <div className='flex justify-evenly'>
// <div className='border-4 border-white border-double  w-[27rem] ml-1 hover:scale-110 transition duration-500'>
//     <img src={elon} className='w-[27rem] h-[22rem]'/>
//     <p className='text-purple-600 text-2xl shadow-lg font-serif text-center'>Elon Musk</p>
//     <p className='text-gray-100 font-semibold tracking-wider shadow-lg font-serif text-center py-2'>CEO & Founder</p>
//     <p className='text-red-400 font-semibold tracking-wider  font-serif shadow-2xl text-center pb-2'>Web Developer & Programmer</p>
//     </div>


//     <div className='border-2 border-white border-dotted border-43 w-[27rem] ml-3 hover:scale-110 transition duration-500'>
//     <img src={vceo} className='w-[27rem] h-[22rem]'/>
//     <p className='text-purple-600 text-2xl shadow-lg font-serif text-center'>Hira Virk</p>
//     <p className='text-gray-100 font-semibold tracking-wider shadow-lg font-serif text-center py-2'>VCEO & Planner</p>
//     <p className='text-red-400 font-semibold tracking-wider  font-serif shadow-2xl text-center pb-2'>IT Expert</p>
//     </div>

//     <div className='border-4 border-white border-double w-[27rem] ml-3 hover:scale-110 transition duration-500'>
//     <img src={direct} className='w-[27rem] h-[22rem]'/>
//     <p className='text-purple-600 text-2xl shadow-lg font-serif text-center'>Mahrukh Jutt</p>
//     <p className='text-gray-100 font-semibold tracking-wider shadow-lg font-serif text-center py-2'>Managing Director</p>
//     <p className='text-red-400 font-semibold tracking-wider  font-serif shadow-2xl text-center pb-2'>Web Designer</p>
//     </div> 
   
// </div>
//         </div>
//     </div>
//     </div>
//   )
// }

// export default OurTeam



import React from "react";
import { FaCrown, FaUserTie, FaLaptopCode } from "react-icons/fa";
import elon from "../assets/images/Elon Musk Twitter CEO.jpg";
import vceo from "../assets/images/VCEO.jpg";
import direct from "../assets/images/Managing Director.jpg";

const OurTeam = () => {
  const members = [
    {
      img: elon,
      name: "Elon Musk",
      role: "CEO & Founder",
      skill: "Web Developer & Programmer",
      icon: <FaCrown className="text-yellow-400 text-xl" />,
    },
    {
      img: vceo,
      name: "Hira Virk",
      role: "VCEO & Planner",
      skill: "IT Expert",
      icon: <FaUserTie className="text-green-400 text-xl" />,
    },
    {
      img: direct,
      name: "Mahrukh Jutt",
      role: "Managing Director",
      skill: "Web Designer",
      icon: <FaLaptopCode className="text-blue-400 text-xl" />,
    },
  ];

  return (
    <div className="bg-gray-950 py-12 px-4">
      {/* Heading */}
      <h2 className="text-center text-gray-100 font-semibold text-3xl md:text-4xl tracking-wider italic">
        Our Team
      </h2>
      <div className="border-gray-300 border-2 mt-6 mb-10 mx-auto w-24 md:w-40"></div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {members.map((member, index) => (
          <div
            key={index}
            className="border-4 border-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-500"
          >
            {/* Image */}
            <img
              src={member.img}
              alt={member.name}
              className="w-full h-64 object-cover"
            />

            {/* Info */}
            <div className="p-4 text-center">
              <p className="text-purple-600 text-2xl font-serif flex items-center justify-center gap-2">
                {member.icon} {member.name}
              </p>
              <p className="text-gray-100 font-semibold tracking-wider font-serif py-2">
                {member.role}
              </p>
              <p className="text-red-400 font-semibold tracking-wider font-serif">
                {member.skill}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurTeam;
