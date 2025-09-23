import React from 'react'
import { Link } from 'react-router-dom'
import { FaInstagram, FaTiktok, FaYoutube, FaTwitter } from "react-icons/fa";

export default function Footer() {

  const navLinks = [
    { id: "1230", name: 'Home', path: '/' },
    { id: "1231", name: 'Shop', path: '/shop' },
    { id: "1232", name: 'About', path: '/about' },
    { id: "1233", name: 'Contact', path: '/contact' },
  ]
  return (
    <footer className="bg-green-50 relative flex flex-col items-center p-5 md:p-8 gap-3 md:gap-5">

      <div className="">
        <h1 className="font-bold text-lg md:text-xl">IZZY ROOTS /LOGO</h1>
      </div>

      <nav className="flex gap-5 md:gap-10">
        {
          navLinks.map((link) => (
            <Link key={link.id} className="md:text-lg hover:underline hover:text-green-900" to={link.path}>
              {link.name}
            </Link>
          ))
        }
      </nav>

      <div className="flex flex-row justify-between w-full mt-2 border-t pt-4">
        <div className="text-xs md:text-[18px]"> &copy; {new Date().getFullYear()} IZZY ROOTS/LOGO. All rights reserved.</div>
        <nav className="flex gap-3 md:gap-5 md:text-xl">
          <FaInstagram />
          <FaTiktok />
          <FaYoutube />
          <FaTwitter />
        </nav>
      </div>

    </footer>
  )
}
