import React from 'react'
import { ASSETS, BACKGROUNDS } from '../assets'
import { useDispatch, useSelector } from 'react-redux';
import { figure } from 'framer-motion/client';
import { InputNumber } from 'antd';
import { changeCartQuantity, clearCart, removeFromCart } from '../features/cartFunction';
import { RiDeleteBin5Line, RiHeart2Line } from 'react-icons/ri';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const user = useSelector((state) => state.user);
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleQuantityChange = (id, value) => {
    dispatch(changeCartQuantity({ id, quantity: value }));
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart({ id }));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const deliveryFee = 3500;
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error("Looks like your cart is empty. Please, add some plants to checkout! ");
      return;
    } else{
      if (!user) {
        toast.error("Sorry, you need an account to be able to check out")
        navigate("/login")
      }else{
        toast.success("Checkout successful! Thank you for your purchase.", {
          duration: 5000,
        });
        dispatch(clearCart());
      }
    }
  }
  

  return (
    <div>

      <div className="relative bg-cover bg-center h-[40vh] md:h-[45vh] text-white" style={{ backgroundImage: `url(${BACKGROUNDS.cart_backgound}) ` }}>
        <div className="absolute inset-0 bg-black/40">
          <div className="flex flex-col place-items-center mt-20 md:mt-[8%] gap-5">
              <h1 className="font-semibold text-xl md:text-4xl text-center">Your cart is looking great, but it could be greener!</h1>
              <p className="text-[15px] md:text-xl text-center">Why stop here? Keep exploring and your future self and workspace will thank you </p>
              <a href="./shop">
                <button className="cursor-pointer hover:bg-white hover:text-black duration-300 ease-in-out border rounded-3xl py-2 px-5 text-[15px] md:text-xl">
                  Continue Shopping
                </button>
              </a>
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
                  <img src={item.image || ASSETS['product_03']} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="relative py-2 flex-1">
                  <h3 className="">{item.name}</h3>
                  <p className="">Price: ₦{item.price}</p>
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
            <p className="font-medium">₦{subtotal.toFixed(2)}</p>
          </div>

          <div className="flex justify-between text-sm">
            <p>Delivery</p>
            <p className="font-medium">₦{deliveryFee}</p>
          </div>

          {/* <div className="space-y-2">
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
            </div> */}

          <div className="flex justify-between text-base font-semibold">
            <p>Total</p>
            <p>₦{total.toFixed(2)}</p>
          </div>

          <button onClick={handleCheckout} className="w-full bg-green-900 text-white py-2 rounded-md hover:bg-green-950">
            Checkout
          </button>
        </aside>

      </div>

    </div>
  )
}
