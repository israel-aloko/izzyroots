import React from 'react'
import { ASSETS, BACKGROUNDS } from '../assets'
import { useDispatch, useSelector } from 'react-redux';
import { figure } from 'framer-motion/client';
import { InputNumber } from 'antd';
import { changeCartQuantity, removeFromCart } from '../features/cartFunction';
import { RiDeleteBin5Line, RiHeart2Line } from 'react-icons/ri';

export default function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  
  const handleQuantityChange = (id, value) => {
    dispatch(changeCartQuantity({ id, quantity: value }));
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart({ id }));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

  return (
    <div>

      <div className="relative bg-cover bg-center h-[40vh] md:h-[45vh] text-white" style={{ backgroundImage: `url(${BACKGROUNDS.cart_backgound}) `}}>
        <div className="absolute inset-0 bg-black/40">
        <div className="text-center mt-40 md:mt-30">
          <h1 className="font-mono text-lg md:text-5xl"></h1>
          <p className="font-mono text-lg md:text-[28px]"></p>
        </div>
        </div>
      </div>

      
      <div className="container mx-auto grid md:grid-cols-3 gap-4">

        <aside className="md:col-span-2 divide-y divide-slate-50 bg-white rounded-lg shadow-md">
        <div className="flex justify-between items-center py-3 px-4 md:px-6">
          <h3 className="">Shopping Cart</h3>
          <p className="text-xs font-light">{cart.length} items</p>
        </div>

        {cart.length === 0 ? (
          <p className="">Your cart is empty</p>
        ) : (
          cart.map((item) => (
            <figure key={item.id} className="py-4 px-4 flex gap-4 text-text">
              <div className="w-16 h-16 rounded-sm overflow-hidden bg-primary">
                <img src={item.image || ASSETS['product_03']} alt={item.name} className="w-full h-full object-cover"/>
              </div>
              <div className="relative py-2 flex-1">
                <h3 className="">{item.name}</h3>
                <p className="">Price: ${item.price}</p>
              </div>
              <div className="relative space-y-1 flex flex-col items-start">
                <InputNumber
                min={1}
                value={item.quantity}
                onChange={(value) => handleQuantityChange(item.id, value)}
                className='max-w-16'
                />
                <p
                className="mt-2 text-gray-500 text-xs font-medium flex items-center gap-2 cursor-pointer"
                onClick={() => handleRemove(item.id)}
                >
                  <RiDeleteBin5Line /> Remove
                </p>
                <p className="">
                  <RiHeart2Line/> Save for later
                </p>
              </div>
              <p className="text-black/80 text-sm font-semibold">₦{(item.price * item.quantity).toFixed(2)}</p>
            </figure>
          ))
        )}
      </aside>


      <aside className="bg-white p-6 rounded-lg shadow-md h-fit space-y-6">
        <h3 className="font-semibold text-lg">Order Summary</h3>

        <div className="flex justify-between text-sm">
          <p>Item subtotal ({cart.length})</p>
          <p className="font-medium">${subtotal.toFixed(2)}</p>
        </div>

         <div className="space-y-2">
              <p className="text-sm font-medium">Delivery</p>
              <label className="flex items-center gap-2 text-sm">
                <input type="radio" name="delivery" defaultChecked />
                Free - Standard delivery
              </label>
              <p className="ml-6 text-xs text-gray-500">Shipment may take 5-6 business days.</p>
              <label className="flex items-center gap-2 text-sm">
                <input type="radio" name="delivery" />
                $7.99 - Express delivery
              </label>
              <p className="ml-6 text-xs text-gray-500">Shipment may take 2-3 business days.</p>
            </div>

            <div className="flex justify-between text-base font-semibold">
              <p>Total</p>
              <p>${subtotal.toFixed(2)}</p>
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
              Checkout
            </button>
      </aside>

      </div>
      

      


    </div>
  )
}
