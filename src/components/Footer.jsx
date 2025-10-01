import React from 'react'
import { Link } from 'react-router-dom'
import { FaInstagram, FaTiktok, FaYoutube, FaTwitter} from "react-icons/fa";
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
        <a href="/"><img className="w-[35vw] md:w-[13vw]" src={LOGOS.greenlogo} alt="" /></a>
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

      <div className="flex flex-row justify-between w-full mt-2 border-t border-white pt-4 items-center">
        <div className="text-xs md:text-[15px] text-white"> &copy; {new Date().getFullYear()} IZZY ROOTS. All rights reserved.</div>
        <nav className=""><p className="text-white text-center px-4 md:px-10 lg:px-20 max-w-[90%] mx-auto md:mr-[20%] text-sm md:text-lg">8, Sirakoro Str., Off Blantyre Crescent, Wuse 2, FCT-Abuja, Nigeria.</p>
      </nav>
        <nav className="flex gap-3 md:gap-5 md:text-xl text-white">
          <a href="https://www.instagram.com/niitabuja?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target='_blank' rel='noreferrer' className="hover:text-[#7de38d]"><FaInstagram /></a>
          <a href="https://www.tiktok.com/@mystic.js?is_from_webapp=1&sender_device=pc" target='_blank' rel='noreferrer'><FaTiktok /></a>
          <a href="https://youtube.com/@code_complete?si=z_H_-bHizk9ktFyZ" target='_blank' rel='noreferrer' className="hover:text-[#7de38d]"><FaYoutube /></a>
          <a href="https://x.com/NIITLtd" target='_blank' rel='noreferrer' className="hover:text-[#7de38d]"><FaTwitter /></a>
        </nav>
      </div>

    </footer>
  )
}
