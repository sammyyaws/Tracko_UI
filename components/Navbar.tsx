"use client";

import React, { useState } from "react";
import { FaHamburger } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa";
const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <nav className="w-full bg-slate-950 text-white shadow-md px-6 py-4 flex items-center justify-between">

      {/* Logo */}
      <div className="text-xl font-bold text-gray-300">
        TRACKO
      </div>

      {/* Desktop Links */}
      <ul className="hidden md:flex items-center gap-8 text-white font-medium">
        <li className="hover:text-checkred cursor-pointer">Home</li>
        <li className="hover:text-checkred cursor-pointer">Menu</li>
        <li className="hover:text-checkred cursor-pointer">Products</li>
         <li className="hover:text-checkred cursor-pointer">Contact Us</li>
      </ul>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <FaHamburger
          className=" text-xl cursor-pointer text-gray-700"
          onClick={() => setOpenMenu(!openMenu)}
        />
      </div>

      {/* Mobile Menu */}
      {openMenu && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md md:hidden">
          <ul className="flex flex-col items-center gap-4 py-4 -white font-medium">
            <li className="hover:text-checkred cursor-pointer">Home</li>
            <li className="hover:text-checkred cursor-pointer">Menu</li>
            <li className="hover:text-checkred cursor-pointer">Products</li>
                        <li className="hover:text-checkred cursor-pointer">Contat Us</li>

          </ul>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-4">

      
       
        
        </div>

        {/* Order Button */}
        <button className="bg-checkred text-sm hover:bg-red-700 text-white md:px-4 md:py-2 px-2 py-1 rounded-md md:text-md">
          TRACK VEHICLE
        </button>

      
    </nav>
  );
};

export default Navbar;