// import React from 'react'
// import {Link} from 'react-router-dom'
// const Navbar = () => {
//   return (
//     <div>
//       <div className='flex gap-x-5 bg-blue-900 h-20 border-b-2'>
//    <h1 className='font-bold text-2xl tracking-wider font-serif ml-16 text-white mt-7 shadow-xl animate-pulse'><i>Shazina Shahid Technical</i></h1>
//    <div className='flex gap-x-10  text-white text-lg mt-7 ml-[10rem]'>
//   <Link to={'/'} className='hover:scale-125 transition duration-500 '>Home</Link>
//   <Link to={'/about'} className='hover:scale-125 transition duration-500 '>About Us</Link>
//   <Link to={'/gallery'} className='hover:scale-125 transition duration-500 '>ImageGallery</Link>
//   <Link to={'/team'} className='hover:scale-125 transition duration-500 '>OurTeam </Link>
//   <Link to={'/services'} className='hover:scale-125 transition duration-500 '>OurServices</Link>
//   <Link to={'/contact'} className='hover:scale-125 transition duration-500 '>OurContact</Link>
//    </div>
//    </div>
//    </div>

    
//   )
// }

// export default Navbar




import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-blue-900 border-b-2 shadow-md sticky top-0 z-50">
      <div className="flex justify-between items-center h-20 px-6 md:px-12">
        
        {/* Logo */}
        <h1 className="font-bold text-xl md:text-2xl tracking-wider font-serif text-white animate-pulse">
          <i>Shazina Shahid Technical</i>
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-x-10 text-white text-lg font-medium">
          <Link to="/" className="hover:scale-110 transition duration-300">
            Home
          </Link>
          <Link to="/about" className="hover:scale-110 transition duration-300">
            About Us
          </Link>
          <Link to="/gallery" className="hover:scale-110 transition duration-300">
            ImageGallery
          </Link>
          <Link to="/team" className="hover:scale-110 transition duration-300">
            OurTeam
          </Link>
          <Link to="/services" className="hover:scale-110 transition duration-300">
            OurServices
          </Link>
          <Link to="/contact" className="hover:scale-110 transition duration-300">
            OurContact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden text-white text-2xl cursor-pointer">
          {isOpen ? (
            <FaTimes onClick={toggleMenu} />
          ) : (
            <FaBars onClick={toggleMenu} />
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden flex flex-col bg-blue-800 text-white text-lg font-medium px-6 py-4 space-y-4">
          <Link to="/" onClick={toggleMenu} className="hover:text-gray-300">
            Home
          </Link>
          <Link to="/about" onClick={toggleMenu} className="hover:text-gray-300">
            About Us
          </Link>
          <Link to="/gallery" onClick={toggleMenu} className="hover:text-gray-300">
            ImageGallery
          </Link>
          <Link to="/team" onClick={toggleMenu} className="hover:text-gray-300">
            OurTeam
          </Link>
          <Link to="/services" onClick={toggleMenu} className="hover:text-gray-300">
            OurServices
          </Link>
          <Link to="/contact" onClick={toggleMenu} className="hover:text-gray-300">
            OurContact
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

         