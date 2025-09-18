import Buildings from "../assets/Buildings.jpg";
import AboutUs from "../assets/About Us.avif";
import { GoArrowRight } from "react-icons/go";

function HeroSection() {
  return (
    <div className="relative h-screen w-full">
      {/* BackGround Image */}
      <img
        src={Buildings}
        alt="Buildings"
        className="h-full w-full object-cover"
      />

      {/* Overlay Text */}
      <div className="absolute top-1/4 left-4 md:left-40 max-w-full md:max-w-[40%]">
        <h1 className="text-3xl md:text-6xl font-bold text-outline">
          WE CREATE
        </h1>
        <h2 className="text-xl md:text-5xl tracking-wider text-blue-950 font-bold">
          Space For Life
        </h2>
        <p className="text-sm md:text-base tracking-tight mt-4 md:mt-10 text-orange-600 pl-1 border-l-4 border-orange-400">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi
          deleniti, doloremque rerum assumenda itaque obcaecati dignissimos in
          dolor
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          {/* Gradient Orange Button */}
          <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold px-6 py-3 rounded shadow hover:cursor-not-allowed">
            LEARN MORE
          </button>

          {/* White Button */}
          <button className="bg-white hover:bg-gray-100 text-gray-900 font-semibold px-6 py-3 rounded shadow-md border hover:cursor-not-allowed">
            GET A QUOTE
          </button>
        </div>
      </div>

      {/* Overlay Card Right Bottom */}
      <div className="absolute bottom-10 right-2 left-2 md:right-0 md:left-auto bg-white px-4 py-4 flex items-center shadow-lg max-w-[90%] border-b-4 border-orange-400">
        <span className="text-3xl md:text-6xl font-bold text-orange-400">
          2+
        </span>
        <span className="flex flex-col ml-2">
          <span className="text-sm md:text-lg">Years of</span>
          <span className="text-sm md:text-lg">EXPERIENCE</span>
        </span>
      </div>
    </div>
  );
}

export default HeroSection;
