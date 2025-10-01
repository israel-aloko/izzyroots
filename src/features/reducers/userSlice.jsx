// import { createSlice } from "@reduxjs/toolkit";
// const initialState = null;
// const userSlice = createSlice({
//     name: "user",
//     initialState,
//     reducers: {
//         login: (state, action) => {
//             return action.payload;
//         },
//         logout: () => {
//             return null;
//         },
//     },
// })

// export const { login, logout } = userSlice.actions;
// export default userSlice.reducer

// let saved = null;
// try{
//     const raw = localStorage.getItem("loggedInUser");
//     saved = raw ? JSON.parse(raw) : null,
// } catch(err) {
//     console.error("Failed to parse loggedInUser from localStorage", err);
//     saved = null;
// }

// const initialState = saved || null;

// const userSlice = createSlice({
//     name: "user", 
//     initialState,
//     reducers: {
//         login: (state, action) => {
//             const user = action.payload;
//             try {
//                 localStorage.setItem("loggedInUser", JSON.stringify(user));
//             } catch (err) {
//                 console.error("Faield ")
//             }
//         }
//     }
// })


// src/features/reducers/userSlice.js
import { createSlice } from "@reduxjs/toolkit";

// safely read loggedInUser from localStorage
let saved = null;
try {
  const raw = localStorage.getItem("loggedInUser");
  saved = raw ? JSON.parse(raw) : null;
} catch (err) {
  console.error("Failed to parse loggedInUser from localStorage", err);
  saved = null;
}

const initialState = saved || null;

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login: (state, action) => {
      const user = action.payload;
      try {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
      } catch (err) {
        console.error("Failed to save loggedInUser", err);
      }
      return user;
    },
    logout: () => {
      try {
        localStorage.removeItem("loggedInUser");
      } catch (err) {
        console.error("Failed to remove loggedInUser", err);
      }
      return null;
    },
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;
