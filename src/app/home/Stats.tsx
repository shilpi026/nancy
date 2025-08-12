// components/Stats.tsx
'use client'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export default function Stats() {
  const items = [
    { title: '5.0', subtitle: 'Google Rating', icon: <Star className="text-orange-500" /> },
    { title: '28', subtitle: 'Google Reviews', icon: <Star className="text-orange-500" /> },
    { title: '10+', subtitle: 'Years of experience', icon: <img src="/home/stats.png" className="w-8 h-8" /> },
  ]

  return (
    <section className="bg-white py-10 px-4">
      <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-8 shadow-md rounded-2xl bg-white p-6">
        {items.map((item, i) => (
          <motion.div
            key={i}
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <h2 className="text-3xl font-bold text-orange-500">{item.title}</h2>
            <div className="flex justify-center items-center gap-2 mt-1">{item.icon}</div>
            <p className="text-gray-700">{item.subtitle}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
