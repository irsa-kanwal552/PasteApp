import React from "react"
import { NavLink } from "react-router-dom"

const Navbar = () => {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <nav className="flex items-center justify-between h-14">

          {/* Brand */}
          <span className="text-base font-semibold text-gray-900">
            Paste
          </span>

          {/* Links */}
          <div className="flex items-center gap-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors
                ${
                  isActive
                    ? "text-gray-900 border-b-2 border-gray-900 pb-1"
                    : "text-gray-500 hover:text-gray-900"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/pastes"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors
                ${
                  isActive
                    ? "text-gray-900 border-b-2 border-gray-900 pb-1"
                    : "text-gray-500 hover:text-gray-900"
                }`
              }
            >
              Pastes
            </NavLink>
          </div>

        </nav>
      </div>
    </header>
  )
}

export default Navbar
