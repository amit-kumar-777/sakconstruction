import React from "react";
import image1 from "../assets/FooterImg/construction-high-rise-building-sunset.jpg";
import image2 from "../assets/FooterImg/gettyimages-149320859-170667a.jpg";
import image3 from "../assets/FooterImg/gettyimages-1852961735-170667a.jpg";
import image4 from "../assets/FooterImg/gettyimages-1940449988-170667a.jpg";
import image5 from "../assets/FooterImg/gettyimages-911607886-170667a.jpg";
import lab from '../assets/CoreFeaturesImg/pexels-pixabay-262347.jpg'
import { FaMapMarkedAlt } from "react-icons/fa";

function Footer() {
  const data = [
    {
      image: image1,
      name: "Hitex Complex For City People",
      paragraph: "Where visionary design meets breathtaking execution.",
      time: "10:30 AM",
      location: "New York, USA",
    },
    {
      image: image2,
      name: "Hitex Complex For City People",
      paragraph: "A bold statement in steel, glass, and imagination.",
      time: "2:45 PM",
      location: "Los Angeles, USA",
    },
    {
      image: image3,
      name: "Hitex Complex For City People",
      paragraph: "An architectural that redefines the city skyline.",
      time: "2:45 PM",
      location: "Los Angeles, USA",
    },
    {
      image: image4,
      name: "Hitex Complex For City People",
      paragraph: "Beauty carved in concrete, soaring into the sky.",
      time: "2:45 PM",
      location: "Los Angeles, USA",
    },
    {
      image: image5,
      name: "Hitex Complex For City People",
      paragraph: "A landmark that turns heads and inspires minds.",
      time: "2:45 PM",
      location: "Los Angeles, USA",
    },
  ];

  return (
    <div id="contact" style={{ scrollMarginTop: '80px' }} className="min-h-screen flex flex-col mt-10">
      {/* Top Section */}
      <div className="flex-[0.6] bg-[#000075] px-4 sm:px-6 md:px-40 pt-10">
        <p className="text-orange-600 text-sm sm:text-base">News</p>
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 justify-between">
          <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-medium">
            NEWS & EVERY FEEDS
          </h3>
          <div className="ml-auto flex gap-2 sm:gap-4">
            <button className="px-4 py-2 sm:px-6 sm:py-3 bg-white border text-sm sm:text-base hover:scale-102 hover:cursor-not-allowed">PREVIOUS</button>
            <button className="px-6 py-2 sm:px-10 sm:py-3 bg-orange-600 border text-white text-sm sm:text-base hover:scale-102 hover:cursor-not-allowed">
              NEXT
            </button>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4 overflow-x-auto mt-4 pb-4">
          {data.map((card, idx) => (
            <div
              key={idx}
              className="bg-white h-74 flex flex-col w-48 rounded hover:scale-102 hover:cursor-pointer shadow"
            >
              <img src={card.image} alt="" className="h-[150px] w-full object-cover" />
              <p className="pt-2 px-1 text-blue-800 font-medium text-sm sm:text-base">
                {card.name}
              </p>
              <p className="px-1 font-light text-xs sm:text-sm">
                {card.paragraph}
              </p>
              <div className="flex justify-between p-2 border-t border-gray-300 text-xs sm:text-sm">
                <span className="font-medium">{card.time}</span>
                <span className="font-medium">{card.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Middle Section (About Us) */}
      <footer className="flex-[0.3] bg-[#000047] text-white py-10 px-4 sm:px-10 md:px-40">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Us */}
          <div>
            <h3 className="text-lg font-semibold mb-10">ABOUT US</h3>
            <p className="text-sm text-gray-300 mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
              condimentum...
            </p>
            <div>
              <h4 className="text-sm font-semibold mb-1">OPENING HOURS</h4>
              <p className="text-sm text-gray-400">Mon - Sat: 09:00 - 17:00</p>
              <p className="text-sm text-gray-400">Sunday: Closed</p>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-lg font-semibold mb-10">OUR SERVICES</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Chemical Engineering Projects</li>
              <li>Mining Engineering Services</li>
              <li>Engineering, Drafting & Design</li>
              <li>Welding Engineering</li>
              <li>Design Draughting</li>
              <li>Automation Safety</li>
            </ul>
          </div>

          {/* News & Updates */}
          <div>
            <h3 className="text-lg font-semibold mb-4">NEWS & UPDATES</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <img
                    src={lab}
                    alt="News"
                    className="w-14 h-14 object-cover rounded"
                  />
                  <div>
                    <p className="text-sm font-medium">
                      CHEMICAL ENGINEERING PROJECTS FOR ALL
                    </p>
                    <p className="text-xs text-gray-400">
                      {["12", "10", "07"][i]} January 2025
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Our Footprints */}
          <div>
            <h3 className="text-lg font-semibold mb-10">OUR FOOTPRINTS</h3>
            <FaMapMarkedAlt className="text-5xl sm:text-6xl lg:text-7xl text-orange-600 mb-2" />
            <p className="text-sm">
              Bozeman, Gallatin County, Montana, 59715, United States
            </p>
          </div>
        </div>
      </footer>

      {/* Bottom Section */}
      <div className="flex-[0.1] bg-[#00001A] text-white flex flex-col sm:flex-row items-center justify-center sm:justify-around text-sm sm:text-base p-3 gap-2 sm:gap-0">
        <div className="font-medium">AK Co.</div>
        <div className="font-medium text-center sm:text-left">
          Montana, 59715, United States
        </div>
      </div>
    </div>
  );
}

export default Footer;
