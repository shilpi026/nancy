// components/Pricing.tsx
export default function Pricing() {
  return (
    <section className="py-16 px-4 bg-gray-50" id="pricing">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Basic */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-bold text-black text-xl mb-2">Basic Consultation</h3>
          <p className="text-green-600 text-3xl font-bold mb-3">₹1,500</p>
          <ul className="text-black text-sm list-disc pl-5 space-y-1">
            <li>60-minute initial consultation</li>
            <li>Basic meal plan</li>
            <li>Email support for 1 week</li>
          </ul>
        </div>

        {/* Complete */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-green-500">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-black text-xl">Complete Program</h3>
            <span className="bg-green-200 text-green-800 px-2 text-xs font-medium rounded-full">Popular</span>
          </div>
          <p className="text-green-600 text-3xl font-bold mb-3">₹4,000/month</p>
          <ul className="text-black text-sm list-disc pl-5 space-y-1">
            <li>Comprehensive nutrition assessment</li>
            <li>Personalized meal plans</li>
            <li>Weekly follow-ups</li>
            <li>WhatsApp support</li>
            <li>Recipe collection</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
