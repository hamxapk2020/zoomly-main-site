'use client'; // Only needed for Next.js app directory (with app router)

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react'; // Install with: npm install lucide-react

const Header = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="flex items-center justify-between bg-white px-4 py-3 shadow-md sticky top-0 z-50">
        <div className="flex items-center space-x-4">
          {/* Hamburger Menu (Mobile only) */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-black focus:outline-none"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-black">
            Pizza Hunt
          </Link>
        </div>

        {/* Desktop Nav Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <Link href="/signup">
            <button className="bg-black text-white px-4 py-2 rounded-full">Sign Up</button>
          </Link>
          <Link href="/login">
            <button className="bg-gray-300 text-black px-4 py-2 rounded-full">Log In</button>
          </Link>
        </div>
      </header>

      {/* Sidebar (Mobile only) */}
      <div
        className={`fixed top-0 left-0 w-64 h-full bg-white shadow-lg transform transition-transform duration-300 z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 flex flex-col h-full justify-between">
          <div className="space-y-4 mt-8">
            <Link href="/signup">
              <button
                className="bg-black text-white px-4 py-2 rounded-full w-full"
                onClick={() => setSidebarOpen(false)}
              >
                Sign Up
              </button>
            </Link>
            <Link href="/login">
              <button
                className="bg-gray-300 text-black px-4 py-2 rounded-full w-full"
                onClick={() => setSidebarOpen(false)}
              >
                Log In
              </button>
            </Link>
          </div>

          {/* Close Button */}
          <div className="pt-8">
            <button
              className="text-gray-600 hover:text-black flex items-center space-x-2"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
              <span>Close</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
