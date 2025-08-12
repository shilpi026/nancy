'use client';

import React, { useState, useEffect } from 'react';

export default function ContactUsPage() {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    plan: '',
    message: '',
  });

  useEffect(() => {
    const elements = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
          }
        });
      },
      { threshold: 0.2 }
    );
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // --- Helper: detect mobile
  const isMobile = () => /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Fixed WhatsApp number (country code + number, only digits)
    const yourWhatsAppNumber = '+919718711566';

    // Build message
    const fullMessage = `Hello Dr. Nancy,

I want to enquire about your nutrition services. Here are my details:

Name: ${form.fullName}
Phone: ${form.phone}
Email: ${form.email}
City/Address: ${form.address}
Interested In: ${form.plan}

Message:
${form.message}

Please guide me with the next steps. Thank you!`;

    const encodedMessage = encodeURIComponent(fullMessage);

    // Primary deep-link for mobile app
    const mobileURL = `whatsapp://send?phone=${yourWhatsAppNumber}&text=${encodedMessage}`;

    // Universal web/app link (works on desktop and most mobiles)
    const apiURL = `https://api.whatsapp.com/send?phone=${yourWhatsAppNumber}&text=${encodedMessage}`;

    // Final fallback
    const waMeURL = `https://wa.me/${yourWhatsAppNumber}?text=${encodedMessage}`;

    // Try mobile deep link first on phones, otherwise go to api.whatsapp.com
    if (isMobile()) {
      // Same-tab navigation avoids popup blockers
      window.location.href = mobileURL;

      // Fallback to api link in case deep link fails (some iOS/Chrome cases)
      setTimeout(() => {
        if (!document.hidden) window.location.href = apiURL;
      }, 700);
    } else {
      // Desktop: open WhatsApp Web / redirect to app
      window.location.href = apiURL;

      // Last fallback to wa.me if needed
      setTimeout(() => {
        if (!document.hidden) window.location.href = waMeURL;
      }, 700);
    }
  };

  return (
    <main className="min-h-screen bg-white text-gray-800 px-6 py-10">
      {/* Hero / Intro */}
      <section className="max-w-6xl mx-auto text-left mb-14 fade-up opacity-0 translate-y-6 transition-all duration-700">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-[#fb5607]">
          Contact Nancy Diet Planner
        </h1>
        <p className="text-gray-700 max-w-2xl">
          Looking for a personalized diet plan? Share your details and we'll help you
          choose the best program for your goals—weight management, PCOS, thyroid, diabetes, gut health and more.
        </p>
        <p className="text-gray-600 mt-4 max-w-3xl">
          100% practical, Indian meal options. Evidence-based guidance. WhatsApp support after onboarding.
        </p>
      </section>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <section className="max-w-6xl mx-auto bg-[#fffaf0] border border-orange-300 rounded-2xl p-10 md:p-16 space-y-8 fade-up opacity-0 translate-y-6 transition-all duration-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Full Name" name="fullName" value={form.fullName} onChange={handleChange} />
            <FormField label="Phone Number" name="phone" value={form.phone} onChange={handleChange} type="tel" />
            <FormField label="Email" name="email" value={form.email} onChange={handleChange} type="email" />
            <FormField label="City / Address" name="address" value={form.address} onChange={handleChange} />
          </div>

          <div>
            <label className="block mb-1 text-base">I'm Interested In</label>
            <select
              name="plan"
              value={form.plan}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-lg bg-white border border-gray-400 text-gray-800 focus:ring-1 focus:ring-[#fb5607] transition"
              required
            >
              <option value="">Select a Program</option>
              <option>Basic Consultation (Diet Review)</option>
              <option>Complete Program (Monthly)</option>
              <option>Weight Management</option>
              <option>PCOS / PCOD Plan</option>
              <option>Thyroid Support</option>
              <option>Diabetes Management</option>
              <option>Gut Health / IBS</option>
              <option>Pregnancy & Lactation Nutrition</option>
              <option>Skin & Hair Diet</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 text-base">Your Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              placeholder="Share your goal, medical history (if any), food preferences, and preferred call time."
              className="w-full px-5 py-3 rounded-lg bg-white border border-gray-400 text-gray-800 resize-none focus:ring-1 focus:ring-[#fb5607] transition"
              required
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-[#fb5607] hover:bg-orange-700 text-white text-base font-semibold px-8 py-3 rounded-lg transition shadow hover:shadow-orange-400/50"
            >
              Send on WhatsApp
            </button>
          </div>
        </section>
      </form>

      <style jsx>{`
        .fade-up { will-change: transform, opacity; }
      `}</style>
    </main>
  );
}

type FormFieldProps = {
  label: string;
  name: string;
  value: string;
  type?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

function FormField({ label, name, value, onChange, type = 'text' }: FormFieldProps) {
  return (
    <div>
      <label className="block mb-1 text-base">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={`Enter ${label}`}
        className="w-full px-5 py-3 rounded-lg bg-white border border-gray-400 text-gray-800 focus:ring-1 focus:ring-[#fb5607] transition"
        required
      />
    </div>
  );
}
