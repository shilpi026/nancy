'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Search, Tag, Filter, ChevronDown, ChevronUp, Mail } from 'lucide-react'

type Blog = {
  id: string
  title: string
  image: string
  category: string
  tags: string[]
  excerpt10: string   
  content: string[]  
  readTime: string
  date: string
}

const BLOGS: Blog[] = [
  {
    id: 'balanced-indian-plate',
    title: 'Balanced Indian Plate: Protein, Carbs, Fats That Actually Work',
    image: '/blogs/blog1.png',
    category: 'Basics',
    tags: ['balanced diet', 'protein', 'carbs', 'fats'],
    excerpt10: 'Simple Indian plate that balances protein, carbs, fats for everyday.',
    readTime: '6 min',
    date: 'Jul 22, 2025',
    content: [
      'Most plans fail because they ignore your real routine. A balanced Indian plate is about proportions, not restrictions. Think quarter protein (dal, paneer, eggs, chicken), quarter grains (roti, rice, millets), half vegetables/salads, plus a spoon of healthy fats.',
      'Start with your current meals. Keep the same dishes but fix portions. Replace fried snacks with roasted chana, peanuts, or fruit. Add curd or buttermilk at lunch for protein and gut support.',
      'Pro-tip: if dinner is late, make it lighter and earlier. Keep hydration steady through the day, not just at night.'
    ]
  },
  {
    id: 'pcos-nutrition',
    title: 'PCOS Nutrition: Practical Swaps, Routine, and Mindset That Stick',
    image: '/blogs/blog2.png',
    category: 'Women`s Health',
    tags: ['PCOS', 'hormones', 'fiber'],
    excerpt10: 'PCOS nutrition explained with practical swaps and sustainable habit changes.',
    readTime: '7 min',
    date: 'Jul 18, 2025',
    content: [
      'PCOS is not a “diet for a month” problem. It needs steady fiber, protein at every meal, and sleep hygiene. Begin by trimming added sugar and ultra-processed snacks.',
      'Build each plate with protein + fiber: sprouts poha, paneer bhurji with multigrain roti, curd bowls with seeds. Walk 10 minutes after meals to improve insulin sensitivity.',
      'Consistency matters more than perfection. If you miss a day, restart the next meal—no guilt.'
    ]
  },
  {
    id: 'diabetes-plate-method',
    title: 'Diabetes Plate Method: Stable Sugars Without Losing Taste',
    image: '/blogs/blog3.png',
    category: 'Diabetes',
    tags: ['low GI', 'portion control', 'activity'],
    excerpt10: 'Diabetes plate method for stable sugars without giving up taste.',
    readTime: '5 min',
    date: 'Jul 10, 2025',
    content: [
      'Use the 1/2 veggies, 1/4 protein, 1/4 carbs rule. Keep fruit portions sensible and pair fruit with nuts or curd to slow sugar spikes.',
      'Rotate grains: mix rice with millets, try chapati + sabzi first, then dal, then small rice. Add short walks post meals. Small changes, huge impact.',
      'Monitor fasting and post-meal readings weekly to see what truly works for you.'
    ]
  },
  {
    id: 'thyroid-support',
    title: 'Thyroid Support: Micro-Nutrients, Breakfast Wins, Better Energy',
    image: '/blogs/blog4.png',
    category: 'Thyroid',
    tags: ['iodine', 'selenium', 'routine'],
    excerpt10: 'Thyroid support foods, micronutrients, and routines to revive morning energy.',
    readTime: '6 min',
    date: 'Jun 29, 2025',
    content: [
      'Focus on selenium (nuts, seeds), iodine (iodized salt), and steady protein. Keep breakfast protein-rich to stabilize energy—think besan chilla, paneer sandwich, or egg cheela.',
      'Caffeine is fine, but not on an empty stomach initially. Prioritize sleep consistency and gentle strength training twice a week.',
      'Review labs with your clinician; diet supports medication, not replaces it.'
    ]
  },
  {
    id: 'gut-health',
    title: 'Gut Health: Beat Bloating with Simple, Consistent Meals',
    image: '/blogs/blog5.png',
    category: 'Gut Health',
    tags: ['fiber', 'probiotics', 'hydration'],
    excerpt10: 'Gut-friendly meals that reduce bloating, improve digestion, and daily comfort.',
    readTime: '5 min',
    date: 'Jun 20, 2025',
    content: [
      'Your gut loves routine: similar meal timings, adequate water, and diverse fibers. Add curd, chaas, or fermented options that suit you.',
      'Cook lentils properly, try smaller portions, and notice trigger combinations (like heavy fried + sweets). Keep raw salads earlier in the day if evenings feel uncomfortable.',
      'Chew well, slow down, and keep late dinners light.'
    ]
  },
  {
    id: 'weight-loss-myths',
    title: 'Weight Loss Myths: What Actually Works Long-Term',
    image: '/blogs/blog6.png',
    category: 'Weight Management',
    tags: ['habits', 'sleep', 'hydration'],
    excerpt10: 'Weight loss myths busted with science-backed meals, sleep, hydration tips.',
    readTime: '8 min',
    date: 'Jun 12, 2025',
    content: [
      'Crash diets reduce water, not fat. Sustainable loss comes from a small daily deficit, steady protein, and enough sleep.',
      'Use a simple plate: veggies first, protein second, carbs last. Hydrate through the day and keep weekend portions realistic.',
      'Measure progress beyond the scale: energy, inches, mood, and consistency.'
    ]
  }
]

