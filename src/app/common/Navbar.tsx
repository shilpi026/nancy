'use client'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/treatments', label: 'Treatments' },
  { path: '/blogs', label: 'Health Blogs' },
  { path: '/about', label: 'About Me' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <motion.nav
      className="w-full flex items-center justify-between px-6 py-4 bg-white shadow-md sticky top-0 z-50"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      {/* Logo + Name */}
    <div className="flex items-center gap-3">
      <Image
        src="/nancy-logo.png"
        alt="SOS Nutrition Logo"
        width={70}
        height={70}
        className="rounded-full"
      />
      <span className="font-semibold text-lg text-black">DT. Nancy Kashyap</span>
    </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          <svg
            className="w-6 h-6 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
            />
          </svg>
        </button>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-6">
        <ul className="flex gap-4 font-medium text-gray-700">
          {navLinks.map(link => (
            <li key={link.path}>
              <Link
                href={link.path}
                className={`px-3 py-1 rounded-md transition ${
                  pathname === link.path ? 'bg-orange-500 text-white' : 'hover:text-orange-500'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/appointment">
          <button className="ml-4 bg-orange-500 text-white font-bold px-4 py-2 rounded-md hover:bg-orange-600 transition">
            BOOK APPOINTMENT
          </button>
        </Link>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md md:hidden">
          <ul className="flex flex-col items-start px-6 py-4 space-y-2 font-medium text-gray-700">
            {navLinks.map(link => (
              <li key={link.path}>
                <Link
                  href={link.path}
                  className={`block px-3 py-2 rounded-md transition ${
                    pathname === link.path ? 'bg-orange-500 text-white' : 'hover:text-orange-500'
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="w-full pt-2">
              <Link href="/appointment">
                <button className="w-full bg-orange-500 text-white font-bold px-4 py-2 rounded-md hover:bg-orange-600 transition">
                  BOOK APPOINTMENT
                </button>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </motion.nav>
  )
}
