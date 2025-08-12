'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

const treatments = [
  {
    title: 'Weight Management',
    desc: 'Customized plans for fat loss, inch loss, or healthy weight gain, based on your body type.',
    icon: '🏋️‍♀️',
    image: '/treatments/trt1.jpg'
  },
  {
    title: 'Pregnancy & Lactation Nutrition',
    desc: 'Balanced diets to support mother and baby through all trimesters and beyond.',
    icon: '🤰',
    image: '/treatments/trt2.png'
  },
  {
    title: 'PCOS / PCOD Reversal',
    desc: 'Naturally regulate hormones and manage PCOS symptoms through food and lifestyle.',
    icon: '🧬',
    image: '/treatments/trt3.png'
  },
  {
    title: 'Diabetes Management',
    desc: 'Keep sugar in control with low GI meal planning and lifestyle adjustments.',
    icon: '🩸',
    image: '/treatments/trt4.png'
  },
  {
    title: 'Thyroid Support',
    desc: 'Address hypothyroidism, hair fall, and metabolism with functional food and micronutrients.',
    icon: '🧠',
    image: '/treatments/trt5.png'
  },
  {
    title: 'Gut Health & IBS',
    desc: 'Heal bloating, acidity, and constipation with a tailored fiber-rich, prebiotic diet.',
    icon: '🍵',
    image: '/treatments/trt6.png'
  },
  {
    title: 'Child Nutrition Plans',
    desc: 'Create healthy habits early for immunity, height, and mental development.',
    icon: '👶',
    image: '/treatments/trt7.jpg'
  },
  {
    title: 'Menopause Diet Plans',
    desc: 'Balance hormonal changes naturally, reduce hot flashes, and support bone health.',
    icon: '🧘‍♀️',
    image: '/treatments/trt8.png'
  },
  {
    title: 'Skin & Hair Diet',
    desc: 'Glow up with food - reduce acne, pigmentation, hair fall, and improve texture.',
    icon: '💆‍♀️',
    image: '/treatments/trt9.png'
  },
  {
    title: 'Cholesterol & BP Control',
    desc: 'Reverse bad cholesterol and stabilize blood pressure without harsh medications.',
    icon: '🫀',
    image: '/treatments/trt10.png'
  },
  {
    title: 'Sports Nutrition',
    desc: 'Athletic performance optimization using macro timing, recovery food, and hydration.',
    icon: '🏃‍♂️',
    image: '/treatments/trt11.png'
  },
  {
    title: 'Corporate Wellness Plans',
    desc: 'Nutrition plans for working professionals and executives to stay active and sharp.',
    icon: '💼',
    image: '/treatments/trt12.png'
  },
]

export default function TreatmentsPage() {
  return (
    <div className="bg-white text-black px-4 py-10">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          className="text-4xl font-extrabold mb-10 text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Explore Our Advanced Treatment Plans
        </motion.h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {treatments.map((t, index) => (
            <Link href="/appointment" key={index}>
              <motion.div
                className="bg-white rounded-2xl shadow-xl border border-orange-100 p-6 group hover:shadow-2xl transition-all cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Image & Icon */}
                <div className="relative w-full h-40 mb-4 rounded-xl overflow-hidden">
                  <Image
                    src={t.image}
                    alt={t.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 bg-white/80 text-2xl px-3 py-1 rounded-full shadow-md">
                    {t.icon}
                  </div>
                </div>

                {/* Text */}
                <h3 className="text-xl font-semibold mb-2">{t.title}</h3>
                <p className="text-sm text-gray-700">{t.desc}</p>
                <ul className="mt-4 space-y-1 text-sm text-green-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle size={16} /> Personalized weekly plan.
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle size={16} /> Ongoing support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle size={16} /> No crash diets
                  </li>
                </ul>
                <div className="mt-6 text-right">
                  <span className="inline-block text-sm font-medium text-orange-500 hover:underline">
                    Book Now →
                  </span>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
