import React, { useEffect, useState } from 'react'
import { RiMenu3Fill } from 'react-icons/ri';
import { Link, useLocation } from 'react-router-dom'
import { IoSearch } from "react-icons/io5";
import Cart from '../Pages/Cart';
import { useDispatch, useSelector } from 'react-redux';
import { LOGOS } from '../assets';
import SearchBar from './SearchBar';
import SearchResultsList from './SearchResultsList';
import { FaUser } from 'react-icons/fa';
import { FiLogOut } from 'react-icons/fi';
import { logout } from '../features/reducers/userSlice';

export default function Header() {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.user);
const loggedIn = !!user;


  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    dispatch(logout());
    window.location.href = "/login";
  };

  const location = useLocation();

  const [navOpen, setNavOpen] = useState(false);

  const cart = useSelector((state) => state.cart);


  useEffect(() => {
    window.scrollTo(0, 0)
     return () => {
            setNavOpen(false)
        }
  }, [location.pathname]);


  const navLinks = [
    { id: "1230", name: 'Home', path: '/' },
    { id: "1231", name: 'Shop', path: '/shop' },
    { id: "1232", name: 'About', path: '/about' },
    { id: "1233", name: 'Contact', path: '/contact' },
  ]

  const [results, setResults] = useState([]);

  return (
    <header className='bg-white py-1 md:py-0 md:rounded-3xl fixed top-0 left-0 md:left-1/2 md:-translate-x-1/2 w-full container z-50 shadow-lg md:border-2 md:border-green-800'>
      <div className="container mx-auto flex flex-row justify-between items-center gap-4 md:gap-8 p-2 box-border">

      <a href="/"><img className="w-[45vw] md:w-[25vw]" src={LOGOS.izzyroots_logo} alt="" /></a>

        <SearchBar setResults={setResults}/>
        <SearchResultsList results={results}/>

        <nav className={`flex flex-col md:flex-row justify-between items-center gap-4 md:gap-8 ${navOpen ? "block absolute top-16 left-0 bg-white w-full border-2 border-green-800" : "hidden md:flex"} md:static md:w-auto md:p-0 md:border-0`}>
          {
            navLinks.map((link) => (
              (link.path === "/contact") ?
                <a className='text-lg font-sm font-semibold hover:text-green-600 duration-300 ease-in-out' key={link.id} href={link.path}>{link.name}</a>
                :
                <Link className='text-lg font-sm font-semibold hover:text-green-600' key={link.id} to={link.path}>{link.name}</Link>
            ))}
        </nav>

        <div className="flex flex-row justfy-between items-center gap-4 md:gap-8 pr-1.5 text-2xl">

          {!loggedIn ? (
            
          <a href="/login">
            <FaUser className="text-green-900 hover:text-green-600 duration-300 ease-in-out cursor-pointer"/>
          </a>
          ) : (
            <button
            onClick={handleLogout}
            className="flex items-center gap-1 text-green-900 hover:text-red-600 duration-300 ease-in-out"
            >
              <FiLogOut />
              <span className="hidden md:inline text-sm">Logout</span>
            </button>
          )}
          

          <Link to="/cart" className="relative">
            🛒
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 rounded-full">{cart.length ?? 0}</span>
          </Link>
          <div onClick={() => setNavOpen(!navOpen)} className="relative md:hidden cursor-pointer hover:text-green-600">
            <RiMenu3Fill />
          </div>

        </div>
      </div>

    </header>
  )
}
