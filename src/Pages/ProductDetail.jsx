import { button, img } from 'framer-motion/client';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { data, useParams } from 'react-router-dom';
import { addToCart, removeFromCart } from '../features/cartFunction';
import { RiDeleteBin5Line } from 'react-icons/ri';
import { PiShoppingCartLight } from 'react-icons/pi';

export default function ProductDetail() {
    const { id } = useParams()
    const [product, setProduct] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null)

    const dispatch = useDispatch()
    const cart = useSelector((state) => state.cart)

    useEffect(() => {
        fetch(`https://68d1c368e6c0cbeb39a5c080.mockapi.io/plant/${id}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data);
                if (data.images && data.images.length > 0) {
                    setSelectedImage(data.images[0]);
                }
            })
    }, [id]);

    if (!product) return <p className="text-center">Loading...</p>

    

    const inCart = cart.find((item) => item.id === product.id)

    const handleAddToCart = () => {
        dispatch(addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: selectedImage || product.images[0],
            quantity: 1
        })); 
    }

    const handleRemoveFromCart = () => {
            dispatch(removeFromCart({ id: product.id }))
        }
    return (

        <div className="max-w-6xl mx-auto mt-20 p-6">

            <div className="flex flex-col md:flex-row gap-10 m-5 bg-white rounded-2xl shadow-lg p-6">

                <div className="flex flex-col items-center">
                    {selectedImage && (
                        <img
                            src={selectedImage}
                            alt={product.name}
                            className="md:w-[80vw] h-[40vh] md:h-[65vh] object-cover rounded-xl mb-4 shadow-md"
                        />
                    )}

                    <div className="flex gap-3 overflow-x-auto">
                        {product.images &&
                            product.images.map((img, index) => (
                                <img
                                    key={index}
                                    src={img}
                                    alt={`${product.name} ${index + 1}`}
                                    onClick={() => setSelectedImage(img)}
                                    className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 transition
                            ${selectedImage === img
                                            ? "border-green-500"
                                            : "border-transparent"
                                        }`}
                                />
                            ))}
                    </div>
                </div>

                <div className="flex flex-col justify-center space-y-4 max-w-lg">
                    <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
                    <h3 className="text-[18px]">{product.description}</h3>
                    <p className="text-gray-600 md:text-[16px] font-medium">{product.category} Plant</p>
                    <p className="text-2xl font-semibold text-green-900">₦ {product.price}</p>

                    {inCart ? (
                        <button onClick={handleRemoveFromCart}
                        className="flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition">
                            <RiDeleteBin5Line className="text-xl"/>
                            Remove from cart 
                        </button>
                    ) : (
                        <button onClick={handleAddToCart}
                        className="flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition shadow-md">
                            <PiShoppingCartLight className="text-xl"/>
                            Add to cart 
                        </button>
                    )}
                </div>

            </div>

        </div>
    )
}
