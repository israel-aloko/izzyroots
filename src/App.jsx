import React from 'react'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import Homepage from './Pages/Homepage'
import Shop from './Pages/Shop'
import Cart from './Pages/Cart'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Header from './components/Header'
import Footer from './components/Footer'
import Error from './Pages/Error'
import { Toaster } from 'react-hot-toast'
import ProductDetail from './Pages/ProductDetail'
import SignUp from './Pages/SignUp'
import Login from './Pages/Login'


export default function App() {
  
  function PageLayout() {
    return <>
    <Header />
    <div className="min-h-[80vh]">
      <Outlet />
    </div>
    <Footer />
    </>
  }

  const pageRoutes = createBrowserRouter([
    {
      path: "/",
      element: <PageLayout />,
      children: [
        {
          index: true,
          element: <Homepage />
        },
        {
          path: "/about",
          element: <About />
        },
        {
          path: "/contact",
          element: <Contact />
        },
        {
          path: "/shop",
          element: <Shop />
        },
        {
          path: "/cart",
          element: <Cart />
        },
        {
          path: "/shop/:id",
          element: <ProductDetail/>
        },
        {
          path: "/signup",
          element: <SignUp />
        },
        {
          path: "/login",
          element: <Login  />
        }
      ],
      errorElement: <Error /> 
    }
  ])

  return (
    <>
    <Toaster />
    <RouterProvider router={pageRoutes} />
    
    </>
    
  )
}
