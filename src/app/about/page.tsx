'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import {
  Award, HeartPulse, Leaf, Star, ThumbsUp, Users2,
  CheckCircle2, Stethoscope, Sparkles, Clock, MessageSquare
} from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="bg-white text-[#1c1c1c]">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-100 via-white to-orange-50" />
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-yellow-200/40 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              About <span className="text-orange-600">Nancy Diet Planner</span>
            </h1>
            <p className="mt-4 text-gray-700 max-w-2xl">
              Evidence-based nutrition that fits the Indian plate. We build practical,
              sustainable routines for real life—no crash diets, no guilt. Just
              joyful eating, better energy, and measurable progress.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Badge icon={<Stethoscope className="w-4 h-4" />}>Clinical Nutrition</Badge>
              <Badge icon={<Sparkles className="w-4 h-4" />}>Habit-Building</Badge>
              <Badge icon={<Leaf className="w-4 h-4" />}>Indian Meal Plans</Badge>
            </div>

            <a href="/appointment" className="inline-block mt-8">
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition">
                Book a Consultation →
              </button>
            </a>
          </motion.div>

          <motion.div
            className="relative h-72 md:h-96 rounded-2xl overflow-hidden shadow-xl border border-orange-100"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Image
              src="/about.png" 
              alt="Nancy Diet Planner"
              fill
              className="object-cover"
              sizes="(max-width:1080px) 100vw, 50vw"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/30 to-transparent h-24" />
          </motion.div>
        </div>
      </section>

      {/* CREDENTIALS STRIP */}
      <section className="max-w-7xl mx-auto px-4 pt-4 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={<Award />} title="10+ Years" subtitle="Clinical Practice" />
          <StatCard icon={<Star />} title="5.0 ★" subtitle="Google Rating" />
          <StatCard icon={<Users2 />} title="2,000+" subtitle="Clients Guided" />
          <StatCard icon={<ThumbsUp />} title="90%+" subtitle="Plan Adherence" />
        </div>
      </section>

      {/* WHO WE HELP */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <motion.h2
          className="text-3xl font-bold text-center"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          Who We Help
        </motion.h2>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            title="Weight Management"
            desc="Lose fat or gain healthy weight without starving or extremes."
            icon="🏋️‍♀️"
          />
          <Card
            title="PCOS / Thyroid"
            desc="Stabilize hormones, manage symptoms, and build energy back."
            icon="🧬"
          />
          <Card
            title="Diabetes & BP"
            desc="Lower spikes with plate balance, smart routines, and activity."
            icon="🩸"
          />
          <Card
            title="Gut, Skin & Hair"
            desc="Repair digestion and glow up with food-first solutions."
            icon="💆‍♀️"
          />
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-orange-50/60 border-y border-orange-100">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <motion.h2
            className="text-3xl font-bold text-center"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            Our Approach: Simple, Practical, Effective
          </motion.h2>

          <div className="mt-10 grid md:grid-cols-3 gap-8">
            <Step
              icon={<HeartPulse className="w-6 h-6 text-orange-600" />}
              title="Assess"
              points={[
                'History, lifestyle, labs & routines',
                'Goal clarity without overwhelm',
                'Food preferences first',
              ]}
            />
            <Step
              icon={<Leaf className="w-6 h-6 text-orange-600" />}
              title="Plan"
              points={[
                'Balanced Indian plate templates',
                'Realistic swaps & portions',
                'Shopping & prep tips',
              ]}
            />
            <Step
              icon={<Clock className="w-6 h-6 text-orange-600" />}
              title="Support"
              points={[
                'Weekly check-ins & tweaks',
                'WhatsApp nudges & Q&A',
                'Long-term habit building',
              ]}
            />
          </div>
        </div>
      </section>

      {/* TIMELINE / JOURNEY */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <motion.h2
          className="text-3xl font-bold text-center"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          The Journey So Far
        </motion.h2>

        <div className="mt-10 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-orange-100 rounded-full" />
          <TimelineItem side="left" year="2015" title="Started Clinical Practice"
            text="Began with 1:1 counselling rooted in food science and empathy." />
          <TimelineItem side="right" year="2018" title="Women’s Health Focus"
            text="Expanded to PCOS/thyroid programs with strong results and retention." />
          <TimelineItem side="left" year="2021" title="Digital Programs"
            text="Video consults, WhatsApp support, and habit trackers for clients." />
          <TimelineItem side="right" year="2024" title="Community & Workshops"
            text="Weekly live Q&A, recipe packs, and workplace wellness sessions." />
        </div>
      </section>

      {/* REVIEWS STRIP */}
      <section className="bg-[#ffeee3]">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-6">
            <Quote
              text="Lost 7 kg in 2 months—without giving up ghar ka khana."
              name="Ritika G."
            />
            <Quote
              text="My PCOS routine finally feels doable. Energy and skin improved."
              name="Pooja S."
            />
            <Quote
              text="Diabetes readings stabilized with simple plate changes and short walks."
              name="Suresh R."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-16 text-center">
        <motion.h3
          className="text-2xl md:text-3xl font-bold"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          Ready to Start With a Simple Plate?
        </motion.h3>
        <p className="text-gray-700 mt-2">
          Book your first consultation and get a practical plan within a week.
        </p>
        <a href="/appointment" className="inline-block mt-6">
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition">
            Book Appointment →
          </button>
        </a>
      </section>

      {/* FAQ MINI */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <motion.h4
          className="text-xl font-bold mb-4"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          Quick FAQs
        </motion.h4>
        <div className="grid md:grid-cols-2 gap-6">
          <Faq q="Do you provide vegetarian/Jain plans?"
               a="Yes. Most plans are vegetarian-friendly with easy, local options." />
          <Faq q="Are consultations available online?"
               a="Yes, across India and abroad via video + WhatsApp follow-ups." />
          <Faq q="How soon can I see results?"
               a="Usually 2–3 weeks for energy, inches, and routine; weight follows." />
          <Faq q="What makes your plans sustainable?"
               a="No extremes. We build realistic habits, portion balance, and routines." />
        </div>
      </section>
    </main>
  )
}

/* ——— Reusable bits ——— */
function Badge({ children, icon }: { children: React.ReactNode; icon: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs bg-orange-50 text-orange-700 px-3 py-1 rounded-full border border-orange-100">
      {icon} {children}
    </span>
  )
}

function StatCard({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <motion.div
      className="rounded-2xl border border-orange-100 shadow-md p-5 flex items-center gap-4 bg-white"
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="w-10 h-10 grid place-items-center rounded-full bg-orange-50 text-orange-600">
        {icon}
      </div>
      <div>
        <div className="text-xl font-bold">{title}</div>
        <div className="text-sm text-gray-600">{subtitle}</div>
      </div>
    </motion.div>
  )
}

function Card({ title, desc, icon }: { title: string; desc: string; icon: string }) {
  return (
    <motion.div
      className="group bg-white rounded-2xl border border-orange-100 p-6 shadow-md hover:shadow-xl transition"
      initial={{ y: 24, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-gray-700 mt-1">{desc}</p>
      <ul className="mt-4 space-y-1 text-sm text-green-700">
        <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Personalized templates</li>
        <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Weekly tweaks</li>
        <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Food-first solutions</li>
      </ul>
    </motion.div>
  )
}

function Step({ icon, title, points }: { icon: React.ReactNode; title: string; points: string[] }) {
  return (
    <motion.div
      className="rounded-2xl bg-white border border-orange-100 p-6 shadow-md hover:shadow-xl transition"
      initial={{ y: 24, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="w-12 h-12 grid place-items-center rounded-full bg-orange-50 mb-3">
        {icon}
      </div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <ul className="mt-3 space-y-1 text-sm text-gray-700">
        {points.map(p => (
          <li key={p} className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-600" /> {p}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

function TimelineItem({
  side, year, title, text
}: { side: 'left' | 'right'; year: string; title: string; text: string }) {
  const left = side === 'left'
  return (
    <motion.div
      className={`relative md:w-1/2 ${left ? 'md:pr-10 md:ml-0' : 'md:pl-10 md:ml-auto'} py-6`}
      initial={{ x: left ? -30 : 30, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className={`absolute top-8 ${left ? 'md:right-[-7px]' : 'md:left-[-7px]'} w-4 h-4 rounded-full bg-orange-500 border-4 border-white shadow`} />
      <div className="bg-white border border-orange-100 rounded-2xl p-5 shadow-md">
        <div className="text-xs text-orange-600 font-semibold">{year}</div>
        <div className="font-semibold mt-1">{title}</div>
        <p className="text-sm text-gray-700 mt-1">{text}</p>
      </div>
    </motion.div>
  )
}

function Quote({ text, name }: { text: string; name: string }) {
  return (
    <motion.blockquote
      className="bg-white rounded-2xl border border-orange-100 p-6 shadow-md"
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
    >
      <p className="text-gray-800">“{text}”</p>
      <footer className="mt-3 text-sm text-gray-600">— {name}</footer>
    </motion.blockquote>
  )
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <details className="rounded-xl border border-orange-100 p-4 bg-white shadow-sm">
      <summary className="cursor-pointer font-semibold">{q}</summary>
      <p className="text-sm text-gray-700 mt-2">{a}</p>
    </details>
  )
}
