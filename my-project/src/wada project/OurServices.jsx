// import React from 'react'
// import { TiTick } from "react-icons/ti";
// import { ImCross } from "react-icons/im";
// const OurServices = () => {
//   return (
//     <div>
//   <div className='bg-gray-950'>
//     <h2 className='text-center text-gray-100 font-semibold text-5xl  pt-8 tracking-wider'><i>Our Services</i></h2>
//        <div className='border-gray-300 border-2 mt-8 mb-7 mx-[35rem]'></div>
//     <div className=' flex justify-evenly mt-7'>
//   <div className='bg-black w-[28rem] h-[42rem] border-2 border-solid border-white shadow-white shadow-lg hover:scale-105 transition duration-500'>
//     <div className='bg-blue-300 mx-9 text-center text-white text-3xl tracking-widest mt-7'><i>FREE</i></div>
//     <p className='text-gray-100 text-6xl text-center mt-8 font-serif tracking-wider'><i>Price</i></p>
//     <p  className='text-gray-100 text-3xl text-center mt-8 font-medium tracking-wider italic'>$ 0.00 / Month</p>
// <div className='border-gray-300 border-2 mt-8 mx-14'></div>
// <p className='text-gray-100 tracking-wider mx-10  mt-7  text-justify italic'>Lorem ipsum dolor necessitatibus? Distinctio aliquam aut voluptfv bvhg yfyug  ght ghitdas tempore facilis debitis ullam reprehenderit. Soluta delectus id ex pariatur ad qui sunt consequuntur cupiditate rem.</p>
// <div className='flex items-center ml-10 gap-x-36 mt-10 mb-5 '>
//     <p className='text-gray-100 text-2xl font-serif'>Get Information</p>
//   <TiTick  className='text-white text-4xl'/>
// </div>

// <div className='flex items-center ml-10 gap-x-60 mt-5 '>
//     <p className='text-gray-100 text-2xl font-serif'>Services</p>
//   <ImCross  className='text-white text-xl'/>
// </div>

// <div className='flex items-center ml-10 gap-x-60 mt-5 '>
//     <p className='text-gray-100 text-2xl font-serif'>Package</p>
//     <ImCross  className='text-white text-xl'/>
// </div> 
//   </div>

//   <div className='bg-black w-[28rem] h-[42rem] border-2 border-solid border-white shadow-white shadow-lg hover:scale-105 transition duration-500'>
//     <div className='bg-blue-300 mx-9 text-center text-white text-3xl tracking-widest mt-7'><i>PROFESSIONAL</i></div>
//     <p className='text-gray-100 text-6xl text-center mt-8 font-serif tracking-wider'><i>Price</i></p>
//     <p  className='text-gray-100 text-3xl text-center mt-8 font-medium tracking-wider italic'>$ 0.00 / Month</p>
// <div className='border-gray-300 border-2 mt-8 mx-14'></div>
// <p className='text-gray-100 tracking-wider mx-10  mt-7  text-justify italic'>Lorem ipsum dolor necessitatibus? Distinctio aliquam aut voluptfv bvhg yfyug  ght ghitdas tempore facilis debitis ullam reprehenderit. Soluta delectus id ex pariatur ad qui sunt consequuntur cupiditate rem.</p>
// <div className='flex items-center ml-10 gap-x-36 mt-10 mb-5'>
//     <p className='text-gray-100 text-2xl font-serif'>Get Information</p>
//   <TiTick  className='text-white text-4xl'/>
// </div>

// <div className='flex items-center ml-10 gap-x-60 mt-5 '>
//     <p className='text-gray-100 text-2xl font-serif'>Services</p>
//   <ImCross  className='text-white text-xl'/>
// </div>

// <div className='flex items-center ml-10 gap-x-60 mt-5 '>
//     <p className='text-gray-100 text-2xl font-serif'>Package</p>
//     <ImCross  className='text-white text-xl'/>
// </div> 
//   </div>

