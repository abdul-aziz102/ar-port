import React from "react";

const Aboutme = () => {
  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row items-center justify-between bg-gradient-to-br from-black via-purple-950 to-black px-6 md:px-16 py-10">
      
      {/* Text Section */}
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-cyan-400 drop-shadow-lg underline">
          About Me
        </h1>
        <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
          My name's{" "}
          <span className="text-cyan-400 font-semibold">Abdul Rehman</span>.  
          I'm a <span className="text-purple-400">MERN Stack Developer</span> with a passion
          for creating innovative and user-friendly web applications. I'm
          currently working on projects that will revolutionize the way people
          interact with the internet.
        </p>

        <button className="text-lg md:text-xl font-bold text-white bg-gradient-to-r from-purple-700 to-cyan-600 rounded-xl py-3 px-8 shadow-lg hover:shadow-cyan-500 transition-transform duration-300 hover:scale-105">
          Contact Me
        </button>
      </div>

      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center mt-10 md:mt-0">
        <img
          className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full object-cover shadow-2xl hover:shadow-cyan-500 transition-transform duration-300 hover:scale-110"
          src="src/assets/ar.jpg"
          alt="Abdul Rehman"
        />
      </div>
    </div>
  );
};

export default Aboutme;
