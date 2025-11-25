import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="relative z-10 bg-black/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-white font-medium hover:text-white/80 transition text-sm sm:text-base">
            Explore Restaurants
          </Link>
          <div className="hidden md:flex flex-1 max-w-md mx-4 lg:mx-8">
            <input 
              type="text" 
              placeholder="Search for restaurant name" 
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white placeholder-white/60 focus:outline-none focus:border-white/40 text-sm"
            />
          </div>
          <div className="hidden md:flex items-center space-x-3">
            <Link
              to="/login"
              className="text-white border border-white px-3 lg:px-4 py-2 text-sm tracking-wide hover:bg-white/10 transition"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="text-white border border-white px-3 lg:px-4 py-2 text-sm tracking-wide hover:bg-white/10 transition"
            >
              Sign Up
            </Link>
          </div>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-3 pb-4">
            <input 
              type="text" 
              placeholder="Search for restaurant name" 
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white placeholder-white/60 focus:outline-none focus:border-white/40 text-sm"
            />
            <div className="flex flex-col space-y-2">
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className="text-white border border-white px-4 py-2 text-sm tracking-wide hover:bg-white/10 transition text-center"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setIsMenuOpen(false)}
                className="text-white border border-white px-4 py-2 text-sm tracking-wide hover:bg-white/10 transition text-center"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation

