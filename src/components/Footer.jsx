import React from 'react'
import { Link } from 'react-router-dom'
import { FaInstagram, FaTiktok, FaYoutube, FaTwitter } from "react-icons/fa";
import { LOGOS } from '../assets';

export default function Footer() {

  const navLinks = [
    { id: "1230", name: 'Home', path: '/' },
    { id: "1231", name: 'Shop', path: '/shop' },
    { id: "1232", name: 'About', path: '/about' },
    { id: "1233", name: 'Contact', path: '/contact' },
  ]
  return (
    <footer className="bg-[#00242b] relative flex flex-col items-center p-5 md:p-8 gap-3 md:gap-5">

      <div className="">
        <a href="/"><img className="w-[35vw] md:w-[15vw]" src={LOGOS.greenlogo} alt="" /></a>
      </div>

      <nav className="flex gap-5 md:gap-10">
        {
          navLinks.map((link) => (
            <Link key={link.id} className="md:text-lg hover:underline text-white" to={link.path}>
              {link.name}
            </Link>
          ))
        }
      </nav>

      <div className="flex flex-row justify-between w-full mt-2 border-t border-white pt-4">
        <div className="text-xs md:text-[18px] text-white"> &copy; {new Date().getFullYear()} IZZY ROOTS. All rights reserved.</div>
        <nav className="flex gap-3 md:gap-5 md:text-xl text-white">
          <FaInstagram />
          <FaTiktok />
          <FaYoutube />
          <FaTwitter />
        </nav>
      </div>

    </footer>
  )
}
