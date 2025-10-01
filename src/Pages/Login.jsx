import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { BACKGROUNDS } from '../assets'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { login } from '../features/reducers/userSlice';

export default function Login() {
    const dispatch = useDispatch();
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault()
        const users = JSON.parse(localStorage.getItem("user")) || []
        const foundUser = users.find(
            (u) => u.email === email && u.password === password
        )
        if (foundUser) {
            localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
            dispatch(login(foundUser));
            toast.success("Login successful", {id: "123"})
            navigate("/")
        } else{
            toast.error("Wrong email or password. Please try again")
        }
    }


    return (
        <div className="flex flex-col">

            <div className="relative bg-cover bg-center h-[25vh] md:h-[40vh] text-white" style={{ backgroundImage: `url(${BACKGROUNDS.contact_background})` }}>
                <div className="absolute inset-0 bg-black/50">
                    <div className="text-center mt-30 md:mt-25">
                        <h1 className="font-mono text-lg md:text-5xl">Welcome back</h1>
                        <p className="font-mono text-lg md:text-[28px]">Hi there! We missed you. Ready to find some more plants?</p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center mt-5 px-4">

                <div className="p-4">
                    <h1 className="text-center text-2xl text-gray-800 font-semibold">Log In</h1>
                </div>

                <div className="flex flex-col">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-lg w-[80vw] md:w-[50vw]">
                        <div className="flex flex-col">
                            <label className="font-semibold mb-1 text-green-950">Email Address</label>
                            <input type="email"
                                placeholder="marksloan@gmail.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                                required
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className="font-semibold mb-1 text-green-950">Password</label>
                            <input type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                                required
                            />
                        </div>

                        <button type="submit" className="w-full flex items-center justify-center px-6 py-3 rounded-lg bg-green-800 hover:bg-green-700 text-white font-bold transition-all">
                            Login
                        </button>

                        <div className="flex flex-row">
                        <h1 className='text-center mt-3 mb-2 text-xl'>Don't have an account? <a href="/signup" className="text-center mt-3 mb-2 underline hover:text-green-800 text-xl"> Sign up here</a></h1>
                        </div>
                        
                    </form>
                </div>


            </div>
        </div>
    )
}
