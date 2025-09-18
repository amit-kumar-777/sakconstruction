import React from "react";
// Tempory using arguments in future has to create array for more sliding cards

function BlogCard({ name, title, description, image }) {
  return (
    <div id="news" className="flex max-h-screen bg-gray-100 px-4 justify-center hover:scale-102">
      <div className="flex flex-col md:flex-row bg-orange-600 w-full max-w-4xl p-6 rounded-lg shadow-md">
        <img
          src={image}
          alt={`Profile of ${name}`}
          className="h-20 w-20 bg-black border-4 border-white  mx-auto md:mx-0 mb-4 md:mb-0"
        />
        <div className="md:ml-6 text-center md:text-left">
          <p className="text-white leading-loose mb-4">{description}</p>
          <h3 className="text-2xl font-medium text-white mt-2">{name}</h3>
          <h6 className="text-white text-sm">{title}</h6>
        </div>
      </div>
    </div>
  );
}

export default BlogCard;
