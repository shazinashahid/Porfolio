// import React from 'react'
// import img1 from '../assets/images/img1.jpg'
// import img2 from '../assets/images/img2.jpg'
// import img3 from '../assets/images/img3.jpg'
// import img4 from '../assets/images/img4.jpg'
// import img5 from '../assets/images/img5.jpg'
// import img6 from '../assets/images/img6.jpg'
// import img7 from '../assets/images/img7.jpg'
// import img8 from '../assets/images/img8.jpg'
// import img9 from '../assets/images/img9.jpg'
// const ImageGallery = () => {
//   return (
//     <div>
  
//       <div className='bg-gray-950 '>
//     <h2 className='text-center text-white text-3xl font-semibold pt-8 tracking-widest'><i>Image Gallery</i></h2>
//        <div className='border-gray-300 border-2 mt-7 mb-7 mx-[36rem]'></div>
//    <div className='flex justify-around mt-12 '>
//   <img src={img1} className='w-[25rem] h-56 opacity-40 hover:scale-110 transition duration-500 hover:opacity-100 hover:border-2 hover:border-white '/>
//   <img src={img2}  className='w-[25rem] h-56 opacity-40 hover:scale-110 transition duration-500 hover:opacity-100 hover:border-2 hover:border-white '/>
//   <img src={img3}  className='w-[25rem] h-56 opacity-40 hover:scale-110 transition duration-500 hover:opacity-100 hover:border-2 hover:border-white '/>
//     </div>
//     <div className='flex justify-around mt-12'>
//   <img src={img4}  className='w-[25rem] h-56 opacity-40 hover:scale-110 transition duration-500 hover:opacity-100 hover:border-2 hover:border-white '/>
//   <img src={img5}  className='w-[25rem] h-56 opacity-40 hover:scale-110 transition duration-500 hover:opacity-100 hover:border-2 hover:border-white '/>
//   <img src={img6}  className='w-[25rem] h-56 opacity-40 hover:scale-110 transition duration-500 hover:opacity-100 hover:border-2 hover:border-white '/>
// </div>
//      <div className='flex justify-around mt-12'>
//   <img src={img7}  className='w-[25rem] h-56 opacity-40 hover:scale-110 transition duration-500 hover:opacity-100 hover:border-2 hover:border-white '/>
//   <img src={img8}  className='w-[25rem] h-56 opacity-40 hover:scale-110 transition duration-500 hover:opacity-100 hover:border-2 hover:border-white '/>
//   <img src={img9}  className='w-[25rem] h-56 opacity-40 hover:scale-110 transition duration-500 hover:opacity-100 hover:border-2 hover:border-white '/>
// </div>

// </div>
//     </div>
//   )
// }

// export default ImageGallery

 import React from "react";
// import { FaImages } from "react-icons/fa"; // gallery icon
import img1 from "../assets/images/img1.jpg";
import img2 from "../assets/images/img2.jpg";
import img3 from "../assets/images/img3.jpg";
import img4 from "../assets/images/img4.jpg";
import img5 from "../assets/images/img5.jpg";
import img6 from "../assets/images/img6.jpg";
import img7 from "../assets/images/img7.jpg";
import img8 from "../assets/images/img8.jpg";
import img9 from "../assets/images/img9.jpg";

const ImageGallery = () => {
  const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9];

  return (
    <div className="bg-gray-950 py-10 px-5">
      {/* Heading */}
      <h2 className="text-center text-white text-3xl md:text-4xl font-semibold tracking-wider flex justify-center items-center gap-3">
        {/* <FaImages className="text-green-400" /> */}
        <i>Image Gallery</i>
      </h2>

      {/* Divider */}
      <div className="border-gray-300 border-2 mt-6 mb-10 w-52 mx-auto"></div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-8xl mx-auto">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Gallery ${index + 1}`}
            className="w-[30rem] h-60  object-cover rounded-md opacity-60 hover:scale-105 hover:opacity-100 hover:border-2 hover:border-white transition duration-500"
          />
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;
