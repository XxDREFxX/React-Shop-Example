import React from "react";
import {useCookies} from "react-cookie"
import { Link } from "react-router-dom";

export default function Header() {
    const [cookies] = useCookies(["user"])
  return (
    <header className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="text-xl font-bold text-gray-800">
          Sklep
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-6">
        <Link to="/basket">
          <a href="#" className="text-gray-600 hover:text-black transition">
            Koszyk
          </a>
        </Link>
        <Link to="/">
          <a href="#" className="text-gray-600 hover:text-black transition">
            Home
          </a>
        </Link>
        </nav>

        {/* CTA Button */}
       <label className="font-bold text-2xl text-indigo-800">{cookies.user ? "Cześć "+cookies.user : ""}</label>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button className="text-gray-700 focus:outline-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
