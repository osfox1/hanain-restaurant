import React, { useState } from 'react'

export default function Order() {
  const [form, setForm] = useState({ name: '', phone: '', address: '', items: '', notes: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => { setForm({ name: '', phone: '', address: '', items: '', notes: '' }); setSubmitted(false) }, 3000)
  }

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-red-600 mb-12">اطلب الآن 🛒</h2>
        {submitted && <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg">✅ تم استلام طلبك!</div>}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <input type="text" placeholder="الاسم" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg" />
          <input type="tel" placeholder="الهاتف" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} required className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg" />
          <input type="text" placeholder="العنوان" value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} required className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg" />
          <textarea placeholder="الطلب" value={form.items} onChange={(e) => setForm({...form, items: e.target.value})} required rows="4" className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg"></textarea>
          <textarea placeholder="ملاحظات" value={form.notes} onChange={(e) => setForm({...form, notes: e.target.value})} rows="2" className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg"></textarea>
          <button type="submit" className="w-full bg-red-600 text-white py-3 rounded-lg font-bold">✓ تأكيد الطلب</button>
        </form>
        <div className="mt-8 bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-2xl font-bold text-red-600 mb-4">📞 معلومات التواصيل</h3>
          <p className="text-lg">📱 (06) 222 5550</p>
          <p className="text-lg">📍 ش. عبد الرحمن الكواكبي، عمّان</p>
          <p className="text-lg">🕐 6:00 ص - 2:30 ص</p>
        </div>
      </div>
    </section>
  )
}