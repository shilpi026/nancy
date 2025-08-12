const faqs = [
  { q: "How long does it take to see results?", a: "Most clients see results in 2 or 3 weeks. Major changes in 6 or 8 weeks." },
  { q: "Do you provide meal plans for vegetarians?", a: "Yes, for all preferences - vegetarian, vegan, Jain, etc." },
  { q: "Can I consult online?", a: "Yes, I offer video consultations across India and abroad." },
  { q: "What if I have medical conditions?", a: "I work with clients having diabetes, PCOS, thyroid, and more." }
]

export default function FAQ() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl text-black font-bold mb-8">Frequently Asked Questions</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {faqs.map((item, i) => (
            <div key={i} className="bg-gray-100 p-4 rounded-lg shadow-sm">
              <h4 className="font-bold text-black text-md mb-2">{item.q}</h4>
              <p className="text-sm text-gray-600">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
