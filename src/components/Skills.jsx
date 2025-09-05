import React from 'react';

const Skills = () => {
  return (
    <div className="relative w-full min-h-screen px-4 py-16 md:px-16 flex items-center justify-center bg-gradient-to-br from-black via-purple-950 to-black text-white">
      <div className="w-full max-w-6xl z-10 space-y-14">
        
        {/* Title */}
        <h1 className="text-center text-cyan-400 text-5xl font-extrabold underline drop-shadow-lg">
          My Skills
        </h1>

        {/* Frontend Skills */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-cyan-300 underline mb-6 text-center">
            Frontend
          </h2>
          <div className="space-y-5">
            {[
              { name: 'HTML', level: 90 },
              { name: 'CSS', level: 85 },
              { name: 'JavaScript', level: 75 },
            ].map((skill, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm font-medium">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-purple-800 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-cyan-400 to-cyan-600 h-3 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Backend Skills */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-cyan-300 underline mb-4 text-center">
            Backend
          </h2>
          <ul className="flex flex-wrap justify-center gap-6 text-lg font-medium text-purple-100">
            {['MongoDB', 'Express', 'Node.js'].map((item, idx) => (
              <li key={idx} className="hover:text-cyan-300 transition">{item}</li>
            ))}
          </ul>
        </div>

        {/* Frameworks & Libraries */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-cyan-300 underline mb-6 text-center">
            Frameworks & Libraries
          </h2>
          <div className="space-y-5">
            {[
              { name: 'React', level: 80 },
              { name: 'Tailwind CSS', level: 85 },
              { name: 'Bootstrap', level: 60 },
            ].map((skill, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm font-medium">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-purple-800 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
