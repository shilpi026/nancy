'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function AboutMe() {
  return (
    <section id="about" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
        >
          <h2 className="text-3xl font-bold mb-4 text-black">About Me</h2>
          <p className="text-gray-700 mb-4">
            DT. Nancy Kashyap is a renowned and experienced Clinical Nutrition & Dietetics. 
            She brings with her an experience of 10+ years and has been associate...
          </p>
          <a href="/appointment">
            <button className="bg-orange-500 text-white font-bold px-6 py-2 rounded-md hover:bg-orange-600 transition">
              BOOK APPOINTMENT
            </button>
          </a>
        </motion.div>
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
        >
          <Image
            src="/home/aboutme.png"
            alt="Consulting"
            width={500}
            height={300}
            className="rounded-xl shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  )
}
