"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Home, BookOpen, Gamepad2, Trophy, Volume2 } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "Learn", href: "/learn", icon: BookOpen },
    { name: "Games", href: "/games", icon: Gamepad2 },
    { name: "My Progress", href: "/progress", icon: Trophy },
  ];

  return (
    <nav className="bg-gradient-to-r from-red-500 via-white to-red-500 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
<Link href="/" className="flex items-center gap-3">
  <img 
    src="/indo-flag.png" 
    alt="Indonesian Flag"
          width={32}
      height={32} 
    className="object-cover animate-bounce shadow-lg border border-black rounded-sm"
  />
  <div>
    <span className="text-2xl font-extrabold text-red-600">Bahasa</span>
    <span className="text-2xl font-extrabold text-gray-800"> Buddies</span>
    <div className="text-xs text-gray-500 font-medium">Learn Indonesian!</div>
  </div>
</Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-gray-700 hover:bg-red-100 hover:text-red-600 transition-all transform hover:scale-105"
              >
                <link.icon className="w-5 h-5" />
                {link.name}
              </Link>
            ))}
          </div>

          {/* Sound Toggle & Menu */}
          <div className="flex items-center gap-3">
            <button className="p-3 bg-yellow-400 rounded-full hover:bg-yellow-500 transition transform hover:scale-110 shadow-lg">
              <Volume2 className="w-5 h-5 text-yellow-900" />
            </button>
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-3 bg-red-100 rounded-full hover:bg-red-200 transition"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-red-600" />
              ) : (
                <Menu className="w-6 h-6 text-red-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-700 hover:bg-red-100 hover:text-red-600 transition"
                onClick={() => setIsMenuOpen(false)}
              >
                <link.icon className="w-6 h-6" />
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}