'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const images = [
  '/home/hero  1.png',
  '/home/image copy.png',
  '/home/imagecopy 2.png',
  '/home/image.png',
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="relative h-[90vh] overflow-hidden">
      {/* 🔁 Background Image Slider */}
      <div className="absolute inset-0 z-0">
        {images.map((src, i) => (
          <Image
            key={i}
            src={src}
            alt={`Slide ${i}`}
            fill
            priority
            className={`object-cover transition-opacity duration-1000 ease-in-out ${
              current === i ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-none z-10" />
      </div>

      {/* 🔤 Foreground Content */}
      <div className="relative z-20 max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-10 h-full px-4 md:px-10">
        {/* Left: Profile */}
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Image
            src="/home/nancy.png"
            alt="Dr. Nancy Logo"
            width={200}
            height={200}
            className="mx-auto md:mx-0 rounded-full border-4 border-green-400"
          />
          <h2 className="text-2xl font-bold text-white mt-4">DT. Nancy Kashyap</h2>
          <p className="text-white font-bold text-sm mt-1">
            Clinical Nutrition & Dietetics
          </p>
          <p className="text-white font-bold text-sm">
            Master Food Science, Diabetic Educator, Fitness Trainer
          </p>
          <a href="/appointment">
            <button className="mt-5 bg-orange-500 text-white font-bold px-6 py-2 rounded-md hover:bg-orange-600 transition">
              BOOK APPOINTMENT
            </button>
          </a>
        </motion.div>

        {/* Right: Booking Box */}
        <motion.div
          className="bg-white shadow-lg rounded-xl p-6 text-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h3 className="text-2xl font-semibold text-black mb-4">Book a Clinic Appointment</h3>
          <div className="bg-yellow-50 text-yellow-600 border border-yellow-200 rounded-md p-4 text-sm mb-6">
            <p className="font-medium">⚠️ No Slots Available</p>
            <p className="text-gray-500">
              Please book for the next slot available by clicking on book appointment
            </p>
          </div>
          <p className="font-bold text-yellow-600 text-lg">Book Clinic Visit</p>
          <p className="text-yellow-400 text-sm">No Booking Fee</p>
        </motion.div>
      </div>
    </section>
  )
}
