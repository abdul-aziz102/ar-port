import React from 'react';

const Herosecton = () => {
  return (
    <div className="relative w-full min-h-screen  flex items-center justify-center px-4 md:px-16 py-10 overflow-hidden">
      
      {/* Background Image */}
      <img
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src="https://i.pinimg.com/736x/9a/b7/b7/9ab7b78f8bbdc188236cb6d6254f081d.jpg"
        alt="Background"
      />

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col-reverse md:flex-row items-center justify-between w-full max-w-7xl gap-10">
        
        {/* Text Section */}
        <div className="text-center md:text-left w-full md:w-1/2">
          <h1 className="text-cyan-500 text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 underline">
            Abdul Rehman
          </h1>
          <p className="text-purple-200 text-base sm:text-lg md:text-xl">
            I'm a MERN STACK Developer with a passion for creating innovative and user-friendly web applications 🥰.
          </p>
        </div>

        {/* Image Section */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            className="w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full hover:shadow-cyan-500  object-cover shadow-xl transition-transform duration-300 hover:scale-105"
            src="src/assets/ar.jpg"
            alt="Abdul Rehman"
          />
        </div>
      </div>
    </div>
  );
};

export default Herosecton;
