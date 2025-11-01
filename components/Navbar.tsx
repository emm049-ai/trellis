"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-12 h-12 flex items-center justify-center">
                <span className="text-3xl font-bold text-trellis-brown">T</span>
                <div className="absolute -bottom-1 -right-2 w-8 h-8 opacity-75">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-trellis-green">
                    <path d="M20 80 Q30 70 35 60 Q40 50 45 45 Q50 40 55 35 Q60 30 65 25" 
                          stroke="currentColor" 
                          strokeWidth="2" 
                          fill="none" 
                          strokeLinecap="round"/>
                    <circle cx="35" cy="60" r="3" fill="currentColor"/>
                    <circle cx="45" cy="45" r="3" fill="currentColor"/>
                    <circle cx="55" cy="35" r="3" fill="currentColor"/>
                    <circle cx="65" cy="25" r="4" fill="currentColor"/>
                  </svg>
                </div>
              </div>
            </div>
            <span className="text-2xl font-semibold text-trellis-green">rellis</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#mission" className="text-gray-700 hover:text-trellis-green transition-colors">
              Mission
            </a>
            <a href="#program" className="text-gray-700 hover:text-trellis-green transition-colors">
              Program
            </a>
            <a href="#team" className="text-gray-700 hover:text-trellis-green transition-colors">
              Team
            </a>
            <a href="#donate" className="bg-trellis-green text-white px-6 py-2 rounded-full hover:bg-trellis-green/90 transition-colors">
              Support Us
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <a href="#mission" className="block py-2 text-gray-700 hover:text-trellis-green" onClick={() => setIsOpen(false)}>
              Mission
            </a>
            <a href="#program" className="block py-2 text-gray-700 hover:text-trellis-green" onClick={() => setIsOpen(false)}>
              Program
            </a>
            <a href="#team" className="block py-2 text-gray-700 hover:text-trellis-green" onClick={() => setIsOpen(false)}>
              Team
            </a>
            <a href="#donate" className="block py-2 bg-trellis-green text-white rounded-full text-center" onClick={() => setIsOpen(false)}>
              Support Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
