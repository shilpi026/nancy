'use client'

import Link from 'next/link'

const blogs = [
  {
    title: "Eating For Optimal Health: Here's How!",
    desc: "Eating Healthy is Easier than You Think!",
    date: "March 24th, 2025",
    img: "/home/blog1.jpg"
  },
  {
    title: "Discovering Diabetes in Unexpected Places",
    desc: "Be aware of unusual signs!",
    date: "Feb 28th, 2024",
    img: "/home/blog2.jpg"
  },
  {
    title: "Healthy habits in kids",
    desc: "Train children early with these steps.",
    date: "Jan 31st, 2025",
    img: "/home/blog3.jpg"
  }
]

export default function Blogs() {
  return (
    <section id="blogs" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-black mb-8">Our Latest Blogs</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {blogs.map((b, i) => (
            <Link
              key={i}
              href="/blogs"
              className="group bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden block"
              aria-label={`Read blog: ${b.title}`}
            >
              <img
                src={b.img}
                alt={b.title}
                className="w-full h-48 object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
              <div className="p-4">
                <h3 className="font-bold text-orange-600 text-lg">{b.title}</h3>
                <p className="text-sm text-black mb-4">{b.desc}</p>
                <div className="flex justify-between items-center text-xs text-orange-600 font-medium">
                  <span className="inline-flex items-center gap-1 group-hover:underline">
                    Read More →
                  </span>
                  <span>📅 {b.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
