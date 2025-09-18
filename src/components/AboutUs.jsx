import React from "react";
import construction from "../assets/About Icons/construction.png";
import drill from "../assets/About Icons/drill.png";
import settings from "../assets/About Icons/settings.png";
import weight from "../assets/About Icons/weight.png";

function AboutUs() {
  const services = [
    {
      icon: construction,
      title: "BUILDING REPAIR & CONSTRUCTION",
    },
    {
      icon: weight,
      title: "ANY KIND PROJECT PLANNING",
    },
    {
      icon: settings,
      title: "HOME, OFFICE INTERIOR DESIGN",
    },
    {
      icon: drill,
      title: "CUSTOM CONTRACT & MANAGEMENT",
    },
  ];

  return (
    <div id="about" className="flex flex-col items-center w-full mt-14 px-4">
      {/* Heading */}
      <h3 className="text-orange-600 mb-2 text-base md:text-lg">About Us</h3>

      {/* Title & description */}
      <div className="flex flex-col md:flex-row w-full md:w-4/5 gap-4 md:gap-7 pb-6">
        <h1 className="text-xl md:text-3xl font-bold text-blue-950 text-center md:text-right md:w-1/2 md:pr-2 md:border-r">
          DEPENDING ON <br /> YOURS NEEDS
        </h1>
        <p className="text-sm md:text-base text-center md:text-left md:w-1/3">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Itaque earum,
          quam cumque nobis, recusandae eveniet laboriosam accusamus.
        </p>
      </div>

      {/* Services */}
      <div className="border-t-4 border-orange-600 w-full md:w-4/5">
        <div className="flex flex-col sm:grid sm:grid-cols-2 md:flex md:flex-row justify-between p-8 md:p-16 gap-8 md:gap-12">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center w-full md:w-40 transform transition duration-300 hover:scale-105 hover:border-b-2 border-orange-600 pb-4"
            >
              <img src={service.icon} alt={service.title} className="h-14 w-14" />
              <p className="mt-6 text-sm md:text-base font-bold text-gray-800">
                {service.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
