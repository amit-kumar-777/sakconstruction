import React, { useRef } from "react";
import house1 from "../assets/HousesImg/house1.jpg";
import house2 from "../assets/HousesImg/house2.jpg";
import house3 from "../assets/HousesImg/house3.jpg";
import house4 from "../assets/HousesImg/house4.jpg";
import house5 from "../assets/HousesImg/house5.jpg";
import { CiLocationOn } from "react-icons/ci";
import { IoMdTime } from "react-icons/io";

function CaseStudy() {
  const houses = [
    {
      image: house1,
      title: "Construction",
      houseName: "Willow Cottage",
      paragraph: "Lorem ipsum dolor sit amet.",
      address: "Maple",
      months: 6,
    },
    {
      image: house2,
      title: "Rebuilding",
      houseName: "Oakview Manor",
      paragraph: "Consectetur adipiscing elit.",
      address: "Oakwood",
      months: 8,
    },
    {
      image: house3,
      title: "Renovation",
      houseName: "Pinecrest Villa",
      paragraph: "Sed do eiusmod tempor incididunt.",
      address: "Pine",
      months: 4,
    },
    {
      image: house4,
      title: "Building",
      houseName: "Cedar Hill House",
      paragraph: "Ut labore et dolore magna aliqua.",
      address: "Cedar",
      months: 10,
    },
    {
      image: house5,
      title: "Farmhouse",
      houseName: "Birchwood Lodge",
      paragraph: "Ut enim ad minim veniam.",
      address: "Birch",
      months: 5,
    },
  ];

  // Create refs for each card
  const cardRefs = useRef([]);

  // Ensure cardRefs always has correct length
  if (cardRefs.current.length !== houses.length) {
    cardRefs.current = Array(houses.length)
      .fill()
      .map((_, i) => cardRefs.current[i] || React.createRef());
  }

  const scrollToCard = (index) => {
    cardRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
  };

  return (
    <div id="cases" className="relative h-full max-w-full sm:max-w-4xl mx-auto pt-20 px-4">
      <h2 className="text-orange-600 text-xs sm:text-sm font-semibold uppercase mb-2 tracking-wide">
        Case Study
      </h2>
      <h1 className="text-xl sm:text-4xl font-bold text-indigo-950 leading-tight mb-6">
        AMAZING STRUCTURE <br className="hidden sm:block" />
        BUILD BY US.
      </h1>

      {/* Scrollable Card Row */}
      <div className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide pb-4">
        {houses.map((house, idx) => (
          <div
            key={idx}
            ref={(el) => (cardRefs.current[idx] = el)}
            className="relative w-[220px] sm:w-[300px] flex-shrink-0 h-[300px] sm:h-[320px] cursor-pointer transition-transform hover:scale-[1.02] duration-300"
            onClick={() => scrollToCard(idx)}
          >
            <img
              src={house.image}
              alt={house.houseName}
              className="w-full h-[180px] sm:h-[250px] object-cover rounded-t-md"
            />

            {/* Inner Card Info Box */}
            <div className="absolute bottom-0 right-0 w-[75%] sm:w-[200px] h-[130px] sm:h-[150px] bg-white shadow-md rounded-tl-lg px-3 py-2">
              <h3 className="text-orange-600 text-sm font-semibold">
                {house.title}
              </h3>
              <h4 className="font-bold text-base text-indigo-950 truncate">
                {house.houseName}
              </h4>
              <p className="text-xs text-gray-600 line-clamp-2">
                {house.paragraph}
              </p>

              <div className="flex items-center gap-3 text-xs mt-2 text-gray-800 font-medium">
                <div className="flex items-center gap-1">
                  <CiLocationOn />
                  <span>{house.address}</span>
                </div>
                <div className="flex items-center gap-1">
                  <IoMdTime />
                  <span>{house.months} Months</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CaseStudy;
