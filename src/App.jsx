import React from "react"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"
import Home from "./pages/Home"
import Movie from "./pages/Movie"
import MovideDetails from "./pages/MovideDetails"
import MyBokkings from "./pages/MyBokkings"
import Favourite from "./pages/Favourite"
import { Toaster } from "react-hot-toast"
function App(){
  const isAdmin = useLocation().pathname.startsWith("/admin")
 return (
    <>

     {!isAdmin && <Navbar />}
     <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movie />} />
        <Route path="/movies/:id" element={<MovideDetails />} />
        <Route path="/my-bookings" element={<MyBokkings />} />
        <Route path="/favourite" element={<Favourite />} />
      </Routes>
      {!isAdmin && <Footer />}
    </> 
 )
}

export default App
