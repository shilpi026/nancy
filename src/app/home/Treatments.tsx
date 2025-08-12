'use client'

const treatments = [
  { title: "Weight Management", desc: "Shed that extra weight off!", icon: "🏋️" },
  { title: "Pregnancy Care Program", desc: "The perfect diet for you and your little one!", icon: "🤰" },
  { title: "PCOS Health Plan", desc: "Personalized diet for the cysters", icon: "🧬" },
  { title: "Thyroid Dietary Care", desc: "No more imbalanced hormones", icon: "🥗" },
  { title: "Diabetes Management", desc: "Regulate that Sugar", icon: "🩸" },
  { title: "Cholesterol Management", desc: "Don't let the levels rise!", icon: "🫀" },
  { title: "Skincare Diets", desc: "Say hello to a glowing skin", icon: "💆" },
  { title: "Gut Health", desc: "Goodbye tummy ache!", icon: "🧻" },
]

export default function Treatments() {
  return (
    <section id="treatments" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl text-orange-400 font-bold mb-10 text-center">Treatments</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {treatments.map((t, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition">
              <div className="text-4xl mb-3">{t.icon}</div>
              <h3 className="font-semibold text-lg text-black">{t.title}</h3>
              <p className="text-sm text-gray-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
