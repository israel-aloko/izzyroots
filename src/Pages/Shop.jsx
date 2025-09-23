//MY ORIGINAL SHOP JSX PAGE 

import React, { useEffect, useState } from 'react'
import { ASSETS, BACKGROUNDS } from '../assets'
import { PiShoppingCartLight } from 'react-icons/pi'
import toast from 'react-hot-toast'
import ProductCard from '../components/ProductCard'

export default function Shop() {
  const [allPlants, setAllPlants] = useState([])
  const [loading, setLoading] = useState(false)
  const BASE_URL = "https://68d1c368e6c0cbeb39a5c080.mockapi.io/plant"

  const images = Object.values(ASSETS);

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
      console.log('error', error)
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


  // const products = [
  //   {
  //     id: "1",
  //     image: ASSETS.SnakePlant,
  //     name: "Snake Plant",
  //     category: "Indoor Plants",
  //     price: "#8000"
  //   },
  //   {
  //     id: "2",
  //     image: ASSETS.PeaceLily,
  //     name: "Peace Lily",
  //     category: "Indoor Plants",
  //     price: "#9000"
  //   },
  //   {
  //     id: "3",
  //     image: ASSETS.SpiderPlant,
  //     name: "Spider Plant",
  //     category: "Indoor Plants",
  //     price: "#10,000"
  //   },
  //   {
  //     id: "4",
  //     image: ASSETS.BambooPalm,
  //     name: "Bamboo Palm",
  //     category: "Indoor Plants",
  //     price: "7500"
  //   },
  //   {
  //     id: "5",
  //     image: ASSETS.RubberPlant,
  //     name: "Rubber Plant",
  //     category: "Indoor Plants",
  //     price: "#8500"
  //   },
  // ]

  // const [loading, setLoading] = useState(false)
  // const [allPlants, setAllPlants] = useState([])

  // const fetchPlants = async () => {
  //   setLoading(true)
  //   toast.loading("Loading plants...", {id: "123"})
  //   try {
  //     const res = await fetch(products)
  //     const data = await res.json()
  //     setAllPlants(data)
  //     toast.dismiss("123")
  //     console.log({ data })
  //   } catch (error) {
  //     console.log('error', error)
  //     toast.error("An error occured while loading the plants. Please try again later")
  //   }
  //   finally{
  //     setLoading(false)
  //   }
  // }

  return (
    <div className="">

      <div className="relative bg-cover bg-center h-[35vh] md:h-[45vh] text-white" style={{ backgroundImage: `url(${BACKGROUNDS.background_image})` }}>
        <div className="absolute inset-0 bg-black/40">
          <div className="text-center mt-45 md:mt-35">
            <h1 className="font-semibold text-2xl md:text-3xl">Discover Your Perfect Plant</h1>
            <p className="font-semibold text-lg md:text-2xl">Add a touch of nature to your space with our curated collection</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 justify-center flex-wrap place-items-center p-3 gap-4">
        {
          loading ? (
            <div className="col-span-full text-center">Loading...</div>
          ) : allPlants.length > 0 ? (
            allPlants?.map((plant, i) => {
              const imageIndex = i % images.length
              const updatedPlants = {...plant, image: images[imageIndex]}
              return <ProductCard key={plant.id || i} {...updatedPlants} />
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
