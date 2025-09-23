import React from 'react'
import cartFunction from './cartFunction'
import { configureStore } from '@reduxjs/toolkit'

export const store = configureStore({
    reducer: {
        cart: cartFunction,
    }
})
