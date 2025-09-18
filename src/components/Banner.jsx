import BannerImg from "../assets/Banner.jpg";
import { BsBuildingsFill } from "react-icons/bs";
import { TbPaint } from "react-icons/tb";

function Banner() {
  return (
    <div id="places" className="flex flex-col mx-1 md:flex-row mt-20">
      <img
        src={BannerImg}
        alt="Modern construction site banner"
        className=" w-full md:w-1/2 h-72 object-cover"
      />

      <div className="flex flex-col md:flex-row w-full md:w-1/2 text-white">
        <div className="bg-blue-950 w-full md:w-1/2 px-8 py-16 flex flex-col space-y-2 transform transition-transform duration-300 hover:scale-102">
          <BsBuildingsFill className="text-5xl" />
          <h3>
            GREAT EMPIRE & WITH <br className="hidden sm:block" /> GOOD PASSION
          </h3>
          <p className="text-xs">Lorem ipsum dolor sit amet consectetur</p>
        </div>

        <div className="bg-orange-600 w-full md:w-1/2 px-8 py-16 flex flex-col space-y-2 transform transition-transform duration-300 hover:scale-102">
          <TbPaint className="text-5xl" />
          <h3>
            GREAT EMPIRE & WITH <br className="hidden sm:block" /> GOOD PASSION
          </h3>
          <p className="text-xs">Lorem ipsum dolor sit amet consectetur</p>
        </div>
      </div>
    </div>
  );
}

export default Banner;