// <div className='bg-black w-[28rem] h-[42rem] border-2 border-solid border-white shadow-white shadow-lg hover:scale-105 transition duration-500'>
//     <div className='bg-blue-300 mx-9 text-center text-white text-3xl tracking-widest mt-7'><i>ENTERPRICES</i></div>
//     <p className='text-gray-100 text-6xl text-center mt-8 font-serif tracking-wider'><i>Price</i></p>
//     <p  className='text-gray-100 text-3xl text-center mt-8 font-medium tracking-wider italic'>$ 0.00 / Month</p>
// <div className='border-gray-300 border-2 mt-8 mx-14'></div>
// <p className='text-gray-100 tracking-wider mx-10  mt-7  text-justify italic'>Lorem ipsum dolor necessitatibus? Distinctio aliquam aut voluptfv bvhg yfyug  ght ghitdas tempore facilis debitis ullam reprehenderit. Soluta delectus id ex pariatur ad qui sunt consequuntur cupiditate rem.</p>
// <div className='flex items-center ml-10 gap-x-36 mt-10 mb-5'>
//     <p className='text-gray-100 text-2xl font-serif'>Get Information</p>
//   <TiTick  className='text-white text-4xl'/>
// </div>

// <div className='flex items-center ml-10 gap-x-60 mt-5 '>
//     <p className='text-gray-100 text-2xl font-serif'>Services</p>
//   <ImCross  className='text-white text-xl'/>
// </div>

// <div className='flex items-center ml-10 gap-x-60 mt-5 '>
//     <p className='text-gray-100 text-2xl font-serif'>Package</p>
//     <ImCross  className='text-white text-xl'/>
// </div> 
//   </div>
//  </div>



// </div>
// </div>
//   )
// }

// export default OurServices    




import React from "react";
import { TiTick } from "react-icons/ti";
import { ImCross } from "react-icons/im";

const OurServices = () => {
  const plans = [
    {
      title: "FREE",
      price: "$ 0.00 / Month",
      desc: "Lorem ipsum dolor necessitatibus? Distinctio aliquam aut voluptfv bvhg yfyug ght ghitdas tempore facilis debitis ullam reprehenderit. Soluta delectus id ex pariatur ad qui sunt consequuntur cupiditate rem.",
      features: [
        { label: "Get Information", available: true },
        { label: "Services", available: false },
        { label: "Package", available: false },
      ],
    },
    {
      title: "PROFESSIONAL",
      price: "$ 9.99 / Month",
      desc: "Lorem ipsum dolor necessitatibus? Distinctio aliquam aut voluptfv bvhg yfyug ght ghitdas tempore facilis debitis ullam reprehenderit. Soluta delectus id ex pariatur ad qui sunt consequuntur cupiditate rem.",
      features: [
        { label: "Get Information", available: true },
        { label: "Services", available: true },
        { label: "Package", available: false },
      ],
    },
    {
      title: "ENTERPRISE",
      price: "$ 29.99 / Month",
      desc: "Lorem ipsum dolor necessitatibus? Distinctio aliquam aut voluptfv bvhg yfyug ght ghitdas tempore facilis debitis ullam reprehenderit. Soluta delectus id ex pariatur ad qui sunt consequuntur cupiditate rem.",
      features: [
        { label: "Get Information", available: true },
        { label: "Services", available: true },
        { label: "Package", available: true },
      ],
    },
  ];

  return (
    <div className="bg-gray-950 py-12 px-4">
      {/* Heading */}
      <h2 className="text-center text-gray-100 font-semibold text-3xl md:text-5xl pt-4 tracking-wider">
        <i>Our Services</i>
      </h2>
      <div className="border-gray-300 border-2 mt-6 mb-7 mx-auto w-24 md:w-40"></div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="bg-black border-2 border-white shadow-white shadow-lg rounded-xl p-6 flex flex-col hover:scale-105 transition duration-500"
          >
            {/* Title */}
            <div className="bg-blue-300 text-center text-white text-xl md:text-2xl font-bold tracking-widest py-2 rounded-md">
              <i>{plan.title}</i>
            </div>

            {/* Price */}
            <p className="text-gray-100 text-4xl md:text-5xl text-center mt-6 font-serif tracking-wider">
              <i>Price</i>
            </p>
            <p className="text-gray-100 text-xl md:text-2xl text-center mt-4 font-medium tracking-wider italic">
              {plan.price}
            </p>

            {/* Divider */}
            <div className="border-gray-300 border-2 mt-6 mb-4 mx-8"></div>

            {/* Description */}
            <p className="text-gray-100 tracking-wide mt-4 text-justify italic flex-grow">
              {plan.desc}
            </p>

            {/* Features */}
            <div className="mt-6 space-y-4">
              {plan.features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between px-2"
                >
                  <p className="text-gray-100 text-lg md:text-xl font-serif">
                    {feature.label}
                  </p>
                  {feature.available ? (
                    <TiTick className="text-green-400 text-3xl" />
                  ) : (
                    <ImCross className="text-red-400 text-lg" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurServices;
