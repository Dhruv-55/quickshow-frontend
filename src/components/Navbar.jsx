import { Link } from "react-router-dom"
import { assets } from "../assets/assets"
import { SearchIcon, MenuIcon, XIcon, TicketPlus } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useUser, useClerk, UserButton } from "@clerk/clerk-react"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
 const {user}  = useUser()
 const navigate = useNavigate()
 const {openSignIn } = useClerk()
  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 w-full flex items-center justify-between px-6 md:px-16 lg:px-36 py-5">
        {/* Logo */}
        <Link to="/">
          <img src={assets.logo} alt="logo" />
        </Link>

        {/* Mobile / Desktop Menu */}
        <div
          className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:font-medium max-md:text-lg z-50 flex flex-col md:flex-row items-center max-md:justify-center gap-8 min-md:px-8 py-3 max-md:h-screen min-md:rounded-full backdrop-full backdrop-blur bg-black/70 md:bg-white/10 md:border-gray-300/20 overflow-hidden transition-[width] duration-300 ${
            isOpen ? "max-md:w-full" : "max-md:w-0"
          }`}
        >
          {/* Close button (mobile only) */}
          <XIcon
            className="md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer"
            onClick={() => setIsOpen(false)}
          />

          <Link
            to="/"
            onClick={() => {
              scrollTo(0, 0)
              setIsOpen(false)
            }}
          >
            Home
          </Link>
          <Link
            to="/movies"
            onClick={() => {
              scrollTo(0, 0)
              setIsOpen(false)
            }}
          >
            Movies
          </Link>
          <Link
            to="/"
            onClick={() => {
              scrollTo(0, 0)
              setIsOpen(false)
            }}
          >
            Theatres
          </Link>
          <Link
            to="/"
            onClick={() => {
              scrollTo(0, 0)
              setIsOpen(false)
            }}
          >
            Releases
          </Link>
          <Link
            to="/favourite"
            onClick={() => {
              scrollTo(0, 0)
              setIsOpen(false)
            }}
          >
            Favourite
          </Link>

          {/* ✅ Login button inside overlay (mobile only) */}
          <button className="md:hidden mt-6 px-6 py-2 bg-primary text-white hover:bg-primary-dull transition rounded-full font-medium cursor-pointer">
            Login
          </button>
        </div>

        {/* Desktop Right Section */}
        <div className="hidden md:flex items-center gap-8">
          <SearchIcon className="w-6 h-6 cursor-pointer" />
          {
            !user ? (
              <button onClick={openSignIn} className="px-4 sm:px-7 sm:py-2 bg-primary text-white hover:bg-primary-dull transition rounded-full font-medium cursor-pointer">
                Login
              </button>
            ) : (
              <UserButton >
                    <UserButton.MenuItems>
                        <UserButton.Action label="My Bookings" labelIcon={<TicketPlus/>} onClick={() => {
                           navigate("/my-bookings")
                        }} />
                    </UserButton.MenuItems>
              </UserButton>
            )
          }
        </div>

        {/* Hamburger Menu (mobile only) */}
        <MenuIcon
          className="max-md:ml-4 md:hidden w-8 h-8 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        />
      </div>
    </>
  )
}

export default Navbar
