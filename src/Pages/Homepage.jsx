import React, { useState, useEffect } from 'react'
import { ASSETS, BACKGROUNDS } from '../assets'
import { FaRegArrowAltCircleLeft, FaRegArrowAltCircleRight, FaTruck } from 'react-icons/fa';
import { FaDollarSign } from "react-icons/fa";
import { FaCreditCard } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { PiShoppingCartLight } from 'react-icons/pi';
import { SlArrowLeft } from "react-icons/sl";
import { SlArrowRight } from "react-icons/sl";
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../features/cartFunction';
import { RiDeleteBin5Line } from 'react-icons/ri';

export default function Homepage({ id, image, name, category, price }) {
  const cart = useSelector(state => state.cart) 
  // const inCart = cart.find(item => item.id === id)
  const dispatch = useDispatch()
  
  // const handleAddToCart = () => {
  //   const product = { id, image, name, category, price, quantity: 1}
  //   dispatch(addToCart(product))
  // }
  // const handleRemoveFromCart = () => {
  //   dispatch(removeFromCart({ id }))
  // }

  const sliderSections = [
    {
      image: BACKGROUNDS.background_image,
      content: (
        <>
          <p className="text-lg md:text-xl font-bold">WELCOME TO IZZY ROOTS</p>
          <h1 className="text-5xl md:text-[60px]">Helping you discover and shop <br />beautiful pants with ease</h1>
        </>
      ),
    },
    {
      image: BACKGROUNDS.background_image2,
      content: (
        <>
          <h1 className='text-lg md:text-2xl font-bold'>The Go-To Place for All Things Natural</h1>
          <p className='text-2xl md:text-[35px] font-normal'>At Izzy Roots, we make finding and owning the perfect plants effortless,<br /> connecting you with nature's beauty <br />while transforming your spaces into something beautiful.</p>
        </>
      ),
    },
    {
      image: BACKGROUNDS.kitchen_background,
      content: (
        <>
        <h1 className='text-lg md:text-2xl font-bold'>Bring Life To Every Corner</h1>
        <p className='text-2xl md:text-[35px] font-normal'>From quiet corners to open spaces, our curated plants are perfect <br />for brightening up your home. One green touch at a time</p>
        </>
      ),
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? sliderSections.length - 1 : prev - 1);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === sliderSections.length - 1 ? 0 : prev + 1);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentIndex]);


  const products = [
    {
      image: ASSETS.product_03,
      name: "Product 03",
      category: "Indoor Plants",
      price: "95.00"
    },
    {
      image: ASSETS.product_04,
      name: "Product 04",
      category: "Indoor Plants",
      price: "92.00"
    },
    {
      image: ASSETS.product_05,
      name: "Product 05",
      category: "Indoor Plants",
      price: "93.00"
    }
  ];

  return (
    <main className="relative w-full overflow-x-hidden">

      <div className="relative bg-cover bg-center h-screen transition-all duration-700 ease-in-out text-white" style={{ backgroundImage: `url(${sliderSections[currentIndex].image})` }}>
        <div className="absolute inset-0 bg-black/50">
          <div className="text-center mt-80 md:mt-50">
            {sliderSections[currentIndex].content}
          </div>
        </div>

        {/*left button */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-6 -translate-y-1/2 text-white p-2 rounded-full hover:bg-gray-700"
        >
          <SlArrowLeft className="text-lg" />
        </button>

        {/* Right button */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-6 -translate-y-1/2 text-white p-2 rounded-full hover:bg-gray-700"
        >
          <SlArrowRight className="text-lg" />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
          {sliderSections.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full cursor-pointer ${index === currentIndex ? "bg-green-900" : "bg-gray-500"
                }`}
            ></div>
          ))}
        </div>
      </div>

      <div className='flex flex-col md:flex-row justify-around p-[25px] md:p-[50px] text-center gap-8 md:gap-4 my-10'>
        {/* <div className='font-semibold'>We are best known for</div> */}

        <div className="flex flex-col items-center gap-2 font-medium text-[20px] md:text-[20px]">
          <span className='bg-green-800 p-2 md:p-3 rounded-full text-3xl text-white'>
            <FaTruck />
          </span>
          <p>Fast Delivery</p>
        </div>
        <div className="flex flex-col items-center gap-2 font-medium text-[20px] md:text-[20px]">
          <span className='bg-green-800 p-2 md:p-3 rounded-full text-3xl text-white'>
            <FaDollarSign />
          </span>
          <p>Affordable Prices</p>
        </div>
        <div className="flex flex-col items-center gap-2 font-medium text-[20px] md:text-[20px]">
          <span className='bg-green-800 p-2 md:p-3 rounded-full text-3xl text-white'>
            <FaCreditCard />
          </span>
          <p>Secure Payment</p>
        </div>
        <div className="flex flex-col items-center gap-2 font-medium text-[20px] md:text-[20px]">
          <span className='bg-green-800 p-2 md:p-3 rounded-full text-3xl text-white'>
            <FaRegHeart />
          </span>
          <p>24/7 Support</p>
        </div>

      </div>


      <div className="flex flex-col mt-10">
        <h1 className="text-center font-semibold text-3xl md:text-4xl">Categories</h1>

        <div className="flex flex-col-reverse md:flex-row justify-center items-center gap-8 p-2 mt-5">
          <div className="flex flex-col place-items-center space-y-6">
            <h1 className="text-xl font-semibold">INDOOR</h1>
            <p className="leading-relaxed md:text-lg">Lorem, ipsum dolor sit amet consectetur adipisicing elit. <br />
              Iusto, numquam quo ipsa commodi omnis perspiciatis ex unde! <br />
              Tempore, consequatur aliquam sit nobis harum soluta recusandae <br />
              assumenda perferendis consectetur id in! </p>
            <button className="border p-2 w-fit font-semibold hover:bg-green-950 hover:text-white duration-300 ease-in-out">Discover more →</button>
          </div>
          <div className="flex justify-center">
            <img className="w-full max-w-md rounded-lg" src={ASSETS.indoor_category} alt="" />
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row-reverse justify-center items-center gap-8 p-2 mt-3.5">
          <div className="flex flex-col place-items-center space-y-6">
            <h1 className="text-xl font-semibold">OUTDOOR</h1>
            <p className="leading-relaxed md:text-lg">Lorem, ipsum dolor sit amet consectetur adipisicing elit. <br />
              Iusto, numquam quo ipsa commodi omnis perspiciatis ex unde! <br />
              Tempore, consequatur aliquam sit nobis harum soluta recusandae <br />
              assumenda perferendis consectetur id in! </p>
            <button className="border p-2 w-fit font-semibold hover:bg-green-950 hover:text-white duration-300 ease-in-out">Discover more →</button>
          </div>
          <div className="flex justify-center">
            <img className="w-full max-w-md rounded- lg" src={ASSETS.indoor_category} alt="" />
          </div>
        </div>


      </div>

      <div className="flex flex-col gap-4 md:gap-7 mt-[10%]">
        <h1 className="text-center font-semibold text-[28px] md:text-4xl">New Arrivals</h1>

        <div className="grid grid-cols-2 md:grid-cols-3 justify-center flex-wrap place-items-center p-3 gap-4">

          {products.map((product, index) => {
            const inCart = cart.find(item => item.id === index)
            
            const handleAddToCart = () => {
              const productData = {
                id: index, 
                image: product.image,
                name: product.name, 
                category: product.category,
                price: product.price,
                quantity: 1
              }
              dispatch(addToCart(productData))
            }

            const handleRemoveFromCart = () => {
              dispatch(removeFromCart({ id: index }))
            }

            return(
            <div key={index} className="flex flex-col justify-around hover:shadow-green-800 hover:shadow-sm p-2 rounded-lg hover:scale-[99%] duration-300 ease-in-out">

              <div className="relative group">
                <img src={product.image} alt="" className="w-full h-auto rounded-lg" />
                
                <div className="group/icon gap-2 flex flex-row absolute top-5 right-5 justify-center opacity-0 group-hover:opacity-100 duration-300 ease-in-out">

                  <span className='p-2 text-xs bg-gray-800 text-white rounded-md opacity-0 group-hover/icon:opacity-100 duration-300'>
                  {inCart ? "Remove" : "Add To Cart"}
                  </span>

                  {inCart ? (
                    <button onClick={handleRemoveFromCart}>
                      <RiDeleteBin5Line className="text-4xl cursor-pointer bg-green-500 text-white rounded-full p-1"/>
                    </button>
                  ) : (
                    <button onClick={handleAddToCart}>
                      <PiShoppingCartLight className="text-4xl cursor-pointer bg-green-500 text-white rounded-full p-1"/>
                    </button>
                  )}
                </div>
              </div>

              <a className="font-semibold text-sm md:text-lg hover:text-green-700 duration-300 ease-in-out" href="">{product.name}</a>
              <p className="mt-0 text-gray-600 text-[14px]">{product.category}</p>
              <div className="flex justify-between items-center">
                <h4 className="">{product.price}</h4>
                <PiShoppingCartLight className="text-3xl p-1 lg:hidden bg-green-900 text-white rounded-lg" />
              </div>
            </div>

            )
          })}

        </div>

      </div>


      <div className="flex flex-col bg-[#f1f4f1] mt-16">

        <div className="items-center text-center mt-10 mb-5 text-[#025048]">
          <h1 className="text-2xl md:text-4xl font-semibold">Testimonials</h1>
          <h1 className="font-sans text-lg md:text-[20px]">What our trusted customers say</h1>
        </div>


        <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-10">

          <div className="flex flex-col bg-white md:w-[40vw] m-2 p-5 rounded-2xl">
            <div className="mb-5">
              <h1 className="text-lg md:text-xl">Lorem ipsum dolor sit amet consectetur adipisicing elit. <br />
                Earum, doloremque. Hic atque qui iure in quam? Rem <br /> quidem dicta repellat eligendi ipsum perferendis! <br />
                Officia, quam voluptates odio <br />praesentium expedita quaerat.</h1>
            </div>
            <div className="flex flex-col">
              <img className="w-[5vw] h-[auto] rounded-full" src={ASSETS.midjourney} alt="" />
              <h1>Name Surname</h1>
            </div>
          </div>

          <div className="flex flex-col bg-white md:w-[40vw] m-2 p-5 rounded-2xl">
            <div className="mb-5">
              <h1 className="text-lg md:text-xl">Lorem ipsum dolor sit amet consectetur adipisicing elit. <br />
                Earum, doloremque. Hic atque qui iure in quam? Rem <br /> quidem dicta repellat eligendi ipsum perferendis! <br />
                Officia, quam voluptates odio <br />praesentium expedita quaerat.</h1>
            </div>
            <div className="flex flex-col">
              <img className="w-[5vw] h-[auto] rounded-full" src={ASSETS.midjourney} alt="" />
              <h1>Name Surname</h1>
            </div>
          </div>

        </div>


      </div>

      {/* className="relative bg-cover bg-center h-screen transition-all duration-700 ease-in-out text-white" style={{ backgroundImage: `url(${sliderSections[currentIndex].image})` }}> */}
      <div className="relative bg-cover bg-center h-[35vh] md:h-[70vh] text-white" style={{ backgroundImage: `url(${ASSETS.lastpots})` }}>

        <div className="absolute inset-0 bg-black/50">
 
          <div className="flex flex-col place-items-center mt-[10%] gap-5">
            <h1 className="font-semibold text-2xl md:text-4xl text-center">Let's find the perfect plant for your perfect space</h1>
            <p className="text-lg md:text-xl text-center">From indoor plants to outdoor plant, we've got the greens to suit your plans</p>
            <a href="">
              <button className="cursor-pointer hover:bg-white hover:text-black duration-300 ease-in-out border rounded-3xl py-2 px-5 text-lg md:text-xl">
                Shop Now
              </button>
            </a>
          </div>

        </div>
      </div>






    </main>

  )
}
