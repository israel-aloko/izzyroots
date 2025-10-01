import React, { useEffect, useState } from 'react'
import { IoSearch } from 'react-icons/io5'
import { useLocation } from 'react-router-dom';

export default function SearchBar({ setResults }) {
    const [input, setInput] = useState("");
    const location = useLocation();
     const [placeholder, setPlaceholder] = useState("What are you looking for?");

    const fetchData = (value) => {
        fetch("https://68d1c368e6c0cbeb39a5c080.mockapi.io/plant").then((response) => response.json()).then(json => {
            const results = json.filter((product) => {
                return(
                    value && 
                    product && 
                    product.name && 
                    product.name.toLowerCase().includes(value.toLowerCase())
                );
            });
            setResults(results);
        });
    }

    const handleChange = (value) => {
        setInput(value)
        fetchData(value)
    }

    useEffect(() => {
        window.scrollTo(0, 0)
        setInput("")
        setResults([])
    }, [location.pathname, setResults])

    
    
  useEffect(() => {
    const updatePlaceholder = () => {
      if (window.innerWidth >= 768) {
        setPlaceholder("What plant are you looking for?");
      } else {
        setPlaceholder("Search plants...");
      }
    };

    updatePlaceholder(); // run on mount
    window.addEventListener("resize", updatePlaceholder);

    return () => window.removeEventListener("resize", updatePlaceholder);
  }, []);
    
  return (
    <div className="container flex flex-row justify-between items-center gap-2">
          <input
            type="text"
            placeholder={placeholder}
            value={input}
            onChange={(e) => handleChange(e.target.value)}
            className="w-full px-2 md:px-10 py-2 md:py-2 md:text-lg rounded-full border border-green-800 hover:border-green-800 focus:outline-offset-1 focus:outline-green-700"
          />
          <IoSearch className="text-2xl md:text-3xl" />
        </div>
  )
}
