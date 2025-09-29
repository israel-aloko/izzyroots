//MY ORIGINAL SHOP JSX PAGE 

import React, { useEffect, useState } from 'react'
import { ASSETS, BACKGROUNDS } from '../assets'
import { PiShoppingCartLight } from 'react-icons/pi'
import toast from 'react-hot-toast'
import ProductCard from '../components/ProductCard'
import { data } from 'react-router-dom'

export default function Shop() {
  const [allPlants, setAllPlants] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(localStorage.getItem('selectedCategory') || "Indoor");


  const BASE_URL = import.meta.env.VITE_PRODUCTS_API

  // const images = Object.values(ASSETS);

  const fetchPlants = async () => {
    setLoading(true)
  toast.loading("Loading plants, please wait...", {id: "123"})
    try {
      const res = await fetch(BASE_URL)
      const data = await res.json()
      setAllPlants(data)
      toast.dismiss("123")
      console.log({ data })
    } catch (error) {
      console.log('Error fetching plants', error)
      toast.error("An error occured while getting the plants. Please try again later.")
    }
    finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPlants()
    return () => {
      setLoading(false)
    }
  }, [])
  
const filteredPlants = allPlants.filter(
  (plant) => plant.category === selectedCategory
);



 
  //   finally{
  //     setLoading(false)
  //   }
  // }

  return (
    <div className="">

      <div className="relative bg-cover bg-center h-[45vh] md:h-[45vh] text-white" style={{ backgroundImage: `url(${BACKGROUNDS.shop_background})` }}>
        <div className="absolute inset-0 bg-black/40">
          <div className="text-center mt-45 md:mt-35">
            <h1 className="font-semibold text-2xl md:text-3xl">Discover Your Perfect Plant</h1>
            <p className="font-semibold text-lg md:text-2xl">Add a touch of nature to your space with our curated collection</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4 mb-6 mt-10">
        <button
          onClick={() => setSelectedCategory("Indoor")}
          className={`px-6 py-2 rounded-lg font-semibold ${
            selectedCategory === "Indoor"
              ? "bg-green-700 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Indoor Plants
        </button>
        <button
          onClick={() => setSelectedCategory("Outdoor")}
          className={`px-6 py-2 rounded-lg font-semibold ${
            selectedCategory === "Outdoor"
              ? "bg-green-700 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Outdoor Plants
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 justify-center flex-wrap place-items-center p-3 gap-4">
        {
          loading ? (
            <div className="col-span-full text-center">Loading...</div>
          ) : filteredPlants.length > 0 ? (
            filteredPlants?.map((plant, i) => {
              // const imageIndex = i % images.length
              // const updatedPlants = {...plant, image: images[imageIndex]}
              return <ProductCard key={plant.id || i} {...plant} />
            }
          )
          ) : (
            <div className="col-span-full text-center">No plants available at the moment</div>
          ) 
        }
      </div>

  

    </div>
  )
}
