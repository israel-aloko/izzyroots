import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, removeFromCart } from '../features/cartFunction'
import { RiDeleteBin5Line } from 'react-icons/ri'
import { PiShoppingCartLight } from 'react-icons/pi'
import { button } from 'framer-motion/client'
import { Link } from 'react-router-dom'

export default function ProductCard({ id, image, name, category, price }) {
    const cart = useSelector(state => state.cart)
    const inCart = cart.find(item => item.id === id)
    const dispatch = useDispatch()

    const handleAddToCart = () => {
        const product = { id, image, name, category, price, quantity: 1 }
        dispatch(addToCart(product))
    }

    const handleRemoveFromCart = () => {
        dispatch(removeFromCart({ id }))
    }

    return (
        <div className="flex flex-col justify-around hover:shadow-green-800 hover:shadow-sm p-2 rounded-lg hover:scale-[99%] duration-300 ease-in-out">

            <div className="relative group">
                <img src={image} alt={name} className="w-80 h-64 object-cover rounded-lg" />

                <div className="gap-2 flex flex-row absolute top-5 right-5 justify-center items-center opacity-0 group-hover:opacity-100 duration-300 ease-in-out">
                    <span className="p-2 text-xs bg-gray-800 text-white rounded-md duration-500 ease-in-out">
                        {inCart ? "Remove" : "Add To Cart"}
                    </span>

                    {inCart ? (
                        <button onClick={handleRemoveFromCart}>
                            <RiDeleteBin5Line className="text-4xl cursor-pointer bg-green-600 text-white rounded-full p-1" />
                        </button>
                    ) : (
                        <button onClick={handleAddToCart}>
                            <PiShoppingCartLight className="text-4xl cursor-pointer bg-green-600 text-white rounded-full p-1" />
                        </button>
                    )}
                </div>
            </div>

            <Link to={`/shop/${id}`} className="font-semibold text-[18px] md:text-lg hover:text-green-700 duration-300 ease-in-out">
                {name}
            </Link>
            <p className="mt-0 text-gray-600 md:text-[14px]">{category}</p>
            <div className="flex justify-between items-center">
                <h4>₦ {price}</h4>
                {inCart ? (
                    <button onClick={handleRemoveFromCart}>
                         <RiDeleteBin5Line className="text-3xl md:text-3xl p-1 lg:hidden bg-green-900 text-white rounded-lg" />
                    </button>
                ) : (
                    <button onClick={handleAddToCart}>
                        <PiShoppingCartLight className="text-3xl md:text-3xl p-1 lg:hidden bg-green-900 text-white rounded-lg" />
                    </button>
                )

                }
            </div>
        </div>
    )
}
