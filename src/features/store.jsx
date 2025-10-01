import React from 'react'
import cartFunction from './cartFunction'
import userSlice from './reducers/userSlice'
import { configureStore } from '@reduxjs/toolkit'

export const store = configureStore({
    reducer: {
        cart: cartFunction,
        user: userSlice,
    }
})
