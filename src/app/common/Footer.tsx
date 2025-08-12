'use client';

import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[#fb5607] text-white pt-10">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 items-center">

        {/* Left - Brand Name */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-2xl font-extrabold tracking-wide">DT. Nancy Kashyap</h2>
          <p className="text-sm text-orange-100 mt-1 max-w-xs">
            Your partner in health, nutrition & wellness.
          </p>
        </div>

        {/* Middle - Navigation */}
        <div className="flex flex-col items-center space-y-2">
          <h3 className="font-semibold text-white mb-2">Quick Links</h3>
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/about" className="hover:underline">About Us</Link>
          <Link href="/treatments" className="hover:underline">Treatments</Link>
          <Link href="/blogs" className="hover:underline">Blogs</Link>
        </div>

        {/* Right - Social Links */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right">
          <h3 className="font-semibold text-white mb-2">Connect With Us</h3>
          <div className="flex gap-4 text-lg">
             <a href="https://wa.me/919718711566" target="_blank" rel="noopener noreferrer" className="hover:text-orange-200">
              <FaWhatsapp />
            </a>
            
            <a href="https://www.instagram.com/p/DMxxe5CT0ye/?igsh=bGQwZHIwMzd5aG83" target="_blank" rel="noopener noreferrer" className="hover:text-orange-200">
              <FaInstagram />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-orange-300 mt-6 pt-4 text-center text-sm text-orange-100">
        © {new Date().getFullYear()} Nancy Diet Planner. All rights reserved.
      </div>
    </footer>
  );
}
