// import React from 'react'
// import img1 from '../assets/images/img1.jpg'
// import img2 from '../assets/images/img2.jpg'
// import img3 from '../assets/images/img3.jpg'
// import img9 from '../assets/images/img9.jpg'
// const Page = () => {
//   return (
//     <div>
      
//         <div className='bg-gray-950  mt-12'>
//           <div className='flex'>
//             <div>
//         <h2 className='text-blue-400 text-4xl font-serif font-medium  pt-10 w-[34rem] pl-6  tracking-wider italic'>SHAZINA SHAHID</h2>
//         <h2 className='text-blue-400 text-4xl font-serif font-medium  pt-3 w-[34rem] pl-6  tracking-wider italic'> TECHNICAL</h2>
//  <p className='text-white pt-7 w-[31rem] tracking-wide text-justify pl-6'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Adipisci deserunt aut, quos repellat a nostrum cupiditate voluptatum illum distinctio? Incidunt, odio? Laborum, similique quasi, nam dolorem repellat aperiam impedit quis quisquam maxime eos quaerat magnam nisi error non vero soluta consequatur deleniti illo harum excepturi voluptas odio itaque! Nesciunt, ut?</p>
//  </div>
//  <div>
//           <h2 className='text-blue-400 text-4xl font-serif font-medium  pt-10  pl-10  tracking-wider italic'>PROJECTS</h2>
//   <ul className='text-white text-xl tracking-widest font-serif mt-5 ml-10 '>
//     <li className='pt-2'>Software Development</li>
//     <li  className='pt-2'>WEB Development</li>
//     <li  className='pt-2'>Transport Company</li>
//     <li  className='pt-2'>Shopping Mall</li>
//     <li  className='pt-2'>7 Stars Hotels</li>
//   </ul>

// </div>
// <div className='w-64 ml-12 mt-14 '>
//   <div className='flex'>
// <img src={img1} className='border-2 border-white border-solid mb-2'/>
// <img src={img2}  className='border-2 border-white border-solid mb-2 ml-2' />
// </div>
//  <div className='flex'>
// <img src={img3}  className='border-2 border-white border-solid '/>
// <img src={img9}  className='border-2 border-white border-solid ml-2'/>
// </div>
// </div>
// </div>
//  <p className='text-white text-center tracking-widest mt-2 font-serif text-xl pb-5'> Copyright @ 2022 All Rights Reserved. Design By <a className='text-blue-400 underline'>Shazina shahid</a></p>
// </div>
// </div>
//   )
// }

// export default Page



import React from "react";
import { FaProjectDiagram, FaRegCopyright } from "react-icons/fa";
import img1 from "../assets/images/img1.jpg";
import img2 from "../assets/images/img2.jpg";
import img3 from "../assets/images/img3.jpg";
import img9 from "../assets/images/img9.jpg";

const Page = () => {
  return (
    <div className="bg-gray-950 mt-8 px-6 py-10">
      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {/* Left Section */}
        <div>
          <h2 className="text-blue-400 text-3xl md:text-4xl font-serif font-medium tracking-wider italic">
            SHAZINA SHAHID
          </h2>
          <h2 className="text-blue-400 text-3xl md:text-4xl font-serif font-medium tracking-wider italic mt-3">
            TECHNICAL
          </h2>
          <p className="text-white mt-6 tracking-wide text-justify">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Adipisci
            deserunt aut, quos repellat a nostrum cupiditate voluptatum illum
            distinctio? Incidunt, odio? Laborum, similique quasi, nam dolorem
            repellat aperiam impedit quis quisquam maxime eos quaerat magnam
            nisi error non vero soluta consequatur deleniti illo harum excepturi
            voluptas odio itaque! Nesciunt, ut?
          </p>
        </div>

        {/* Middle Section - Projects */}
        <div>
          <h2 className="text-blue-400 text-3xl ml-5 md:text-4xl font-serif font-medium tracking-wider italic flex items-center gap-2">
            <FaProjectDiagram /> PROJECTS
          </h2>
          <ul className="text-white text-lg ml-14 md:text-xl tracking-widest font-serif mt-5 space-y-2">
            <li>Software Development</li>
            <li>WEB Development</li>
            <li>Transport Company</li>
            <li>Shopping Mall</li>
            <li>7 Stars Hotels</li>
          </ul>
        </div>

        {/* Right Section - Images */}
        <div className="grid grid-cols-2 gap-2">
          <img
            src={img1}
            alt="Project 1"
            className="border-2 border-white border-solid object-cover w-full h-52 sm:h-48 hover:scale-105 transition duration-500"
          />
          <img
            src={img2}
            alt="Project 2"
            className="border-2 border-white border-solid object-cover w-full h-52 sm:h-48 hover:scale-105 transition duration-500"
          />
          <img
            src={img3}
            alt="Project 3"
            className="border-2 border-white border-solid object-cover w-full h-52 sm:h-48 hover:scale-105 trasition  duration-500"
          />
          <img
            src={img9}
            alt="Project 4"
            className="border-2 border-white border-solid object-cover w-full h-52 sm:h-48 hover:scale-105 transition duration-500"
          />
        </div>
      </div>

      {/* Footer */}
      <p className="text-white text-center tracking-widest mt-10 font-serif text-lg md:text-xl flex items-center justify-center gap-2">
        <FaRegCopyright /> Copyright @ 2022 All Rights Reserved.
        Design By <a href="#" className="text-blue-400 underline">
          Shazina Shahid
        </a>
        
      </p>
    </div>
  );
};

export default Page;
