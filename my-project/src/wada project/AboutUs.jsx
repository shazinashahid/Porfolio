// import React from 'react'
// import company from '../assets/images/company.jpg'
// const AboutUs = () => {
//   return (
//     <div>
//       <div className='bg-gray-950'>
//     <h2 className='text-center text-white text-3xl font-semibold pt-8 tracking-widest'><i>ABOUT US</i></h2>
//        <div className='border-gray-300 border-2 mt-6 mb-7 mx-[38rem]'></div>
//     <div className='flex ml-10'>
//    <img src={company} className='w-[26rem]  h-[18rem] mb-20 mt-[4rem] ml-20 border-dotted border-white border-2 hover:scale-110 transition duration-500'/>
//    <p className='text-white w-[45rem] text-justify text-lg mt-28 ml-20'><i>Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem ipsam reiciendis sint praesentium temporibus blanditiis amet, iste fugiat dolore non, adipisci quo, quidem magni dolor repellat. Perferendis, maxime id! Ut?
//    Numquam quod laboriosam repellat esse debitis voluptates doloremque? At odit repellendus accusantium iusto, deserunt id vero, minus in eligendi excepturi provident! In magni esse minima ratione iste voluptatem ut autem?
//    Dolorem aspernatur totam eum tenetur eaque dicta reprehenderit animi debitis cupiditate nam repellendus officia inventore? Commodi fuga autem debitis illo explicabo!.</i></p>
// </div>
//       </div>
    




//     </div>
//   )
// }

// export default AboutUs


import React from "react";
import company from "../assets/images/company.jpg";
import { FaBuilding } from "react-icons/fa"; // Example icon

const AboutUs = () => {
  return (
    <div className="bg-gray-950 h-[87vh] py-10 px-5">
      {/* Heading */}
      <h2 className="text-center text-white text-3xl md:text-4xl font-semibold tracking-widest flex justify-center items-center mt-14 gap-3">
        {/* <FaBuilding className="text-green-400" /> */}
        <i>ABOUT US</i>
      </h2>

      {/* Divider */}
      <div className="border-gray-300 border-2 mt-6 mb-10 w-24 mx-auto"></div>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start md:justify-center gap-10">
        {/* Image */}
        <img
          src={company}
          alt="Company"
          className="w-full md:w-[26rem] h-auto rounded-md border-dotted border-white border-2 hover:scale-105 transition-transform duration-500"
        />

        {/* Text */}
        <p className="text-white text-justify text-base md:text-lg leading-7 md:max-w-2xl">
        
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem ipsam
            reiciendis sint praesentium temporibus blanditiis amet, iste fugiat
            dolore non, adipisci quo, quidem magni dolor repellat. Perferendis,
            maxime id! Ut? 
            Numquam quod laboriosam repellat esse debitis voluptates doloremque?
            At odit repellendus accusantium iusto, deserunt id vero, minus in
            eligendi excepturi provident! In magni esse minima ratione iste
            voluptatem ut autem? 
            Dolorem aspernatur totam eum tenetur eaque dicta reprehenderit animi
            debitis cupiditate nam repellendus officia inventore? Commodi fuga
            autem debitis illo explicabo!
          
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
