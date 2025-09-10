// import React from 'react'

// const ContactUs = () => {
//   return (
//     <div>
//   <div className='bg-gray-950 '>
//     <h2 className='text-center text-gray-100 font-medium text-5xl  pt-8 tracking-wider'><i>Contact Us</i></h2>
//         <div className='border-gray-300 border-2 mt-6 mb-7 mx-[36rem]'></div>
//         <div className='flex'>
//         <div className='bg-black w-[38rem] h-[29rem]'>
// <h1 className='text-yellow-400 font-semibold font-serif text-3xl tracking-wider italic pt-20 pl-6'>Contact Us Form</h1>
// <p className='text-gray-100 tracking-tighter text-justify pt-10 pl-6 w-[35rem]'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus fuga earum Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ut ducimus accusantium corporis quia enim temporibus! amet cum ratione nulla deserunt, illum excepturi nihil hic doloremque impedit consequuntur sit vitae quae ab optio non repellendus sint. Suscipit molestiae odio at velit adipisci debitis id aperiam, veniam obcaecati, voluptate qui excepturi dolor similique architecto, iusto saepe?</p>
//         </div>
//         <div className='bg-white w-[53rem] h-[29rem]'>
//       <div className=' mt-8 ml-6'>
//          <form action="">
//    <label className=' italic' htmlform="">Your Name :</label><br/>
//    <input type='text' name='' id='' className='  border-2 border-black  w-80 my-3'/><br/>
//    <label className=' italic' htmlform="">Email Address :</label><br/>
//    <input type='text' name='' id='' className='  border-2 border-black  w-80 my-3'/><br/>
//   <label className=' italic' htmlform="">Message :</label><br/>
//   <textarea name=' ' id='' cols='80' rows='6' className=' border-2 border-black mt-3 '></textarea>
//         </form>

//       </div>
// <button className='bg-zinc-400 text-white py-1 rounded-lg px-8 font-serif tracking-wider italic ml-10 mt-5 border-2  border-black '>SUBMIT</button>
//         </div>
// </div>
// </div>
//     </div>
//   )
// }

// export default ContactUs



import React from "react";
import { FaUser, FaEnvelope, FaRegCommentDots } from "react-icons/fa";

const ContactUs = () => {
  return (
    <div className="bg-gray-950 py-12 px-4">
      {/* Heading */}
      <h2 className="text-center text-gray-100 font-medium text-4xl md:text-5xl pt-4 tracking-wider">
        <i>Contact Us</i>
      </h2>
      <div className="border-gray-300 border-2 mt-6 mb-7 mx-auto w-24 md:w-40"></div>

      {/* Flex/Grid Layout */}
      <div className="flex flex-col md:flex-row max-w-6xl mx-auto shadow-lg rounded-2xl overflow-hidden">
        
        {/* Left Section */}
        <div className="bg-black p-8 md:w-1/2">
          <h1 className="text-yellow-400 font-semibold font-serif text-2xl md:text-3xl tracking-wider italic">
            Contact Us Form
          </h1>
          <p className="text-gray-100 tracking-tight text-justify mt-6">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus
            fuga earum Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ut ducimus accusantium corporis quia enim temporibus! amet cum
            ratione nulla deserunt, illum excepturi nihil hic doloremque impedit
            consequuntur sit vitae quae ab optio non repellendus sint. Suscipit
            molestiae odio at velit adipisci debitis id aperiam, veniam
            obcaecati, voluptate qui excepturi dolor similique architecto.
          </p>
        </div>

        {/* Right Section */}
        <div className="bg-white p-8 md:w-1/2">
          <form className="space-y-5">
            {/* Name */}
            <div>
              <label className="italic flex items-center gap-2">
                <FaUser className="text-gray-600" /> Your Name:
              </label>
              <input
                type="text"
                className="border-2 border-black w-full px-3 py-2 mt-1 rounded-lg"
              />
            </div>

            {/* Email */}
            <div>
              <label className="italic flex items-center gap-2">
                <FaEnvelope className="text-gray-600" /> Email Address:
              </label>
              <input
                type="email"
                className="border-2 border-black w-full px-3 py-2 mt-1 rounded-lg"
              />
            </div>

            {/* Message */}
            <div>
              <label className="italic flex items-center gap-2">
                <FaRegCommentDots className="text-gray-600" /> Message:
              </label>
              <textarea
                rows="5"
                className="border-2 border-black w-full px-3 py-2 mt-1 rounded-lg"
              ></textarea>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="bg-zinc-700 hover:bg-zinc-900 text-white py-2 rounded-lg px-6 font-serif tracking-wider italic border-2 border-black transition-all"
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
