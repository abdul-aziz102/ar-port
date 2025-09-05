import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="relative w-full z-50">
      {/* Background Image */}
      <img
        src="src/assets/download.jpg"
        alt="Navbar Background"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />

      {/* Navbar Content */}
      <div className="relative top-0 left-0 w-full z-10 bg-black/60 backdrop-blur-md shadow-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="text-2xl font-bold text-cyan-400 drop-shadow-lg">AR_Webs</div>

            {/* Desktop Links */}
            <nav className="hidden md:flex gap-8 text-white font-semibold text-lg">
              <Link to="/" className="hover:text-cyan-300 transition">Home</Link>
              <Link to="/about" className="hover:text-cyan-300 transition">About</Link>
              <Link to="/contact" className="hover:text-cyan-300 transition">Contact</Link>
              <Link to="/project" className="hover:text-cyan-300 transition">Project</Link>
              <Link to="/skills" className="hover:text-cyan-300 transition">Skills</Link>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-white hover:text-cyan-300 focus:outline-none">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {menuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Dropdown */}
          {menuOpen && (
            <nav className="md:hidden mt-2 space-y-2 pb-4 text-white">
              <Link to="/" className="block hover:text-cyan-300 transition">Home</Link>
              <Link to="/about" className="block hover:text-cyan-300 transition">About</Link>
              <Link to="/contact" className="block hover:text-cyan-300 transition">Contact</Link>
              <Link to="/project" className="block hover:text-cyan-300 transition">Project</Link>
              <Link to="/skills" className="block hover:text-cyan-300 transition">Skills</Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
