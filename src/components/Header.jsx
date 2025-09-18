import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

function Header() {
  const [openMenu, setOpenMenu] = useState(false);

  const handleClick = () => {
    setOpenMenu((prev) => !prev);
  };

  return (
    <nav className="relative flex items-center w-full mt-1">
      {/* Left white section with logo */}
      <div className="bg-white text-black flex font-bold items-center px-3 h-16">
        AK Co.
      </div>

      {/* Right blue section with nav and button */}
      <div className=" flex-1 bg-[#071d3f] text-white flex items-center px-8 h-16">
        <div className="hidden md:flex gap-20 ml-10">
          <a className="flex items-center hover:text-orange-400" href="#home">
            Home
          </a>
          <a className="flex items-center hover:text-orange-400" href="#about">
            About
          </a>
          <a
            className="flex items-center hover:text-orange-400"
            href="#services"
          >
            Services
          </a>
          <a className="flex items-center hover:text-orange-400" href="#cases">
            Cases
          </a>
          <a className="flex items-center hover:text-orange-400" href="#places">
            Places
          </a>
          <a className="flex items-center hover:text-orange-400" href="#news">
            News
          </a>
          <a className="flex items-center hover:text-orange-400" href="#contact">
            Contact
          </a>
        </div>

        {/* Button aligned to the right */}
        <button className="hidden md:block ml-auto border px-4 py-2 hover:bg-black hover:text-white hover:cursor-not-allowed ">
          GET A QUOTE
        </button>

        {/* Mobile hamburger */}
        <div className=" flex md:hidden ml-auto gap-2 text-2xl h-16 items-center">
          <button
            onClick={handleClick}
            aria-label="Toggle menu"
            className="cursor-pointer"
          >
            {openMenu ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>
      {openMenu && (
        <div
          className={`absolute top-full left-0 w-full bg-[#071d3f] text-white flex flex-col items-center gap-4 p-4 md:hidden transition-all duration-300 ease-in-out ${
            openMenu
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <a href="#home" className="flex items-center">
            Home
          </a>
          <a href="#about" className="flex items-center">
            About
          </a>
          <a href="#services" className="flex items-center">
            Services
          </a>
          <a href="#cases" className="flex items-center">
            Cases
          </a>
          <a href="#places" className="flex items-center">
            Places
          </a>
          <a href="#news" className="flex items-center">
            News
          </a>
          <a href="#contact" className="flex items-center">
            Contact
          </a>
          <button className="border px-4 py-2 hover:bg-black hover:text-white">
            Get a Quote
          </button>
        </div>
      )}
    </nav>
  );
}

export default Header;
