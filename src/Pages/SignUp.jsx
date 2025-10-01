import { Form, Input, message } from 'antd'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { BACKGROUNDS } from '../assets'
import { Navigate, useNavigate } from 'react-router-dom';

export default function SignUp() {

    const [fullname, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    // const [userId, setUserId] = useState(null);

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const storedata =JSON.parse(localStorage.getItem('user')) ||[];
        const userexist = storedata.some(user => user.email === email)

        if(userexist){
            toast.error("user already exist", { id: "123"})
            return;
        }

        const newuser = {
            id: Date.now(),
            fullname,
            email,
            password
        };

        const updatedUsers = [...storedata, newuser];
        localStorage.setItem('user', JSON.stringify(updatedUsers));

        toast.success("Account created successfully", { id: "123"})
        setTimeout(() => {
            localStorage.setItem('loggedInUser', JSON.stringify(newuser));
            (newuser.id);

            navigate("/login");
        }, 2000)
        
    }

    return (
        <div className="flex flex-col">

            <div className="relative bg-cover bg-center h-[25vh] md:h-[40vh] text-white" style={{ backgroundImage: `url(${BACKGROUNDS.contact_background})` }}>
                <div className="absolute inset-0 bg-black/50">
                    <div className="text-center mt-30 md:mt-25">
                        <h1 className="font-mono text-lg md:text-5xl">Let's Grow Toget</h1>
                        <p className="font-mono text-lg md:text-[28px]">Wherever you are, reach out, and we'll help you plant new beginnings.</p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center mt-5 px-4">

                <div className="p-4">
                    <h1 className="text-center text-2xl text-green-950 font-semibold">Sign Up</h1>
                </div>

                <div className="flex flex-col">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-lg w-[80vw] md:w-[50vw]">

                   <div className="flex flex-col">
                    <label className="font-semibold mb-1 text-green-950">Full Name</label>
                    <input type="text"
                    placeholder="Mark Sloan"
                    value={fullname}
                    onChange={(e) => setFullName(e.target.value)}
                    className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                    required
                    />
                   </div>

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
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                    required
                    />
                   </div>

                    
                     <button type="submit" className="w-full flex items-center justify-center px-6 py-3 rounded-lg bg-green-800 hover:bg-green-700 text-white font-bold transition-all">
                            Sign Up
                    </button>

                    <div className="flex flex-row">
                        <h1 className='text-center mt-3 mb-2 text-xl'>Already have an account? <a href="/login" className="text-center mt-3 mb-2 underline hover:text-green-800 text-xl"> Log In here</a></h1>
                    </div>


                </form>
                </div>
                
            </div>



        </div>
    )
}