const CATEGORIES = ['All', ...Array.from(new Set(BLOGS.map(b => b.category)))]
const TAGS = Array.from(new Set(BLOGS.flatMap(b => b.tags)))

export default function BlogsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  const filtered = useMemo(() => {
    return BLOGS.filter(b => {
      const inCategory = category === 'All' || b.category === category
      const inQuery =
        b.title.toLowerCase().includes(query.toLowerCase()) ||
        b.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
      return inCategory && (query ? inQuery : true)
    })
  }, [query, category])

  const toggle = (id: string) =>
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))

  return (
    <main className="bg-white text-[#1c1c1c]">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-100 via-white to-orange-50" />
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-yellow-200/40 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 py-16">
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold tracking-tight"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            Health Blogs by Nancy
          </motion.h1>
          <motion.p
            className="mt-3 text-gray-700 max-w-2xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            Actionable, Indian-context nutrition advice that fits real life. No fluff—just practical, tasty, sustainable steps.
          </motion.p>

          {/* Filters Row */}
          <motion.div
            className="mt-8 flex flex-col md:flex-row items-stretch gap-3"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <div className="flex items-center gap-2 border rounded-lg px-4 py-2 bg-white shadow-sm w-full md:w-2/3">
              <Search className="w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search by title or tag…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full outline-none text-sm bg-transparent"
              />
            </div>
            <div className="flex items-center gap-2 border rounded-lg px-3 py-2 bg-white shadow-sm w-full md:w-1/3">
              <Filter className="w-5 h-5 text-gray-500" />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
              >
                {CATEGORIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 pb-20 grid lg:grid-cols-3 gap-10">
        {/* Blog Grid */}
        <div className="lg:col-span-2">
          <div className="grid sm:grid-cols-2 gap-6">
            {filtered.map((b, i) => {
              const open = !!expanded[b.id]
              return (
                <motion.article
                  key={b.id}
                  className="group bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all"
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.05 }}
                >
                  {/* Image */}
                  <div className="relative w-full h-48">
                    <Image
                      src={b.image}
                      alt={b.title}
                      fill
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      sizes="(max-width:768px) 100vw, 50vw"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 text-xs font-semibold px-3 py-1 rounded-full shadow">
                      {b.category}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <h2 className="text-lg md:text-xl font-bold">{b.title}</h2>
                    <div className="mt-1 text-xs text-gray-500 flex items-center gap-3">
                      <span>{b.date}</span>
                      <span>•</span>
                      <span>{b.readTime} read</span>
                    </div>

                    {/* Excerpt (10 words) */}
                    <p className="mt-3 text-sm text-gray-700">
                      {b.excerpt10}
                    </p>

                    {/* Read More / Full Content */}
                    {open && (
                      <motion.div
                        className="mt-3 space-y-3 text-sm text-gray-700"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        transition={{ type: 'tween', duration: 0.3 }}
                      >
                        {b.content.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}

                        {/* Inline tags */}
                        <div className="pt-2 flex flex-wrap gap-2">
                          {b.tags.map(tag => (
                            <span key={tag} className="inline-flex items-center gap-1 text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded-full">
                              <Tag className="w-3 h-3" /> {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Toggle button */}
                    <button
                      onClick={() => toggle(b.id)}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-orange-600 hover:text-orange-700"
                      aria-expanded={open}
                      aria-controls={`blog-${b.id}`}
                    >
                      {open ? (
                        <>
                          Show less <ChevronUp className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          Read more <ChevronDown className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              )
            })}
          </div>

          {/* Bottom CTA / Pagination feel */}
          <div className="mt-10 text-center">
            <a
              href="/appointment"
              className="inline-block bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-600 transition"
            >
              Book a Nutrition Consultation →
            </a>
            <p className="text-xs text-gray-500 mt-2">
              Personalised plans • Real food • Sustainable progress
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-8">
          {/* Featured Card */}
          <motion.div
            className="rounded-2xl border border-orange-100 shadow-md overflow-hidden"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative h-36">
              <Image
                src="/blogs/plate.png"
                alt="Featured"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
            <div className="p-5">
              <h3 className="font-bold">Start With a Simple Plate</h3>
              <p className="text-sm text-gray-600 mt-1">
                The quickest way to upgrade health is portion balance and routine.
              </p>
              <a href="/treatments" className="inline-block mt-3 text-sm font-semibold text-orange-600 hover:underline">
                Explore Treatments →
              </a>
            </div>
          </motion.div>

          {/* Tags cloud */}
          <motion.div
            className="rounded-2xl border border-orange-100 shadow-md p-5"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold mb-3">Popular Tags</h4>
            <div className="flex flex-wrap gap-2">
              {TAGS.map(tag => (
                <span key={tag} className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Newsletter */}
         <motion.div
  className="rounded-2xl border border-orange-100 shadow-md p-5"
  initial={{ y: 30, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  viewport={{ once: true }}
>
  <h4 className="font-bold">Get Weekly Tips</h4>
  <p className="text-sm text-gray-600 mt-1">
    Simple, Indian, sustainable habits—straight to your inbox.
  </p>

  <div className="mt-3">
    <button
      onClick={() => (window.location.href = '/appointment')}
      className="bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-orange-600 transition"
    >
      Subscribe
    </button>
  </div>
</motion.div>


          {/* FAQ mini */}
          <motion.div
            className="rounded-2xl border border-orange-100 shadow-md p-5"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold mb-3">Quick FAQ</h4>
            <details className="border-b py-2">
              <summary className="cursor-pointer font-medium">How often are new blogs posted?</summary>
              <p className="text-sm text-gray-600 mt-2">Usually every 1 or 2 weeks, based on client questions and trends.</p>
            </details>
            <details className="border-b py-2">
              <summary className="cursor-pointer font-medium">Are these plans vegetarian-friendly?</summary>
              <p className="text-sm text-gray-600 mt-2">Yes—veg, vegan, and Jain friendly. Plenty of practical options.</p>
            </details>
            <details className="py-2">
              <summary className="cursor-pointer font-medium">Do you offer online consultations?</summary>
              <p className="text-sm text-gray-600 mt-2">Yes. Book easily via the appointment page.</p>
            </details>
          </motion.div>
        </aside>
      </section>
    </main>
  )
}
