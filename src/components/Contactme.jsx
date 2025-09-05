import React from 'react'

const Contactme = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-black via-purple-950 to-black p-6 md:p-12 gap-12">
      
      {/* Left Side - Contact Info */}
      <div className="text-cyan-400 max-w-md w-full">
        <h1 className="text-3xl md:text-4xl font-bold underline text-center md:text-left">Contact Me</h1>

        <div className="mt-8 space-y-6 text-lg md:text-2xl">
          <p>Email: <span className="text-white break-all">8tB0T@example.com</span></p>
          <p>Phone: <span className="text-white">+123 456 7890</span></p>
          <p>LinkedIn: <span className="text-white">linkedin.com/in/yourprofile</span></p>
          <p>GitHub: <span className="text-white">github.com/yourusername</span></p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-8">
          <button className="flex-1 text-lg md:text-xl font-bold text-white bg-gradient-to-r from-purple-700 to-cyan-600 rounded-xl py-4 px-6 shadow-lg hover:shadow-cyan-500 transition-transform duration-300 hover:scale-105">
            Email Me
          </button>
          <button className="flex-1 text-lg md:text-xl font-bold text-white bg-gradient-to-r from-purple-700 to-cyan-600 rounded-xl py-4 px-6 shadow-lg hover:shadow-cyan-500 transition-transform duration-300 hover:scale-105">
            Call Me
          </button>
        </div>
      </div>

      {/* Right Side - Contact Form */}
      <div className="text-cyan-400 max-w-md w-full">
        <h1 className="text-3xl md:text-4xl font-bold underline text-center md:text-left">Contact Form</h1>
        
        <form className="mt-8 space-y-4">
          <input 
            type="text" 
            placeholder="Your Name" 
            className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-cyan-500" />
          <input 
            type="email" 
            placeholder="Your Email" 
            className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-cyan-500" />
          <textarea 
            placeholder="Your Message" 
            rows="4" 
            className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-cyan-500"></textarea>

          <button 
            type="submit" 
            className="w-full text-lg md:text-xl font-bold text-white bg-gradient-to-r from-purple-700 to-cyan-600 rounded-xl py-3 px-6 shadow-lg hover:shadow-cyan-500 transition-transform duration-300 hover:scale-105">
            Send Message
          </button>
        </form>
      </div>

    </div>
  )
}

export default Contactme
