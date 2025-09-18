import React from "react";
import Pillar from "../assets/About Icons/pillar icon.png";
import wall from "../assets/About Icons/wall icon.png";
import SingleCrain from "../assets/CoreFeaturesImg/Single-Crain.jpg";
import FoggleBuilding from "../assets/CoreFeaturesImg/Foggle building.jpg";
import pexelsPixabay from "../assets/CoreFeaturesImg/pexels-pixabay-262347.jpg";
import pexelsRezwan from "../assets/CoreFeaturesImg/pexels-rezwan-1116035.jpg";
import pexelsYwanphoto from "../assets/CoreFeaturesImg/pexels-ywanphoto-188679.jpg";
import SingleBuilding from "../assets/CoreFeaturesImg/Single building.jpg";
import SingleCrain2 from "../assets/CoreFeaturesImg/Single-Crain2.jpg";
import { useState } from "react";

function CoreFeature() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [
    FoggleBuilding,
    pexelsPixabay,
    pexelsRezwan,
    pexelsYwanphoto,
    SingleBuilding,
    SingleCrain,
    SingleCrain2,
  ];
  function handleClick() {
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  }

  return (
    <div id="services" className="relative h-screen w-full">
      {/* BackGround Image */}
      <img
        src={images[currentIndex]}
        alt="img"
        className="absolute top-0 left-0 h-full w-full object-cover z-0"
      />

      <button
        className="absolute top-1/2 bg-blue-400 text-white h-10 w-25 cursor-pointer right-4
       rounded-full flex items-center justify-center shadow-lg transform -translate-y-1/2 hover:bg-blue-600 transition-colors"
        onClick={handleClick}
      >
        Click Here
      </button>

      {/* Overlay Text */}

      <div className="relative z-10 max-w-4xl mx-auto pt-[140px] px-4 sm:px-16">
        {/* Section Title */}
        <h2 className="text-orange-600 text-sm font-semibold uppercase mb-1">
          Core Feature
        </h2>
        <h1 className="text-2xl sm:text-4xl md:text-4xl font-bold text-indigo-950 leading-tight mb-5">
          BUILD SERVICES FOR <br className="hidden sm:block" /> DEVELOPERS
        </h1>

        {/* Feature 1 */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-8">
          <img
            src={Pillar}
            alt="pillar icon"
            className="w-14 h-14 mx-auto sm:mx-0"
          />
          <div className="text-center sm:text-left ml-2 bg-white/20 max-w-[60%] rounded-md backdrop-blur-sm">
            <h2 className="text-lg font-bold text-indigo-950">
              REAL & PURE STEEL
            </h2>
            <p className=" text-sm sm:text-base h-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore.
            </p>
          </div>
        </div>

        {/* Feature 2 */}

        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <img
            src={wall}
            alt="wall icon"
            className="w-14 h-14 mx-auto sm:mx-0"
          />
          <div className="text-center sm:text-left ml-2 bg-white/20 max-w-[60%] rounded-md backdrop-blur-sm ">
            <h2 className="text-lg font-bold text-indigo-950 mb-1">
              EXPERT WORKER
            </h2>
            <p className=" text-sm sm:text-base h-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore.
            </p>
          </div>
        </div>

        <button className="bg-orange-600 text-white mt-8 px-6 py-3 text-lg rounded-sm hover:bg-blue-300 hover:cursor-not-allowed">
          Read More
        </button>
      </div>
    </div>
  );
}

export default CoreFeature;
