"use client"
import React from "react"
import { motion } from "framer-motion"
import { FaInstagram, FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa"
import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-black via-purple-950 to-black text-white py-10 px-6">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10"
      >
        {/* Brand */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <h1 className="text-2xl font-bold text-cyan-400 drop-shadow-lg">
            AR_Webs 2025
          </h1>
          <p className="text-gray-300">
            Made with 💻 by <span className="text-cyan-400">Abdul Rehman</span>
          </p>
        </motion.div>

        {/* Links */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-3"
        >
          <h2 className="text-xl font-semibold text-cyan-400">Quick Links</h2>
          <ul className="space-y-2">
            <li className="hover:text-cyan-400 transition">
              <Link to="/about">About</Link>
            </li>
            <li className="hover:text-cyan-400 transition">
              <Link to="/contact">Contact</Link>
            </li>
            <li className="hover:text-cyan-400 transition">
              <Link to="/project">Projects</Link>
            </li>
            <li className="hover:text-cyan-400 transition">
              <Link to="/skills">Skills</Link>
            </li>
          </ul>
        </motion.div>

        {/* Social */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="space-y-3"
        >
          <h2 className="text-xl font-semibold text-cyan-400">Follow Me</h2>
          <div className="flex gap-5 text-2xl">
            <a
              href="https://www.instagram.com/"
              className="hover:text-pink-500 transition transform hover:scale-110"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/"
              className="hover:text-blue-500 transition transform hover:scale-110"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://www.twitter.com/"
              className="hover:text-sky-400 transition transform hover:scale-110"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.github.com/"
              className="hover:text-gray-400 transition transform hover:scale-110"
            >
              <FaGithub />
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-10 border-t border-gray-700 pt-5 text-center text-sm text-gray-400"
      >
        © 2025 AR_Webs | All Rights Reserved
      </motion.div>
    </footer>
  )
}

export default Footer
