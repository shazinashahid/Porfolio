// import React from 'react'
// import img from '../assets/images/wal.jpeg'
// const Homee = () => {
//   return (
//     <div>
//         <div>
//             <img src={img} alt=''className='h-screen object-fit object-cover w-[100rem] border-b-2'/>
//         </div>
//     </div>
//   )
// }

// export default Homee



import React from "react";
import img from "../assets/images/wal.jpeg";
import { FaArrowDown } from "react-icons/fa"; // example icon

const Homee = () => {
  return (
    <div className="relative">
      {/* Background Image */}
      <img
        src={img}
        alt="Wallpaper"
        className="w-full h-screen object-cover border-b-2"
      />

      {/* Overlay Content
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 bg-black/40">
        <h1 className="text-3xl md:text-5xl font-bold drop-shadow-lg">
          Welcome to My Portfolio
        </h1>
        <p className="mt-4 text-lg md:text-2xl">
          Creative Developer | UI/UX Enthusiast
        </p>
        <FaArrowDown className="mt-6 text-3xl animate-bounce" />
      </div> */}
    </div>
  );
};

export default Homee;
