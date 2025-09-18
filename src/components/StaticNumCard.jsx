import { useState } from "react";
import "react-circular-progressbar/dist/styles.css";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";

function StaticNumCard() {
  const defaultPercentage = 0;

  // Each index gets its own hover state
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const labels = [
    "Project Done",
    "Happy Client",
    "Completed CO",
    "Country Cover",
  ];

  // Example dynamic hover percentages
  const hoverValues = [80, 90, 70, 80]; // Customize as needed

  return (
    <div className="max-h-screen py-16 p-4 flex bg-gray-100">
      <div className="flex flex-wrap w-full h-1/2 justify-center gap-30">
        {labels.map((label, i) => {
          const isHovered = hoveredIndex === i;
          const displayPercentage = isHovered ? hoverValues[i] : defaultPercentage;

          return (
            <div
              key={i}
              className="flex flex-col w-40 sm:w-36 items-center space-y-2"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="w-22 h-22 sm:w-30 sm:h-30 md:w-46 md:h-46 transition-all duration-900 hover:cursor-pointer">
                <CircularProgressbar
                  value={displayPercentage}
                  text={`${displayPercentage}%`}
                  styles={buildStyles({
                    textColor: "#2563eb",
                    pathColor: "#f97316",
                    trailColor: "#e5e7eb",
                    textSize: "24px",
                    pathTransitionDuration: 0.5,
                    textStyle: {
                      fontWeight: "bold",
                    },
                  })}
                />
              </div>
              <h3 className="text-sm font-medium text-center">{label}</h3>
              <p className="text-xs text-gray-500 text-center">
                Lorem ipsum dolor sit
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StaticNumCard;
