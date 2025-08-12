'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const testimonials = [
  { name: 'G K', text: 'I have achieved my goal weight and my other health issues have also been resolved with her guidance.' },
  { name: 'Vibhu Pratap', text: 'I have lost 10 kg with the help of Dr. Nancy’s customized diet plan. It was easier than I imagined.' },
  { name: 'Pooja Sharma', text: 'Nancy ma\'am guided me throughout my PCOS journey. I finally have a healthy routine and feel energetic.' },
  { name: 'Amit Tiwari', text: 'I consulted her for my cholesterol problem and the results have been amazing in just 4 weeks.' },
  { name: 'Ritika Gupta', text: 'Her weight loss plan is very practical. I never felt starved. Lost 7kg in 2 months.' },
  { name: 'Rahul Meena', text: 'The skin detox diet she gave really improved my acne. My face feels fresher and clearer now.' },
  { name: 'Sneha Patil', text: 'Highly recommended! She is extremely polite and her approach is scientific and sustainable.' },
  { name: 'Suresh Reddy', text: 'After years of trying, I finally managed my diabetes better thanks to her meal planning.' },
  { name: 'Anjali Jain', text: 'I consulted her during my pregnancy and the diet helped both me and my baby stay healthy.' },
  { name: 'Deepak Verma', text: 'She listened to my problems patiently and created a plan that worked for my work-from-home life.' },
  { name: 'Neha Thakur', text: 'Lost weight and gained confidence. She completely changed my eating habits for the better.' },
  { name: 'Ravi Joshi', text: 'Very professional and understands Indian eating styles. Highly appreciated.' },
  { name: 'Shalini Bhatia', text: 'Her thyroid diet helped stabilize my energy levels. Thanks a lot!' },
  { name: 'Karan Desai', text: 'Simple and affordable diet plans. Worked like magic on my gut health issues.' },
  { name: 'Divya Iyer', text: 'As a working mom, her meal ideas saved time and still helped me lose 5 kg in 1 month.' }
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 px-4 bg-[#ffeee3]">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl text-black font-bold mb-8">Google Reviews ⭐</h2>

        <div className="relative h-[220px]">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className={`absolute top-0 left-0 w-full p-6 bg-white rounded-xl shadow-md transition-opacity duration-700 ${
                i === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: i === currentIndex ? 1 : 0 }}
            >
              <div className="flex justify-center mb-3">
                <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-500 font-bold flex items-center justify-center text-lg shadow-sm">
                  {t.name.split(' ').map(word => word[0]).join('')}
                </div>
              </div>
              <div className="text-lg text-orange-500 font-bold mb-1">{t.name}</div>
              <div className="text-yellow-500 mb-2">★★★★★</div>
              <p className="text-gray-600 text-sm">{t.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-6 gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`w-3 h-3 rounded-full transition-all ${
                i === currentIndex ? 'bg-orange-500' : 'bg-gray-300'
              }`}
              onClick={() => setCurrentIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
