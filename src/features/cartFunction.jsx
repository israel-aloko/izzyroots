import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const cartFunction = createSlice({
    name: "cart",
    initialState: JSON.parse(localStorage.getItem("plants_cart")) || [],
    reducers: {
        addToCart: (state, action) => {
            const findProduct = state.find(item => item.id === action.payload.id)
            if (findProduct) {
                toast.error('This product is already in your cart', {id: '123'})
            }
            else{
                state.push(action.payload)
                toast.success('New plant added to cart', {id: '123'})
                localStorage.setItem("plants_cart", JSON.stringify(state))
            }
        },
        changeCartQuantity: (state, action) => {
            state.forEach((item, i) => {
                if(item.id === action.payload.id) {
                    state[i].quantity = action.payload.quantity
                }
            })
            localStorage.setItem("plants_cart", JSON.stringify(state))
        },
        removeFromCart: (state, action) => {
            state.forEach((item, i) => {
                if(item.id === action.payload.id) {
                    state.splice(i, 1)
                }
            })
            localStorage.setItem("plants_cart", JSON.stringify(state))
            toast.success('Plant removed from cart.', {id: '123'})
        },
        clearCart: (state) => {
            state.length = 0;
            localStorage.setItem("plants_cart", JSON.stringify(state));

        }
    }
})

export const { addToCart, changeCartQuantity, removeFromCart, clearCart } = cartFunction.actions
export default cartFunction.reducer